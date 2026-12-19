import Papa from 'papaparse';
import type {
  BasicSummary,
  GroupedStats,
  MatchRecord,
  OutcomeComparison,
  OutcomeGroupStats,
  ValidationResult,
} from '../types/match';

export const REQUIRED_COLUMNS = [
  'date',
  'agent',
  'map',
  'kills',
  'deaths',
  'assists',
  'result',
  'headshot_percent',
] as const;

export const MAX_CSV_FILE_SIZE_BYTES = 5 * 1024 * 1024;
export const MAX_CSV_ROWS = 10_000;
const MAX_TEXT_FIELD_LENGTH = 80;
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

function sanitizeTextField(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(CONTROL_CHARS_RE, '').trim();
}

function parseStrictNonNegativeInt(raw: unknown): number | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || !/^\d+$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < 0) return null;
  return num;
}

function parseStrictHeadshotPercent(raw: unknown): number | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || !/^\d+(?:\.\d+)?$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0 || num > 100) return null;
  return num;
}

function normalizeMatchResult(raw: unknown): 'Win' | 'Loss' | null {
  const cleaned = sanitizeTextField(raw).toLowerCase();
  if (cleaned === 'win') return 'Win';
  if (cleaned === 'loss') return 'Loss';
  return null;
}

function normalizeAndValidateDate(raw: unknown): string | null {
  const cleaned = sanitizeTextField(raw);
  if (!cleaned) return null;

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cleaned);
  if (!isoMatch) return null;

  const year = Number(isoMatch[1]);
  const month = Number(isoMatch[2]);
  const day = Number(isoMatch[3]);
  if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }

  return cleaned;
}

function escapeCsvCell(value: string | number): string {
  const raw = String(value);
  const formulaSafe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(formulaSafe)) {
    return `"${formulaSafe.replace(/"/g, '""')}"`;
  }
  return formulaSafe;
}

export function serializeMatchesCsv(matches: MatchRecord[]): string {
  const header = REQUIRED_COLUMNS.join(',');
  const rows = matches.map((m) =>
    [
      escapeCsvCell(m.date),
      escapeCsvCell(m.agent),
      escapeCsvCell(m.map),
      escapeCsvCell(m.kills),
      escapeCsvCell(m.deaths),
      escapeCsvCell(m.assists),
      escapeCsvCell(m.result),
      escapeCsvCell(m.headshot_percent),
    ].join(',')
  );
  return [header, ...rows].join('\n');
}

export function validateColumns(columns: string[]): ValidationResult {
  const normalized = columns.map((c) => sanitizeTextField(c));
  const missingColumns = REQUIRED_COLUMNS.filter(
    (col) => !normalized.includes(col)
  );
  const foundColumns = REQUIRED_COLUMNS.filter((col) =>
    normalized.includes(col)
  );

  if (missingColumns.length > 0) {
    return {
      valid: false,
      missingColumns,
      foundColumns,
      error: `Error: The CSV file is missing these columns: ${missingColumns.join(', ')}`,
    };
  }

  return { valid: true, missingColumns: [], foundColumns };
}

export function parseMatchesCsv(csvText: string): {
  matches: MatchRecord[];
  validation: ValidationResult;
} {
  if (csvText.length > MAX_CSV_FILE_SIZE_BYTES) {
    return {
      matches: [],
      validation: {
        valid: false,
        missingColumns: [],
        error: 'Error: CSV file exceeds the maximum allowed size of 5 MB.',
      },
    };
  }

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => sanitizeTextField(header),
  });

  const fields = parsed.meta.fields ?? [];
  const validation = validateColumns(fields);

  if (!validation.valid) {
    return { matches: [], validation };
  }

  if (parsed.data.length > MAX_CSV_ROWS) {
    return {
      matches: [],
      validation: {
        valid: false,
        missingColumns: [],
        foundColumns: validation.foundColumns,
        error: `Error: CSV file exceeds the maximum supported limit of ${MAX_CSV_ROWS.toLocaleString()} rows.`,
      },
    };
  }

  const matches: MatchRecord[] = [];
  const seenKeys = new Set<string>();
  const reasonCounts = new Map<string, number>();
  let skippedRows = 0;
  let duplicateRows = 0;

  const addReason = (reason: string) => {
    reasonCounts.set(reason, (reasonCounts.get(reason) ?? 0) + 1);
  };

  for (const row of parsed.data) {
    const date = normalizeAndValidateDate(row.date);
    const agent = sanitizeTextField(row.agent);
    const map = sanitizeTextField(row.map);
    const result = normalizeMatchResult(row.result);
    const kills = parseStrictNonNegativeInt(row.kills);
    const deaths = parseStrictNonNegativeInt(row.deaths);
    const assists = parseStrictNonNegativeInt(row.assists);
    const headshot_percent = parseStrictHeadshotPercent(row.headshot_percent);

    const rowErrors: string[] = [];
    if (!date) rowErrors.push('invalid date (expected YYYY-MM-DD)');
    if (!agent || agent.length > MAX_TEXT_FIELD_LENGTH) {
      rowErrors.push('invalid agent name');
    }
    if (!map || map.length > MAX_TEXT_FIELD_LENGTH) {
      rowErrors.push('invalid map name');
    }
    if (!result) rowErrors.push('invalid result (expected Win or Loss)');
    if (kills === null || deaths === null || assists === null) {
      rowErrors.push('negative or non-integer kills/deaths/assists');
    }
    if (headshot_percent === null) {
      rowErrors.push('headshot_percent outside 0–100');
    }

    if (rowErrors.length > 0) {
      skippedRows += 1;
      for (const reason of rowErrors) {
        addReason(reason);
      }
      continue;
    }

    const dedupeKey = [
      date!,
      agent.toLowerCase(),
      map.toLowerCase(),
      kills!,
      deaths!,
      assists!,
      result!,
      headshot_percent!,
    ].join('|');

    if (seenKeys.has(dedupeKey)) {
      duplicateRows += 1;
      continue;
    }
    seenKeys.add(dedupeKey);

    matches.push({
      date: date!,
      agent,
      map,
      kills: kills!,
      deaths: deaths!,
      assists: assists!,
      result: result!,
      headshot_percent: headshot_percent!,
    });
  }

  const rejectionReasons = Array.from(reasonCounts.entries()).map(
    ([reason, count]) => `${count} row${count === 1 ? '' : 's'} with ${reason}`
  );

  if (matches.length === 0) {
    return {
      matches: [],
      validation: {
        valid: false,
        missingColumns: [],
        foundColumns: validation.foundColumns,
        skippedRows,
        duplicateRows,
        rejectionReasons,
        error:
          rejectionReasons.length > 0
            ? `Error: No valid match rows found (${rejectionReasons.join('; ')}).`
            : 'Error: No valid match rows found in the CSV file.',
      },
    };
  }

  return {
    matches,
    validation: {
      ...validation,
      skippedRows,
      duplicateRows,
      rejectionReasons,
    },
  };
}

export function computeBasicSummary(matches: MatchRecord[]): BasicSummary {
  const totalMatches = matches.length;
  if (totalMatches === 0) {
    return {
      totalMatches: 0,
      wins: 0,
      losses: 0,
      winRate: 0,
      totalKills: 0,
      totalDeaths: 0,
      totalAssists: 0,
      averageKills: 0,
      averageDeaths: 0,
      averageAssists: 0,
      averageHeadshot: 0,
      kdRatio: 0,
    };
  }

  const wins = matches.filter((m) => m.result === 'Win').length;
  const losses = matches.filter((m) => m.result === 'Loss').length;
  const winRate = (wins / totalMatches) * 100;

  const totalKills = matches.reduce((sum, m) => sum + m.kills, 0);
  const totalDeaths = matches.reduce((sum, m) => sum + m.deaths, 0);
  const totalAssists = matches.reduce((sum, m) => sum + m.assists, 0);
  const totalHeadshot = matches.reduce((sum, m) => sum + m.headshot_percent, 0);

  const averageKills = totalKills / totalMatches;
  const averageDeaths = totalDeaths / totalMatches;
  const averageAssists = totalAssists / totalMatches;
  const averageHeadshot = totalHeadshot / totalMatches;
  const kdRatio = totalDeaths > 0 ? totalKills / totalDeaths : totalKills;

  return {
    totalMatches,
    wins,
    losses,
    winRate,
    totalKills,
    totalDeaths,
    totalAssists,
    averageKills,
    averageDeaths,
    averageAssists,
    averageHeadshot,
    kdRatio,
  };
}

function computeGroupedStats(
  matches: MatchRecord[],
  key: 'agent' | 'map'
): GroupedStats[] {
  const groups = new Map<string, { label: string; items: MatchRecord[] }>();

  for (const match of matches) {
    const rawName = match[key].trim();
    const normKey = rawName.toLowerCase();
    const existing = groups.get(normKey);
    if (existing) {
      if (
        existing.label === existing.label.toLowerCase() &&
        rawName !== rawName.toLowerCase()
      ) {
        existing.label = rawName;
      }
      existing.items.push(match);
    } else {
      groups.set(normKey, { label: rawName, items: [match] });
    }
  }

  const result: GroupedStats[] = [];
  const sortedEntries = Array.from(groups.values()).sort((a, b) =>
    a.label.localeCompare(b.label)
  );

  for (const { label: name, items } of sortedEntries) {
    const count = items.length;
    const wins = items.filter((m) => m.result === 'Win').length;
    const sumKills = items.reduce((s, m) => s + m.kills, 0);
    const sumDeaths = items.reduce((s, m) => s + m.deaths, 0);
    const sumAssists = items.reduce((s, m) => s + m.assists, 0);
    const sumHeadshot = items.reduce((s, m) => s + m.headshot_percent, 0);

    const averageKills = sumKills / count;
    const averageDeaths = sumDeaths / count;
    const averageAssists = sumAssists / count;
    const averageHeadshotPercent = sumHeadshot / count;
    const winRate = (wins / count) * 100;
    const kdRatio =
      averageDeaths > 0 ? averageKills / averageDeaths : averageKills;

    result.push({
      name,
      matches: count,
      wins,
      averageKills,
      averageDeaths,
      averageAssists,
      averageHeadshotPercent,
      winRate,
      kdRatio,
    });
  }

  return result;
}

export function computeAgentPerformance(matches: MatchRecord[]): GroupedStats[] {
  return computeGroupedStats(matches, 'agent');
}

export function computeMapPerformance(matches: MatchRecord[]): GroupedStats[] {
  return computeGroupedStats(matches, 'map');
}

function summarizeOutcomeGroup(items: MatchRecord[]): OutcomeGroupStats {
  const count = items.length;
  if (count === 0) {
    return {
      count: 0,
      averageKills: 0,
      averageDeaths: 0,
      averageAssists: 0,
      averageHeadshotPercent: 0,
      kdRatio: 0,
    };
  }

  const sumKills = items.reduce((s, m) => s + m.kills, 0);
  const sumDeaths = items.reduce((s, m) => s + m.deaths, 0);
  const sumAssists = items.reduce((s, m) => s + m.assists, 0);
  const sumHeadshot = items.reduce((s, m) => s + m.headshot_percent, 0);

  return {
    count,
    averageKills: sumKills / count,
    averageDeaths: sumDeaths / count,
    averageAssists: sumAssists / count,
    averageHeadshotPercent: sumHeadshot / count,
    kdRatio: sumDeaths > 0 ? sumKills / sumDeaths : sumKills,
  };
}

export function computeOutcomeComparison(
  matches: MatchRecord[]
): OutcomeComparison {
  const wins = matches.filter((m) => m.result === 'Win');
  const losses = matches.filter((m) => m.result === 'Loss');

  return {
    wins: summarizeOutcomeGroup(wins),
    losses: summarizeOutcomeGroup(losses),
  };
}

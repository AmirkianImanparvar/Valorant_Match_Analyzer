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

export function validateColumns(columns: string[]): ValidationResult {
  const normalized = columns.map((c) => c.trim());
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
  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  const fields = parsed.meta.fields ?? [];
  const validation = validateColumns(fields);

  if (!validation.valid) {
    return { matches: [], validation };
  }

  const matches: MatchRecord[] = [];
  for (const row of parsed.data) {
    const date = (row.date ?? '').trim();
    const agent = (row.agent ?? '').trim();
    const map = (row.map ?? '').trim();
    const result = (row.result ?? '').trim();
    const kills = Number(row.kills);
    const deaths = Number(row.deaths);
    const assists = Number(row.assists);
    const headshot_percent = Number(row.headshot_percent);

    if (
      !date ||
      !agent ||
      !map ||
      Number.isNaN(kills) ||
      Number.isNaN(deaths) ||
      Number.isNaN(assists) ||
      Number.isNaN(headshot_percent)
    ) {
      continue;
    }

    matches.push({
      date,
      agent,
      map,
      kills,
      deaths,
      assists,
      result,
      headshot_percent,
    });
  }

  if (matches.length === 0) {
    return {
      matches: [],
      validation: {
        valid: false,
        missingColumns: [],
        error: 'Error: No valid match rows found in the CSV file.',
      },
    };
  }

  return { matches, validation };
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
  const groups = new Map<string, MatchRecord[]>();

  for (const match of matches) {
    const groupName = match[key];
    const existing = groups.get(groupName);
    if (existing) {
      existing.push(match);
    } else {
      groups.set(groupName, [match]);
    }
  }

  const result: GroupedStats[] = [];
  const sortedNames = Array.from(groups.keys()).sort((a, b) =>
    a.localeCompare(b)
  );

  for (const name of sortedNames) {
    const items = groups.get(name)!;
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

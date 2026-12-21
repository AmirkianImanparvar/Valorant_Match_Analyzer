import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';
import type { MatchRecord } from '../types/match';
import { serializeMatchesCsv } from '../utils/analyzer';
import { MediaAvatar } from './MediaAvatar';

interface MatchLogTableProps {
  matches: MatchRecord[];
  onInspectAgent?: (agentName: string) => void;
}

type ResultFilter = 'all' | 'Win' | 'Loss';
type SortField =
  | 'date'
  | 'agent'
  | 'map'
  | 'kills'
  | 'deaths'
  | 'assists'
  | 'headshot_percent'
  | 'result';


export function MatchLogTable({
  matches,
  onInspectAgent,
}: MatchLogTableProps) {
  const [resultFilter, setResultFilter] = useState<ResultFilter>('all');
  const [agentFilter, setAgentFilter] = useState<string>('all');
  const [mapFilter, setMapFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [pageSize, setPageSize] = useState<number>(10);
  const [page, setPage] = useState<number>(1);

  const uniqueAgents = useMemo(
    () => Array.from(new Set(matches.map((m) => m.agent))).sort(),
    [matches]
  );

  const uniqueMaps = useMemo(
    () => Array.from(new Set(matches.map((m) => m.map))).sort(),
    [matches]
  );

  useEffect(() => {
    if (agentFilter !== 'all' && !uniqueAgents.includes(agentFilter)) {
      setAgentFilter('all');
      setPage(1);
    }
  }, [agentFilter, uniqueAgents]);

  useEffect(() => {
    if (mapFilter !== 'all' && !uniqueMaps.includes(mapFilter)) {
      setMapFilter('all');
      setPage(1);
    }
  }, [mapFilter, uniqueMaps]);

  const filteredMatches = useMemo(() => {
    return matches.filter((m) => {
      if (resultFilter !== 'all' && m.result !== resultFilter) return false;
      if (agentFilter !== 'all' && m.agent !== agentFilter) return false;
      if (mapFilter !== 'all' && m.map !== mapFilter) return false;
      return true;
    });
  }, [matches, resultFilter, agentFilter, mapFilter]);

  const sortedMatches = useMemo(() => {
    const copy = [...filteredMatches];
    copy.sort((a, b) => {
      let cmp = 0;
      if (
        sortField === 'date' ||
        sortField === 'agent' ||
        sortField === 'map' ||
        sortField === 'result'
      ) {
        cmp = a[sortField].localeCompare(b[sortField]);
      } else {
        cmp = a[sortField] - b[sortField];
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [filteredMatches, sortField, sortDir]);

  const totalPages =
    pageSize === 0
      ? 1
      : Math.max(1, Math.ceil(sortedMatches.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const paginatedMatches = useMemo(() => {
    if (pageSize === 0) return sortedMatches;
    const start = (safePage - 1) * pageSize;
    return sortedMatches.slice(start, start + pageSize);
  }, [sortedMatches, pageSize, safePage]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir(
        field === 'date' || field === 'agent' || field === 'map'
          ? 'asc'
          : 'desc'
      );
    }
    setPage(1);
  };

  const handleExportFiltered = () => {
    const blob = new Blob([serializeMatchesCsv(sortedMatches)], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'filtered_matches.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const columns: { key: SortField; label: string; align: 'left' | 'right' }[] =
    [
      { key: 'date', label: 'Date', align: 'left' },
      { key: 'agent', label: 'Agent', align: 'left' },
      { key: 'map', label: 'Map', align: 'left' },
      { key: 'kills', label: 'Kills', align: 'right' },
      { key: 'deaths', label: 'Deaths', align: 'right' },
      { key: 'assists', label: 'Assists', align: 'right' },
      { key: 'headshot_percent', label: 'Headshot %', align: 'right' },
      { key: 'result', label: 'Result', align: 'right' },
    ];

  return (
    <section
      aria-labelledby="matches-heading"
      className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.08] dark:bg-[#1E2028]"
    >
      {/* Header + Filter Controls */}
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2
            id="matches-heading"
            className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-50"
          >
            Match History
          </h2>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono-num">
            {sortedMatches.length} of {matches.length} matches
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Agent Select */}
          <select
            aria-label="Filter by agent"
            value={agentFilter}
            onChange={(e) => {
              setAgentFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 focus:border-[#FB7185] focus:outline-none dark:border-white/[0.08] dark:bg-[#1E2025] dark:text-zinc-200"
          >
            <option value="all">All Agents</option>
            {uniqueAgents.map((agent) => (
              <option key={agent} value={agent}>
                {agent}
              </option>
            ))}
          </select>

          {/* Map Select */}
          <select
            aria-label="Filter by map"
            value={mapFilter}
            onChange={(e) => {
              setMapFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 focus:border-[#FB7185] focus:outline-none dark:border-white/[0.08] dark:bg-[#1E2025] dark:text-zinc-200"
          >
            <option value="all">All Maps</option>
            {uniqueMaps.map((map) => (
              <option key={map} value={map}>
                {map}
              </option>
            ))}
          </select>

          {/* Outcome Segmented Filter */}
          <div
            role="group"
            aria-label="Filter matches by outcome"
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-white/[0.06] dark:bg-[#1E2025]"
          >
            {(['all', 'Win', 'Loss'] as const).map((option) => {
              const active = resultFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setResultFilter(option);
                    setPage(1);
                  }}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition whitespace-nowrap ${
                    active
                      ? 'bg-[#FB7185] text-[#181115]'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {option === 'all'
                    ? 'All'
                    : option === 'Win'
                    ? 'Wins'
                    : 'Losses'}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleExportFiltered}
            title="Download filtered match history CSV"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-white/[0.08] dark:bg-[#1E2025] dark:text-zinc-300 dark:hover:bg-[#343740]"
          >
            <Download className="h-3.5 w-3.5" />
            CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 dark:border-white/[0.06]">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/90 text-xs font-semibold text-zinc-500 dark:border-white/[0.07] dark:bg-[#23252A] dark:text-zinc-400">
              {columns.map((col) => {
                const isSorted = sortField === col.key;
                return (
                  <th
                    key={col.key}
                    className={`px-4 py-3 ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={`inline-flex items-center gap-1 transition hover:text-zinc-900 dark:hover:text-zinc-100 whitespace-nowrap ${
                        col.align === 'right' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span>{col.label}</span>
                      {isSorted ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="h-3 w-3 text-rose-600 dark:text-[#FB7185]" />
                        ) : (
                          <ArrowDown className="h-3 w-3 text-rose-600 dark:text-[#FB7185]" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 opacity-40" />
                      )}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-white/[0.05]">
            {paginatedMatches.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400"
                >
                  No matches match the selected filters.
                </td>
              </tr>
            ) : (
              paginatedMatches.map((match, idx) => {
                const hsBarWidth = Math.min(
                  Math.max(match.headshot_percent, 0),
                  100
                );

                return (
                  <tr
                    key={`${match.date}-${match.agent}-${match.map}-${idx}`}
                    className="transition hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                  >
                    <td className="px-4 py-3 font-mono-num text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                      {match.date}
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      {onInspectAgent ? (
                        <button
                          type="button"
                          onClick={() => onInspectAgent(match.agent)}
                          className="flex items-center gap-2.5 text-left transition hover:text-rose-600 dark:hover:text-[#FB7185]"
                        >
                          <MediaAvatar
                            name={match.agent}
                            kind="agent"
                            sizeClass="h-8 w-8"
                            roundedClass="rounded-lg"
                          />
                          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                            {match.agent}
                          </span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2.5">
                          <MediaAvatar
                            name={match.agent}
                            kind="agent"
                            sizeClass="h-8 w-8"
                            roundedClass="rounded-lg"
                          />
                          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                            {match.agent}
                          </span>
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-3 font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                      {match.map}
                    </td>

                    <td className="px-4 py-3 text-right font-mono-num font-semibold text-zinc-900 dark:text-zinc-100">
                      {match.kills}
                    </td>

                    <td className="px-4 py-3 text-right font-mono-num text-zinc-600 dark:text-zinc-400">
                      {match.deaths}
                    </td>

                    <td className="px-4 py-3 text-right font-mono-num text-zinc-600 dark:text-zinc-400">
                      {match.assists}
                    </td>

                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2.5">
                        <div
                          className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10 sm:block"
                          aria-hidden="true"
                        >
                          <div
                            className="h-full rounded-full bg-[#FB7185]"
                            style={{ width: `${hsBarWidth}%` }}
                          />
                        </div>
                        <span className="w-10 text-right font-mono-num font-medium text-zinc-800 dark:text-zinc-200">
                          {match.headshot_percent}%
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          match.result === 'Win'
                            ? 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                            : 'bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                        }`}
                      >
                        {match.result}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <span>Rows per page:</span>
          <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-white/[0.06] dark:bg-[#1E2025]">
            {[10, 20, 0].map((size) => {
              const active = pageSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setPageSize(size);
                    setPage(1);
                  }}
                  className={`rounded-md px-2 py-1 font-medium font-mono-num transition ${
                    active
                      ? 'bg-[#FB7185] text-[#181115]'
                      : 'hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {size === 0 ? 'All' : size}
                </button>
              );
            })}
          </div>
        </div>

        {pageSize !== 0 && totalPages > 1 && (
          <div className="flex items-center gap-2 font-mono-num">
            <span>
              Page {safePage} of {totalPages}
            </span>
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#1E2025] dark:text-zinc-200"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#1E2025] dark:text-zinc-200"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

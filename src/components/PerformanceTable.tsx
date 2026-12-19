import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { GroupedStats } from '../types/match';
import { MediaAvatar } from './MediaAvatar';

interface PerformanceTableProps {
  title: string;
  entityLabel: string;
  rows: GroupedStats[];
  onSelectEntity?: (name: string) => void;
}

type SortKey =
  | 'name'
  | 'matches'
  | 'wins'
  | 'winRate'
  | 'averageKills'
  | 'averageDeaths'
  | 'averageAssists'
  | 'averageHeadshotPercent'
  | 'kdRatio';

export function PerformanceTable({
  title,
  entityLabel,
  rows,
  onSelectEntity,
}: PerformanceTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'name' ? 'asc' : 'desc');
    }
  };

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      if (sortKey === 'name') {
        const cmp = a.name.localeCompare(b.name);
        return sortDir === 'asc' ? cmp : -cmp;
      }
      const diff = a[sortKey] - b[sortKey];
      return sortDir === 'asc' ? diff : -diff;
    });
    return copy;
  }, [rows, sortKey, sortDir]);

  const columns: { key: SortKey; label: string; align: 'left' | 'right' }[] = [
    { key: 'name', label: entityLabel, align: 'left' },
    { key: 'matches', label: 'Matches', align: 'right' },
    { key: 'wins', label: 'Wins', align: 'right' },
    { key: 'winRate', label: 'Win Rate', align: 'right' },
    { key: 'averageKills', label: 'Avg Kills', align: 'right' },
    { key: 'averageDeaths', label: 'Avg Deaths', align: 'right' },
    { key: 'averageAssists', label: 'Avg Assists', align: 'right' },
    { key: 'averageHeadshotPercent', label: 'Avg HS %', align: 'right' },
    { key: 'kdRatio', label: 'K/D Ratio', align: 'right' },
  ];

  return (
    <section className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.08] dark:bg-[#1E2028]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>
        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-num">
          {rows.length} {rows.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-xs font-semibold text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    className={`py-3 pr-4 last:pr-0 ${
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
            {sortedRows.map((row) => (
              <tr
                key={row.name}
                className="transition hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
              >
                <td className="py-3 pr-4 font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                  {onSelectEntity ? (
                    <button
                      type="button"
                      onClick={() => onSelectEntity(row.name)}
                      className="flex items-center gap-2.5 text-left transition hover:text-rose-600 dark:hover:text-[#FB7185]"
                    >
                      <MediaAvatar
                        name={row.name}
                        kind={entityLabel.toLowerCase() === 'map' ? 'map' : 'agent'}
                        sizeClass="h-8 w-8"
                        roundedClass="rounded-lg"
                      />
                      <span>{row.name}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2.5">
                      <MediaAvatar
                        name={row.name}
                        kind={entityLabel.toLowerCase() === 'map' ? 'map' : 'agent'}
                        sizeClass="h-8 w-8"
                        roundedClass="rounded-lg"
                      />
                      <span>{row.name}</span>
                    </div>
                  )}
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num text-zinc-600 dark:text-zinc-300">
                  {row.matches}
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num text-zinc-600 dark:text-zinc-300">
                  {row.wins}
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num">
                  <span
                    className={`font-semibold ${
                      row.winRate >= 50
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {row.winRate.toFixed(2)}%
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num text-zinc-600 dark:text-zinc-300">
                  {row.averageKills.toFixed(2)}
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num text-zinc-600 dark:text-zinc-300">
                  {row.averageDeaths.toFixed(2)}
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num text-zinc-600 dark:text-zinc-300">
                  {row.averageAssists.toFixed(2)}
                </td>
                <td className="py-3.5 pr-4 text-right font-mono-num text-zinc-600 dark:text-zinc-300">
                  {row.averageHeadshotPercent.toFixed(2)}%
                </td>
                <td className="py-3.5 text-right font-semibold font-mono-num text-rose-600 dark:text-[#FB7185]">
                  {row.kdRatio.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

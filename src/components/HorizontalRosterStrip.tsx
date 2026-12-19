import { useState } from 'react';
import type { GroupedStats } from '../types/match';
import { MediaAvatar } from './MediaAvatar';

interface HorizontalRosterStripProps {
  agentStats: GroupedStats[];
  mapStats: GroupedStats[];
  activeFilter: string;
  onSelectFilter: (value: string) => void;
  onActiveAgentChange?: (agentName: string) => void;
}

type StripMode = 'agents' | 'maps';

export function HorizontalRosterStrip({
  agentStats,
  mapStats,
  activeFilter,
  onSelectFilter,
  onActiveAgentChange,
}: HorizontalRosterStripProps) {
  const [mode, setMode] = useState<StripMode>('agents');
  const items = mode === 'agents' ? agentStats : mapStats;
  const maxWinRate =
    items.length > 0 ? Math.max(...items.map((i) => i.winRate)) : 0;

  return (
    <section
      aria-label="Horizontal performance strip"
      className="relative overflow-hidden rounded-[24px] border border-zinc-300/80 bg-white dark:border-white/[0.08] dark:bg-[#23252A]"
    >
      {/* Top Architectural Header Row with Corner Crosshair Ticks */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3 dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 font-mono-num">
            {mode === 'agents'
              ? 'Agent Performance Strip'
              : 'Map Performance Strip'}
          </span>
          <span className="hidden text-xs text-zinc-400 dark:text-zinc-500 sm:inline">
            · Click any cell to filter dashboard
          </span>
          {activeFilter && (
            <button
              type="button"
              onClick={() => onSelectFilter('')}
              className="text-xs font-semibold text-rose-600 underline-offset-4 hover:underline dark:text-[#FB7185]"
            >
              Reset ({activeFilter})
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Switch horizontal strip between agents and maps"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-white/[0.07] dark:bg-[#1B1C20]"
        >
          <button
            type="button"
            onClick={() => setMode('agents')}
            className={`rounded-md px-3 py-1 text-xs font-semibold transition whitespace-nowrap ${
              mode === 'agents'
                ? 'bg-[#FB7185] text-[#181115]'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Agents
          </button>
          <button
            type="button"
            onClick={() => setMode('maps')}
            className={`rounded-md px-3 py-1 text-xs font-semibold transition whitespace-nowrap ${
              mode === 'maps'
                ? 'bg-[#FB7185] text-[#181115]'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Maps
          </button>
        </div>
      </div>

      {/* Horizontal Grid Strip with 1px Vertical Cell Dividers */}
      <div className="overflow-x-auto">
        <div
          className="grid min-w-[640px] divide-x divide-zinc-200 dark:divide-white/[0.08]"
          style={{
            gridTemplateColumns: `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))`,
          }}
        >
          {items.map((item) => {
            const isSelected =
              activeFilter.trim().toLowerCase() === item.name.toLowerCase();
            const isTop =
              maxWinRate > 0 && Math.abs(item.winRate - maxWinRate) < 0.0001;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  if (mode === 'agents') {
                    onActiveAgentChange?.(item.name);
                  }
                  onSelectFilter(isSelected ? '' : item.name);
                }}
                aria-pressed={isSelected}
                className={`group flex flex-col justify-between px-5 py-4 text-left transition duration-150 ${
                  isSelected
                    ? 'bg-[#FB7185] text-[#181115]'
                    : 'hover:bg-zinc-50 dark:hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <MediaAvatar
                      name={item.name}
                      kind={mode === 'agents' ? 'agent' : 'map'}
                      sizeClass="h-9 w-9"
                      roundedClass="rounded-xl"
                    />
                    <span
                      className={`truncate text-sm font-bold tracking-tight ${
                        isSelected
                          ? 'text-[#181115]'
                          : 'text-zinc-900 dark:text-zinc-100'
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-semibold font-mono-num ${
                      isSelected
                        ? 'text-[#181115]/80'
                        : isTop
                        ? 'text-rose-600 dark:text-[#FB7185]'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {item.matches}M
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span
                    className={`text-2xl font-bold tracking-tight font-mono-num ${
                      isSelected
                        ? 'text-[#181115]'
                        : isTop
                        ? 'text-rose-600 dark:text-[#FB7185]'
                        : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    {item.winRate.toFixed(0)}%
                  </span>
                  <span
                    className={`text-xs font-medium font-mono-num ${
                      isSelected
                        ? 'text-[#181115]/75'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {item.kdRatio.toFixed(2)} K/D
                  </span>
                </div>

                <div
                  className={`mt-1.5 flex items-center justify-between text-[11px] font-mono-num ${
                    isSelected
                      ? 'text-[#181115]/75'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <span>
                    {item.wins}W / {item.matches - item.wins}L
                  </span>
                  <span>{item.averageHeadshotPercent.toFixed(1)}% HS</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { RotateCcw, Search, Upload, X } from 'lucide-react';
import type { DashboardTab } from './Sidebar';

interface HeaderBarProps {
  activeTab: DashboardTab;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onUploadClick: () => void;
  onResetSample: () => void;
  isCustomData: boolean;
  filteredCount: number;
  totalCount: number;
}

const TAB_TITLES: Record<DashboardTab, string> = {
  overview: 'Statistics',
  breakdown: 'Agents & Maps',
  compare: 'Compare',
  trends: 'Match Trends',
  history: 'Match History',
};

export function HeaderBar({
  activeTab,
  searchQuery,
  onSearchChange,
  onUploadClick,
  onResetSample,
  isCustomData,
  filteredCount,
  totalCount,
}: HeaderBarProps) {
  const isFiltered = searchQuery.trim().length > 0;

  return (
    <header className="flex flex-col gap-4 pb-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-baseline gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-[26px]">
          {TAB_TITLES[activeTab]}
        </h1>
        {isFiltered && (
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 font-mono-num">
            {filteredCount} of {totalCount} matches
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-wrap items-center justify-end gap-3 md:max-w-xl">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search agent, map, date, or Win/Loss..."
            aria-label="Filter matches by agent, map, date, or result"
            className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#FB7185] focus:outline-none dark:border-white/[0.06] dark:bg-[#272A30] dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          {isFiltered && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onUploadClick}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FB7185] px-4 py-2.5 text-sm font-semibold text-[#181115] transition hover:brightness-105 active:scale-[0.99] whitespace-nowrap shrink-0"
        >
          <Upload className="h-4 w-4" />
          Upload CSV
        </button>

        {isCustomData && (
          <button
            type="button"
            onClick={onResetSample}
            title="Reset to sample Matches.csv"
            aria-label="Reset to sample dataset"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 dark:border-white/[0.08] dark:bg-[#272A30] dark:text-zinc-200 dark:hover:bg-[#31353D] shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>
    </header>
  );
}

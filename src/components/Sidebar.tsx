import {
  Activity,
  BarChart3,
  LayoutGrid,
  Moon,
  Scale,
  Sun,
  Table2,
  Upload,
} from 'lucide-react';

export type DashboardTab = 'overview' | 'breakdown' | 'compare' | 'trends' | 'history';

interface SidebarProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  sourceName: string;
  matchCount: number;
  isDark: boolean;
  onToggleTheme: (dark: boolean) => void;
  onUploadClick: () => void;
}

const NAV_ITEMS: { id: DashboardTab; label: string; icon: typeof LayoutGrid }[] =
  [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'breakdown', label: 'Agents & Maps', icon: BarChart3 },
    { id: 'compare', label: 'Compare', icon: Scale },
    { id: 'trends', label: 'Match Trends', icon: Activity },
    { id: 'history', label: 'Match History', icon: Table2 },
  ];

export function Sidebar({
  activeTab,
  onSelectTab,
  sourceName,
  matchCount,
  isDark,
  onToggleTheme,
  onUploadClick,
}: SidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-zinc-200 bg-white p-5 dark:border-white/[0.06] dark:bg-[#1B1C20] lg:w-64 lg:border-b-0 lg:border-r lg:p-6">
      <div className="space-y-8">
        {/* Brand Lockup */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FB7185] text-[#181115]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 5l8 14L20 5" />
              <path d="M8.5 5l3.5 6 3.5-6" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap">
            Valorant Analyzer
          </span>
        </div>

        {/* Active Dataset Profile */}
        <div className="sidebar-grid flex flex-col items-center rounded-[22px] bg-zinc-50 px-4 py-5 text-center dark:bg-[#24262B]">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FB7185] bg-[#1A1B1E] text-sm font-bold text-[#FB7185] font-mono-num">
            {matchCount}
          </div>
          <p
            className="mt-3 max-w-full truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100"
            title={sourceName}
          >
            {sourceName}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {matchCount} recorded {matchCount === 1 ? 'match' : 'matches'}
          </p>
          <button
            type="button"
            onClick={onUploadClick}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-[#1C1E22] dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white whitespace-nowrap"
          >
            <Upload className="h-3 w-3" />
            Change CSV
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Main sections" className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-zinc-900 text-white dark:bg-[#2F3239] dark:text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive
                      ? 'text-[#FB7185]'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Light / Dark Theme Toggle */}
      <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-white/[0.06]">
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Light
        </span>
        <div
          role="group"
          aria-label="Color theme"
          className="inline-flex items-center rounded-full border border-zinc-300 bg-zinc-100 p-1 dark:border-zinc-700 dark:bg-[#17191C]"
        >
          <button
            type="button"
            onClick={() => onToggleTheme(false)}
            aria-label="Switch to light mode"
            aria-pressed={!isDark}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
              !isDark
                ? 'bg-[#FB7185] text-[#181115]'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleTheme(true)}
            aria-label="Switch to dark mode"
            aria-pressed={isDark}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
              isDark
                ? 'bg-[#FB7185] text-[#181115]'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Dark
        </span>
      </div>
    </aside>
  );
}

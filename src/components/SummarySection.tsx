import { useMemo, useState } from 'react';
import { ArrowUpRight, FileDown, RotateCcw, Upload } from 'lucide-react';
import type { BasicSummary, MatchRecord } from '../types/match';
import { serializeMatchesCsv } from '../utils/analyzer';
import { getAgentVisual, getMapImage } from '../utils/assets';
import type { DashboardTab } from './Sidebar';

interface SummarySectionProps {
  summary: BasicSummary;
  matches: MatchRecord[];
  sourceName: string;
  isCustomData: boolean;
  onUploadClick: () => void;
  onResetSample: () => void;
  onNavigateTab: (tab: DashboardTab) => void;
}

type CombatMetricKey = 'kills' | 'deaths' | 'assists';

function CornerTicks({ color = 'rgba(255,255,255,0.28)' }: { color?: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 260"
      preserveAspectRatio="none"
    >
      <path d="M16 32 V16 H32" stroke={color} strokeWidth="2" fill="none" />
      <path d="M304 228 V244 H288" stroke={color} strokeWidth="2" fill="none" />
    </svg>
  );
}

export function SummarySection({
  summary,
  matches,
  sourceName,
  isCustomData,
  onUploadClick,
  onResetSample,
  onNavigateTab,
}: SummarySectionProps) {
  const [selectedMetric, setSelectedMetric] =
    useState<CombatMetricKey>('kills');

  const winPercent = summary.winRate;
  const lossPercent = summary.totalMatches > 0 ? 100 - winPercent : 0;

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const winStroke =
    (Math.min(Math.max(winPercent, 0), 100) / 100) * circumference;

  const { firstDate, lastDate } = useMemo(() => {
    if (matches.length === 0) return { firstDate: '—', lastDate: '—' };
    let min = matches[0].date;
    let max = matches[0].date;
    for (let i = 1; i < matches.length; i += 1) {
      const d = matches[i].date;
      if (d < min) min = d;
      if (d > max) max = d;
    }
    return { firstDate: min, lastDate: max };
  }, [matches]);

  const bgAssets = useMemo(() => {
    const uniqueAgents = Array.from(new Set(matches.map((m) => m.agent)));
    const uniqueMaps = Array.from(new Set(matches.map((m) => m.map)));

    const winRateAgent = uniqueAgents.includes('Jett')
      ? 'Jett'
      : uniqueAgents[0] ?? 'Jett';
    const combatAgent = uniqueAgents.includes('Omen')
      ? 'Omen'
      : uniqueAgents[1] ?? uniqueAgents[0] ?? 'Omen';
    const winRateMap = uniqueMaps.includes('Haven')
      ? 'Haven'
      : uniqueMaps[0] ?? 'Haven';
    const reportMap = uniqueMaps.includes('Ascent')
      ? 'Ascent'
      : uniqueMaps[0] ?? 'Haven';

    return {
      winRatePortrait: getAgentVisual(winRateAgent)?.portrait,
      winRateMapSplash: getMapImage(winRateMap),
      combatPortrait: getAgentVisual(combatAgent)?.portrait,
      reportMapSplash: getMapImage(reportMap),
    };
  }, [matches]);

  const handleExportSummary = () => {
    const blob = new Blob([serializeMatchesCsv(matches)], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'valorant_matches_report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const combatTiles: {
    key: CombatMetricKey;
    shortLabel: string;
    total: number;
    avg: number;
  }[] = [
    {
      key: 'kills',
      shortLabel: 'Kills',
      total: summary.totalKills,
      avg: summary.averageKills,
    },
    {
      key: 'deaths',
      shortLabel: 'Deaths',
      total: summary.totalDeaths,
      avg: summary.averageDeaths,
    },
    {
      key: 'assists',
      shortLabel: 'Assists',
      total: summary.totalAssists,
      avg: summary.averageAssists,
    },
  ];

  const activeTile =
    combatTiles.find((t) => t.key === selectedMetric) ?? combatTiles[0];

  return (
    <section
      aria-labelledby="summary-heading"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
    >
      <h2 id="summary-heading" className="sr-only">
        Valorant Match Summary
      </h2>

      {/* Card 1: Valorant Tactical Win Rate Card (rich obsidian-to-crimson + map + crisp agent art + geometric ticks) */}
      <div
        className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#FF4655]/35 p-6 text-white shadow-[0_20px_45px_-22px_rgba(255,70,85,0.45)]"
        style={{
          background:
            'linear-gradient(135deg, #1A1016 0%, #521426 52%, #8F1E37 100%)',
        }}
      >
        {bgAssets.winRateMapSplash && (
          <img
            src={bgAssets.winRateMapSplash}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
          />
        )}
        {/* Sharp angled tactical diagonal planes */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 360 280"
          preserveAspectRatio="none"
        >
          <polygon
            points="170,0 360,0 360,280 230,280"
            fill="rgba(255, 70, 85, 0.14)"
          />
          <line
            x1="150"
            y1="0"
            x2="245"
            y2="280"
            stroke="rgba(255, 228, 230, 0.2)"
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="210"
            x2="360"
            y2="90"
            stroke="rgba(255, 70, 85, 0.18)"
            strokeWidth="1"
          />
        </svg>
        {bgAssets.winRatePortrait && (
          <img
            src={bgAssets.winRatePortrait}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute -bottom-3 -right-7 h-[108%] w-auto max-w-none select-none object-contain opacity-45 drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)]"
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A1016]/90 via-[#2E0F1D]/70 to-transparent"
          aria-hidden="true"
        />
        <CornerTicks color="rgba(255, 214, 220, 0.45)" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-base font-bold uppercase tracking-wider text-white">
            Win Rate
          </span>
          <button
            type="button"
            onClick={() => onNavigateTab('breakdown')}
            className="text-xs font-semibold text-rose-100/85 underline-offset-4 hover:text-white hover:underline"
          >
            More
          </button>
        </div>

        <div className="relative z-10 my-4 flex items-center gap-5">
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 112 112">
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="rgba(16, 10, 15, 0.45)"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="10"
              />
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#FF4655"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${winStroke} ${circumference}`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold tracking-tight text-white font-mono-num">
                {winPercent.toFixed(0)}%
              </span>
              <span className="text-[11px] font-medium text-rose-100/80 font-mono-num">
                {summary.wins}/{summary.totalMatches} W
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                Wins
              </p>
              <p className="text-lg font-bold leading-tight text-white font-mono-num">
                {summary.wins}{' '}
                <span className="text-xs font-medium text-white/70">
                  ({winPercent.toFixed(1)}%)
                </span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF8A95]">
                Losses
              </p>
              <p className="text-lg font-bold leading-tight text-white font-mono-num">
                {summary.losses}{' '}
                <span className="text-xs font-medium text-white/70">
                  ({lossPercent.toFixed(1)}%)
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Crisp Horizontal Win vs Loss Bar */}
        <div className="relative z-10 h-2 w-full overflow-hidden rounded-full bg-black/40">
          <div
            className="h-full rounded-full bg-[#FF4655] transition-all duration-300"
            style={{ width: `${Math.min(Math.max(winPercent, 0), 100)}%` }}
          />
        </div>
      </div>

      {/* Card 2: Full Report Card layering real Map splash + Geometric Petal Lattice */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-zinc-200 bg-[#1B1D23] p-6 text-zinc-900 shadow-sm dark:border-white/[0.1] dark:text-zinc-100">
        {bgAssets.reportMapSplash && (
          <img
            src={bgAssets.reportMapSplash}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-42"
          />
        )}
        <div
          className="geometric-petal pointer-events-none absolute inset-0 opacity-65"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/92 via-white/76 to-white/64 dark:from-[#171920]/94 dark:via-[#1C1E26]/78 dark:to-[#1C1E26]/65"
          aria-hidden="true"
        />
        <CornerTicks color="rgba(255, 70, 85, 0.35)" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab('history')}
            className="rounded-xl border border-zinc-300 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-zinc-800 transition hover:border-zinc-400 dark:border-white/25 dark:bg-[#23262E] dark:text-zinc-100 dark:hover:border-white/40 whitespace-nowrap"
          >
            Full Report
          </button>
          <span className="text-xs font-bold text-rose-700 dark:text-[#FF8A95] font-mono-num whitespace-nowrap">
            / {summary.totalMatches} Matches
          </span>
        </div>

        <div className="relative z-10 my-6 flex flex-col justify-center rounded-2xl border border-zinc-200/90 bg-white/92 px-4 py-3.5 dark:border-white/[0.12] dark:bg-[#23262E]/92">
          <div className="flex items-center justify-between gap-2">
            <span
              className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100"
              title={sourceName}
            >
              {sourceName}
            </span>
            {isCustomData && (
              <button
                type="button"
                onClick={onResetSample}
                title="Reset to sample Matches.csv"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-[#FF4655]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300 font-mono-num">
            {firstDate} — {lastDate}
          </p>
        </div>

        <div className="relative z-10 flex overflow-hidden rounded-2xl border border-zinc-300 bg-white/95 dark:border-white/20 dark:bg-[#2D313B]">
          <button
            type="button"
            onClick={handleExportSummary}
            className="flex flex-1 items-center justify-center px-4 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-[#373B47] whitespace-nowrap"
          >
            Download Report
          </button>
          <button
            type="button"
            onClick={handleExportSummary}
            aria-label="Download CSV report"
            title="Download CSV report"
            className="flex w-14 shrink-0 items-center justify-center border-l border-zinc-300 text-zinc-800 transition hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-100 dark:hover:bg-[#373B47]"
          >
            <FileDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onUploadClick}
            aria-label="Upload custom CSV"
            title="Upload custom CSV"
            className="flex w-12 shrink-0 items-center justify-center border-l border-zinc-300 text-rose-600 transition hover:bg-zinc-100 dark:border-white/15 dark:text-[#FF4655] dark:hover:bg-[#373B47]"
          >
            <Upload className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Card 3: Combat Efficiency Card with Agent Portrait Backdrop */}
      <div
        className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-indigo-400/25 p-6 text-white shadow-sm md:col-span-2 xl:col-span-1"
        style={{
          background:
            'linear-gradient(135deg, #151722 0%, #1F2235 58%, #2E2B52 100%)',
        }}
      >
        {bgAssets.combatPortrait && (
          <img
            src={bgAssets.combatPortrait}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute -bottom-3 -right-10 h-[112%] w-auto max-w-none select-none object-contain opacity-45"
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151722]/96 via-[#1D2032]/82 to-[#1D2032]/38"
          aria-hidden="true"
        />
        <CornerTicks color="rgba(165, 180, 252, 0.36)" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-base font-bold uppercase tracking-wider text-white">
            Combat Efficiency
          </span>
          <button
            type="button"
            onClick={() => onNavigateTab('history')}
            aria-label="Open match history"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#1A1B1E] transition hover:scale-105"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="relative z-10 my-5 grid grid-cols-3 gap-2.5">
          {combatTiles.map((tile) => {
            const active = tile.key === selectedMetric;
            return (
              <button
                key={tile.key}
                type="button"
                onClick={() => setSelectedMetric(tile.key)}
                className={`flex flex-col items-center justify-center rounded-2xl border px-2 py-3 text-center transition ${
                  active
                    ? 'border-[#FF4655] bg-[#FF4655] text-white shadow-sm'
                    : 'border-white/15 bg-black/35 text-white/90 hover:bg-black/50'
                }`}
              >
                <span className="text-[11px] font-medium opacity-85">
                  {tile.shortLabel}
                </span>
                <span className="mt-1 text-lg font-bold tracking-tight font-mono-num">
                  {tile.total}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-3xl font-extrabold tracking-tight text-white font-mono-num">
              {summary.kdRatio.toFixed(2)}
            </p>
            <p className="text-xs font-medium text-indigo-200/80">
              Overall K/D Ratio
            </p>
          </div>

          <div className="h-10 w-px bg-white/20" />

          <div className="text-right">
            <p className="text-sm font-bold text-[#7DD3FC] font-mono-num">
              {summary.averageHeadshot.toFixed(2)}% HS
            </p>
            <p className="text-xs text-zinc-300 font-mono-num">
              Avg {activeTile.shortLabel}: {activeTile.avg.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

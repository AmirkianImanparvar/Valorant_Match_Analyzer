import { GitCompareArrows } from 'lucide-react';
import type { OutcomeComparison } from '../types/match';

interface OutcomeImpactCardProps {
  comparison: OutcomeComparison;
}

interface ImpactMetricRow {
  label: string;
  winVal: number;
  lossVal: number;
  decimals: number;
  suffix?: string;
  lowerIsBetter?: boolean;
}

function formatDelta(value: number, decimals: number, suffix = ''): string {
  const fixed = Math.abs(value).toFixed(decimals);
  if (Math.abs(value) < (decimals === 2 ? 0.005 : 0.05)) {
    return `0.${'0'.repeat(decimals)}${suffix}`;
  }
  return `${value > 0 ? '+' : '-'}${fixed}${suffix}`;
}

export function OutcomeImpactCard({ comparison }: OutcomeImpactCardProps) {
  const { wins, losses } = comparison;
  const hasBoth = wins.count > 0 && losses.count > 0;

  const metrics: ImpactMetricRow[] = [
    {
      label: 'K/D Ratio',
      winVal: wins.kdRatio,
      lossVal: losses.kdRatio,
      decimals: 2,
    },
    {
      label: 'Avg Kills',
      winVal: wins.averageKills,
      lossVal: losses.averageKills,
      decimals: 2,
    },
    {
      label: 'Avg Deaths',
      winVal: wins.averageDeaths,
      lossVal: losses.averageDeaths,
      decimals: 2,
      lowerIsBetter: true,
    },
    {
      label: 'Avg Assists',
      winVal: wins.averageAssists,
      lossVal: losses.averageAssists,
      decimals: 2,
    },
    {
      label: 'Avg Headshot %',
      winVal: wins.averageHeadshotPercent,
      lossVal: losses.averageHeadshotPercent,
      decimals: 2,
      suffix: '%',
    },
  ];

  return (
    <section
      aria-labelledby="outcome-impact-heading"
      className="relative overflow-hidden rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.08] dark:bg-[#1E2028]"
    >
      {/* Subtle Valorant corner ticks */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 220"
        preserveAspectRatio="none"
      >
        <path
          d="M14 28 V14 H28"
          stroke="rgba(255,70,85,0.4)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M786 192 V206 H772"
          stroke="rgba(16,185,129,0.4)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      <div className="relative z-10 mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-50 text-rose-600 dark:border-[#FF4655]/30 dark:bg-[#FF4655]/12 dark:text-[#FF4655]">
            <GitCompareArrows className="h-4 w-4" />
          </div>
          <div>
            <h2
              id="outcome-impact-heading"
              className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-50"
            >
              Wins vs Losses Impact
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              How average performance shifts between won and lost matches
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold font-mono-num">
          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
            Wins ({wins.count})
          </span>
          <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-[#FF4655]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#FF4655]" />
            Losses ({losses.count})
          </span>
        </div>
      </div>

      {!hasBoth ? (
        <div className="relative z-10 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-500 dark:border-white/[0.06] dark:bg-[#262934] dark:text-zinc-400">
          {wins.count === 0 && losses.count === 0
            ? 'No Win or Loss matches in the current selection.'
            : `Need both Wins and Losses to compute deltas (currently ${wins.count}W / ${losses.count}L).`}
        </div>
      ) : (
        <div className="relative z-10 grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-5">
          {metrics.map((m) => {
            const delta = m.winVal - m.lossVal;
            const maxVal = Math.max(m.winVal, m.lossVal, 0.01);
            const winPct = Math.min(100, (m.winVal / maxVal) * 100);
            const lossPct = Math.min(100, (m.lossVal / maxVal) * 100);
            const eps = m.decimals === 2 ? 0.005 : 0.05;
            const isWinFavorable = m.lowerIsBetter ? delta < -eps : delta > eps;
            const isLossFavorable = m.lowerIsBetter ? delta > eps : delta < -eps;
            const suffix = m.suffix ?? '';

            return (
              <div
                key={m.label}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/[0.07] dark:bg-[#262934]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                    {m.label}
                  </span>
                  <span
                    className={`font-mono-num text-[11px] font-bold ${
                      isWinFavorable
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : isLossFavorable
                        ? 'text-rose-600 dark:text-[#FF4655]'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    Δ {formatDelta(delta, m.decimals, suffix)}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] font-mono-num">
                      <span className="text-zinc-500 dark:text-zinc-400">Win</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {m.winVal.toFixed(m.decimals)}
                        {suffix}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-[#171920]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                        style={{ width: `${winPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] font-mono-num">
                      <span className="text-zinc-500 dark:text-zinc-400">Loss</span>
                      <span className="font-bold text-rose-600 dark:text-[#FF4655]">
                        {m.lossVal.toFixed(m.decimals)}
                        {suffix}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-[#171920]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#FF4655] to-[#9F2948] transition-all duration-300"
                        style={{ width: `${lossPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

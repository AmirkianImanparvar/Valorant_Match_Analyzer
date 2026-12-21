import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Scale } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { GroupedStats } from '../types/match';
import { MediaAvatar } from './MediaAvatar';

interface CompareViewProps {
  agentStats: GroupedStats[];
  mapStats: GroupedStats[];
  isDark: boolean;
}

type CompareMode = 'agents' | 'maps';

interface MetricRowConfig {
  key: string;
  label: string;
  aVal: number;
  bVal: number;
  format: (v: number) => string;
  deltaFormat: (d: number) => string;
  lowerIsBetter?: boolean;
}

interface CompareTooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
}

function CompareBarTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: CompareTooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs shadow-md dark:border-white/10 dark:bg-[#1A1C20]">
      <p className="font-bold text-zinc-900 dark:text-zinc-50">{label}</p>
      <div className="mt-1.5 space-y-1 font-mono-num">
        {payload.map((entry) => (
          <div
            key={entry.name}
            className="flex items-center justify-between gap-4 text-zinc-700 dark:text-zinc-200"
          >
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-semibold">
              {typeof entry.value === 'number'
                ? label === 'Avg HS %'
                  ? `${entry.value.toFixed(2)}%`
                  : entry.value.toFixed(2)
                : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatSigned(value: number, decimals: number, suffix = ''): string {
  const fixed = Math.abs(value).toFixed(decimals);
  if (Math.abs(value) < 0.005) return `0${decimals > 0 ? `.${'0'.repeat(decimals)}` : ''}${suffix}`;
  return `${value > 0 ? '+' : '-'}${fixed}${suffix}`;
}

export function CompareView({
  agentStats,
  mapStats,
  isDark,
}: CompareViewProps) {
  const [mode, setMode] = useState<CompareMode>('agents');
  const pool = mode === 'agents' ? agentStats : mapStats;

  const [sideAName, setSideAName] = useState<string>('');
  const [sideBName, setSideBName] = useState<string>('');

  useEffect(() => {
    if (pool.length === 0) {
      setSideAName('');
      setSideBName('');
      return;
    }
    const hasA = pool.some((item) => item.name === sideAName);
    const hasB = pool.some((item) => item.name === sideBName);

    const nextA = hasA ? sideAName : pool[0].name;
    let nextB = hasB ? sideBName : pool[1]?.name ?? pool[0].name;

    if (pool.length > 1 && nextA === nextB) {
      const alt = pool.find((item) => item.name !== nextA);
      if (alt) nextB = alt.name;
    }

    if (nextA !== sideAName) setSideAName(nextA);
    if (nextB !== sideBName) setSideBName(nextB);
  }, [pool, sideAName, sideBName]);

  const sideA = useMemo(
    () => pool.find((item) => item.name === sideAName) ?? pool[0],
    [pool, sideAName]
  );
  const sideB = useMemo(
    () => pool.find((item) => item.name === sideBName) ?? pool[1] ?? pool[0],
    [pool, sideBName]
  );

  const handleSwap = () => {
    if (!sideA || !sideB) return;
    setSideAName(sideB.name);
    setSideBName(sideA.name);
  };

  const handleSelectA = (nextName: string) => {
    if (sideB && nextName === sideB.name && sideA) {
      setSideBName(sideA.name);
    }
    setSideAName(nextName);
  };

  const handleSelectB = (nextName: string) => {
    if (sideA && nextName === sideA.name && sideB) {
      setSideAName(sideB.name);
    }
    setSideBName(nextName);
  };

  if (pool.length < 2 || !sideA || !sideB) {
    return (
      <section className="rounded-[28px] border border-zinc-200 bg-white p-8 text-center dark:border-white/[0.06] dark:bg-[#2B2D33]">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-rose-600 dark:bg-[#32363E] dark:text-[#FB7185]">
          <Scale className="h-5 w-5" />
        </div>
        <h2 className="mt-3 text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Not enough {mode} to compare
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Load a dataset with at least two distinct {mode} to view a side-by-side comparison.
        </p>
      </section>
    );
  }

  const rows: MetricRowConfig[] = [
    {
      key: 'winRate',
      label: 'Win Rate',
      aVal: sideA.winRate,
      bVal: sideB.winRate,
      format: (v) => `${v.toFixed(1)}%`,
      deltaFormat: (d) => formatSigned(d, 1, '%'),
    },
    {
      key: 'kdRatio',
      label: 'K/D Ratio',
      aVal: sideA.kdRatio,
      bVal: sideB.kdRatio,
      format: (v) => v.toFixed(2),
      deltaFormat: (d) => formatSigned(d, 2),
    },
    {
      key: 'averageKills',
      label: 'Avg Kills',
      aVal: sideA.averageKills,
      bVal: sideB.averageKills,
      format: (v) => v.toFixed(2),
      deltaFormat: (d) => formatSigned(d, 2),
    },
    {
      key: 'averageDeaths',
      label: 'Avg Deaths',
      aVal: sideA.averageDeaths,
      bVal: sideB.averageDeaths,
      format: (v) => v.toFixed(2),
      deltaFormat: (d) => formatSigned(d, 2),
      lowerIsBetter: true,
    },
    {
      key: 'averageAssists',
      label: 'Avg Assists',
      aVal: sideA.averageAssists,
      bVal: sideB.averageAssists,
      format: (v) => v.toFixed(2),
      deltaFormat: (d) => formatSigned(d, 2),
    },
    {
      key: 'averageHeadshotPercent',
      label: 'Avg HS %',
      aVal: sideA.averageHeadshotPercent,
      bVal: sideB.averageHeadshotPercent,
      format: (v) => `${v.toFixed(2)}%`,
      deltaFormat: (d) => formatSigned(d, 2, '%'),
    },
    {
      key: 'matches',
      label: 'Matches Played',
      aVal: sideA.matches,
      bVal: sideB.matches,
      format: (v) => `${v}`,
      deltaFormat: (d) => formatSigned(d, 0),
    },
  ];

  const groupedBarData = [
    {
      metric: 'Avg Kills',
      [sideA.name]: Number(sideA.averageKills.toFixed(2)),
      [sideB.name]: Number(sideB.averageKills.toFixed(2)),
    },
    {
      metric: 'Avg Deaths',
      [sideA.name]: Number(sideA.averageDeaths.toFixed(2)),
      [sideB.name]: Number(sideB.averageDeaths.toFixed(2)),
    },
    {
      metric: 'Avg Assists',
      [sideA.name]: Number(sideA.averageAssists.toFixed(2)),
      [sideB.name]: Number(sideB.averageAssists.toFixed(2)),
    },
  ];

  const hsBarData = [
    {
      metric: 'Avg HS %',
      [sideA.name]: Number(sideA.averageHeadshotPercent.toFixed(2)),
      [sideB.name]: Number(sideB.averageHeadshotPercent.toFixed(2)),
    },
  ];

  const gridStroke = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(24,26,31,0.08)';
  const tickColor = isDark ? '#9CA3AF' : '#52525B';

  const winRateDelta = sideA.winRate - sideB.winRate;
  const kdDelta = sideA.kdRatio - sideB.kdRatio;

  return (
    <section aria-labelledby="compare-heading" className="space-y-5">
      <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.06] dark:bg-[#2B2D33]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-rose-600 dark:bg-[#32363E] dark:text-[#FB7185]">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="compare-heading"
                className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
              >
                Head-to-Head Comparison
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                Select any two {mode === 'agents' ? 'agents' : 'maps'} to inspect direct stat deltas (A minus B)
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Comparison category"
            className="inline-flex w-fit rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-white/[0.08] dark:bg-[#1E2025]"
          >
            {(['agents', 'maps'] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={mode === option}
                onClick={() => setMode(option)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                  mode === option
                    ? 'bg-[#FB7185] text-[#181115]'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {option === 'agents' ? 'Agents' : 'Maps'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/[0.07] dark:bg-[#23252A]">
            <MediaAvatar
              name={sideA.name}
              kind={mode === 'agents' ? 'agent' : 'map'}
              variant={mode === 'agents' ? 'portrait' : 'icon'}
              sizeClass={mode === 'agents' ? 'h-16 w-14' : 'h-14 w-20'}
              roundedClass="rounded-xl"
            />
            <div className="min-w-0 flex-1">
              <label
                htmlFor="compare-select-a"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-[#FB7185]"
              >
                Side A
              </label>
              <select
                id="compare-select-a"
                value={sideA.name}
                onChange={(e) => handleSelectA(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 outline-none focus:border-[#FB7185] dark:border-white/[0.08] dark:bg-[#1B1C20] dark:text-zinc-100"
              >
                {pool.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({item.wins}W / {item.matches}M)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            title="Swap Side A and Side B"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:bg-zinc-100 dark:border-white/[0.08] dark:bg-[#23252A] dark:text-zinc-200 dark:hover:bg-[#31353D]"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/[0.07] dark:bg-[#23252A]">
            <MediaAvatar
              name={sideB.name}
              kind={mode === 'agents' ? 'agent' : 'map'}
              variant={mode === 'agents' ? 'portrait' : 'icon'}
              sizeClass={mode === 'agents' ? 'h-16 w-14' : 'h-14 w-20'}
              roundedClass="rounded-xl"
            />
            <div className="min-w-0 flex-1">
              <label
                htmlFor="compare-select-b"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-[#38BDF8]"
              >
                Side B
              </label>
              <select
                id="compare-select-b"
                value={sideB.name}
                onChange={(e) => handleSelectB(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900 outline-none focus:border-[#38BDF8] dark:border-white/[0.08] dark:bg-[#1B1C20] dark:text-zinc-100"
              >
                {pool.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({item.wins}W / {item.matches}M)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/[0.06] dark:bg-[#23252A]">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold uppercase tracking-wider">Win Rate</span>
              <span
                className={`font-mono-num font-semibold ${
                  Math.abs(winRateDelta) < 0.05
                    ? 'text-zinc-500 dark:text-zinc-400'
                    : winRateDelta > 0
                    ? 'text-rose-600 dark:text-[#FB7185]'
                    : 'text-sky-600 dark:text-[#38BDF8]'
                }`}
              >
                Δ {formatSigned(winRateDelta, 1, '%')}
              </span>
            </div>
            <div className="mt-2.5 flex items-end justify-between gap-4 font-mono-num">
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{sideA.name}</p>
                <p className="text-2xl font-bold text-rose-600 dark:text-[#FB7185]">
                  {sideA.winRate.toFixed(1)}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{sideB.name}</p>
                <p className="text-2xl font-bold text-sky-600 dark:text-[#38BDF8]">
                  {sideB.winRate.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/[0.06] dark:bg-[#23252A]">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold uppercase tracking-wider">K/D Ratio</span>
              <span
                className={`font-mono-num font-semibold ${
                  Math.abs(kdDelta) < 0.005
                    ? 'text-zinc-500 dark:text-zinc-400'
                    : kdDelta > 0
                    ? 'text-rose-600 dark:text-[#FB7185]'
                    : 'text-sky-600 dark:text-[#38BDF8]'
                }`}
              >
                Δ {formatSigned(kdDelta, 2)}
              </span>
            </div>
            <div className="mt-2.5 flex items-end justify-between gap-4 font-mono-num">
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{sideA.name}</p>
                <p className="text-2xl font-bold text-rose-600 dark:text-[#FB7185]">
                  {sideA.kdRatio.toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{sideB.name}</p>
                <p className="text-2xl font-bold text-sky-600 dark:text-[#38BDF8]">
                  {sideB.kdRatio.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.06] dark:bg-[#2B2D33] xl:col-span-6">
          <div className="mb-4">
            <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Combat Metrics Contrast
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Grouped averages comparing {sideA.name} vs {sideB.name}
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 sm:h-72 sm:grid-cols-12 sm:gap-3">
            <div className="h-64 sm:col-span-8 sm:h-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={groupedBarData}
                  margin={{ top: 12, right: 8, left: -12, bottom: 4 }}
                  barGap={6}
                >
                  <CartesianGrid
                    vertical={false}
                    strokeDasharray="3 4"
                    stroke={gridStroke}
                  />
                  <XAxis
                    dataKey="metric"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }}
                    dy={6}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: tickColor,
                      fontSize: 11,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDark
                        ? 'rgba(255,255,255,0.03)'
                        : 'rgba(0,0,0,0.03)',
                      radius: 8,
                    }}
                    content={<CompareBarTooltip />}
                  />
                  <Legend
                    wrapperStyle={{
                      fontSize: '12px',
                      paddingTop: '12px',
                    }}
                  />
                  <Bar
                    dataKey={sideA.name}
                    fill="#FB7185"
                    radius={[8, 8, 4, 4]}
                    maxBarSize={32}
                  />
                  <Bar
                    dataKey={sideB.name}
                    fill="#38BDF8"
                    radius={[8, 8, 4, 4]}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="h-52 border-t border-zinc-200/70 pt-3 dark:border-white/[0.06] sm:col-span-4 sm:h-full sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={hsBarData}
                  margin={{ top: 12, right: 8, left: -10, bottom: 32 }}
                  barGap={8}
                >
                  <CartesianGrid
                    vertical={false}
                    strokeDasharray="3 4"
                    stroke={gridStroke}
                  />
                  <XAxis
                    dataKey="metric"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }}
                    dy={6}
                  />
                  <YAxis
                    domain={[0, 100]}
                    unit="%"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: tickColor,
                      fontSize: 10,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDark
                        ? 'rgba(255,255,255,0.03)'
                        : 'rgba(0,0,0,0.03)',
                      radius: 8,
                    }}
                    content={<CompareBarTooltip />}
                  />
                  <Bar
                    dataKey={sideA.name}
                    fill="#FB7185"
                    radius={[8, 8, 4, 4]}
                    maxBarSize={32}
                  />
                  <Bar
                    dataKey={sideB.name}
                    fill="#38BDF8"
                    radius={[8, 8, 4, 4]}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.06] dark:bg-[#2B2D33] xl:col-span-6">
          <div className="mb-4">
            <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Stat-by-Stat Deltas
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Delta shows Side A minus Side B (lower Avg Deaths is better)
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
                  <th className="py-2.5 pr-3">Metric</th>
                  <th className="px-3 py-2.5 text-right text-rose-600 dark:text-[#FB7185]">
                    {sideA.name}
                  </th>
                  <th className="px-3 py-2.5 text-right text-sky-600 dark:text-[#38BDF8]">
                    {sideB.name}
                  </th>
                  <th className="px-3 py-2.5 text-right">Delta (A−B)</th>
                  <th className="py-2.5 pl-3 text-right">Lead</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
                {rows.map((row) => {
                  const delta = row.aVal - row.bVal;
                  const eps = row.key === 'winRate' ? 0.05 : 0.005;
                  const isTie = Math.abs(delta) < eps;
                  const aLeads = row.lowerIsBetter ? delta < -eps : delta > eps;
                  const isMatchesRow = row.key === 'matches';

                  return (
                    <tr
                      key={row.key}
                      className="transition-colors hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                    >
                      <td className="py-3 pr-3 font-medium text-zinc-800 dark:text-zinc-200">
                        {row.label}
                      </td>
                      <td
                        className={`px-3 py-3 text-right font-mono-num ${
                          !isTie && !isMatchesRow && aLeads
                            ? 'font-bold text-rose-600 dark:text-[#FB7185]'
                            : 'text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        {row.format(row.aVal)}
                      </td>
                      <td
                        className={`px-3 py-3 text-right font-mono-num ${
                          !isTie && !isMatchesRow && !aLeads
                            ? 'font-bold text-sky-600 dark:text-[#38BDF8]'
                            : 'text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
                        {row.format(row.bVal)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono-num text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                        {row.deltaFormat(delta)}
                      </td>
                      <td className="py-3 pl-3 text-right text-xs font-semibold">
                        {isTie || isMatchesRow ? (
                          <span className="text-zinc-400 dark:text-zinc-500">
                            {isMatchesRow ? '—' : 'Tie'}
                          </span>
                        ) : aLeads ? (
                          <span className="text-rose-600 dark:text-[#FB7185]">
                            {sideA.name}
                          </span>
                        ) : (
                          <span className="text-sky-600 dark:text-[#38BDF8]">
                            {sideB.name}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

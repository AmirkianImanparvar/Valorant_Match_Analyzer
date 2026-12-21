import { useId, useMemo, useRef, useState } from 'react';
import { BarChart2, Download, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { GroupedStats, MatchRecord } from '../types/match';

interface ChartsSectionProps {
  matches: MatchRecord[];
  agentStats: GroupedStats[];
  mapStats: GroupedStats[];
  isDark: boolean;
  mode?: 'all' | 'breakdown' | 'trends';
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  heroStat?: string;
  heroCaption?: string;
  icon?: 'bar' | 'trend';
  fileName: string;
  isDark: boolean;
  children: React.ReactNode;
}

function downloadSvgAsPng(
  container: HTMLDivElement | null,
  fileName: string,
  isDark: boolean
) {
  if (!container) return;
  const svg = container.querySelector('svg.recharts-surface');
  if (!svg) return;

  const rect = svg.getBoundingClientRect();
  const width = Math.max(rect.width, 1);
  const height = Math.max(rect.height, 1);
  const scale = Math.min(Math.max(2, 1280 / width), 4);

  const clonedSvg = svg.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clonedSvg.setAttribute('width', String(width));
  clonedSvg.setAttribute('height', String(height));
  if (!clonedSvg.getAttribute('viewBox')) {
    clonedSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  }

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clonedSvg);
  const svgBlob = new Blob([svgString], {
    type: 'image/svg+xml;charset=utf-8',
  });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();

  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = isDark ? '#272A30' : '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = fileName;
      link.click();
    }
    URL.revokeObjectURL(url);
  };

  img.onerror = () => {
    URL.revokeObjectURL(url);
  };

  img.src = url;
}

function ChartCard({
  title,
  subtitle,
  heroStat,
  heroCaption,
  icon = 'bar',
  fileName,
  isDark,
  children,
}: ChartCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/[0.08] dark:bg-[#1E2028]">
      {/* Subtle Valorant corner framing ticks */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 260"
        preserveAspectRatio="none"
      >
        <path
          d="M14 28 V14 H28"
          stroke={isDark ? 'rgba(255,70,85,0.4)' : 'rgba(225,29,72,0.28)'}
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M386 232 V246 H372"
          stroke={isDark ? 'rgba(255,70,85,0.4)' : 'rgba(225,29,72,0.28)'}
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      <div className="relative z-10 mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-50 text-rose-600 dark:border-[#FF4655]/30 dark:bg-[#FF4655]/12 dark:text-[#FF4655]">
            {icon === 'trend' ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <BarChart2 className="h-4 w-4" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-50">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => downloadSvgAsPng(containerRef.current, fileName, isDark)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-rose-300 hover:bg-rose-50 dark:border-white/[0.1] dark:bg-[#272A34] dark:text-zinc-200 dark:hover:border-[#FF4655]/40 dark:hover:bg-[#323642]"
          title={`Download ${fileName}`}
        >
          <Download className="h-3.5 w-3.5" />
          PNG
        </button>
      </div>

      {heroStat && (
        <div className="mb-3 flex items-baseline gap-2.5">
          <span className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white font-mono-num">
            {heroStat}
          </span>
          {heroCaption && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {heroCaption}
            </span>
          )}
        </div>
      )}

      <div ref={containerRef} className="h-64 w-full">
        {children}
      </div>
    </div>
  );
}

interface BarDatum {
  name: string;
  value: number;
  matches: number;
  wins: number;
  kdRatio: number;
  hsPercent: number;
  isPeak: boolean;
  displayLabel: string;
}

interface PeakCalloutProps {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  value?: number | string;
  index?: number;
  data: BarDatum[];
}

function PeakCalloutLabel({
  x = 0,
  y = 0,
  width = 0,
  index = 0,
  data,
}: PeakCalloutProps) {
  const item = data[index];
  if (!item || !item.isPeak || item.value <= 0) return null;

  const numX = Number(x);
  const numY = Number(y);
  const numW = Number(width);
  const cx = numX + numW / 2;
  const pillW = Math.max(item.displayLabel.length * 7 + 16, 48);
  const pillH = 22;
  const pillY = Math.max(numY - pillH - 9, 2);

  return (
    <g pointerEvents="none">
      <rect
        x={cx - pillW / 2}
        y={pillY}
        width={pillW}
        height={pillH}
        rx={6}
        fill="#FF4655"
      />
      <polygon
        points={`${cx - 4},${pillY + pillH} ${cx + 4},${pillY + pillH} ${cx},${pillY + pillH + 5}`}
        fill="#FF4655"
      />
      <text
        x={cx}
        y={pillY + pillH / 2 + 4}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize={11}
        fontWeight={700}
        fontFamily="JetBrains Mono, monospace"
      >
        {item.displayLabel}
      </text>
    </g>
  );
}

interface BarTooltipPayload {
  payload?: BarDatum;
}

function CustomBarTooltip({
  active,
  payload,
  metricLabel,
  suffix,
}: {
  active?: boolean;
  payload?: BarTooltipPayload[];
  metricLabel: string;
  suffix: string;
}) {
  if (!active || !payload?.length || !payload[0].payload) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs shadow-md dark:border-white/10 dark:bg-[#1A1C20]">
      <p className="font-bold text-zinc-900 dark:text-zinc-50">{item.name}</p>
      <div className="mt-1.5 space-y-1 text-zinc-600 dark:text-zinc-300 font-mono-num">
        <div className="flex items-center justify-between gap-4">
          <span>{metricLabel}:</span>
          <span className="font-semibold text-rose-600 dark:text-[#FB7185]">
            {item.value.toFixed(2)}
            {suffix}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>Record:</span>
          <span>
            {item.wins}W / {item.matches}M
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>K/D Ratio:</span>
          <span>{item.kdRatio.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>Avg HS:</span>
          <span>{item.hsPercent.toFixed(2)}%</span>
        </div>
      </div>
    </div>
  );
}

interface TrendTooltipPayload {
  payload?: MatchRecord;
}

function CustomTrendTooltip({
  active,
  payload,
  metric,
}: {
  active?: boolean;
  payload?: TrendTooltipPayload[];
  metric: 'kills' | 'headshot_percent';
}) {
  if (!active || !payload?.length || !payload[0].payload) return null;
  const match = payload[0].payload;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs shadow-md dark:border-white/10 dark:bg-[#1A1C20]">
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-zinc-900 dark:text-zinc-50 font-mono-num">
          {match.date}
        </span>
        <span
          className={`font-semibold ${
            match.result === 'Win'
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {match.result}
        </span>
      </div>
      <p className="mt-0.5 text-zinc-500 dark:text-zinc-400">
        {match.agent} · {match.map}
      </p>
      <p className="mt-1.5 font-bold text-rose-600 dark:text-[#FB7185] font-mono-num">
        {metric === 'kills'
          ? `${match.kills} Kills (${match.deaths}D / ${match.assists}A)`
          : `${match.headshot_percent}% Headshot`}
      </p>
    </div>
  );
}

function HighlightedBarChart({
  data,
  metricLabel,
  suffix,
  yDomain,
  isDark,
}: {
  data: BarDatum[];
  metricLabel: string;
  suffix: string;
  yDomain?: [number, number];
  isDark: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const patternId = `stripe-coral-${uid}`;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const gridStroke = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(24,26,31,0.08)';
  const tickColor = isDark ? '#9CA3AF' : '#52525B';
  const mutedBar = isDark ? '#3D4047' : '#D4D6DD';
  const mutedHover = isDark ? '#50545E' : '#B8BCC7';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 34, right: 12, left: -12, bottom: 4 }}
        barCategoryGap="24%"
      >
        <defs>
          <pattern
            id={patternId}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(42)"
          >
            <rect width="10" height="10" fill="#FF4655" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="10"
              stroke="#6D1D3B"
              strokeWidth="4"
            />
          </pattern>
        </defs>
        <CartesianGrid
          vertical={false}
          strokeDasharray="3 4"
          stroke={gridStroke}
        />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }}
          dy={6}
        />
        <YAxis
          domain={yDomain}
          axisLine={false}
          tickLine={false}
          tick={{
            fill: tickColor,
            fontSize: 11,
            fontFamily: 'JetBrains Mono, monospace',
          }}
          unit={suffix}
        />
        <Tooltip
          cursor={{
            fill: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
            radius: 10,
          }}
          content={
            <CustomBarTooltip metricLabel={metricLabel} suffix={suffix} />
          }
        />
        <Bar
          dataKey="value"
          radius={[10, 10, 6, 6]}
          maxBarSize={44}
          onMouseEnter={(_, idx) => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {data.map((entry, idx) => {
            const isHighlighted = entry.isPeak || hoveredIndex === idx;
            return (
              <Cell
                key={entry.name}
                fill={
                  entry.isPeak
                    ? `url(#${patternId})`
                    : isHighlighted
                    ? mutedHover
                    : mutedBar
                }
                stroke={
                  hoveredIndex === idx && !entry.isPeak
                    ? '#FF4655'
                    : 'transparent'
                }
                strokeWidth={hoveredIndex === idx && !entry.isPeak ? 1.5 : 0}
              />
            );
          })}
          <LabelList
            dataKey="value"
            content={(props) => (
              <PeakCalloutLabel
                x={props.x}
                y={props.y}
                width={props.width}
                index={props.index}
                data={data}
              />
            )}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function buildBarData(
  stats: GroupedStats[],
  selector: (item: GroupedStats) => number,
  suffix: string,
  decimals = 0
): { items: BarDatum[]; topSummary: string } {
  const values = stats.map(selector);
  const maxVal = values.length > 0 ? Math.max(...values) : 0;

  const items: BarDatum[] = stats.map((item) => {
    const raw = selector(item);
    const rounded = Number(raw.toFixed(2));
    const isPeak = maxVal > 0 && Math.abs(raw - maxVal) < 0.0001;
    const displayLabel =
      decimals > 0
        ? `${raw.toFixed(decimals)}${suffix}`
        : `${Math.round(raw)}${suffix}`;

    return {
      name: item.name,
      value: rounded,
      matches: item.matches,
      wins: item.wins,
      kdRatio: item.kdRatio,
      hsPercent: item.averageHeadshotPercent,
      isPeak,
      displayLabel,
    };
  });

  const peaks = items.filter((i) => i.isPeak);
  const topSummary =
    peaks.length > 0
      ? `Peak: ${peaks.map((p) => p.name).join(', ')} (${peaks[0].displayLabel})`
      : 'No data';

  return { items, topSummary };
}

export function ChartsSection({
  matches,
  agentStats,
  mapStats,
  isDark,
  mode = 'all',
}: ChartsSectionProps) {
  const uid = useId().replace(/:/g, '');
  const killsGradId = `kills-area-${uid}`;
  const hsGradId = `hs-area-${uid}`;

  const sortedMatches = useMemo(
    () => [...matches].sort((a, b) => a.date.localeCompare(b.date)),
    [matches]
  );

  const agentWinData = buildBarData(agentStats, (s) => s.winRate, '%', 0);
  const mapWinData = buildBarData(mapStats, (s) => s.winRate, '%', 0);
  const mapKdData = buildBarData(mapStats, (s) => s.kdRatio, '', 2);

  const avgKills =
    matches.length > 0
      ? matches.reduce((sum, m) => sum + m.kills, 0) / matches.length
      : 0;
  const avgHs =
    matches.length > 0
      ? matches.reduce((sum, m) => sum + m.headshot_percent, 0) / matches.length
      : 0;

  const gridStroke = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(24,26,31,0.08)';
  const tickColor = isDark ? '#9CA3AF' : '#52525B';

  const showBreakdown = mode === 'all' || mode === 'breakdown';
  const showTrends = mode === 'all' || mode === 'trends';

  return (
    <section aria-labelledby="charts-heading" className="space-y-5">
      <h2 id="charts-heading" className="sr-only">
        Performance Charts
      </h2>

      {showBreakdown && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ChartCard
            title="Win Rate by Agent"
            subtitle={agentWinData.topSummary}
            fileName="agent_win_rate.png"
            isDark={isDark}
          >
            <HighlightedBarChart
              data={agentWinData.items}
              metricLabel="Win Rate"
              suffix="%"
              yDomain={[0, 100]}
              isDark={isDark}
            />
          </ChartCard>

          <ChartCard
            title="Win Rate by Map"
            subtitle={mapWinData.topSummary}
            fileName="map_win_rate.png"
            isDark={isDark}
          >
            <HighlightedBarChart
              data={mapWinData.items}
              metricLabel="Win Rate"
              suffix="%"
              yDomain={[0, 100]}
              isDark={isDark}
            />
          </ChartCard>
        </div>
      )}

      {showTrends && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ChartCard
            title="Kills Per Match"
            subtitle="Match-by-match elimination progression"
            heroStat={avgKills.toFixed(2)}
            heroCaption="Average Kills per Match"
            icon="trend"
            fileName="kills_per_match.png"
            isDark={isDark}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={sortedMatches}
                margin={{ top: 10, right: 14, left: -16, bottom: 18 }}
              >
                <defs>
                  <linearGradient id={killsGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4655" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="#521426" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 4"
                  stroke={gridStroke}
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: tickColor, fontSize: 10 }}
                  angle={-30}
                  textAnchor="end"
                  height={46}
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
                <Tooltip content={<CustomTrendTooltip metric="kills" />} />
                <Area
                  type="monotone"
                  dataKey="kills"
                  stroke="#FF4655"
                  strokeWidth={2.5}
                  fill={`url(#${killsGradId})`}
                  dot={{
                    r: 3.2,
                    fill: isDark ? '#1E2028' : '#FFFFFF',
                    stroke: '#FF4655',
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 6,
                    fill: '#FF4655',
                    stroke: '#FFFFFF',
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Headshot Percentage Per Match"
            subtitle="Accuracy trend across recorded dates"
            heroStat={`${avgHs.toFixed(2)}%`}
            heroCaption="Average Headshot Rate"
            icon="trend"
            fileName="headshot_percent_per_match.png"
            isDark={isDark}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={sortedMatches}
                margin={{ top: 10, right: 14, left: -16, bottom: 18 }}
              >
                <defs>
                  <linearGradient id={hsGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 4"
                  stroke={gridStroke}
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: tickColor, fontSize: 10 }}
                  angle={-30}
                  textAnchor="end"
                  height={46}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: tickColor,
                    fontSize: 11,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  unit="%"
                />
                <Tooltip
                  content={<CustomTrendTooltip metric="headshot_percent" />}
                />
                <Area
                  type="monotone"
                  dataKey="headshot_percent"
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  fill={`url(#${hsGradId})`}
                  dot={{
                    r: 3,
                    fill: isDark ? '#272A30' : '#FFFFFF',
                    stroke: '#38BDF8',
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 5.5,
                    fill: '#38BDF8',
                    stroke: '#181A1F',
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}

      {showBreakdown && (
        <ChartCard
          title="K/D Ratio by Map"
          subtitle={mapKdData.topSummary}
          fileName="map_kd_ratio.png"
          isDark={isDark}
        >
          <HighlightedBarChart
            data={mapKdData.items}
            metricLabel="K/D Ratio"
            suffix=""
            isDark={isDark}
          />
        </ChartCard>
      )}
    </section>
  );
}

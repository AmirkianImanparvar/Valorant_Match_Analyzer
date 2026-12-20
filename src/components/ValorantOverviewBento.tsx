import { useEffect, useId, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Crosshair,
  Filter,
  HeartCrack,
  Maximize2,
  ShieldPlus,
  Swords,
  Target,
  Trophy,
} from 'lucide-react';
import type { GroupedStats, MatchRecord } from '../types/match';
import {
  getAgentTheme,
  getAgentVisual,
  getMapImage,
  type AgentHeroTheme,
} from '../utils/assets';
import { AgentGeometricArt } from './AgentGeometricArt';
import { MediaAvatar } from './MediaAvatar';

interface ValorantOverviewBentoProps {
  matches: MatchRecord[];
  agentStats: GroupedStats[];
  mapStats: GroupedStats[];
  activeFilter: string;
  onSelectFilter: (value: string) => void;
  onInspectAgent: (agent: GroupedStats) => void;
  onOpenHistory: () => void;
  onActiveAgentChange?: (agentName: string) => void;
}

function AgentHeroBackdrop({ theme }: { theme: AgentHeroTheme }) {
  const uid = useId().replace(/:/g, '');
  const kjGridId = `kj-grid-${uid}`;
  const { motif } = theme;
  if (motif === 'extended') {
    return (
      <AgentGeometricArt
        motif={theme.geometricMotif}
        accentHex={theme.accentHex}
        secondaryHex={theme.secondaryHex}
      />
    );
  }
  if (motif === 'jett') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 320"
        preserveAspectRatio="none"
      >
        {/* Sweeping wind slipstreams & angled kunai chevrons */}
        <path
          d="M-20 260 C 180 200, 390 120, 820 40"
          stroke="rgba(186,230,253,0.22)"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M-20 295 C 210 235, 420 155, 820 75"
          stroke="rgba(125,211,252,0.14)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M120 330 C 310 210, 500 130, 760 -10"
          stroke="rgba(224,242,254,0.16)"
          strokeWidth="2"
          fill="none"
        />
        <polygon
          points="460,0 590,0 440,320 310,320"
          fill="rgba(125,211,252,0.06)"
        />
        <polygon
          points="610,0 800,0 800,320 500,320"
          fill="rgba(7,16,28,0.28)"
        />
        <path
          d="M520 55 L560 40 L535 72 Z"
          fill="rgba(224,242,254,0.25)"
        />
        <path
          d="M470 115 L520 96 L488 134 Z"
          fill="rgba(125,211,252,0.2)"
        />
        <path
          d="M24 24 H62 M24 24 V62"
          stroke="rgba(186,230,253,0.45)"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    );
  }

  if (motif === 'sova') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 320"
        preserveAspectRatio="none"
      >
        {/* Tactical sonar radar rings & recon trajectory */}
        <circle
          cx="620"
          cy="160"
          r="95"
          fill="none"
          stroke="rgba(147,197,253,0.2)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle
          cx="620"
          cy="160"
          r="155"
          fill="none"
          stroke="rgba(96,165,250,0.14)"
          strokeWidth="1.5"
        />
        <circle
          cx="620"
          cy="160"
          r="220"
          fill="none"
          stroke="rgba(191,219,254,0.08)"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="265"
          x2="800"
          y2="45"
          stroke="rgba(147,197,253,0.16)"
          strokeWidth="1.2"
          strokeDasharray="8 5"
        />
        <line
          x1="620"
          y1="0"
          x2="620"
          y2="320"
          stroke="rgba(147,197,253,0.12)"
          strokeWidth="1"
        />
        <line
          x1="410"
          y1="160"
          x2="800"
          y2="160"
          stroke="rgba(147,197,253,0.12)"
          strokeWidth="1"
        />
        <path
          d="M24 24 H64 M24 24 V64 M776 296 H736 M776 296 V256"
          stroke="rgba(147,197,253,0.45)"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    );
  }

  if (motif === 'reyna') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 320"
        preserveAspectRatio="none"
      >
        {/* Sharp crystalline diamond shards & soul-orb rings */}
        <polygon
          points="560,20 710,160 560,300 410,160"
          fill="rgba(240,171,252,0.06)"
          stroke="rgba(245,208,254,0.2)"
          strokeWidth="1.5"
        />
        <polygon
          points="560,65 655,160 560,255 465,160"
          fill="none"
          stroke="rgba(251,113,133,0.22)"
          strokeWidth="1.2"
        />
        <polygon
          points="330,0 410,0 240,320 160,320"
          fill="rgba(240,171,252,0.05)"
        />
        <polygon
          points="660,0 800,0 800,320 570,320"
          fill="rgba(20,6,26,0.34)"
        />
        <path
          d="M24 24 L54 24 L24 54 Z"
          fill="rgba(240,171,252,0.35)"
        />
        <path
          d="M776 296 L746 296 L776 266 Z"
          fill="rgba(251,113,133,0.35)"
        />
      </svg>
    );
  }

  if (motif === 'killjoy') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 320"
        preserveAspectRatio="none"
      >
        {/* Technical blueprint grid & hexagonal engineering brackets */}
        <defs>
          <pattern
            id={kjGridId}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="rgba(253,224,71,0.09)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="800" height="320" fill={`url(#${kjGridId})`} />
        <polygon
          points="590,42 662,84 662,168 590,210 518,168 518,84"
          fill="rgba(253,224,71,0.06)"
          stroke="rgba(253,224,71,0.28)"
          strokeWidth="1.5"
        />
        <polygon
          points="690,152 746,184 746,248 690,280 634,248 634,184"
          fill="none"
          stroke="rgba(250,204,21,0.18)"
          strokeWidth="1.2"
        />
        <polyline
          points="180,320 260,240 430,240 470,200"
          fill="none"
          stroke="rgba(253,224,71,0.22)"
          strokeWidth="1.5"
        />
        <circle cx="470" cy="200" r="4" fill="rgba(253,224,71,0.45)" />
        <path
          d="M24 24 H64 M24 24 V64 M776 296 H736 M776 296 V256"
          stroke="rgba(253,224,71,0.55)"
          strokeWidth="2.5"
          fill="none"
        />
      </svg>
    );
  }

  if (motif === 'omen') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 800 320"
        preserveAspectRatio="none"
      >
        {/* Layered spectral veil bands & subtle three-slit visor mark */}
        <rect x="440" y="0" width="22" height="320" fill="rgba(165,180,252,0.06)" />
        <rect x="478" y="0" width="12" height="320" fill="rgba(129,140,248,0.05)" />
        <rect x="520" y="0" width="44" height="320" fill="rgba(165,180,252,0.04)" />
        <rect x="610" y="0" width="190" height="320" fill="rgba(8,9,18,0.34)" />
        <path
          d="M0 190 Q 220 140, 440 210 T 800 175"
          fill="none"
          stroke="rgba(165,180,252,0.18)"
          strokeWidth="2"
        />
        <path
          d="M0 235 Q 250 185, 500 250 T 800 220"
          fill="none"
          stroke="rgba(129,140,248,0.12)"
          strokeWidth="1.5"
        />
        {/* Subtle spectral triple-line mark */}
        <path
          d="M52 52 L88 64 M98 64 L134 52 M81 42 L105 42"
          stroke="rgba(165,180,252,0.34)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
      viewBox="0 0 800 320"
      preserveAspectRatio="none"
    >
      <line x1="0" y1="60" x2="800" y2="260" stroke="#FFFFFF" strokeWidth="1" />
      <line x1="180" y1="0" x2="430" y2="320" stroke="#FFFFFF" strokeWidth="1" />
      <polygon
        points="520,0 800,0 800,320 620,320"
        fill="rgba(16, 12, 24, 0.35)"
      />
      <path
        d="M24 24 H64 M24 24 V64 M776 296 H736 M776 296 V256"
        stroke="#FFE4E6"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export function ValorantOverviewBento({
  matches,
  agentStats,
  mapStats,
  activeFilter,
  onSelectFilter,
  onInspectAgent,
  onOpenHistory,
  onActiveAgentChange,
}: ValorantOverviewBentoProps) {
  const rankedAgents = useMemo(() => {
    return [...agentStats].sort((a, b) => {
      if (Math.abs(b.winRate - a.winRate) > 0.001) return b.winRate - a.winRate;
      if (Math.abs(b.kdRatio - a.kdRatio) > 0.001) return b.kdRatio - a.kdRatio;
      return b.averageKills - a.averageKills;
    });
  }, [agentStats]);

  const rankedMaps = useMemo(() => {
    return [...mapStats].sort((a, b) => {
      if (Math.abs(b.winRate - a.winRate) > 0.001) return b.winRate - a.winRate;
      if (Math.abs(b.kdRatio - a.kdRatio) > 0.001) return b.kdRatio - a.kdRatio;
      return b.matches - a.matches;
    });
  }, [mapStats]);

  const recentMatches = useMemo(() => {
    return [...matches].sort((a, b) => b.date.localeCompare(a.date));
  }, [matches]);

  const [selectedAgentName, setSelectedAgentName] = useState<string>('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    if (rankedAgents.length === 0) {
      setSelectedAgentName('');
      return;
    }
    const stillExists = rankedAgents.some((a) => a.name === selectedAgentName);
    if (!stillExists) {
      setSelectedAgentName(rankedAgents[0].name);
    }
  }, [rankedAgents, selectedAgentName]);

  const selectedAgent =
    rankedAgents.find((a) => a.name === selectedAgentName) ?? rankedAgents[0];

  useEffect(() => {
    setHeroImgFailed(false);
    if (selectedAgent?.name) {
      onActiveAgentChange?.(selectedAgent.name);
    }
  }, [selectedAgent?.name, onActiveAgentChange]);

  const selectedAgentBestMatch = useMemo(() => {
    if (!selectedAgent) return null;
    const own = matches.filter(
      (m) => m.agent.toLowerCase() === selectedAgent.name.toLowerCase()
    );
    if (own.length === 0) return null;
    return own.reduce((best, cur) => (cur.kills > best.kills ? cur : best));
  }, [matches, selectedAgent]);

  if (!selectedAgent) return null;

  const selectedMeta = getAgentVisual(selectedAgent.name);
  const theme = getAgentTheme(selectedAgent.name);
  const isTopAgent = rankedAgents[0]?.name === selectedAgent.name;
  const isSelectedAgentFiltered =
    activeFilter.trim().toLowerCase() === selectedAgent.name.toLowerCase();

  const handleAgentCardClick = (agent: GroupedStats) => {
    if (agent.name === selectedAgent.name) {
      onInspectAgent(agent);
    } else {
      setSelectedAgentName(agent.name);
    }
  };

  const heroStatTiles = [
    {
      label: 'Win Rate',
      value: `${selectedAgent.winRate.toFixed(0)}%`,
      icon: Trophy,
      color: theme.accentHex,
    },
    {
      label: 'K/D Ratio',
      value: selectedAgent.kdRatio.toFixed(2),
      icon: Crosshair,
      color: '#FFFFFF',
    },
    {
      label: 'Avg Kills',
      value: selectedAgent.averageKills.toFixed(1),
      icon: Swords,
      color: '#FFFFFF',
    },
    {
      label: 'Avg Deaths',
      value: selectedAgent.averageDeaths.toFixed(1),
      icon: HeartCrack,
      color: 'rgba(255,255,255,0.9)',
    },
    {
      label: 'Avg Assists',
      value: selectedAgent.averageAssists.toFixed(1),
      icon: ShieldPlus,
      color: 'rgba(255,255,255,0.9)',
    },
    {
      label: 'Headshot %',
      value: `${selectedAgent.averageHeadshotPercent.toFixed(1)}%`,
      icon: Target,
      color: theme.secondaryHex,
    },
  ];

  return (
    <section
      aria-label="Valorant Agent and Map Overview"
      className="grid grid-cols-1 items-stretch gap-5 overflow-visible xl:grid-cols-12"
    >
      {/* Left 8 Columns: Agent-Themed Hero Banner + Agents Gallery + Pop-Out Top Maps */}
      <div className="flex flex-col gap-6 overflow-visible xl:col-span-8">
        {/* Unique Per-Agent Hero Header */}
        <div className="relative overflow-visible pt-4 sm:pt-6">
          <div
            className="relative flex min-h-[296px] flex-col justify-between overflow-hidden rounded-[30px] border text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.68)] transition-all duration-200 sm:flex-row"
            style={{
              background: theme.gradient,
              borderColor: theme.borderColor,
            }}
          >
            {/* Unique Hand-Crafted SVG Graphic Motif for each Agent */}
            <AgentHeroBackdrop theme={theme} />

            {/* Left Column: Name, Role, Icon Stats Matrix & CTAs */}
            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/80">
                  <span
                    className="font-bold uppercase tracking-[0.16em]"
                    style={{ color: theme.kickerColor }}
                  >
                    {isTopAgent ? 'Top Agent' : 'Selected Agent'}
                  </span>
                  {selectedMeta && (
                    <>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span>{selectedMeta.role}</span>
                    </>
                  )}
                  <span aria-hidden="true" className="opacity-45">
                    ·
                  </span>
                  <span className="font-mono-num">
                    {selectedAgent.wins}W /{' '}
                    {selectedAgent.matches - selectedAgent.wins}L (
                    {selectedAgent.matches}M)
                  </span>
                </div>

                <h2 className="mt-1.5 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                  {selectedAgent.name}
                </h2>

                {selectedAgentBestMatch && (
                  <p className="mt-1.5 text-xs text-white/80 font-mono-num">
                    Peak Game: {selectedAgentBestMatch.kills} /{' '}
                    {selectedAgentBestMatch.deaths} /{' '}
                    {selectedAgentBestMatch.assists} on{' '}
                    {selectedAgentBestMatch.map} ·{' '}
                    {selectedAgentBestMatch.headshot_percent}% HS
                  </p>
                )}
              </div>

              {/* Crafted Icon-over-Metric Grid */}
              <div className="mt-6 grid grid-cols-3 gap-x-4 gap-y-3.5 sm:max-w-lg sm:grid-cols-6 sm:gap-x-3">
                {heroStatTiles.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <div key={tile.label} className="min-w-0">
                      <div
                        className="flex items-center gap-1.5"
                        style={{ color: theme.kickerColor }}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                      </div>
                      <p className="mt-1 truncate text-[11px] text-white/70">
                        {tile.label}
                      </p>
                      <p
                        className="text-base font-bold leading-tight font-mono-num sm:text-[17px]"
                        style={{ color: tile.color }}
                      >
                        {tile.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Controls harmonized to each Agent's palette */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={() => onInspectAgent(selectedAgent)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition whitespace-nowrap ${theme.ctaBgClass} ${theme.ctaTextClass}`}
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Full Portrait & Stats
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectFilter(
                      isSelectedAgentFiltered ? '' : selectedAgent.name
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/25 bg-black/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-black/40 whitespace-nowrap"
                >
                  <Filter className="h-3.5 w-3.5" />
                  {isSelectedAgentFiltered
                    ? 'Clear Filter'
                    : `Filter ${selectedAgent.name}`}
                </button>
              </div>
            </div>

            {/* Right Column: Bold Real Win Ratio Anchor */}
            <div className="relative flex h-64 w-full shrink-0 items-end justify-center sm:h-auto sm:w-64 md:w-[300px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-6 z-0 flex select-none flex-col leading-none font-mono-num sm:left-0 sm:top-7"
              >
                <span
                  className="text-[64px] font-extrabold tracking-tighter sm:text-[74px]"
                  style={{ color: theme.winRatioColor }}
                >
                  {selectedAgent.winRate.toFixed(0)}
                  <span className="text-[36px] sm:text-[42px]">%</span>
                </span>
                <span
                  className="mt-1 pl-1 text-xs font-bold uppercase tracking-[0.22em]"
                  style={{ color: theme.kickerColor, opacity: 0.65 }}
                >
                  Win Ratio
                </span>
              </div>
            </div>
          </div>

          {/* Official Agent Portrait breaking above top frame */}
          <button
            type="button"
            onClick={() => onInspectAgent(selectedAgent)}
            title={`Open full portrait for ${selectedAgent.name}`}
            className="group absolute bottom-0 right-2 z-20 flex h-[280px] w-[240px] items-end justify-center overflow-visible sm:right-3 sm:h-[346px] sm:w-[290px]"
          >
            {selectedMeta && !heroImgFailed ? (
              <img
                key={selectedAgent.name}
                src={selectedMeta.portrait}
                alt={`${selectedAgent.name} official portrait`}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.68)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.04]"
              />
            ) : (
              <span className="pb-12 text-6xl font-bold text-white/20">
                {selectedAgent.name.slice(0, 1)}
              </span>
            )}
          </button>
        </div>

        {/* Agents Interactive Portrait Gallery */}
        <div className="overflow-visible">
          <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
            <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Agents
            </h3>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Tap to switch agent theme · Tap active again for full portrait
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {rankedAgents.map((agent) => {
              const meta = getAgentVisual(agent.name);
              const cardTheme = getAgentTheme(agent.name);
              const active = agent.name === selectedAgent.name;
              return (
                <button
                  key={agent.name}
                  type="button"
                  onClick={() => handleAgentCardClick(agent)}
                  aria-pressed={active}
                  className={`group relative flex h-44 flex-col justify-end overflow-hidden rounded-[22px] border text-left text-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    active
                      ? 'z-10 -translate-y-1 shadow-[0_14px_28px_-10px_rgba(0,0,0,0.65)]'
                      : 'border-zinc-200 bg-[#1B1D23] hover:-translate-y-1 hover:border-zinc-400 dark:border-white/[0.07] dark:hover:border-white/25'
                  }`}
                  style={{
                    borderColor: active ? cardTheme.accentHex : undefined,
                    background: active
                      ? cardTheme.gradient
                      : meta
                      ? `radial-gradient(circle at 50% 25%, ${meta.accentHex}2C 0%, rgba(27,29,35,0) 70%), #1B1D23`
                      : '#1B1D23',
                  }}
                >
                  {meta ? (
                    <img
                      src={meta.portrait}
                      alt={`${agent.name} portrait`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-x-0 top-1 mx-auto h-36 w-full object-contain object-top transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                    />
                  ) : (
                    <>
                      <AgentGeometricArt
                        motif={cardTheme.geometricMotif}
                        accentHex={cardTheme.accentHex}
                        secondaryHex={cardTheme.secondaryHex}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-5 text-center text-4xl font-extrabold uppercase tracking-tighter text-white/15"
                      >
                        {agent.name.slice(0, 2)}
                      </span>
                    </>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex w-full flex-col p-3">
                    <span className="text-sm font-bold uppercase tracking-tight text-white">
                      {agent.name}
                    </span>
                    <div className="mt-0.5 flex items-center justify-between text-[11px] font-mono-num">
                      <span
                        className="font-semibold"
                        style={{
                          color: active ? cardTheme.kickerColor : '#E4E4E7',
                        }}
                      >
                        {agent.winRate.toFixed(0)}% WR
                      </span>
                      <span className="text-zinc-400">
                        {agent.kdRatio.toFixed(2)} K/D
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Maps Splash Gallery with Pop-Out / Tilt Motion */}
        <div className="overflow-visible pb-2">
          <div className="mb-3 flex items-center justify-between gap-2 px-1">
            <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Top Maps
            </h3>
            <div className="flex items-center gap-3 text-xs">
              <span className="hidden text-zinc-500 dark:text-zinc-400 sm:inline">
                Click any map to lift & filter dashboard
              </span>
              {activeFilter && (
                <button
                  type="button"
                  onClick={() => onSelectFilter('')}
                  className="font-semibold text-rose-600 underline-offset-4 hover:underline dark:text-[#FF4655]"
                >
                  Reset ({activeFilter})
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 overflow-visible sm:grid-cols-3 md:grid-cols-5">
            {rankedMaps.map((mapItem, idx) => {
              const splash = getMapImage(mapItem.name);
              const isMapFiltered =
                activeFilter.trim().toLowerCase() ===
                mapItem.name.toLowerCase();
              const tiltClass =
                idx % 2 === 0
                  ? 'hover:-rotate-[2deg] focus-visible:-rotate-[2deg]'
                  : 'hover:rotate-[2deg] focus-visible:rotate-[2deg]';
              const activeTiltClass =
                idx % 2 === 0 ? '-rotate-[2deg]' : 'rotate-[2deg]';

              return (
                <button
                  key={mapItem.name}
                  type="button"
                  onClick={() =>
                    onSelectFilter(isMapFiltered ? '' : mapItem.name)
                  }
                  aria-pressed={isMapFiltered}
                  className={`group relative flex h-32 origin-center flex-col justify-end overflow-hidden rounded-[22px] border p-3.5 text-left text-white will-change-transform transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-30 hover:-translate-y-3 hover:scale-[1.12] hover:shadow-[0_24px_45px_-12px_rgba(0,0,0,0.75)] active:scale-[1.06] ${tiltClass} ${
                    isMapFiltered
                      ? `z-20 -translate-y-2.5 scale-[1.09] border-[#FF4655] shadow-[0_22px_42px_-12px_rgba(255,70,85,0.5)] ring-2 ring-[#FF4655]/70 ${activeTiltClass}`
                      : 'z-0 border-zinc-200 dark:border-white/[0.08]'
                  }`}
                >
                  {splash ? (
                    <img
                      src={splash}
                      alt={`${mapItem.name} map`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 bg-[#23252A]"
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10 transition-opacity duration-300 group-hover:opacity-90"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
                    <p className="text-sm font-extrabold uppercase tracking-tight text-white">
                      {mapItem.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold font-mono-num text-[#FFE4E6]">
                      {mapItem.winRate.toFixed(0)}% WIN RATE
                    </p>
                    <p className="text-[10px] font-medium font-mono-num text-zinc-300">
                      {mapItem.wins}W / {mapItem.matches - mapItem.wins}L ·{' '}
                      {mapItem.kdRatio.toFixed(2)} K/D
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right 4 Columns: Last Matches Vertical Feed */}
      <aside
        aria-label="Recent Matches Feed"
        className="flex flex-col overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#1E2028] xl:col-span-4 xl:mt-6 xl:max-h-[708px]"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-white/[0.07]">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Last Matches
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-num">
              {recentMatches.length} recorded games
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 transition hover:underline underline-offset-4 dark:text-[#FF4655] whitespace-nowrap"
          >
            View All
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex-1 divide-y divide-zinc-100 overflow-y-auto dark:divide-white/[0.05]">
          {recentMatches.map((match, idx) => {
            const isWin = match.result === 'Win';
            const isAgentActive = match.agent === selectedAgent.name;

            return (
              <button
                key={`${match.date}-${match.agent}-${match.map}-${idx}`}
                type="button"
                onClick={() => setSelectedAgentName(match.agent)}
                className={`flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition ${
                  isAgentActive
                    ? 'bg-rose-500/[0.07] dark:bg-white/[0.06]'
                    : 'hover:bg-zinc-50 dark:hover:bg-white/[0.03]'
                }`}
                style={
                  isAgentActive
                    ? {
                        boxShadow: `inset 3px 0 0 ${theme.accentHex}`,
                      }
                    : undefined
                }
              >
                <div className="flex min-w-0 items-center gap-3">
                  <MediaAvatar
                    name={match.agent}
                    kind="agent"
                    variant="icon"
                    sizeClass="h-10 w-10"
                    roundedClass="rounded-xl"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {match.map}
                    </p>
                    <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400 font-mono-num">
                      {match.agent} · {match.date}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right font-mono-num">
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {match.kills} / {match.deaths} / {match.assists}
                  </p>
                  <p className="mt-0.5 text-[11px]">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {match.headshot_percent}% HS
                    </span>
                    <span className="mx-1.5 text-zinc-300 dark:text-zinc-600">
                      ·
                    </span>
                    <span
                      className={`font-semibold ${
                        isWin
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-[#FF4655]'
                      }`}
                    >
                      {match.result}
                    </span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </section>
  );
}

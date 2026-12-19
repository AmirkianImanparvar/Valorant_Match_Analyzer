import { useEffect, useMemo, useRef, useState } from 'react';
import { Filter, X } from 'lucide-react';
import type { GroupedStats, MatchRecord } from '../types/match';
import { getAgentTheme, getAgentVisual, getMapImage } from '../utils/assets';
import { AgentGeometricArt } from './AgentGeometricArt';

interface AgentProfileModalProps {
  agent: GroupedStats | null;
  allMatches: MatchRecord[];
  activeFilter: string;
  onSelectFilter: (value: string) => void;
  onClose: () => void;
}

export function AgentProfileModal({
  agent,
  allMatches,
  activeFilter,
  onSelectFilter,
  onClose,
}: AgentProfileModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [agent?.name]);

  useEffect(() => {
    if (!agent) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocused?.focus?.();
    };
  }, [agent, onClose]);

  const agentMatches = useMemo(() => {
    if (!agent) return [];
    return allMatches
      .filter((m) => m.agent.toLowerCase() === agent.name.toLowerCase())
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [agent, allMatches]);

  const bestMatch = useMemo(() => {
    if (agentMatches.length === 0) return null;
    return agentMatches.reduce((best, cur) =>
      cur.kills > best.kills ? cur : best
    );
  }, [agentMatches]);

  const mapBreakdown = useMemo(() => {
    const mapGroups = new Map<
      string,
      { label: string; wins: number; matches: number; kills: number; deaths: number }
    >();
    for (const m of agentMatches) {
      const rawName = m.map.trim();
      const normKey = rawName.toLowerCase();
      const existing = mapGroups.get(normKey) ?? {
        label: rawName,
        wins: 0,
        matches: 0,
        kills: 0,
        deaths: 0,
      };
      if (
        existing.label === existing.label.toLowerCase() &&
        rawName !== rawName.toLowerCase()
      ) {
        existing.label = rawName;
      }
      existing.matches += 1;
      if (m.result === 'Win') existing.wins += 1;
      existing.kills += m.kills;
      existing.deaths += m.deaths;
      mapGroups.set(normKey, existing);
    }
    return Array.from(mapGroups.values())
      .map((s) => ({
        name: s.label,
        wins: s.wins,
        matches: s.matches,
        winRate: (s.wins / s.matches) * 100,
        kdRatio: s.deaths > 0 ? s.kills / s.deaths : s.kills,
      }))
      .sort((a, b) => b.winRate - a.winRate || b.kdRatio - a.kdRatio);
  }, [agentMatches]);

  if (!agent) return null;

  const meta = getAgentVisual(agent.name);
  const theme = getAgentTheme(agent.name);
  const isFiltered =
    activeFilter.trim().toLowerCase() === agent.name.toLowerCase();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-[28px] border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#1E1F23] lg:grid-cols-12 lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close agent details"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-[#2B2D33] dark:text-zinc-200 dark:hover:bg-[#363941]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Full Uncropped Official Portrait Column with Distinct Geometric Design */}
        <div
          className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#17191D] p-6 text-white lg:col-span-5 lg:min-h-[540px]"
          style={{
            background: theme.gradient,
          }}
        >
          <AgentGeometricArt
            motif={theme.geometricMotif}
            accentHex={theme.accentHex}
            secondaryHex={theme.secondaryHex}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <p className="text-xs font-medium text-white/80">
              {meta?.role ?? theme.badgeText} <span aria-hidden="true">·</span>{' '}
              <span className="font-mono-num">
                {agent.wins}W / {agent.matches - agent.wins}L ({agent.matches}{' '}
                Matches)
              </span>
            </p>
            <h2
              id="agent-modal-title"
              className="mt-1 text-3xl font-extrabold uppercase tracking-tight text-white"
            >
              {agent.name}
            </h2>
          </div>

          <div className="relative my-3 flex flex-1 items-center justify-center">
            {meta && !imgFailed ? (
              <img
                src={meta.portrait}
                alt={`${agent.name} full official portrait`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="max-h-[360px] w-full object-contain object-bottom drop-shadow-2xl lg:max-h-[420px]"
              />
            ) : (
              <span className="text-7xl font-bold text-white/15">
                {agent.name.slice(0, 1)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectFilter(isFiltered ? '' : agent.name);
              onClose();
            }}
            className={`relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${theme.ctaBgClass} ${theme.ctaTextClass}`}
          >
            <Filter className="h-4 w-4" />
            {isFiltered
              ? `Clear ${agent.name} Filter`
              : `Filter Dashboard by ${agent.name}`}
          </button>
        </div>

        {/* Agent Detailed Real Metrics & Match Log Column */}
        <div className="flex flex-col gap-5 overflow-y-auto p-6 lg:col-span-7 lg:max-h-[90vh] lg:p-7">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Performance Summary
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                {
                  label: 'Win Rate',
                  value: `${agent.winRate.toFixed(1)}%`,
                  accent: 'text-rose-600 dark:text-[#FB7185]',
                },
                {
                  label: 'K/D Ratio',
                  value: agent.kdRatio.toFixed(2),
                  accent: 'text-zinc-900 dark:text-white',
                },
                {
                  label: 'Avg Kills',
                  value: agent.averageKills.toFixed(2),
                  accent: 'text-zinc-900 dark:text-white',
                },
                {
                  label: 'Avg Deaths',
                  value: agent.averageDeaths.toFixed(2),
                  accent: 'text-zinc-900 dark:text-white',
                },
                {
                  label: 'Avg Assists',
                  value: agent.averageAssists.toFixed(2),
                  accent: 'text-zinc-900 dark:text-white',
                },
                {
                  label: 'Avg HS %',
                  value: `${agent.averageHeadshotPercent.toFixed(2)}%`,
                  accent: 'text-sky-600 dark:text-[#38BDF8]',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 dark:border-white/[0.06] dark:bg-[#26282E]"
                >
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </p>
                  <p
                    className={`mt-0.5 text-lg font-bold font-mono-num ${stat.accent}`}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {bestMatch && (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm dark:border-white/[0.06] dark:bg-[#26282E]">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Best Single Match
              </span>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono-num">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {bestMatch.kills} / {bestMatch.deaths} / {bestMatch.assists}{' '}
                  KDA on {bestMatch.map}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {bestMatch.headshot_percent}% HS · {bestMatch.date}
                </span>
              </div>
            </div>
          )}

          {mapBreakdown.length > 0 && (
            <div>
              <h3 className="mb-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Maps Played with {agent.name}
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {mapBreakdown.map((mp) => {
                  const mapImg = getMapImage(mp.name);
                  return (
                    <div
                      key={mp.name}
                      className="relative flex items-center justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#1B1C20] px-3.5 py-2.5 text-white dark:border-white/[0.08]"
                    >
                      {mapImg && (
                        <img
                          src={mapImg}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full object-cover opacity-35"
                        />
                      )}
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/75"
                        aria-hidden="true"
                      />
                      <div className="relative z-10">
                        <p className="text-sm font-bold">{mp.name}</p>
                        <p className="text-[11px] text-zinc-300 font-mono-num">
                          {mp.wins}W / {mp.matches - mp.wins}L
                        </p>
                      </div>
                      <div className="relative z-10 text-right font-mono-num">
                        <p className="text-sm font-bold text-[#FB7185]">
                          {mp.winRate.toFixed(0)}% WR
                        </p>
                        <p className="text-[11px] text-zinc-300">
                          {mp.kdRatio.toFixed(2)} K/D
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Match Log ({agentMatches.length})
            </h3>
            <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-white/[0.06] dark:border-white/[0.06]">
              {agentMatches.map((m, i) => (
                <div
                  key={`${m.date}-${m.map}-${i}`}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {m.map}
                    </span>
                    <span className="ml-2 text-zinc-500 dark:text-zinc-400 font-mono-num">
                      {m.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 font-mono-num">
                    <span className="text-zinc-700 dark:text-zinc-300">
                      {m.kills}/{m.deaths}/{m.assists}
                    </span>
                    <span className="hidden text-zinc-500 dark:text-zinc-400 sm:inline">
                      {m.headshot_percent}% HS
                    </span>
                    <span
                      className={`w-10 text-right font-bold ${
                        m.result === 'Win'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-[#FB7185]'
                      }`}
                    >
                      {m.result}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

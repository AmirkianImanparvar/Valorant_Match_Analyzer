import type { AgentHeroTheme } from '../utils/assets';
import { AgentGeometricArt } from './AgentGeometricArt';

interface AgentElementBackdropProps {
  theme: AgentHeroTheme;
  isDark: boolean;
  variant?: 'outer' | 'panel';
}

export function AgentElementBackdrop({
  theme,
  isDark,
  variant = 'outer',
}: AgentElementBackdropProps) {
  const { motif, accentHex, secondaryHex } = theme;
  const isPanel = variant === 'panel';
  const strokeOpacity = isPanel
    ? isDark
      ? 0.14
      : 0.1
    : isDark
    ? 0.22
    : 0.16;
  const softFillOpacity = isPanel
    ? isDark
      ? 0.05
      : 0.035
    : isDark
    ? 0.09
    : 0.06;
  const detailOpacity = isPanel
    ? isDark
      ? 0.095
      : 0.07
    : isDark
    ? 0.15
    : 0.11;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-0 z-0 overflow-hidden transition-opacity duration-200 ${
        isPanel ? 'absolute' : 'fixed'
      }`}
    >
      {motif === 'jett' && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Wind slipstreams & sweeping updraft blade chevrons */}
          <path
            d="M-80 760 C 260 560, 760 320, 1520 80"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M-40 840 C 320 640, 820 400, 1540 160"
            stroke={secondaryHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.75"
            fill="none"
          />
          <path
            d="M220 940 C 560 620, 960 360, 1460 -40"
            stroke={accentHex}
            strokeOpacity={detailOpacity}
            strokeWidth="2"
            fill="none"
          />
          <polygon
            points="920,-40 1160,-40 820,940 580,940"
            fill={accentHex}
            fillOpacity={softFillOpacity}
          />
          {/* Floating blade shards */}
          <path
            d="M1110 170 L1245 110 L1165 215 Z"
            fill={accentHex}
            fillOpacity={strokeOpacity}
          />
          <path
            d="M1220 270 L1320 226 L1260 304 Z"
            fill={secondaryHex}
            fillOpacity={detailOpacity}
          />
          <path
            d="M180 240 L290 192 L222 276 Z"
            fill={accentHex}
            fillOpacity={detailOpacity}
          />
        </svg>
      )}

      {motif === 'sova' && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Tactical sonar radar rings & recon bolt trajectory */}
          <circle
            cx="1120"
            cy="290"
            r="170"
            fill="none"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="2"
            strokeDasharray="10 8"
          />
          <circle
            cx="1120"
            cy="290"
            r="285"
            fill="none"
            stroke={secondaryHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.5"
          />
          <circle
            cx="1120"
            cy="290"
            r="410"
            fill="none"
            stroke={accentHex}
            strokeOpacity={softFillOpacity * 1.4}
            strokeWidth="1.5"
            strokeDasharray="4 10"
          />
          <circle
            cx="1120"
            cy="290"
            r="72"
            fill={accentHex}
            fillOpacity={softFillOpacity}
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="740"
            x2="1440"
            y2="160"
            stroke={accentHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.5"
            strokeDasharray="12 8"
          />
          <line
            x1="1120"
            y1="0"
            x2="1120"
            y2="900"
            stroke={accentHex}
            strokeOpacity={softFillOpacity * 1.6}
            strokeWidth="1.2"
          />
          <line
            x1="600"
            y1="290"
            x2="1440"
            y2="290"
            stroke={accentHex}
            strokeOpacity={softFillOpacity * 1.6}
            strokeWidth="1.2"
          />
          {/* Target cross marks */}
          <path
            d="M120 140 H180 M150 110 V170 M120 760 H170 M145 735 V785"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="1.8"
          />
        </svg>
      )}

      {motif === 'reyna' && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Empress crystalline diamond shards & soul-orb rings */}
          <polygon
            points="1080,40 1350,310 1080,580 810,310"
            fill={accentHex}
            fillOpacity={softFillOpacity}
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="2"
          />
          <polygon
            points="1080,125 1265,310 1080,495 895,310"
            fill="none"
            stroke={secondaryHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="1.6"
          />
          <polygon
            points="1080,210 1180,310 1080,410 980,310"
            fill={secondaryHex}
            fillOpacity={softFillOpacity}
          />
          <polygon
            points="420,-40 580,-40 220,940 60,940"
            fill={accentHex}
            fillOpacity={softFillOpacity * 0.9}
          />
          <circle
            cx="1080"
            cy="310"
            r="46"
            fill="none"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="1.8"
          />
          <path
            d="M160 660 L240 580 L320 660 L240 740 Z"
            fill="none"
            stroke={secondaryHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.6"
          />
          <path
            d="M1260 680 L1330 610 L1400 680 L1330 750 Z"
            fill={accentHex}
            fillOpacity={softFillOpacity}
          />
        </svg>
      )}

      {motif === 'killjoy' && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Technical engineering blueprint grid & hexagonal nanoswarm nodes */}
          <defs>
            <pattern
              id={`agent-bg-kj-grid-${variant}`}
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke={accentHex}
                strokeOpacity={softFillOpacity * 1.1}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect
            width="1440"
            height="900"
            fill={`url(#agent-bg-kj-grid-${variant})`}
          />
          <polygon
            points="1090,90 1230,170 1230,330 1090,410 950,330 950,170"
            fill={accentHex}
            fillOpacity={softFillOpacity}
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="2.2"
          />
          <polygon
            points="1260,340 1370,404 1370,532 1260,596 1150,532 1150,404"
            fill="none"
            stroke={secondaryHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.8"
          />
          <polygon
            points="210,560 310,618 310,734 210,792 110,734 110,618"
            fill={accentHex}
            fillOpacity={softFillOpacity * 0.8}
            stroke={accentHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.6"
          />
          <polyline
            points="320,900 540,680 860,680 950,590"
            fill="none"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="2"
          />
          <circle
            cx="950"
            cy="590"
            r="7"
            fill={accentHex}
            fillOpacity={strokeOpacity * 1.6}
          />
          <circle
            cx="1090"
            cy="250"
            r="10"
            fill={accentHex}
            fillOpacity={strokeOpacity * 1.4}
          />
        </svg>
      )}

      {motif === 'omen' && (
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Spectral shadow veils & layered abyssal arcs */}
          <rect
            x="920"
            y="0"
            width="42"
            height="900"
            fill={accentHex}
            fillOpacity={softFillOpacity}
          />
          <rect
            x="990"
            y="0"
            width="22"
            height="900"
            fill={secondaryHex}
            fillOpacity={softFillOpacity * 1.1}
          />
          <rect
            x="1055"
            y="0"
            width="86"
            height="900"
            fill={accentHex}
            fillOpacity={softFillOpacity * 0.8}
          />
          <path
            d="M-60 460 Q 340 310, 740 500 T 1500 410"
            fill="none"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="2.5"
          />
          <path
            d="M-60 560 Q 380 410, 820 600 T 1500 510"
            fill="none"
            stroke={secondaryHex}
            strokeOpacity={detailOpacity}
            strokeWidth="1.8"
          />
          <circle
            cx="1160"
            cy="290"
            r="180"
            fill="none"
            stroke={accentHex}
            strokeOpacity={detailOpacity}
            strokeWidth="2"
            strokeDasharray="60 32"
          />
          {/* Subtle spectral triple-line mark */}
          <path
            d="M118 148 L190 172 M210 172 L282 148 M176 126 L224 126"
            stroke={accentHex}
            strokeOpacity={strokeOpacity}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      )}

      {motif === 'extended' && (
        <div className={isDark ? 'opacity-70' : 'opacity-45'}>
          <AgentGeometricArt
            motif={theme.geometricMotif}
            accentHex={accentHex}
            secondaryHex={secondaryHex}
          />
        </div>
      )}
    </div>
  );
}

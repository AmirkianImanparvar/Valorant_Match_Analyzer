import { useId } from 'react';

export type ExtendedGeometricMotif =
  | 'viper'
  | 'phoenix'
  | 'sage'
  | 'cypher'
  | 'raze'
  | 'clove'
  | 'neon'
  | 'chamber'
  | 'prism'
  | 'lattice'
  | 'compass'
  | 'chevron';

interface AgentGeometricArtProps {
  motif: ExtendedGeometricMotif;
  accentHex?: string;
  secondaryHex?: string;
  className?: string;
}

export function AgentGeometricArt({
  motif,
  accentHex = '#FB7185',
  secondaryHex = '#38BDF8',
  className = '',
}: AgentGeometricArtProps) {
  const uid = useId().replace(/:/g, '');
  const viperHatchId = `viper-hatch-${uid}`;
  const latticePatternId = `geo-lattice-pattern-${uid}`;
  const baseClass = `pointer-events-none absolute inset-0 h-full w-full ${className}`;

  if (motif === 'viper') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={viperHatchId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(30)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="28"
              stroke={accentHex}
              strokeOpacity="0.14"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="640" height="420" fill={`url(#${viperHatchId})`} />
        <polygon
          points="320,24 590,396 50,396"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        <polygon
          points="320,96 505,356 135,356"
          fill={accentHex}
          fillOpacity="0.06"
          stroke={secondaryHex}
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />
        <polyline
          points="190,260 320,180 450,260"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.42"
          strokeWidth="2"
        />
        <path
          d="M24 24 H64 M24 24 V64 M616 396 H576 M616 396 V356"
          stroke={accentHex}
          strokeOpacity="0.55"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    );
  }

  if (motif === 'phoenix') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <g stroke={accentHex} strokeOpacity="0.22" strokeWidth="1.5">
          <line x1="320" y1="210" x2="640" y2="20" />
          <line x1="320" y1="210" x2="640" y2="115" />
          <line x1="320" y1="210" x2="640" y2="295" />
          <line x1="320" y1="210" x2="480" y2="0" />
          <line x1="320" y1="210" x2="140" y2="0" />
          <line x1="320" y1="210" x2="0" y2="120" />
          <line x1="320" y1="210" x2="0" y2="310" />
        </g>
        <polygon
          points="320,42 465,210 320,378 175,210"
          fill={accentHex}
          fillOpacity="0.06"
          stroke={secondaryHex}
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        <polygon
          points="320,104 410,210 320,316 230,210"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <circle
          cx="320"
          cy="210"
          r="56"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>
    );
  }

  if (motif === 'sage') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <polygon
          points="320,26 490,122 490,298 320,394 150,298 150,122"
          fill={accentHex}
          fillOpacity="0.05"
          stroke={accentHex}
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        <polygon
          points="320,76 446,148 446,272 320,344 194,272 194,148"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.26"
          strokeWidth="1.5"
        />
        <line x1="320" y1="26" x2="320" y2="394" stroke={accentHex} strokeOpacity="0.16" />
        <line x1="150" y1="122" x2="490" y2="298" stroke={accentHex} strokeOpacity="0.16" />
        <line x1="490" y1="122" x2="150" y2="298" stroke={accentHex} strokeOpacity="0.16" />
        <polygon
          points="90,80 140,140 90,210 40,140"
          fill={secondaryHex}
          fillOpacity="0.08"
          stroke={secondaryHex}
          strokeOpacity="0.22"
        />
        <polygon
          points="550,210 600,280 550,345 500,280"
          fill={accentHex}
          fillOpacity="0.08"
          stroke={accentHex}
          strokeOpacity="0.22"
        />
      </svg>
    );
  }

  if (motif === 'cypher') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <g stroke={accentHex} strokeOpacity="0.18" strokeWidth="1" fill="none">
          <polygon points="80,60 270,130 170,310" />
          <polygon points="270,130 490,70 430,260" />
          <polygon points="170,310 430,260 560,360" />
          <polygon points="430,260 590,150 490,70" />
        </g>
        <circle cx="320" cy="210" r="118" fill="none" stroke={accentHex} strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="3 7" />
        <circle cx="320" cy="210" r="78" fill="none" stroke={secondaryHex} strokeOpacity="0.25" strokeWidth="1.5" />
        {[
          [80, 60],
          [270, 130],
          [490, 70],
          [430, 260],
          [170, 310],
          [560, 360],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.5"
            fill={accentHex}
            fillOpacity="0.55"
          />
        ))}
      </svg>
    );
  }

  if (motif === 'raze') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        {[0, 48, 96, 144].map((offset, idx) => (
          <polyline
            key={offset}
            points={`${40 + offset},380 ${200 + offset},210 ${40 + offset},40`}
            fill="none"
            stroke={idx % 2 === 0 ? accentHex : secondaryHex}
            strokeOpacity={0.32 - idx * 0.05}
            strokeWidth={idx === 0 ? '4' : '2'}
          />
        ))}
        <polygon
          points="420,0 640,0 640,420 340,420"
          fill={accentHex}
          fillOpacity="0.06"
        />
        <rect x="468" y="42" width="120" height="8" fill={secondaryHex} fillOpacity="0.35" />
        <rect x="498" y="60" width="90" height="4" fill={accentHex} fillOpacity="0.45" />
      </svg>
    );
  }

  if (motif === 'clove') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <ellipse
          cx="320"
          cy="210"
          rx="230"
          ry="110"
          transform="rotate(-18 320 210)"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <ellipse
          cx="320"
          cy="210"
          rx="185"
          ry="82"
          transform="rotate(24 320 210)"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <path
          d="M320 210 C 200 70, 90 120, 125 230 C 155 320, 260 280, 320 210 Z"
          fill={accentHex}
          fillOpacity="0.07"
          stroke={accentHex}
          strokeOpacity="0.26"
        />
        <path
          d="M320 210 C 440 70, 550 120, 515 230 C 485 320, 380 280, 320 210 Z"
          fill={secondaryHex}
          fillOpacity="0.07"
          stroke={secondaryHex}
          strokeOpacity="0.26"
        />
      </svg>
    );
  }

  if (motif === 'neon') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <polygon
          points="200,0 245,0 135,420 90,420"
          fill={accentHex}
          fillOpacity="0.09"
        />
        <polygon
          points="330,0 355,0 245,420 220,420"
          fill={secondaryHex}
          fillOpacity="0.08"
        />
        <polyline
          points="140,420 280,190 245,190 420,0"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        <polyline
          points="310,420 440,210 405,210 560,0"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (motif === 'chamber') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <rect
          x="26"
          y="24"
          width="588"
          height="372"
          rx="18"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <rect
          x="44"
          y="42"
          width="552"
          height="336"
          rx="12"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <polygon
          points="320,48 482,210 320,372 158,210"
          fill={accentHex}
          fillOpacity="0.05"
          stroke={accentHex}
          strokeOpacity="0.34"
          strokeWidth="1.5"
        />
        <line x1="320" y1="24" x2="320" y2="396" stroke={accentHex} strokeOpacity="0.14" />
        <line x1="26" y1="210" x2="614" y2="210" stroke={accentHex} strokeOpacity="0.14" />
      </svg>
    );
  }

  if (motif === 'lattice') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={latticePatternId}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0 L64 32 L32 64 L0 32 Z"
              fill="none"
              stroke={accentHex}
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <circle cx="32" cy="32" r="2.2" fill={secondaryHex} fillOpacity="0.35" />
          </pattern>
        </defs>
        <rect width="640" height="420" fill={`url(#${latticePatternId})`} />
        <polygon
          points="320,40 530,210 320,380 110,210"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.28"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  if (motif === 'compass') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        <circle cx="320" cy="210" r="160" fill="none" stroke={accentHex} strokeOpacity="0.2" strokeWidth="1.2" />
        <circle cx="320" cy="210" r="105" fill="none" stroke={secondaryHex} strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="8 6" />
        <polygon points="320,30 344,186 500,210 344,234 320,390 296,234 140,210 296,186" fill={accentHex} fillOpacity="0.06" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1.2" />
      </svg>
    );
  }

  if (motif === 'chevron') {
    return (
      <svg
        aria-hidden="true"
        className={baseClass}
        viewBox="0 0 640 420"
        preserveAspectRatio="none"
      >
        {[0, 70, 140, 210].map((y, i) => (
          <polyline
            key={y}
            points={`0,${y + 120} 320,${y} 640,${y + 120}`}
            fill="none"
            stroke={i % 2 === 0 ? accentHex : secondaryHex}
            strokeOpacity={0.28 - i * 0.04}
            strokeWidth={i === 0 ? '2.5' : '1.5'}
          />
        ))}
        <path
          d="M24 24 H64 M24 24 V64 M616 396 H576 M616 396 V356"
          stroke={accentHex}
          strokeOpacity="0.5"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    );
  }

  // Default 'prism' architectural blueprint motif
  return (
    <svg
      aria-hidden="true"
      className={baseClass}
      viewBox="0 0 640 420"
      preserveAspectRatio="none"
    >
      <polygon
        points="0,340 240,60 480,280 640,90 640,420 0,420"
        fill={accentHex}
        fillOpacity="0.05"
      />
      <polygon
        points="160,60 420,110 510,330 220,370"
        fill="none"
        stroke={accentHex}
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <polygon
        points="230,110 470,160 390,340 150,270"
        fill="none"
        stroke={secondaryHex}
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />
      <path
        d="M24 24 H64 M24 24 V64 M616 396 H576 M616 396 V356"
        stroke={accentHex}
        strokeOpacity="0.48"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

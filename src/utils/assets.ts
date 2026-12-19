import type { ExtendedGeometricMotif } from '../components/AgentGeometricArt';

export interface AgentHeroTheme {
  gradient: string;
  borderColor: string;
  kickerColor: string;
  accentHex: string;
  secondaryHex: string;
  winRatioColor: string;
  ctaBgClass: string;
  ctaTextClass: string;
  badgeText: string;
  motif: 'jett' | 'sova' | 'reyna' | 'killjoy' | 'omen' | 'extended';
  geometricMotif: ExtendedGeometricMotif;
}

export interface AgentVisualMeta {
  portrait: string;
  icon: string;
  role: string;
  accentHex: string;
  toneClass: string;
  theme: AgentHeroTheme;
}

export const DEFAULT_HERO_THEME: AgentHeroTheme = {
  gradient:
    'linear-gradient(122deg, #1A111D 0%, #681B38 44%, #9F2948 72%, #361D4F 100%)',
  borderColor: 'rgba(255, 70, 85, 0.32)',
  kickerColor: '#FFD6DC',
  accentHex: '#FF4655',
  secondaryHex: '#38BDF8',
  winRatioColor: 'rgba(255, 228, 230, 0.28)',
  ctaBgClass: 'bg-white hover:bg-rose-50',
  ctaTextClass: 'text-[#1E1320]',
  badgeText: 'Tactical',
  motif: 'extended',
  geometricMotif: 'prism',
};

export const AGENT_VISUALS: Record<string, AgentVisualMeta> = {
  Jett: {
    portrait: '/images/agents/jett.png',
    icon: '/images/agents/jett_icon.png',
    role: 'Duelist',
    accentHex: '#38BDF8',
    toneClass: 'bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
    theme: {
      gradient:
        'linear-gradient(124deg, #0B1928 0%, #123759 46%, #1D648E 76%, #0E2236 100%)',
      borderColor: 'rgba(125, 211, 252, 0.34)',
      kickerColor: '#BAE6FD',
      accentHex: '#7DD3FC',
      secondaryHex: '#E0F2FE',
      winRatioColor: 'rgba(186, 230, 253, 0.26)',
      ctaBgClass: 'bg-[#E0F2FE] hover:bg-white',
      ctaTextClass: 'text-[#0B1928]',
      badgeText: 'Tailwind',
      motif: 'jett',
      geometricMotif: 'chevron',
    },
  },
  Sova: {
    portrait: '/images/agents/sova.png',
    icon: '/images/agents/sova_icon.png',
    role: 'Initiator',
    accentHex: '#60A5FA',
    toneClass: 'bg-blue-500/15 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300',
    theme: {
      gradient:
        'linear-gradient(122deg, #0C1425 0%, #18305E 44%, #2457A6 75%, #112140 100%)',
      borderColor: 'rgba(96, 165, 250, 0.36)',
      kickerColor: '#BFDBFE',
      accentHex: '#60A5FA',
      secondaryHex: '#38BDF8',
      winRatioColor: 'rgba(191, 219, 254, 0.25)',
      ctaBgClass: 'bg-[#DBEAFE] hover:bg-white',
      ctaTextClass: 'text-[#0C1425]',
      badgeText: 'Recon',
      motif: 'sova',
      geometricMotif: 'compass',
    },
  },
  Reyna: {
    portrait: '/images/agents/reyna.png',
    icon: '/images/agents/reyna_icon.png',
    role: 'Duelist',
    accentHex: '#E879F9',
    toneClass:
      'bg-fuchsia-500/15 text-fuchsia-700 dark:bg-fuchsia-400/15 dark:text-fuchsia-300',
    theme: {
      gradient:
        'linear-gradient(122deg, #190C1E 0%, #551748 45%, #8D1F5A 74%, #2B1035 100%)',
      borderColor: 'rgba(240, 171, 252, 0.36)',
      kickerColor: '#F5D0FE',
      accentHex: '#F0ABFC',
      secondaryHex: '#FB7185',
      winRatioColor: 'rgba(245, 208, 254, 0.24)',
      ctaBgClass: 'bg-[#FAE8FF] hover:bg-white',
      ctaTextClass: 'text-[#240B29]',
      badgeText: 'Empress',
      motif: 'reyna',
      geometricMotif: 'lattice',
    },
  },
  Killjoy: {
    portrait: '/images/agents/killjoy.png',
    icon: '/images/agents/killjoy_icon.png',
    role: 'Sentinel',
    accentHex: '#FACC15',
    toneClass:
      'bg-amber-500/15 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
    theme: {
      gradient:
        'linear-gradient(122deg, #19160E 0%, #55400D 46%, #9A6F0C 75%, #262010 100%)',
      borderColor: 'rgba(253, 224, 71, 0.38)',
      kickerColor: '#FEF08A',
      accentHex: '#FDE047',
      secondaryHex: '#F59E0B',
      winRatioColor: 'rgba(254, 240, 138, 0.25)',
      ctaBgClass: 'bg-[#FDE047] hover:bg-[#FEF08A]',
      ctaTextClass: 'text-[#1B170A]',
      badgeText: 'Lockdown',
      motif: 'killjoy',
      geometricMotif: 'chamber',
    },
  },
  Omen: {
    portrait: '/images/agents/omen.png',
    icon: '/images/agents/omen_icon.png',
    role: 'Controller',
    accentHex: '#818CF8',
    toneClass:
      'bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300',
    theme: {
      gradient:
        'linear-gradient(122deg, #0B0D16 0%, #1F1D3D 46%, #362F66 76%, #121324 100%)',
      borderColor: 'rgba(165, 180, 252, 0.34)',
      kickerColor: '#C7D2FE',
      accentHex: '#A5B4FC',
      secondaryHex: '#818CF8',
      winRatioColor: 'rgba(199, 210, 254, 0.24)',
      ctaBgClass: 'bg-[#E0E7FF] hover:bg-white',
      ctaTextClass: 'text-[#111226]',
      badgeText: 'Shadow',
      motif: 'omen',
      geometricMotif: 'prism',
    },
  },
};

// Dedicated themes & geometric motifs for other Valorant agents (used automatically when custom CSVs include them)
const EXTENDED_AGENT_THEMES: Record<string, AgentHeroTheme> = {
  viper: {
    gradient: 'linear-gradient(122deg, #0A1812 0%, #10422C 48%, #156A43 76%, #0D261C 100%)',
    borderColor: 'rgba(52, 211, 153, 0.38)',
    kickerColor: '#A7F3D0',
    accentHex: '#34D399',
    secondaryHex: '#10B981',
    winRatioColor: 'rgba(167, 243, 208, 0.24)',
    ctaBgClass: 'bg-[#6EE7B7] hover:bg-[#A7F3D0]',
    ctaTextClass: 'text-[#062015]',
    badgeText: 'Toxin',
    motif: 'extended',
    geometricMotif: 'viper',
  },
  phoenix: {
    gradient: 'linear-gradient(122deg, #1E1009 0%, #6D2A10 46%, #B44D12 75%, #3B170A 100%)',
    borderColor: 'rgba(251, 146, 60, 0.4)',
    kickerColor: '#FED7AA',
    accentHex: '#FB923C',
    secondaryHex: '#FACC15',
    winRatioColor: 'rgba(254, 215, 170, 0.26)',
    ctaBgClass: 'bg-[#FDBA74] hover:bg-[#FED7AA]',
    ctaTextClass: 'text-[#231005]',
    badgeText: 'Blaze',
    motif: 'extended',
    geometricMotif: 'phoenix',
  },
  sage: {
    gradient: 'linear-gradient(122deg, #0B1918 0%, #144A47 46%, #1D756D 75%, #0F2B2A 100%)',
    borderColor: 'rgba(94, 234, 212, 0.36)',
    kickerColor: '#CCFBF1',
    accentHex: '#5EEAD4',
    secondaryHex: '#99F6E4',
    winRatioColor: 'rgba(204, 251, 241, 0.24)',
    ctaBgClass: 'bg-[#99F6E4] hover:bg-[#CCFBF1]',
    ctaTextClass: 'text-[#062422]',
    badgeText: 'Barrier',
    motif: 'extended',
    geometricMotif: 'sage',
  },
  cypher: {
    gradient: 'linear-gradient(122deg, #161411 0%, #3E3629 48%, #63553D 76%, #241F18 100%)',
    borderColor: 'rgba(214, 211, 209, 0.36)',
    kickerColor: '#E7E5E4',
    accentHex: '#E7E5E4',
    secondaryHex: '#F59E0B',
    winRatioColor: 'rgba(231, 229, 228, 0.22)',
    ctaBgClass: 'bg-[#F5F5F4] hover:bg-white',
    ctaTextClass: 'text-[#1C1917]',
    badgeText: 'Spycam',
    motif: 'extended',
    geometricMotif: 'cypher',
  },
  raze: {
    gradient: 'linear-gradient(122deg, #1E110C 0%, #7C2D12 46%, #C2410C 74%, #3B180B 100%)',
    borderColor: 'rgba(253, 186, 116, 0.38)',
    kickerColor: '#FFEDD5',
    accentHex: '#FB923C',
    secondaryHex: '#F43F5E',
    winRatioColor: 'rgba(255, 237, 213, 0.25)',
    ctaBgClass: 'bg-[#FB923C] hover:bg-[#FDBA74]',
    ctaTextClass: 'text-[#210D06]',
    badgeText: 'Ordnance',
    motif: 'extended',
    geometricMotif: 'raze',
  },
  clove: {
    gradient: 'linear-gradient(122deg, #1A1024 0%, #58205D 46%, #A2357A 76%, #2C1238 100%)',
    borderColor: 'rgba(249, 168, 212, 0.38)',
    kickerColor: '#FCE7F3',
    accentHex: '#F472B6',
    secondaryHex: '#C084FC',
    winRatioColor: 'rgba(252, 231, 243, 0.25)',
    ctaBgClass: 'bg-[#FBCFE8] hover:bg-white',
    ctaTextClass: 'text-[#270E28]',
    badgeText: 'Immortal',
    motif: 'extended',
    geometricMotif: 'clove',
  },
  neon: {
    gradient: 'linear-gradient(122deg, #081529 0%, #103F8A 46%, #1D72C8 76%, #0B2552 100%)',
    borderColor: 'rgba(56, 189, 248, 0.42)',
    kickerColor: '#E0F2FE',
    accentHex: '#38BDF8',
    secondaryHex: '#FDE047',
    winRatioColor: 'rgba(224, 242, 254, 0.26)',
    ctaBgClass: 'bg-[#38BDF8] hover:bg-[#7DD3FC]',
    ctaTextClass: 'text-[#061529]',
    badgeText: 'Overdrive',
    motif: 'extended',
    geometricMotif: 'neon',
  },
  chamber: {
    gradient: 'linear-gradient(122deg, #141210 0%, #3E3320 46%, #7C632E 76%, #1F1B14 100%)',
    borderColor: 'rgba(251, 191, 36, 0.38)',
    kickerColor: '#FEF3C7',
    accentHex: '#FBBF24',
    secondaryHex: '#FDE68A',
    winRatioColor: 'rgba(254, 243, 199, 0.24)',
    ctaBgClass: 'bg-[#FDE68A] hover:bg-[#FEF3C7]',
    ctaTextClass: 'text-[#1C1608]',
    badgeText: 'Headhunter',
    motif: 'extended',
    geometricMotif: 'chamber',
  },
  brimstone: {
    gradient: 'linear-gradient(122deg, #1C130C 0%, #5F3518 46%, #94511E 75%, #2D1B0E 100%)',
    borderColor: 'rgba(251, 146, 60, 0.35)',
    kickerColor: '#FED7AA',
    accentHex: '#F97316',
    secondaryHex: '#FBBF24',
    winRatioColor: 'rgba(254, 215, 170, 0.24)',
    ctaBgClass: 'bg-[#FED7AA] hover:bg-white',
    ctaTextClass: 'text-[#261206]',
    badgeText: 'Orbital',
    motif: 'extended',
    geometricMotif: 'compass',
  },
  breach: {
    gradient: 'linear-gradient(122deg, #1D120A 0%, #6A3410 46%, #A34E12 75%, #2C190B 100%)',
    borderColor: 'rgba(245, 158, 11, 0.38)',
    kickerColor: '#FEF3C7',
    accentHex: '#F59E0B',
    secondaryHex: '#FB923C',
    winRatioColor: 'rgba(254, 243, 199, 0.24)',
    ctaBgClass: 'bg-[#FCD34D] hover:bg-[#FEF3C7]',
    ctaTextClass: 'text-[#221205]',
    badgeText: 'Seismic',
    motif: 'extended',
    geometricMotif: 'chevron',
  },
  skye: {
    gradient: 'linear-gradient(122deg, #0E1B11 0%, #24522E 46%, #3E7D44 75%, #162B1B 100%)',
    borderColor: 'rgba(134, 239, 172, 0.36)',
    kickerColor: '#DCFCE7',
    accentHex: '#86EFAC',
    secondaryHex: '#34D399',
    winRatioColor: 'rgba(220, 252, 231, 0.24)',
    ctaBgClass: 'bg-[#86EFAC] hover:bg-[#BBF7D0]',
    ctaTextClass: 'text-[#0B2010]',
    badgeText: 'Seeker',
    motif: 'extended',
    geometricMotif: 'lattice',
  },
  yoru: {
    gradient: 'linear-gradient(122deg, #0C1226 0%, #1C2F70 46%, #2F4BA8 75%, #131B3B 100%)',
    borderColor: 'rgba(129, 140, 248, 0.4)',
    kickerColor: '#E0E7FF',
    accentHex: '#818CF8',
    secondaryHex: '#38BDF8',
    winRatioColor: 'rgba(224, 231, 255, 0.25)',
    ctaBgClass: 'bg-[#C7D2FE] hover:bg-white',
    ctaTextClass: 'text-[#0D132B]',
    badgeText: 'Rift',
    motif: 'extended',
    geometricMotif: 'prism',
  },
  astra: {
    gradient: 'linear-gradient(122deg, #160D29 0%, #3E1F72 46%, #6B32A8 75%, #231242 100%)',
    borderColor: 'rgba(192, 132, 252, 0.4)',
    kickerColor: '#F3E8FF',
    accentHex: '#C084FC',
    secondaryHex: '#F472B6',
    winRatioColor: 'rgba(243, 232, 255, 0.24)',
    ctaBgClass: 'bg-[#E9D5FF] hover:bg-white',
    ctaTextClass: 'text-[#1E0E38]',
    badgeText: 'Cosmic',
    motif: 'extended',
    geometricMotif: 'compass',
  },
  'kay/o': {
    gradient: 'linear-gradient(122deg, #0D141C 0%, #24384E 46%, #3A5D80 75%, #15212E 100%)',
    borderColor: 'rgba(148, 163, 184, 0.4)',
    kickerColor: '#E2E8F0',
    accentHex: '#38BDF8',
    secondaryHex: '#CBD5E1',
    winRatioColor: 'rgba(226, 232, 240, 0.24)',
    ctaBgClass: 'bg-[#E2E8F0] hover:bg-white',
    ctaTextClass: 'text-[#0F172A]',
    badgeText: 'Suppress',
    motif: 'extended',
    geometricMotif: 'cypher',
  },
  fade: {
    gradient: 'linear-gradient(122deg, #0F1016 0%, #27293B 46%, #454966 76%, #181A26 100%)',
    borderColor: 'rgba(165, 180, 252, 0.34)',
    kickerColor: '#E0E7FF',
    accentHex: '#A5B4FC',
    secondaryHex: '#FB7185',
    winRatioColor: 'rgba(224, 231, 255, 0.22)',
    ctaBgClass: 'bg-[#E0E7FF] hover:bg-white',
    ctaTextClass: 'text-[#11131F]',
    badgeText: 'Nightmare',
    motif: 'extended',
    geometricMotif: 'lattice',
  },
  harbor: {
    gradient: 'linear-gradient(122deg, #08181E 0%, #114457 46%, #1C728A 75%, #0D2936 100%)',
    borderColor: 'rgba(34, 211, 238, 0.38)',
    kickerColor: '#CFFAFE',
    accentHex: '#22D3EE',
    secondaryHex: '#38BDF8',
    winRatioColor: 'rgba(207, 250, 254, 0.24)',
    ctaBgClass: 'bg-[#67E8F9] hover:bg-[#CFFAFE]',
    ctaTextClass: 'text-[#061C24]',
    badgeText: 'Cascade',
    motif: 'extended',
    geometricMotif: 'sage',
  },
  gekko: {
    gradient: 'linear-gradient(122deg, #121B0D 0%, #37571B 46%, #5B8C28 75%, #1D2C13 100%)',
    borderColor: 'rgba(163, 230, 53, 0.38)',
    kickerColor: '#ECFCCB',
    accentHex: '#A3E635',
    secondaryHex: '#34D399',
    winRatioColor: 'rgba(236, 252, 203, 0.24)',
    ctaBgClass: 'bg-[#BEF264] hover:bg-[#D9F99D]',
    ctaTextClass: 'text-[#152408]',
    badgeText: 'Wingman',
    motif: 'extended',
    geometricMotif: 'chevron',
  },
  deadlock: {
    gradient: 'linear-gradient(122deg, #12151C 0%, #333C4F 46%, #526180 76%, #1C212E 100%)',
    borderColor: 'rgba(148, 163, 184, 0.38)',
    kickerColor: '#F1F5F9',
    accentHex: '#93C5FD',
    secondaryHex: '#CBD5E1',
    winRatioColor: 'rgba(241, 245, 249, 0.22)',
    ctaBgClass: 'bg-[#E2E8F0] hover:bg-white',
    ctaTextClass: 'text-[#0F172A]',
    badgeText: 'Nanowire',
    motif: 'extended',
    geometricMotif: 'chamber',
  },
  iso: {
    gradient: 'linear-gradient(122deg, #161026 0%, #3F246B 46%, #6E3BB0 75%, #23143D 100%)',
    borderColor: 'rgba(196, 181, 253, 0.4)',
    kickerColor: '#EDE9FE',
    accentHex: '#A78BFA',
    secondaryHex: '#C084FC',
    winRatioColor: 'rgba(237, 233, 254, 0.24)',
    ctaBgClass: 'bg-[#DDD6FE] hover:bg-white',
    ctaTextClass: 'text-[#1E1036]',
    badgeText: 'Contingency',
    motif: 'extended',
    geometricMotif: 'prism',
  },
  vyse: {
    gradient: 'linear-gradient(122deg, #171020 0%, #442859 46%, #6E3F8A 75%, #251533 100%)',
    borderColor: 'rgba(216, 180, 254, 0.36)',
    kickerColor: '#F3E8FF',
    accentHex: '#D8B4FE',
    secondaryHex: '#94A3B8',
    winRatioColor: 'rgba(243, 232, 255, 0.23)',
    ctaBgClass: 'bg-[#E9D5FF] hover:bg-white',
    ctaTextClass: 'text-[#1E0F2C]',
    badgeText: 'Razorvine',
    motif: 'extended',
    geometricMotif: 'lattice',
  },
  tejo: {
    gradient: 'linear-gradient(122deg, #1C130E 0%, #60361C 46%, #995526 75%, #2E1C12 100%)',
    borderColor: 'rgba(253, 186, 116, 0.38)',
    kickerColor: '#FFEDD5',
    accentHex: '#FDBA74',
    secondaryHex: '#FB7185',
    winRatioColor: 'rgba(255, 237, 213, 0.24)',
    ctaBgClass: 'bg-[#FED7AA] hover:bg-white',
    ctaTextClass: 'text-[#24130A]',
    badgeText: 'Salvo',
    motif: 'extended',
    geometricMotif: 'raze',
  },
  waylay: {
    gradient: 'linear-gradient(122deg, #101524 0%, #243769 46%, #4F5DA8 75%, #1A213D 100%)',
    borderColor: 'rgba(165, 180, 252, 0.38)',
    kickerColor: '#E0E7FF',
    accentHex: '#818CF8',
    secondaryHex: '#67E8F9',
    winRatioColor: 'rgba(224, 231, 255, 0.24)',
    ctaBgClass: 'bg-[#C7D2FE] hover:bg-white',
    ctaTextClass: 'text-[#0E152E]',
    badgeText: 'Refract',
    motif: 'extended',
    geometricMotif: 'prism',
  },
};

const FALLBACK_MOTIFS: ExtendedGeometricMotif[] = [
  'prism',
  'lattice',
  'compass',
  'chevron',
  'chamber',
  'cypher',
];

function hashAgentName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export const MAP_VISUALS: Record<string, string> = {
  Haven: '/images/maps/haven.png',
  Split: '/images/maps/split.png',
  Ascent: '/images/maps/ascent.png',
  Bind: '/images/maps/bind.png',
  Lotus: '/images/maps/lotus.png',
};

const AGENT_VISUALS_BY_LOWER = new Map<string, AgentVisualMeta>(
  Object.entries(AGENT_VISUALS).map(([k, v]) => [k.toLowerCase(), v])
);

const MAP_VISUALS_BY_LOWER = new Map<string, string>(
  Object.entries(MAP_VISUALS).map(([k, v]) => [k.toLowerCase(), v])
);

export function getAgentVisual(name: string): AgentVisualMeta | undefined {
  return AGENT_VISUALS[name] ?? AGENT_VISUALS_BY_LOWER.get(name.trim().toLowerCase());
}

export function getAgentTheme(name: string): AgentHeroTheme {
  const key = name.trim().toLowerCase();
  const exact = AGENT_VISUALS[name]?.theme ?? AGENT_VISUALS_BY_LOWER.get(key)?.theme;
  if (exact) return exact;

  const extended = EXTENDED_AGENT_THEMES[key];
  if (extended) return extended;

  const motif = FALLBACK_MOTIFS[hashAgentName(key) % FALLBACK_MOTIFS.length];
  return {
    ...DEFAULT_HERO_THEME,
    geometricMotif: motif,
  };
}

export function getMapImage(name: string): string | undefined {
  return MAP_VISUALS[name] ?? MAP_VISUALS_BY_LOWER.get(name.trim().toLowerCase());
}

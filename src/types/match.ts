export type MatchResult = 'Win' | 'Loss';

export interface MatchRecord {
  date: string;
  agent: string;
  map: string;
  kills: number;
  deaths: number;
  assists: number;
  result: MatchResult;
  headshot_percent: number;
}

export interface ValidationResult {
  valid: boolean;
  missingColumns: string[];
  foundColumns?: string[];
  skippedRows?: number;
  duplicateRows?: number;
  rejectionReasons?: string[];
  error?: string;
}

export interface BasicSummary {
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  totalKills: number;
  totalDeaths: number;
  totalAssists: number;
  averageKills: number;
  averageDeaths: number;
  averageAssists: number;
  averageHeadshot: number;
  kdRatio: number;
}

export interface GroupedStats {
  name: string;
  matches: number;
  wins: number;
  averageKills: number;
  averageDeaths: number;
  averageAssists: number;
  averageHeadshotPercent: number;
  winRate: number;
  kdRatio: number;
}

export interface OutcomeGroupStats {
  count: number;
  averageKills: number;
  averageDeaths: number;
  averageAssists: number;
  averageHeadshotPercent: number;
  kdRatio: number;
}

export interface OutcomeComparison {
  wins: OutcomeGroupStats;
  losses: OutcomeGroupStats;
}

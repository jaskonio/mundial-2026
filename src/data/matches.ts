/**
 * Shared types for the Mundial 2026 frontend.
 * Data is fetched from the backend API (see src/services/api.ts).
 */

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  homeScore?: number;
  awayScore?: number;
  status: 'live' | 'upcoming' | 'finished';
  minute?: number;
  group?: string;
  stadium: string;
  kickoff: Date;
}

export interface BracketMatch {
  id: string;
  homeTeam?: string;
  awayTeam?: string;
  homeFlag?: string;
  awayFlag?: string;
  homeScore?: number;
  awayScore?: number;
  stage: 'round-of-16' | 'quarter-final' | 'semi-final' | 'final';
  position: string;
}

export interface SimulatorMatch {
  id: string;
  matchNumber: number;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  winner?: string;
}

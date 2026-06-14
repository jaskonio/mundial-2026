/**
 * API client for the Mundial 2026 backend.
 * All requests go through /api/* which is proxied to the Express server in dev.
 */

export interface MatchDTO {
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
  kickoff: string; // ISO date string
  stage?: string;
}

export interface StandingTeamDTO {
  position: number;
  team: string;
  flag: string;
  crest?: string;
  played: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface StandingGroupDTO {
  group: string;
  table: StandingTeamDTO[];
}

export interface MatchesResponse {
  matches: MatchDTO[];
}

export interface StandingsResponse {
  standings: StandingGroupDTO[];
}

const BASE_URL = '/api';

async function fetchApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error.error || `API error: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function getMatches(filters?: Record<string, string>): Promise<MatchDTO[]> {
  const params = filters ? '?' + new URLSearchParams(filters).toString() : '';
  const data = await fetchApi<MatchesResponse>(`/matches${params}`);
  return data.matches;
}

export async function getTodayMatches(): Promise<MatchDTO[]> {
  const data = await fetchApi<MatchesResponse>('/matches/today');
  return data.matches;
}

export async function getKnockoutMatches(): Promise<MatchDTO[]> {
  const data = await fetchApi<MatchesResponse>('/matches/knockout');
  return data.matches;
}

export async function getStandings(): Promise<StandingGroupDTO[]> {
  const data = await fetchApi<StandingsResponse>('/standings');
  return data.standings;
}

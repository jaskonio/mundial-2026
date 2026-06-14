import dotenv from 'dotenv';
dotenv.config();

const BASE_URL = 'https://api.football-data.org/v4';
const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
const COMPETITION = 'WC';

async function apiRequest<T>(endpoint: string, params?: Record<string, string>, retries = 3): Promise<T> {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('FOOTBALL_DATA_API_KEY is not set. Get a free key at https://www.football-data.org/client/register');
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, value);
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: { 'X-Auth-Token': API_KEY },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    const errorText = await response.text();
    if (response.status === 429 && retries > 0) {
      const delay = Math.pow(2, 3 - retries) * 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));
      return apiRequest<T>(endpoint, params, retries - 1);
    }
    throw new Error(`Football Data API error (${response.status}): ${errorText}`);
  }

  return response.json() as T;
}

// Types for football-data.org API responses
export interface FootballTeam {
  id: number;
  name: string;
  shortName?: string;
  tla?: string;
  crest?: string;
}

export interface FootballScore {
  winner?: string | null;
  duration?: string;
  fullTime: { home: number | null; away: number | null };
  halfTime: { home: number | null; away: number | null };
  extraTime?: { home: number | null; away: number | null };
  penalties?: { home: number | null; away: number | null };
}

export interface FootballMatch {
  id: number;
  competition: { id: number; name: string; code: string };
  season: { id: number; startDate: string; endDate: string; currentMatchday: number | null };
  utcDate: string;
  status: string;
  minute?: number | null;
  venue: string;
  matchday: number | null;
  stage: string;
  group: string | null;
  homeTeam: FootballTeam;
  awayTeam: FootballTeam;
  score: FootballScore;
  lastUpdated: string;
}

export interface FootballMatchesResponse {
  competition: { id: number; name: string; code: string };
  matches: FootballMatch[];
  resultSet: { count: number; competitions: string; first: string; last: string; played: number };
}

export interface FootballStandingEntry {
  position: number;
  team: FootballTeam;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

export interface FootballStandingGroup {
  stage: string;
  type: string;
  group: string | null;
  table: FootballStandingEntry[];
}

export interface FootballStandingsResponse {
  competition: { id: number; name: string; code: string };
  season: { id: number; startDate: string; endDate: string; currentMatchday: number | null };
  standings: FootballStandingGroup[];
}

export async function fetchMatches(filters?: Record<string, string>): Promise<FootballMatchesResponse> {
  return apiRequest<FootballMatchesResponse>(`/competitions/${COMPETITION}/matches`, filters);
}

export async function fetchStandings(): Promise<FootballStandingsResponse> {
  return apiRequest<FootballStandingsResponse>(`/competitions/${COMPETITION}/standings`);
}

export async function fetchTodayMatches(): Promise<FootballMatchesResponse> {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0]!;
  return fetchMatches({ dateFrom: dateStr, dateTo: dateStr });
}

// DTO types used across the app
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

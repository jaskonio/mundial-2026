import dotenv from 'dotenv';
dotenv.config();

const BASE_URL = 'https://api.football-data.org/v4';
const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
const COMPETITION = 'WC';

// Simple in-memory cache to respect rate limits (10 req/min on free tier)
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL = 60_000; // 60 seconds

function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) {
    return entry.data;
  }
  cache.delete(key);
  return null;
}

function setCache<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() });
}

async function apiRequest<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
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

  const cacheKey = url.toString();
  const cached = getCached<T>(cacheKey);
  if (cached) return cached;

  const response = await fetch(url.toString(), {
    headers: { 'X-Auth-Token': API_KEY },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Football Data API error (${response.status}): ${errorText}`);
  }

  const data = await response.json() as T;
  setCache(cacheKey, data);
  return data;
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

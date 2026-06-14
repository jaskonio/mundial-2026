import { Router, Request, Response } from 'express';
import { fetchMatches, fetchTodayMatches } from '../services/football-data.js';
import { getFlagUrl } from '../utils/team-mapping.js';

export const matchesRouter = Router();

function mapStatus(apiStatus: string): 'live' | 'upcoming' | 'finished' {
  switch (apiStatus) {
    case 'IN_PLAY':
    case 'LIVE':
    case 'PAUSED':
      return 'live';
    case 'SCHEDULED':
    case 'TIMED':
      return 'upcoming';
    case 'FINISHED':
    case 'POSTPONED':
    case 'SUSPENDED':
    case 'CANCELLED':
      return 'finished';
    default:
      return 'upcoming';
  }
}

function mapMatch(match: {
  id: number;
  homeTeam: { name: string; crest?: string };
  awayTeam: { name: string; crest?: string };
  score: {
    fullTime: { home: number | null; away: number | null };
    extraTime?: { home: number | null; away: number | null };
    penalties?: { home: number | null; away: number | null };
  };
  status: string;
  minute?: number | null;
  group: string | null;
  venue: string;
  utcDate: string;
  stage: string;
}) {
  const status = mapStatus(match.status);

  // Determine score: use penalties > extraTime > fullTime
  const homeScore = match.score.penalties?.home ?? match.score.extraTime?.home ?? match.score.fullTime.home;
  const awayScore = match.score.penalties?.away ?? match.score.extraTime?.away ?? match.score.fullTime.away;

  return {
    id: String(match.id),
    homeTeam: match.homeTeam.name,
    awayTeam: match.awayTeam.name,
    homeFlag: getFlagUrl(match.homeTeam.name),
    awayFlag: getFlagUrl(match.awayTeam.name),
    homeScore: homeScore ?? undefined,
    awayScore: awayScore ?? undefined,
    status,
    minute: match.minute ?? undefined,
    group: match.group ?? match.stage ?? undefined,
    stadium: match.venue,
    kickoff: match.utcDate,
    stage: match.stage,
  };
}

// GET /api/matches - Get all matches (with optional filters)
matchesRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const filters: Record<string, string> = {};
    if (_req.query.status) filters.status = _req.query.status as string;
    if (_req.query.dateFrom) filters.dateFrom = _req.query.dateFrom as string;
    if (_req.query.dateTo) filters.dateTo = _req.query.dateTo as string;
    if (_req.query.stage) filters.stage = _req.query.stage as string;
    if (_req.query.group) filters.group = _req.query.group as string;
    if (_req.query.matchday) filters.matchday = _req.query.matchday as string;

    const data = await fetchMatches(Object.keys(filters).length > 0 ? filters : undefined);
    const mapped = data.matches.map(mapMatch);
    res.json({ matches: mapped });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/matches] Error:', message);
    res.status(500).json({ error: message });
  }
});

// GET /api/matches/today - Get today's matches
matchesRouter.get('/today', async (_req: Request, res: Response) => {
  try {
    const data = await fetchTodayMatches();
    const mapped = data.matches.map(mapMatch);
    res.json({ matches: mapped });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/matches/today] Error:', message);
    res.status(500).json({ error: message });
  }
});

// GET /api/matches/knockout - Get knockout stage matches (for bracket)
matchesRouter.get('/knockout', async (_req: Request, res: Response) => {
  try {
    const stages = ['ROUND_OF_16', 'QUARTER_FINALS', 'SEMI_FINALS', 'FINAL'];
    const allMatches: ReturnType<typeof mapMatch>[] = [];

    for (const stage of stages) {
      const data = await fetchMatches({ stage });
      allMatches.push(...data.matches.map(mapMatch));
    }

    res.json({ matches: allMatches });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/matches/knockout] Error:', message);
    res.status(500).json({ error: message });
  }
});

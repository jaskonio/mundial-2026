import { Router, Request, Response } from 'express';
import { fetchStandings } from '../services/football-data.js';
import { getFlagUrl } from '../utils/team-mapping.js';

export const standingsRouter = Router();

// GET /api/standings - Get group standings
standingsRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const data = await fetchStandings();

    const standings = data.standings
      .filter((s) => s.type === 'TOTAL')
      .map((group) => ({
        group: group.group ?? 'General',
        table: group.table.map((entry) => ({
          position: entry.position,
          team: entry.team.name,
          flag: getFlagUrl(entry.team.name),
          crest: entry.team.crest,
          played: entry.playedGames,
          won: entry.won,
          draw: entry.draw,
          lost: entry.lost,
          goalsFor: entry.goalsFor,
          goalsAgainst: entry.goalsAgainst,
          goalDifference: entry.goalDifference,
          points: entry.points,
        })),
      }));

    res.json({ standings });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/standings] Error:', message);
    res.status(500).json({ error: message });
  }
});

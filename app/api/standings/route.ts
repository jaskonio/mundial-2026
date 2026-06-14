import { NextResponse } from 'next/server';
import { fetchStandings } from '@/lib/football-data';
import { getFlagUrl } from '@/lib/team-mapping';

export const revalidate = 60;

export async function GET() {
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

    return NextResponse.json({ standings });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/standings] Error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

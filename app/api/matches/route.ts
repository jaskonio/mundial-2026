import { NextRequest, NextResponse } from 'next/server';
import { fetchMatches, type FootballMatch } from '@/lib/football-data';
import { getFlagUrl } from '@/lib/team-mapping';
import type { MatchDTO } from '@/lib/football-data';

export const revalidate = 60;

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

function mapMatch(match: FootballMatch): MatchDTO {
  const status = mapStatus(match.status);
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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters: Record<string, string> = {};
    if (searchParams.has('status')) filters.status = searchParams.get('status')!;
    if (searchParams.has('dateFrom')) filters.dateFrom = searchParams.get('dateFrom')!;
    if (searchParams.has('dateTo')) filters.dateTo = searchParams.get('dateTo')!;
    if (searchParams.has('stage')) filters.stage = searchParams.get('stage')!;
    if (searchParams.has('group')) filters.group = searchParams.get('group')!;
    if (searchParams.has('matchday')) filters.matchday = searchParams.get('matchday')!;

    const data = await fetchMatches(Object.keys(filters).length > 0 ? filters : undefined);
    const mapped = data.matches.map(mapMatch);
    return NextResponse.json({ matches: mapped });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/matches] Error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

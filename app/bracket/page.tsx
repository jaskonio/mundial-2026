import { fetchMatches, type FootballMatch } from '@/lib/football-data';
import { getFlagUrl } from '@/lib/team-mapping';
import BracketView from '@/components/BracketView';
import BottomNav from '@/components/BottomNav';
import type { MatchDTO } from '@/lib/football-data';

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

export default async function BracketPage() {
  let matches: MatchDTO[] = [];
  let error: string | null = null;

  try {
    const data = await fetchMatches();
    const stages = ['ROUND_OF_16', 'QUARTER_FINALS', 'SEMI_FINALS', 'FINAL'];
    matches = data.matches
      .filter((m) => stages.includes(m.stage))
      .map(mapMatch);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Error desconocido';
  }

  return (
    <div className="text-on-background font-body-md min-h-screen pb-24 pt-20 overflow-x-hidden selection:bg-primary/30">
      <header className="fixed top-0 w-full z-50 bg-background/80 dark:bg-background/80 backdrop-blur-md border-b border-outline-variant/15 flex items-center justify-between px-4 h-16 w-full max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors p-2 rounded-lg active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-primary dark:text-primary">sports_soccer</span>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tighter text-primary dark:text-primary absolute left-1/2 -translate-x-1/2">WORLD CUP 2026</h1>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 transition-transform">
          <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant text-sm">person</span>
          </div>
        </div>
      </header>

      <main className="max-w-[100vw] mx-auto pt-4 relative">
        <div className="px-4 md:px-6 mb-8 max-w-7xl mx-auto">
          <div className="flex items-end justify-between border-b border-outline-variant/20 pb-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-on-background mb-2">Knockout Stage</h2>
              <p className="text-base text-on-surface-variant">The road to glory. Final 16 teams.</p>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="pitch-glass px-4 py-2 rounded-full text-sm font-bold text-on-surface flex items-center gap-2 hover:bg-surface-bright transition-colors border border-primary/30 text-primary">
                <span className="material-symbols-outlined text-sm">zoom_out_map</span>
                View Full Bracket
              </button>
            </div>
          </div>
        </div>

        {error ? (
          <div className="flex flex-col items-center justify-center w-full py-20 gap-4">
            <span className="material-symbols-outlined text-error text-5xl">error_outline</span>
            <p className="text-on-surface-variant text-center">Error al cargar el bracket.</p>
            <p className="text-error text-xs text-center max-w-md">{error}</p>
          </div>
        ) : (
          <BracketView matches={matches} />
        )}
      </main>

      <BottomNav />
    </div>
  );
}

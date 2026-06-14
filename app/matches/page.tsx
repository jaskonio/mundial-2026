import { fetchTodayMatches, type FootballMatch } from '@/lib/football-data';
import { getFlagUrl } from '@/lib/team-mapping';
import MatchCard from '@/components/MatchCard';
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

export default async function MatchesPage() {
  let matches: MatchDTO[] = [];
  let error: string | null = null;

  try {
    const data = await fetchTodayMatches();
    matches = data.matches.map(mapMatch);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Error desconocido';
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('es-ES', { weekday: 'long', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen pb-24 md:pb-0 bg-pitch-pattern bg-fixed">
      <header className="fixed top-0 w-full z-50 bg-background/80 dark:bg-background/80 backdrop-blur-md border-b border-outline-variant/15 flex items-center justify-between px-4 h-16 w-full max-w-7xl mx-auto">
        <button aria-label="Menu" className="text-on-surface-variant hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>sports_soccer</span>
        </button>
        <h1 className="text-2xl font-extrabold tracking-tighter text-primary">WORLD CUP 2026</h1>
        <button aria-label="User profile" className="text-on-surface-variant hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 flex items-center justify-center overflow-hidden w-8 h-8 bg-surface-container">
          <span className="material-symbols-outlined">person</span>
        </button>
      </header>

      <main className="pt-24 px-4 max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">PARTIDOS DE HOY</h2>
            <p id="current-date" className="text-base text-on-surface-variant mt-1 capitalize">{dateStr}</p>
          </div>
          <div className="glass-panel px-4 py-2 rounded-lg inline-flex items-center gap-2 self-start md:self-end">
            <span className="material-symbols-outlined text-secondary-container text-sm">schedule</span>
            <span id="current-time" className="text-sm font-medium text-secondary-container">{timeStr}</span>
          </div>
        </div>

        <div id="matches-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {error ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
              <span className="material-symbols-outlined text-error text-5xl">error_outline</span>
              <p className="text-on-surface-variant text-center">Error al cargar los partidos.</p>
              <p className="text-error text-xs text-center max-w-md">{error}</p>
            </div>
          ) : matches.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
              <span className="material-symbols-outlined text-on-surface-variant text-5xl opacity-50">event_busy</span>
              <p className="text-on-surface-variant text-center">No hay partidos programados para hoy.</p>
            </div>
          ) : (
            matches.map((match) => <MatchCard key={match.id} match={match} />)
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

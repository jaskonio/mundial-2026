import type { MatchDTO } from '@/lib/football-data';

interface MatchCardProps {
  match: MatchDTO;
}

export default function MatchCard({ match }: MatchCardProps) {
  const isLive = match.status === 'live';
  const isUpcoming = match.status === 'upcoming';
  const isFinished = match.status === 'finished';

  const teamNameClass = isFinished ? 'text-on-surface-variant' : '';

  let statusBadge: React.ReactNode;
  let scoreSection: React.ReactNode;
  let topBarClass = '';
  let cardOpacity = '';

  if (isLive) {
    topBarClass = 'bg-gradient-to-r from-error to-[#ff5c5c]';
    statusBadge = (
      <span className="inline-flex items-center gap-1 bg-error/20 text-error px-2 py-1 rounded-full text-xs uppercase tracking-wider font-bold">
        <span className="w-2 h-2 rounded-full bg-error pulse-live block"></span>
        EN VIVO - {match.minute ?? ''}&apos;
      </span>
    );
    scoreSection = (
      <div className="bg-surface-container-high px-4 py-2 rounded-lg border border-outline-variant/30 flex items-center gap-3">
        <span className="text-2xl font-bold text-secondary-container">{match.homeScore ?? 0}</span>
        <span className="text-base text-on-surface-variant">-</span>
        <span className="text-2xl font-bold text-on-surface">{match.awayScore ?? 0}</span>
      </div>
    );
  } else if (isUpcoming) {
    topBarClass = 'bg-gradient-to-r from-secondary-container to-secondary-fixed';
    statusBadge = (
      <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface-variant px-2 py-1 rounded-full text-xs uppercase tracking-wider font-bold border border-outline-variant/30">
        POR EMPEZAR
      </span>
    );
    const kickoffDate = new Date(match.kickoff);
    const time = kickoffDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
    scoreSection = <div className="text-2xl font-medium text-on-surface">{time}</div>;
  } else {
    topBarClass = 'bg-surface-container-highest';
    cardOpacity = 'opacity-70 hover:opacity-100 transition-opacity duration-300';
    statusBadge = (
      <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface-variant px-2 py-1 rounded-full text-xs uppercase tracking-wider font-bold border border-outline-variant/30">
        FINALIZADO
      </span>
    );
    scoreSection = (
      <div className="bg-surface-container-high px-4 py-2 rounded-lg border border-outline-variant/30 flex items-center gap-3">
        <span className="text-2xl font-bold text-on-surface-variant">{match.homeScore ?? 0}</span>
        <span className="text-base text-on-surface-variant">-</span>
        <span className="text-2xl font-bold text-on-surface-variant">{match.awayScore ?? 0}</span>
      </div>
    );
  }

  return (
    <article className={`glass-panel rounded-xl overflow-hidden relative group hover:-translate-y-1 transition-transform duration-300 ${cardOpacity}`}>
      <div className={`absolute top-0 left-0 w-full h-1 ${topBarClass}`}></div>
      <div className="p-4 flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
          {statusBadge}
          <span className="text-xs text-on-surface-variant">{match.group ?? ''}</span>
        </div>
        <div className="flex items-center justify-between flex-grow">
          <div className="flex flex-col items-center gap-2 w-1/3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-variant bg-surface">
              <img alt={`${match.homeTeam} Flag`} className="w-full h-full object-cover" src={match.homeFlag} />
            </div>
            <span className={`text-sm font-bold text-center ${teamNameClass}`}>{match.homeTeam}</span>
          </div>
          <div className="flex flex-col items-center justify-center w-1/3">
            {scoreSection}
          </div>
          <div className="flex flex-col items-center gap-2 w-1/3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-variant bg-surface">
              <img alt={`${match.awayTeam} Flag`} className="w-full h-full object-cover" src={match.awayFlag} />
            </div>
            <span className={`text-sm font-bold text-center ${teamNameClass}`}>{match.awayTeam}</span>
          </div>
        </div>
        <div className="mt-4 pt-2 border-t border-outline-variant/10 flex items-center justify-between text-on-surface-variant">
          <div className="flex items-center gap-1 text-xs">
            <span className="material-symbols-outlined text-base">stadium</span>
            <span>{match.stadium}</span>
          </div>
          <button className="text-primary hover:text-primary-fixed transition-colors">
            <span className="material-symbols-outlined text-xl">{match.status === 'upcoming' ? 'notifications_none' : 'chevron_right'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

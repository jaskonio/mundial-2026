'use client';

import { useEffect, useRef } from 'react';
import type { MatchDTO } from '@/lib/football-data';

interface BracketMatchProps {
  match: MatchDTO;
  reversed?: boolean;
}

function BracketMatchCard({ match, reversed = false }: BracketMatchProps) {
  const rowClass = reversed ? 'flex-row-reverse' : '';
  const flagClass = reversed ? 'flex-row-reverse' : '';
  const hasScore = match.homeScore !== undefined && match.awayScore !== undefined;
  const isFinished = match.status === 'finished';
  const opacityClass = isFinished ? '' : 'opacity-50';

  return (
    <div className="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative">
      <div className={`absolute ${reversed ? '-left-16' : '-right-16'} top-1/2 w-16 h-px bg-outline-variant z-0 group-hover:bg-primary transition-colors`}></div>
      <div className="flex flex-col gap-2 relative z-10">
        <div className={`flex justify-between items-center ${opacityClass} ${rowClass}`}>
          <div className={`flex items-center gap-2 ${flagClass}`}>
            {match.homeFlag ? (
              <img src={match.homeFlag} className="w-4 h-3 rounded-sm border border-outline-variant/30" alt={match.homeTeam} />
            ) : (
              <div className="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>
            )}
            <span className="text-base text-on-surface">{match.homeTeam}</span>
          </div>
          <span className={`text-sm font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}`}>{hasScore ? match.homeScore : '-'}</span>
        </div>
        <div className="w-full h-px bg-outline-variant/20"></div>
        <div className={`flex justify-between items-center ${opacityClass} ${rowClass}`}>
          <div className={`flex items-center gap-2 ${flagClass}`}>
            {match.awayFlag ? (
              <img src={match.awayFlag} className="w-4 h-3 rounded-sm border border-outline-variant/30" alt={match.awayTeam} />
            ) : (
              <div className="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>
            )}
            <span className="text-base text-on-surface">{match.awayTeam}</span>
          </div>
          <span className={`text-sm font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}`}>{hasScore ? match.awayScore : '-'}</span>
        </div>
      </div>
    </div>
  );
}

function BracketMatchPlaceholder({ home, away, reversed = false }: { home: string; away: string; reversed?: boolean }) {
  const rowClass = reversed ? 'flex-row-reverse' : '';
  const flagClass = reversed ? 'flex-row-reverse' : '';

  return (
    <div className="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative">
      <div className={`absolute ${reversed ? '-left-16' : '-right-16'} top-1/2 w-16 h-px bg-outline-variant z-0 group-hover:bg-primary transition-colors`}></div>
      <div className="flex flex-col gap-2 relative z-10">
        <div className={`flex justify-between items-center opacity-50 ${rowClass}`}>
          <div className={`flex items-center gap-2 ${flagClass}`}>
            <div className="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>
            <span className="text-base text-on-surface">{home}</span>
          </div>
          <span className="text-sm font-medium text-on-surface-variant">-</span>
        </div>
        <div className="w-full h-px bg-outline-variant/20"></div>
        <div className={`flex justify-between items-center opacity-50 ${rowClass}`}>
          <div className={`flex items-center gap-2 ${flagClass}`}>
            <div className="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>
            <span className="text-base text-on-surface">{away}</span>
          </div>
          <span className="text-sm font-medium text-on-surface-variant">-</span>
        </div>
      </div>
    </div>
  );
}

function BracketMatchTBD() {
  return (
    <div className="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative border-dashed border-outline-variant/50">
      <div className="absolute -left-16 top-1/2 w-16 h-px bg-outline-variant z-0"></div>
      <div className="absolute -right-16 top-1/2 w-16 h-px bg-outline-variant z-0"></div>
      <div className="flex flex-col gap-2 relative z-10 items-center justify-center h-12">
        <span className="text-sm font-bold text-on-surface-variant opacity-50">TBD</span>
      </div>
    </div>
  );
}

function BracketMatchCenter() {
  return (
    <div className="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative border-dashed border-outline-variant/50">
      <div className="absolute -left-4 top-1/2 w-4 h-px bg-outline-variant z-0"></div>
      <div className="absolute -right-12 top-1/2 w-12 h-px bg-outline-variant z-0"></div>
      <div className="flex flex-col gap-2 relative z-10 items-center justify-center h-12">
        <span className="text-sm font-bold text-on-surface-variant opacity-50">TBD</span>
      </div>
    </div>
  );
}

function FinalContent({ match }: { match: MatchDTO }) {
  const hasScore = match.homeScore !== undefined && match.awayScore !== undefined;
  const isFinished = match.status === 'finished';

  return (
    <>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {match.homeFlag ? (
            <img src={match.homeFlag} className="w-6 h-4 rounded-sm border border-outline-variant/30" alt={match.homeTeam} />
          ) : (
            <div className="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>
          )}
          <span className="text-lg font-bold text-on-surface">{match.homeTeam}</span>
        </div>
        <span className={`text-lg font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}`}>{hasScore ? match.homeScore : '-'}</span>
      </div>
      <div className="w-full h-px bg-gradient-to-r from-transparent via-secondary-container/30 to-transparent"></div>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {match.awayFlag ? (
            <img src={match.awayFlag} className="w-6 h-4 rounded-sm border border-outline-variant/30" alt={match.awayTeam} />
          ) : (
            <div className="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>
          )}
          <span className="text-lg font-bold text-on-surface">{match.awayTeam}</span>
        </div>
        <span className={`text-lg font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}`}>{hasScore ? match.awayScore : '-'}</span>
      </div>
    </>
  );
}

function FinalPlaceholder() {
  return (
    <>
      <div className="flex justify-between items-center opacity-30">
        <div className="flex items-center gap-3">
          <div className="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>
          <span className="text-lg font-bold text-on-surface">W SF1</span>
        </div>
        <span className="text-lg font-medium text-on-surface-variant">-</span>
      </div>
      <div className="w-full h-px bg-gradient-to-r from-transparent via-secondary-container/30 to-transparent"></div>
      <div className="flex justify-between items-center opacity-30">
        <div className="flex items-center gap-3">
          <div className="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>
          <span className="text-lg font-bold text-on-surface">W SF2</span>
        </div>
        <span className="text-lg font-medium text-on-surface-variant">-</span>
      </div>
    </>
  );
}

interface BracketViewProps {
  matches: MatchDTO[];
}

export default function BracketView({ matches }: BracketViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }
  }, []);

  const roundOf16 = matches.filter((m) => m.stage === 'ROUND_OF_16');
  const quarterFinals = matches.filter((m) => m.stage === 'QUARTER_FINALS');
  const semiFinals = matches.filter((m) => m.stage === 'SEMI_FINALS');
  const finalMatch = matches.find((m) => m.stage === 'FINAL');

  const leftR16 = roundOf16.slice(0, 4);
  const rightR16 = roundOf16.slice(4, 8);

  return (
    <div ref={containerRef} id="bracketContainer" className="bracket-scroll overflow-x-auto overflow-y-hidden w-full relative px-4 md:px-6 pb-12 select-none">
      <div className="min-w-[1200px] h-[800px] relative flex justify-between items-center isolate">
        {/* Background lines */}
        <div className="absolute inset-0 flex justify-between px-16 pointer-events-none -z-10 opacity-20">
          <div className="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
          <div className="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
          <div className="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
          <div className="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
          <div className="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
        </div>

        {/* Stage labels */}
        <div className="absolute top-0 left-0 w-full flex justify-between px-8 z-10 pointer-events-none">
          <div className="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Octavos</div>
          <div className="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Cuartos</div>
          <div className="w-[200px] text-center text-sm font-bold text-secondary-container tracking-wider uppercase bg-background py-2 shadow-[0_0_15px_rgba(255,219,60,0.1)] rounded-full border border-secondary-container/20">Final</div>
          <div className="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Cuartos</div>
          <div className="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Octavos</div>
        </div>

        {/* Left side */}
        <div className="flex gap-16 relative w-1/2 h-full py-16">
          <div className="flex flex-col justify-between w-[220px] h-full relative z-10">
            {leftR16.length > 0
              ? leftR16.map((m) => <BracketMatchCard key={m.id} match={m} />)
              : <BracketMatchPlaceholder home="1A" away="2B" />}
          </div>
          <div className="flex flex-col justify-around w-[220px] h-full relative z-10 py-16">
            <div className="absolute -left-16 top-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
            <div className="absolute -left-16 bottom-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
            {quarterFinals.length > 0 ? <BracketMatchCard match={quarterFinals[0]!} /> : <BracketMatchTBD />}
            {quarterFinals.length > 1 ? <BracketMatchCard match={quarterFinals[1]!} /> : <BracketMatchTBD />}
          </div>
        </div>

        {/* Center */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-full flex flex-col justify-center items-center gap-16 z-20">
          <div className="absolute left-0 top-[25%] h-[50%] w-px bg-outline-variant z-0"></div>
          <div className="absolute right-0 top-[25%] h-[50%] w-px bg-outline-variant z-0"></div>
          <div className="absolute left-4 top-[25%] -translate-y-1/2 w-[180px]">
            {semiFinals.length > 0 ? <BracketMatchCard match={semiFinals[0]!} /> : <BracketMatchCenter />}
          </div>
          <div className="absolute right-4 top-[25%] -translate-y-1/2 w-[180px]">
            {semiFinals.length > 1 ? <BracketMatchCard match={semiFinals[1]!} /> : <BracketMatchCenter />}
          </div>
          <div className="absolute left-4 bottom-[25%] translate-y-1/2 w-[180px]">
            {semiFinals.length > 2 ? <BracketMatchCard match={semiFinals[2]!} /> : <BracketMatchCenter />}
          </div>
          <div className="absolute right-4 bottom-[25%] translate-y-1/2 w-[180px]">
            {semiFinals.length > 3 ? <BracketMatchCard match={semiFinals[3]!} /> : <BracketMatchCenter />}
          </div>
          <div className="pitch-glass w-[260px] rounded-xl p-4 border border-secondary-container/50 shadow-[0_0_30px_rgba(255,219,60,0.15)] relative z-30 bg-surface-container/90">
            <div className="absolute -left-20 top-1/2 w-20 h-px bg-outline-variant z-0"></div>
            <div className="absolute -right-20 top-1/2 w-20 h-px bg-outline-variant z-0"></div>
            <div className="text-center mb-3">
              <span className="inline-block bg-secondary-container/20 text-secondary-container px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider border border-secondary-container/30">World Cup Final</span>
            </div>
            <div className="flex flex-col gap-3 relative z-10">
              {finalMatch ? <FinalContent match={finalMatch} /> : <FinalPlaceholder />}
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex gap-16 relative w-1/2 h-full py-16 flex-row-reverse">
          <div className="flex flex-col justify-between w-[220px] h-full relative z-10">
            {rightR16.length > 0
              ? rightR16.map((m) => <BracketMatchCard key={m.id} match={m} reversed />)
              : <BracketMatchPlaceholder home="1B" away="2A" reversed />}
          </div>
          <div className="flex flex-col justify-around w-[220px] h-full relative z-10 py-16">
            <div className="absolute -right-16 top-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
            <div className="absolute -right-16 bottom-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
            {quarterFinals.length > 2 ? <BracketMatchCard match={quarterFinals[2]!} /> : <BracketMatchTBD />}
            {quarterFinals.length > 3 ? <BracketMatchCard match={quarterFinals[3]!} /> : <BracketMatchTBD />}
          </div>
        </div>
      </div>
    </div>
  );
}

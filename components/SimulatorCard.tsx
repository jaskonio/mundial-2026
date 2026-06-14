'use client';

import { useState, useEffect } from 'react';

export interface SimulatorMatch {
  id: string;
  matchNumber: number;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  winner?: string;
}

interface SimulatorCardProps {
  match: SimulatorMatch;
  onSelectWinner: (matchId: string, winner: string) => void;
  selectedWinner?: string;
}

export default function SimulatorCard({ match, onSelectWinner, selectedWinner }: SimulatorCardProps) {
  const [selected, setSelected] = useState<string | undefined>(selectedWinner);

  useEffect(() => {
    setSelected(selectedWinner);
  }, [selectedWinner]);

  const handleSelect = (team: string) => {
    setSelected(team);
    onSelectWinner(match.id, team);
  };

  return (
    <div className="match-card glass-panel rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
          Match {match.matchNumber}
        </span>
      </div>

      <div
        className={`team-option flex items-center justify-between p-3 rounded-lg border border-outline-variant/20 cursor-pointer transition-all hover:bg-surface-container-high ${selected === match.homeTeam ? 'selected' : ''}`}
        onClick={() => handleSelect(match.homeTeam)}
      >
        <div className="flex items-center gap-3">
          <img
            src={match.homeFlag}
            alt={`${match.homeTeam} Flag`}
            className="w-8 h-6 rounded-sm border border-outline-variant/30"
          />
          <span className="team-name text-sm font-bold text-on-surface">{match.homeTeam}</span>
        </div>
        <span className="material-symbols-outlined check-icon text-secondary-container transition-all duration-200">
          check_circle
        </span>
      </div>

      <div
        className={`team-option flex items-center justify-between p-3 rounded-lg border border-outline-variant/20 cursor-pointer transition-all hover:bg-surface-container-high ${selected === match.awayTeam ? 'selected' : ''}`}
        onClick={() => handleSelect(match.awayTeam)}
      >
        <div className="flex items-center gap-3">
          <img
            src={match.awayFlag}
            alt={`${match.awayTeam} Flag`}
            className="w-8 h-6 rounded-sm border border-outline-variant/30"
          />
          <span className="team-name text-sm font-bold text-on-surface">{match.awayTeam}</span>
        </div>
        <span className="material-symbols-outlined check-icon text-secondary-container transition-all duration-200">
          check_circle
        </span>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import SimulatorCard from '@/components/SimulatorCard';
import BottomNav from '@/components/BottomNav';
import type { SimulatorMatch } from '@/components/SimulatorCard';
import { getFlagUrl } from '@/lib/team-mapping';

const defaultMatches: SimulatorMatch[] = [
  {
    id: 'sim-1',
    matchNumber: 49,
    homeTeam: 'Brazil',
    awayTeam: 'Uruguay',
    homeFlag: getFlagUrl('Brazil'),
    awayFlag: getFlagUrl('Uruguay'),
  },
  {
    id: 'sim-2',
    matchNumber: 50,
    homeTeam: 'France',
    awayTeam: 'Spain',
    homeFlag: getFlagUrl('France'),
    awayFlag: getFlagUrl('Spain'),
  },
  {
    id: 'sim-3',
    matchNumber: 51,
    homeTeam: 'Argentina',
    awayTeam: 'England',
    homeFlag: getFlagUrl('Argentina'),
    awayFlag: getFlagUrl('England'),
  },
  {
    id: 'sim-4',
    matchNumber: 52,
    homeTeam: 'Germany',
    awayTeam: 'Portugal',
    homeFlag: getFlagUrl('Germany'),
    awayFlag: getFlagUrl('Portugal'),
  },
];

const stageTabs = ['Round of 16', 'Quarter-Finals', 'Semi-Finals', 'Final'];

export default function SimulatorPage() {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState('Round of 16');

  const handleSelectWinner = (matchId: string, winner: string) => {
    setSelections((prev) => ({ ...prev, [matchId]: winner }));
  };

  const handleReset = () => {
    setSelections({});
  };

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
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">Simulator</h2>
            <p className="text-base text-on-surface-variant mt-1">Predict the path to glory</p>
          </div>
          <button
            id="reset-sim"
            onClick={handleReset}
            className="glass-panel px-4 py-2 rounded-lg inline-flex items-center gap-2 self-start md:self-end hover:bg-surface-container-high transition-colors text-sm font-bold text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            Reset
          </button>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {stageTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {defaultMatches.map((match) => (
            <SimulatorCard
              key={match.id}
              match={match}
              onSelectWinner={handleSelectWinner}
              selectedWinner={selections[match.id]}
            />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

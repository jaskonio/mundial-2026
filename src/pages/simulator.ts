/**
 * Simulator page — user-driven predictions.
 * Uses local data since matches are hypothetical/future.
 */

interface SimulatorMatch {
  id: string;
  matchNumber: number;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  winner?: string;
}

// Default simulator matches — these can be updated when bracket is known
const defaultSimulatorMatches: SimulatorMatch[] = [
  {
    id: 'sim-1',
    matchNumber: 49,
    homeTeam: 'Brazil',
    awayTeam: 'Uruguay',
    homeFlag: 'https://flagcdn.com/w80/br.png',
    awayFlag: 'https://flagcdn.com/w80/uy.png',
  },
  {
    id: 'sim-2',
    matchNumber: 50,
    homeTeam: 'France',
    awayTeam: 'Spain',
    homeFlag: 'https://flagcdn.com/w80/fr.png',
    awayFlag: 'https://flagcdn.com/w80/es.png',
  },
  {
    id: 'sim-3',
    matchNumber: 51,
    homeTeam: 'Argentina',
    awayTeam: 'Netherlands',
    homeFlag: 'https://flagcdn.com/w80/ar.png',
    awayFlag: 'https://flagcdn.com/w80/nl.png',
  },
  {
    id: 'sim-4',
    matchNumber: 52,
    homeTeam: 'England',
    awayTeam: 'Portugal',
    homeFlag: 'https://flagcdn.com/w80/gb-eng.png',
    awayFlag: 'https://flagcdn.com/w80/pt.png',
  },
];

export function renderSimulatorPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'bg-background text-on-background min-h-screen overflow-x-hidden font-body-md text-base pb-[100px] pt-[80px]';

  container.innerHTML = `
    <div class="fixed inset-0 z-[-1] pointer-events-none opacity-40 mix-blend-screen">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-container/30 via-background to-background"></div>
    </div>

    <header class="fixed top-0 w-full z-50 bg-background/80 dark:bg-background/80 backdrop-blur-md border-b border-outline-variant/15 flex items-center justify-between px-4 h-16 max-w-7xl mx-auto left-0 right-0">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-primary dark:text-primary">sports_soccer</span>
        <h1 class="text-2xl font-extrabold tracking-tighter text-primary dark:text-primary uppercase">WORLD CUP 2026</h1>
      </div>
      <div class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 bg-surface-container-high flex items-center justify-center">
        <span class="material-symbols-outlined text-on-surface-variant text-[20px]">person</span>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 w-full flex flex-col gap-6">
      <section class="flex flex-col gap-4 pt-2">
        <div class="flex justify-between items-end">
          <div>
            <h2 class="text-3xl md:text-4xl font-extrabold text-on-surface">Simulator</h2>
            <p class="text-on-surface-variant mt-1">Predict the path to glory.</p>
          </div>
          <button class="flex items-center gap-1 px-2 py-1 rounded-lg border border-outline-variant/50 text-on-surface-variant hover:bg-white/5 hover:text-on-surface transition-colors active:scale-95" id="reset-sim">
            <span class="material-symbols-outlined text-lg">restart_alt</span>
            <span class="text-sm font-bold">Reset</span>
          </button>
        </div>

        <div class="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          <button class="px-4 py-1 rounded-full bg-primary text-on-primary text-sm font-bold whitespace-nowrap transition-transform active:scale-95 shadow-[0_0_15px_rgba(146,213,169,0.3)]">Round of 16</button>
          <button class="px-4 py-1 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-sm font-bold whitespace-nowrap hover:bg-white/5 transition-colors">Quarter-Finals</button>
          <button class="px-4 py-1 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-sm font-bold whitespace-nowrap hover:bg-white/5 transition-colors">Semi-Finals</button>
          <button class="px-4 py-1 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-sm font-bold whitespace-nowrap hover:bg-white/5 transition-colors">Final</button>
        </div>
      </section>

      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3" id="simulator-grid"></section>
    </main>

    <nav class="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-surface-container/80 dark:bg-surface-container/80 backdrop-blur-lg z-50 rounded-t-xl border-t border-outline-variant/10 shadow-lg">
      <button data-nav="matches" class="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant opacity-70 w-16 hover:bg-on-surface/5 active:scale-90 transition-all duration-200">
        <span class="material-symbols-outlined mb-1 text-[24px]">calendar_today</span>
        <span class="text-xs font-bold">Matches</span>
      </button>
      <button data-nav="bracket" class="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant opacity-70 w-16 hover:bg-on-surface/5 active:scale-90 transition-all duration-200">
        <span class="material-symbols-outlined mb-1 text-[24px]">account_tree</span>
        <span class="text-xs font-bold">Brackets</span>
      </button>
      <button data-nav="simulator" class="flex flex-col items-center justify-center bg-secondary-container dark:bg-secondary-container text-on-secondary-container dark:text-on-secondary-container rounded-full px-5 py-1 w-20 active:scale-90 transition-all duration-200">
        <span class="material-symbols-outlined mb-1 text-[24px]">analytics</span>
        <span class="text-xs font-bold text-primary">Simulator</span>
      </button>
    </nav>
  `;

  const grid = container.querySelector('#simulator-grid');
  if (grid) {
    defaultSimulatorMatches.forEach((match) => {
      const card = createSimulatorCard(match);
      grid.appendChild(card);
    });

    const emptySlots = 2;
    for (let i = 0; i < emptySlots; i++) {
      const empty = document.createElement('div');
      empty.className = 'hidden md:flex bg-surface-container/20 backdrop-blur-sm rounded-xl border border-outline-variant/10 border-dashed p-4 flex-col items-center justify-center min-h-[140px] opacity-50';
      empty.innerHTML = `<span class="material-symbols-outlined text-outline-variant text-[32px]">pending</span>`;
      grid.appendChild(empty);
    }
  }

  const resetBtn = container.querySelector('#reset-sim');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const allOptions = container.querySelectorAll('.team-option');
      allOptions.forEach((opt) => {
        opt.classList.remove('selected');
        const el = opt as HTMLElement;
        el.style.transition = 'none';
        el.style.backgroundColor = 'rgba(255,255,255,0.1)';
        setTimeout(() => {
          el.style.transition = 'all 0.2s';
          el.style.backgroundColor = '';
        }, 50);
      });
    });
  }

  return container;
}

function createSimulatorCard(match: SimulatorMatch): HTMLElement {
  const card = document.createElement('div');
  card.className = 'match-card bg-surface-container/60 backdrop-blur-md rounded-xl border border-outline-variant/20 p-4 flex flex-col gap-1 relative overflow-hidden group';

  card.innerHTML = `
    <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    <div class="text-center pb-1 border-b border-outline-variant/10">
      <span class="text-xs uppercase tracking-wider text-on-surface-variant font-bold">Match ${match.matchNumber}</span>
    </div>
    <div class="flex flex-col gap-1 mt-1">
      <button class="team-option flex items-center justify-between p-2 rounded-lg border border-transparent hover:bg-white/5 transition-all w-full text-left" data-team="${match.homeTeam}">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-sm overflow-hidden bg-surface-container-high border border-outline-variant/20">
            <img alt="${match.homeTeam} Flag" class="w-full h-full object-cover" src="${match.homeFlag}" />
          </div>
          <span class="team-name text-sm font-bold text-on-surface transition-colors">${match.homeTeam}</span>
        </div>
        <span class="check-icon material-symbols-outlined text-secondary-container transition-all duration-200">check_circle</span>
      </button>
      <button class="team-option flex items-center justify-between p-2 rounded-lg border border-transparent hover:bg-white/5 transition-all w-full text-left" data-team="${match.awayTeam}">
        <div class="flex items-center gap-2">
          <div class="w-6 h-6 rounded-sm overflow-hidden bg-surface-container-high border border-outline-variant/20">
            <img alt="${match.awayTeam} Flag" class="w-full h-full object-cover" src="${match.awayFlag}" />
          </div>
          <span class="team-name text-sm font-bold text-on-surface transition-colors">${match.awayTeam}</span>
        </div>
        <span class="check-icon material-symbols-outlined text-secondary-container transition-all duration-200">check_circle</span>
      </button>
    </div>
  `;

  const options = card.querySelectorAll('.team-option');
  options.forEach((opt) => {
    opt.addEventListener('click', () => {
      options.forEach((o) => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  return card;
}

import { getKnockoutMatches, type MatchDTO } from '../services/api';

export function renderBracketPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'text-on-background font-body-md min-h-screen pb-24 pt-20 overflow-x-hidden selection:bg-primary/30';

  container.innerHTML = `
    <header class="fixed top-0 w-full z-50 bg-background/80 dark:bg-background/80 backdrop-blur-md border-b border-outline-variant/15 flex items-center justify-between px-4 h-16 w-full max-w-7xl mx-auto left-0 right-0">
      <div class="flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors p-2 rounded-lg active:scale-95 transition-transform">
        <span class="material-symbols-outlined text-primary dark:text-primary">sports_soccer</span>
      </div>
      <h1 class="text-2xl font-extrabold tracking-tighter text-primary dark:text-primary absolute left-1/2 -translate-x-1/2">WORLD CUP 2026</h1>
      <div class="flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 transition-transform">
        <div class="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/30 flex items-center justify-center">
          <span class="material-symbols-outlined text-on-surface-variant text-sm">person</span>
        </div>
      </div>
    </header>

    <main class="max-w-[100vw] mx-auto pt-4 relative">
      <div class="px-4 md:px-6 mb-8 max-w-7xl mx-auto">
        <div class="flex items-end justify-between border-b border-outline-variant/20 pb-4">
          <div>
            <h2 class="text-3xl md:text-4xl font-extrabold text-on-background mb-2">Knockout Stage</h2>
            <p class="text-base text-on-surface-variant">The road to glory. Final 16 teams.</p>
          </div>
          <div class="hidden md:flex gap-4">
            <button class="pitch-glass px-4 py-2 rounded-full text-sm font-bold text-on-surface flex items-center gap-2 hover:bg-surface-bright transition-colors border border-primary/30 text-primary">
              <span class="material-symbols-outlined text-sm">zoom_out_map</span>
              View Full Bracket
            </button>
          </div>
        </div>
      </div>

      <div class="bracket-scroll overflow-x-auto overflow-y-hidden w-full relative px-4 md:px-6 pb-12 select-none" id="bracketContainer">
        <div class="min-w-[1200px] h-[800px] relative flex justify-between items-center isolate">
          <div class="absolute inset-0 flex justify-between px-16 pointer-events-none -z-10 opacity-20">
            <div class="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
            <div class="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
            <div class="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
            <div class="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
            <div class="w-px h-full bg-outline-variant border-r border-dashed border-outline"></div>
          </div>

          <div class="absolute top-0 left-0 w-full flex justify-between px-8 z-10 pointer-events-none">
            <div class="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Octavos</div>
            <div class="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Cuartos</div>
            <div class="w-[200px] text-center text-sm font-bold text-secondary-container tracking-wider uppercase bg-background py-2 shadow-[0_0_15px_rgba(255,219,60,0.1)] rounded-full border border-secondary-container/20">Final</div>
            <div class="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Cuartos</div>
            <div class="w-[200px] text-center text-sm font-bold text-on-surface-variant tracking-wider uppercase bg-background py-2">Octavos</div>
          </div>

          <div id="bracket-content" class="flex gap-16 relative w-1/2 h-full py-16">
            <div class="col-span-full flex items-center justify-center w-full">
              <div class="flex flex-col items-center gap-4">
                <div class="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span class="text-on-surface-variant text-sm font-medium">Cargando bracket...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <nav class="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe z-50 rounded-t-xl bg-surface-container/80 dark:bg-surface-container/80 backdrop-blur-lg">
      <a data-nav="matches" class="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant opacity-70 hover:bg-on-surface/5 active:scale-90 transition-all duration-200 p-2 rounded-xl" href="#matches">
        <span class="material-symbols-outlined mb-1">calendar_today</span>
        <span class="text-xs font-bold">Matches</span>
      </a>
      <a data-nav="bracket" class="flex flex-col items-center justify-center bg-secondary-container dark:bg-secondary-container text-on-secondary-container dark:text-on-secondary-container rounded-full px-5 py-1 active:scale-90 transition-all duration-200" href="#bracket">
        <span class="material-symbols-outlined mb-1" style="font-variation-settings: 'FILL' 1;">account_tree</span>
        <span class="text-xs font-bold">Brackets</span>
      </a>
      <a data-nav="simulator" class="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant opacity-70 hover:bg-on-surface/5 active:scale-90 transition-all duration-200 p-2 rounded-xl" href="#simulator">
        <span class="material-symbols-outlined mb-1">analytics</span>
        <span class="text-xs font-bold">Simulator</span>
      </a>
    </nav>
  `;

  setTimeout(() => {
    const bracketContainer = container.querySelector('#bracketContainer') as HTMLElement;
    if (bracketContainer && window.innerWidth < 1200) {
      bracketContainer.scrollLeft = (bracketContainer.scrollWidth - bracketContainer.clientWidth) / 2;
    }
  }, 0);

  // Fetch knockout matches from API
  loadBracket(container);

  return container;
}

async function loadBracket(container: HTMLElement): Promise<void> {
  const bracketContent = container.querySelector('#bracket-content');
  if (!bracketContent) return;

  try {
    const matches = await getKnockoutMatches();

    const roundOf16 = matches.filter((m) => m.stage === 'ROUND_OF_16');
    const quarterFinals = matches.filter((m) => m.stage === 'QUARTER_FINALS');
    const semiFinals = matches.filter((m) => m.stage === 'SEMI_FINALS');
    const finalMatch = matches.find((m) => m.stage === 'FINAL');

    // Split round of 16 into left (top half) and right (bottom half)
    const leftR16 = roundOf16.slice(0, 4);
    const rightR16 = roundOf16.slice(4, 8);

    bracketContent.innerHTML = `
      <div class="flex gap-16 relative w-1/2 h-full py-16">
        <div class="flex flex-col justify-between w-[220px] h-full relative z-10">
          ${leftR16.length > 0 ? leftR16.map((m) => createBracketMatchFromDTO(m)).join('') : createBracketMatch('1A', '2B')}
        </div>
        <div class="flex flex-col justify-around w-[220px] h-full relative z-10 py-16">
          <div class="absolute -left-16 top-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
          <div class="absolute -left-16 bottom-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
          ${quarterFinals.length > 0 ? createBracketMatchFromDTO(quarterFinals[0]!) : createBracketMatchTBD()}
          ${quarterFinals.length > 1 ? createBracketMatchFromDTO(quarterFinals[1]!) : createBracketMatchTBD()}
        </div>
      </div>

      <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-full flex flex-col justify-center items-center gap-16 z-20">
        <div class="absolute left-0 top-[25%] h-[50%] w-px bg-outline-variant z-0"></div>
        <div class="absolute right-0 top-[25%] h-[50%] w-px bg-outline-variant z-0"></div>
        <div class="absolute left-4 top-[25%] -translate-y-1/2 w-[180px]">
          ${semiFinals.length > 0 ? createBracketMatchFromDTO(semiFinals[0]!) : createBracketMatchCenter()}
        </div>
        <div class="absolute right-4 top-[25%] -translate-y-1/2 w-[180px]">
          ${semiFinals.length > 1 ? createBracketMatchFromDTO(semiFinals[1]!) : createBracketMatchCenter()}
        </div>
        <div class="absolute left-4 bottom-[25%] translate-y-1/2 w-[180px]">
          ${semiFinals.length > 2 ? createBracketMatchFromDTO(semiFinals[2]!) : createBracketMatchCenter()}
        </div>
        <div class="absolute right-4 bottom-[25%] translate-y-1/2 w-[180px]">
          ${semiFinals.length > 3 ? createBracketMatchFromDTO(semiFinals[3]!) : createBracketMatchCenter()}
        </div>
        <div class="pitch-glass w-[260px] rounded-xl p-4 border border-secondary-container/50 shadow-[0_0_30px_rgba(255,219,60,0.15)] relative z-30 bg-surface-container/90">
          <div class="absolute -left-20 top-1/2 w-20 h-px bg-outline-variant z-0"></div>
          <div class="absolute -right-20 top-1/2 w-20 h-px bg-outline-variant z-0"></div>
          <div class="text-center mb-3">
            <span class="inline-block bg-secondary-container/20 text-secondary-container px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider border border-secondary-container/30">World Cup Final</span>
          </div>
          <div class="flex flex-col gap-3 relative z-10">
            ${finalMatch ? createFinalContent(finalMatch) : createFinalPlaceholder()}
          </div>
        </div>
      </div>

      <div class="flex gap-16 relative w-1/2 h-full py-16 flex-row-reverse">
        <div class="flex flex-col justify-between w-[220px] h-full relative z-10">
          ${rightR16.length > 0 ? rightR16.map((m) => createBracketMatchFromDTO(m, true)).join('') : createBracketMatch('1B', '2A', true)}
        </div>
        <div class="flex flex-col justify-around w-[220px] h-full relative z-10 py-16">
          <div class="absolute -right-16 top-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
          <div class="absolute -right-16 bottom-[12.5%] h-[25%] w-px bg-outline-variant z-0"></div>
          ${quarterFinals.length > 2 ? createBracketMatchFromDTO(quarterFinals[2]!) : createBracketMatchTBD()}
          ${quarterFinals.length > 3 ? createBracketMatchFromDTO(quarterFinals[3]!) : createBracketMatchTBD()}
        </div>
      </div>
    `;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    bracketContent.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center w-full py-20 gap-4">
        <span class="material-symbols-outlined text-error text-5xl">error_outline</span>
        <p class="text-on-surface-variant text-center">Error al cargar el bracket.</p>
        <p class="text-error text-xs text-center max-w-md">${message}</p>
        <button id="retry-bracket" class="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold hover:opacity-90 transition-opacity">
          Reintentar
        </button>
      </div>
    `;

    const retryBtn = bracketContent.querySelector('#retry-bracket');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => loadBracket(container));
    }
  }
}

function createBracketMatchFromDTO(match: MatchDTO, reversed = false): string {
  const rowClass = reversed ? 'flex-row-reverse' : '';
  const flagClass = reversed ? 'flex-row-reverse' : '';
  const hasScore = match.homeScore !== undefined && match.awayScore !== undefined;
  const isFinished = match.status === 'finished';
  const opacityClass = isFinished ? '' : 'opacity-50';

  return `
    <div class="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative">
      <div class="absolute ${reversed ? '-left-16' : '-right-16'} top-1/2 w-16 h-px bg-outline-variant z-0 group-hover:bg-primary transition-colors"></div>
      <div class="flex flex-col gap-2 relative z-10">
        <div class="flex justify-between items-center ${opacityClass} ${rowClass}">
          <div class="flex items-center gap-2 ${flagClass}">
            ${match.homeFlag ? `<img src="${match.homeFlag}" class="w-4 h-3 rounded-sm border border-outline-variant/30" alt="${match.homeTeam}" />` : `<div class="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>`}
            <span class="text-base text-on-surface">${match.homeTeam}</span>
          </div>
          <span class="text-sm font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}">${hasScore ? match.homeScore : '-'}</span>
        </div>
        <div class="w-full h-px bg-outline-variant/20"></div>
        <div class="flex justify-between items-center ${opacityClass} ${rowClass}">
          <div class="flex items-center gap-2 ${flagClass}">
            ${match.awayFlag ? `<img src="${match.awayFlag}" class="w-4 h-3 rounded-sm border border-outline-variant/30" alt="${match.awayTeam}" />` : `<div class="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>`}
            <span class="text-base text-on-surface">${match.awayTeam}</span>
          </div>
          <span class="text-sm font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}">${hasScore ? match.awayScore : '-'}</span>
        </div>
      </div>
    </div>
  `;
}

function createFinalContent(match: MatchDTO): string {
  const hasScore = match.homeScore !== undefined && match.awayScore !== undefined;
  const isFinished = match.status === 'finished';

  return `
    <div class="flex justify-between items-center">
      <div class="flex items-center gap-3">
        ${match.homeFlag ? `<img src="${match.homeFlag}" class="w-6 h-4 rounded-sm border border-outline-variant/30" alt="${match.homeTeam}" />` : `<div class="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>`}
        <span class="text-lg font-bold text-on-surface">${match.homeTeam}</span>
      </div>
      <span class="text-lg font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}">${hasScore ? match.homeScore : '-'}</span>
    </div>
    <div class="w-full h-px bg-gradient-to-r from-transparent via-secondary-container/30 to-transparent"></div>
    <div class="flex justify-between items-center">
      <div class="flex items-center gap-3">
        ${match.awayFlag ? `<img src="${match.awayFlag}" class="w-6 h-4 rounded-sm border border-outline-variant/30" alt="${match.awayTeam}" />` : `<div class="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>`}
        <span class="text-lg font-bold text-on-surface">${match.awayTeam}</span>
      </div>
      <span class="text-lg font-medium ${isFinished ? 'text-secondary-container font-bold' : 'text-on-surface-variant'}">${hasScore ? match.awayScore : '-'}</span>
    </div>
  `;
}

function createFinalPlaceholder(): string {
  return `
    <div class="flex justify-between items-center opacity-30">
      <div class="flex items-center gap-3">
        <div class="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>
        <span class="text-lg font-bold text-on-surface">W SF1</span>
      </div>
      <span class="text-lg font-medium text-on-surface-variant">-</span>
    </div>
    <div class="w-full h-px bg-gradient-to-r from-transparent via-secondary-container/30 to-transparent"></div>
    <div class="flex justify-between items-center opacity-30">
      <div class="flex items-center gap-3">
        <div class="w-6 h-4 bg-surface-container-high rounded border border-outline-variant/30"></div>
        <span class="text-lg font-bold text-on-surface">W SF2</span>
      </div>
      <span class="text-lg font-medium text-on-surface-variant">-</span>
    </div>
  `;
}

// Fallback functions for when API data is not available
function createBracketMatch(home: string, away: string, reversed = false): string {
  const rowClass = reversed ? 'flex-row-reverse' : '';
  const flagClass = reversed ? 'flex-row-reverse' : '';

  return `
    <div class="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative">
      <div class="absolute ${reversed ? '-left-16' : '-right-16'} top-1/2 w-16 h-px bg-outline-variant z-0 group-hover:bg-primary transition-colors"></div>
      <div class="flex flex-col gap-2 relative z-10">
        <div class="flex justify-between items-center opacity-50 ${rowClass}">
          <div class="flex items-center gap-2 ${flagClass}">
            <div class="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>
            <span class="text-base text-on-surface">${home}</span>
          </div>
          <span class="text-sm font-medium text-on-surface-variant">-</span>
        </div>
        <div class="w-full h-px bg-outline-variant/20"></div>
        <div class="flex justify-between items-center opacity-50 ${rowClass}">
          <div class="flex items-center gap-2 ${flagClass}">
            <div class="w-4 h-3 bg-surface-container-high rounded border border-outline-variant/30"></div>
            <span class="text-base text-on-surface">${away}</span>
          </div>
          <span class="text-sm font-medium text-on-surface-variant">-</span>
        </div>
      </div>
    </div>
  `;
}

function createBracketMatchTBD(): string {
  return `
    <div class="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative border-dashed border-outline-variant/50">
      <div class="absolute -left-16 top-1/2 w-16 h-px bg-outline-variant z-0"></div>
      <div class="absolute -right-16 top-1/2 w-16 h-px bg-outline-variant z-0"></div>
      <div class="flex flex-col gap-2 relative z-10 items-center justify-center h-12">
        <span class="text-sm font-bold text-on-surface-variant opacity-50">TBD</span>
      </div>
    </div>
  `;
}

function createBracketMatchCenter(): string {
  return `
    <div class="pitch-glass rounded-xl p-3 cursor-pointer hover:bg-surface-bright transition-all group relative border-dashed border-outline-variant/50">
      <div class="absolute -left-4 top-1/2 w-4 h-px bg-outline-variant z-0"></div>
      <div class="absolute -right-12 top-1/2 w-12 h-px bg-outline-variant z-0"></div>
      <div class="flex flex-col gap-2 relative z-10 items-center justify-center h-12">
        <span class="text-sm font-bold text-on-surface-variant opacity-50">TBD</span>
      </div>
    </div>
  `;
}

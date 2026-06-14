import { getTodayMatches, type MatchDTO } from '../services/api';

export function renderMatchesPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'bg-background text-on-background font-body-md antialiased min-h-screen pb-24 md:pb-0 bg-pitch-pattern bg-fixed';

  container.innerHTML = `
    <header class="fixed top-0 w-full z-50 bg-background/80 dark:bg-background/80 backdrop-blur-md border-b border-outline-variant/15 flex items-center justify-between px-4 h-16 w-full max-w-7xl mx-auto">
      <button aria-label="Menu" class="text-on-surface-variant hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 flex items-center justify-center">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">sports_soccer</span>
      </button>
      <h1 class="text-2xl font-extrabold tracking-tighter text-primary">WORLD CUP 2026</h1>
      <button aria-label="User profile" class="text-on-surface-variant hover:bg-white/5 transition-colors p-2 rounded-full active:scale-95 flex items-center justify-center overflow-hidden w-8 h-8 bg-surface-container">
        <span class="material-symbols-outlined">person</span>
      </button>
    </header>

    <main class="pt-24 px-4 max-w-7xl mx-auto">
      <div class="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <h2 class="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">PARTIDOS DE HOY</h2>
          <p class="text-base text-on-surface-variant mt-1 capitalize" id="current-date"></p>
        </div>
        <div class="glass-panel px-4 py-2 rounded-lg inline-flex items-center gap-2 self-start md:self-end">
          <span class="material-symbols-outlined text-secondary-container text-sm">schedule</span>
          <span class="text-sm font-medium text-secondary-container" id="current-time"></span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="matches-grid">
        <div class="col-span-full flex items-center justify-center py-20">
          <div class="flex flex-col items-center gap-4">
            <div class="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span class="text-on-surface-variant text-sm font-medium">Cargando partidos...</span>
          </div>
        </div>
      </div>
    </main>

    <nav class="fixed bottom-0 w-full z-50 rounded-t-xl bg-surface-container/80 dark:bg-surface-container/80 backdrop-blur-lg border-t border-outline-variant/10 shadow-lg fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe md:hidden">
      <button data-nav="matches" class="flex flex-col items-center justify-center transition-all duration-200">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">calendar_today</span>
        <span class="text-xs font-bold mt-1">Matches</span>
      </button>
      <button data-nav="bracket" class="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant hover:bg-on-surface/5 active:scale-90 transition-all duration-200">
        <span class="material-symbols-outlined">account_tree</span>
        <span class="text-xs font-bold mt-1">Brackets</span>
      </button>
      <button data-nav="simulator" class="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-surface-variant hover:bg-on-surface/5 active:scale-90 transition-all duration-200">
        <span class="material-symbols-outlined">analytics</span>
        <span class="text-xs font-bold mt-1">Simulator</span>
      </button>
    </nav>
  `;

  updateDateTime(container);
  setInterval(() => updateDateTime(container), 60000);

  // Fetch matches from API
  loadMatches(container);

  return container;
}

async function loadMatches(container: HTMLElement): Promise<void> {
  const matchesGrid = container.querySelector('#matches-grid');
  if (!matchesGrid) return;

  try {
    const matches = await getTodayMatches();

    if (matches.length === 0) {
      matchesGrid.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">
          <span class="material-symbols-outlined text-on-surface-variant text-5xl opacity-50">event_busy</span>
          <p class="text-on-surface-variant text-center">No hay partidos programados para hoy.</p>
          <button id="load-all-matches" class="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold hover:opacity-90 transition-opacity">
            Ver todos los partidos
          </button>
        </div>
      `;

      const loadAllBtn = matchesGrid.querySelector('#load-all-matches');
      if (loadAllBtn) {
        loadAllBtn.addEventListener('click', () => loadAllMatches(container));
      }
      return;
    }

    matchesGrid.innerHTML = '';
    matches.forEach((match) => {
      const matchCard = createMatchCard(match);
      matchesGrid.appendChild(matchCard);
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    matchesGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">
        <span class="material-symbols-outlined text-error text-5xl">error_outline</span>
        <p class="text-on-surface-variant text-center">Error al cargar los partidos.</p>
        <p class="text-error text-xs text-center max-w-md">${message}</p>
        <button id="retry-matches" class="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold hover:opacity-90 transition-opacity">
          Reintentar
        </button>
      </div>
    `;

    const retryBtn = matchesGrid.querySelector('#retry-matches');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => loadMatches(container));
    }
  }
}

async function loadAllMatches(container: HTMLElement): Promise<void> {
  const matchesGrid = container.querySelector('#matches-grid');
  if (!matchesGrid) return;

  matchesGrid.innerHTML = `
    <div class="col-span-full flex items-center justify-center py-20">
      <div class="flex flex-col items-center gap-4">
        <div class="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <span class="text-on-surface-variant text-sm font-medium">Cargando todos los partidos...</span>
      </div>
    </div>
  `;

  try {
    const { getMatches } = await import('../services/api');
    const matches = await getMatches();

    matchesGrid.innerHTML = '';
    matches.forEach((match) => {
      const matchCard = createMatchCard(match);
      matchesGrid.appendChild(matchCard);
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error desconocido';
    matchesGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-20 gap-4">
        <span class="material-symbols-outlined text-error text-5xl">error_outline</span>
        <p class="text-on-surface-variant text-center">Error al cargar los partidos.</p>
        <p class="text-error text-xs text-center max-w-md">${message}</p>
      </div>
    `;
  }
}

function createMatchCard(match: MatchDTO): HTMLElement {
  const article = document.createElement('article');
  article.className = 'glass-panel rounded-xl overflow-hidden relative group hover:-translate-y-1 transition-transform duration-300';

  let statusBadge = '';
  let scoreSection = '';
  let cardOpacity = '';

  if (match.status === 'live') {
    article.innerHTML = `<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-error to-[#ff5c5c]"></div>`;
    statusBadge = `
      <span class="inline-flex items-center gap-1 bg-error/20 text-error px-2 py-1 rounded-full text-xs uppercase tracking-wider font-bold">
        <span class="w-2 h-2 rounded-full bg-error pulse-live block"></span>
        EN VIVO - ${match.minute ?? ''}'
      </span>
    `;
    scoreSection = `
      <div class="bg-surface-container-high px-4 py-2 rounded-lg border border-outline-variant/30 flex items-center gap-3">
        <span class="text-2xl font-bold text-secondary-container">${match.homeScore ?? 0}</span>
        <span class="text-base text-on-surface-variant">-</span>
        <span class="text-2xl font-bold text-on-surface">${match.awayScore ?? 0}</span>
      </div>
    `;
  } else if (match.status === 'upcoming') {
    article.innerHTML = `<div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary-container to-secondary-fixed"></div>`;
    statusBadge = `
      <span class="inline-flex items-center gap-1 bg-surface-container-high text-on-surface-variant px-2 py-1 rounded-full text-xs uppercase tracking-wider font-bold border border-outline-variant/30">
        POR EMPEZAR
      </span>
    `;
    const kickoffDate = new Date(match.kickoff);
    const time = kickoffDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
    scoreSection = `
      <div class="text-2xl font-medium text-on-surface">
        ${time}
      </div>
    `;
  } else {
    article.innerHTML = `<div class="absolute top-0 left-0 w-full h-1 bg-surface-container-highest"></div>`;
    cardOpacity = 'opacity-70 hover:opacity-100 transition-opacity duration-300';
    article.className += ` ${cardOpacity}`;
    statusBadge = `
      <span class="inline-flex items-center gap-1 bg-surface-container-high text-on-surface-variant px-2 py-1 rounded-full text-xs uppercase tracking-wider font-bold border border-outline-variant/30">
        FINALIZADO
      </span>
    `;
    scoreSection = `
      <div class="bg-surface-container-high px-4 py-2 rounded-lg border border-outline-variant/30 flex items-center gap-3">
        <span class="text-2xl font-bold text-on-surface-variant">${match.homeScore ?? 0}</span>
        <span class="text-base text-on-surface-variant">-</span>
        <span class="text-2xl font-bold text-on-surface-variant">${match.awayScore ?? 0}</span>
      </div>
    `;
  }

  const teamNameClass = match.status === 'finished' ? 'text-on-surface-variant' : '';

  article.innerHTML += `
    <div class="p-4 flex flex-col h-full">
      <div class="flex justify-between items-center mb-4">
        ${statusBadge}
        <span class="text-xs text-on-surface-variant">${match.group ?? ''}</span>
      </div>
      <div class="flex items-center justify-between flex-grow">
        <div class="flex flex-col items-center gap-2 w-1/3">
          <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-variant bg-surface">
            <img alt="${match.homeTeam} Flag" class="w-full h-full object-cover" src="${match.homeFlag}" />
          </div>
          <span class="text-sm font-bold text-center ${teamNameClass}">${match.homeTeam}</span>
        </div>
        <div class="flex flex-col items-center justify-center w-1/3">
          ${scoreSection}
        </div>
        <div class="flex flex-col items-center gap-2 w-1/3">
          <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-variant bg-surface">
            <img alt="${match.awayTeam} Flag" class="w-full h-full object-cover" src="${match.awayFlag}" />
          </div>
          <span class="text-sm font-bold text-center ${teamNameClass}">${match.awayTeam}</span>
        </div>
      </div>
      <div class="mt-4 pt-2 border-t border-outline-variant/10 flex items-center justify-between text-on-surface-variant">
        <div class="flex items-center gap-1 text-xs">
          <span class="material-symbols-outlined text-base">stadium</span>
          <span>${match.stadium}</span>
        </div>
        <button class="text-primary hover:text-primary-fixed transition-colors">
          <span class="material-symbols-outlined text-xl">${match.status === 'upcoming' ? 'notifications_none' : 'chevron_right'}</span>
        </button>
      </div>
    </div>
  `;

  return article;
}

function updateDateTime(container: HTMLElement): void {
  const now = new Date();
  const dateEl = container.querySelector('#current-date');
  const timeEl = container.querySelector('#current-time');

  if (dateEl) {
    const optionsDate: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('es-ES', optionsDate);
  }

  if (timeEl) {
    const optionsTime: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: false };
    timeEl.textContent = now.toLocaleTimeString('es-ES', optionsTime);
  }
}

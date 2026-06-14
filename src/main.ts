import { renderMatchesPage } from './pages/matches';
import { renderBracketPage } from './pages/bracket';
import { renderSimulatorPage } from './pages/simulator';

type Page = 'matches' | 'bracket' | 'simulator';

function getInitialPage(): Page {
  const hash = window.location.hash.slice(1) as Page;
  if (['matches', 'bracket', 'simulator'].includes(hash)) {
    return hash;
  }
  return 'matches';
}

function navigate(page: Page): void {
  window.location.hash = page;
  renderPage(page);
}

function renderPage(page: Page): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = '';

  switch (page) {
    case 'matches':
      app.appendChild(renderMatchesPage());
      break;
    case 'bracket':
      app.appendChild(renderBracketPage());
      break;
    case 'simulator':
      app.appendChild(renderSimulatorPage());
      break;
  }

  updateNavState(page);
}

function updateNavState(page: Page): void {
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const navEl = el as HTMLElement;
    const target = navEl.dataset.nav as Page;
    
    navEl.classList.remove(
      'bg-secondary-container',
      'text-on-secondary-container',
      'rounded-full',
      'px-5',
      'py-1',
      'opacity-70'
    );
    
    if (target === page) {
      navEl.classList.add(
        'bg-secondary-container',
        'text-on-secondary-container',
        'rounded-full',
        'px-5',
        'py-1'
      );
    } else {
      navEl.classList.add('opacity-70');
    }
  });
}

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const navButton = target.closest('[data-nav]') as HTMLElement | null;
  
  if (navButton && navButton.dataset.nav) {
    e.preventDefault();
    const page = navButton.dataset.nav as Page;
    navigate(page);
  }
});

window.addEventListener('hashchange', () => {
  const page = getInitialPage();
  renderPage(page);
});

const initialPage = getInitialPage();
renderPage(initialPage);

(window as unknown as { navigate: (page: Page) => void }).navigate = navigate;

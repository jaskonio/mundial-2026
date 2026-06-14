import { test, expect } from '@playwright/test';

test.describe('Página de partidos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('debería mostrar el título "PARTIDOS DE HOY"', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('PARTIDOS DE HOY');
  });

  test('debería mostrar la fecha actual', async ({ page }) => {
    const dateEl = page.locator('#current-date');
    await expect(dateEl).toBeVisible();
    await expect(dateEl).not.toBeEmpty();
  });

  test('debería mostrar la hora actual', async ({ page }) => {
    const timeEl = page.locator('#current-time');
    await expect(timeEl).toBeVisible();
    await expect(timeEl).not.toBeEmpty();
  });

  test('debería mostrar al menos 3 partidos', async ({ page }) => {
    const matchCards = page.locator('#matches-grid article');
    const count = await matchCards.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('debería mostrar un partido en vivo con indicador', async ({ page }) => {
    const liveMatch = page.locator('article').filter({ hasText: 'EN VIVO' }).first();
    const count = await liveMatch.count();
    if (count === 0) {
      test.skip();
    }
    await expect(liveMatch).toBeVisible();
  });

  test('debería mostrar un partido por empezar', async ({ page }) => {
    const upcomingMatch = page.locator('article').filter({ hasText: 'POR EMPEZAR' }).first();
    await expect(upcomingMatch).toBeVisible();
  });

  test('debería mostrar un partido finalizado', async ({ page }) => {
    const finishedMatch = page.locator('article').filter({ hasText: 'FINALIZADO' }).first();
    await expect(finishedMatch).toBeVisible();
  });

  test('debería mostrar el estadio de cada partido', async ({ page }) => {
    const matchCards = page.locator('#matches-grid article');
    const count = await matchCards.count();
    const stadiumIcons = page.locator('article').locator('span.material-symbols-outlined').filter({ hasText: 'stadium' });
    await expect(stadiumIcons).toHaveCount(count);
  });

  test('debería mostrar las banderas de los equipos', async ({ page }) => {
    const matchCards = page.locator('#matches-grid article');
    const count = await matchCards.count();
    const flags = page.locator('article img[alt*="Flag"]');
    await expect(flags).toHaveCount(count * 2);
  });

  test('debería mostrar el grupo de cada partido', async ({ page }) => {
    const matchCards = page.locator('#matches-grid article');
    const count = await matchCards.count();
    const groups = page.locator('article').getByText(/GROUP_|Grupo/);
    await expect(groups).toHaveCount(count);
  });
});

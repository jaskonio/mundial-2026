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
    await expect(matchCards).toHaveCount(3);
  });

  test('debería mostrar un partido en vivo con indicador', async ({ page }) => {
    const liveMatch = page.locator('article').filter({ hasText: 'EN VIVO' });
    await expect(liveMatch).toBeVisible();
    await expect(liveMatch).toContainText('Argentina');
    await expect(liveMatch).toContainText('Brazil');
    await expect(liveMatch).toContainText('2');
    await expect(liveMatch).toContainText('1');
  });

  test('debería mostrar un partido por empezar', async ({ page }) => {
    const upcomingMatch = page.locator('article').filter({ hasText: 'POR EMPEZAR' });
    await expect(upcomingMatch).toBeVisible();
    await expect(upcomingMatch).toContainText('Spain');
    await expect(upcomingMatch).toContainText('Germany');
  });

  test('debería mostrar un partido finalizado', async ({ page }) => {
    const finishedMatch = page.locator('article').filter({ hasText: 'FINALIZADO' });
    await expect(finishedMatch).toBeVisible();
    await expect(finishedMatch).toContainText('France');
    await expect(finishedMatch).toContainText('Italy');
    await expect(finishedMatch).toContainText('0');
  });

  test('debería mostrar el estadio de cada partido', async ({ page }) => {
    const stadiums = page.locator('article').getByText(/Estadio|Stadium|City/);
    await expect(stadiums).toHaveCount(3);
  });

  test('debería mostrar las banderas de los equipos', async ({ page }) => {
    const flags = page.locator('article img[alt*="Flag"]');
    await expect(flags).toHaveCount(6);
  });

  test('debería mostrar el grupo de cada partido', async ({ page }) => {
    const groups = page.locator('article').getByText(/Grupo [ABC]/);
    await expect(groups).toHaveCount(3);
  });
});

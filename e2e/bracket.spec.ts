import { test, expect } from '@playwright/test';

test.describe('Página de bracket', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#bracket');
  });

  test('debería mostrar el título "Knockout Stage"', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('Knockout Stage');
  });

  test('debería mostrar la descripción', async ({ page }) => {
    await expect(page.locator('p')).toContainText('The road to glory');
  });

  test('debería mostrar los headers de las etapas', async ({ page }) => {
    await expect(page.locator('body')).toContainText('Octavos');
    await expect(page.locator('body')).toContainText('Cuartos');
    await expect(page.locator('body')).toContainText('Final');
  });

  test('debería mostrar el bracket con scroll horizontal', async ({ page }) => {
    const bracketContainer = page.locator('#bracketContainer');
    await expect(bracketContainer).toBeVisible();
  });

  test('debería mostrar partidos de octavos de final', async ({ page }) => {
    const roundOf16Matches = page.locator('body').getByText(/1A|2B|1C|2D|1E|2F|1G|2H/);
    await expect(roundOf16Matches.first()).toBeVisible();
  });

  test('debería mostrar el partido final destacado', async ({ page }) => {
    const finalMatch = page.locator('body').filter({ hasText: 'World Cup Final' });
    await expect(finalMatch).toBeVisible();
    await expect(finalMatch).toContainText('W SF1');
    await expect(finalMatch).toContainText('W SF2');
  });

  test('debería mostrar partidos TBD en cuartos y semis', async ({ page }) => {
    const tbdMatches = page.locator('body').getByText('TBD');
    const count = await tbdMatches.count();
    expect(count).toBeGreaterThan(0);
  });

  test('debería hacer scroll al centro en mobile', async ({ page }) => {
    const bracketContainer = page.locator('#bracketContainer');
    const scrollLeft = await bracketContainer.evaluate((el) => el.scrollLeft);
    
    const viewport = page.viewportSize();
    if (viewport && viewport.width < 1200) {
      expect(scrollLeft).toBeGreaterThan(0);
    }
  });
});

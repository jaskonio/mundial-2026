import { test, expect } from '@playwright/test';

test.describe('Página de simulador', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#simulator');
  });

  test('debería mostrar el título "Simulator"', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('Simulator');
  });

  test('debería mostrar la descripción', async ({ page }) => {
    await expect(page.locator('p')).toContainText('Predict the path to glory');
  });

  test('debería mostrar el botón de reset', async ({ page }) => {
    const resetBtn = page.locator('#reset-sim');
    await expect(resetBtn).toBeVisible();
    await expect(resetBtn).toContainText('Reset');
  });

  test('debería mostrar las pestañas de etapas', async ({ page }) => {
    await expect(page.locator('body')).toContainText('Round of 16');
    await expect(page.locator('body')).toContainText('Quarter-Finals');
    await expect(page.locator('body')).toContainText('Semi-Finals');
    await expect(page.locator('body')).toContainText('Final');
  });

  test('debería mostrar al menos 4 partidos de simulación', async ({ page }) => {
    const matchCards = page.locator('.match-card');
    await expect(matchCards).toHaveCount(4);
  });

  test('debería mostrar los números de partido', async ({ page }) => {
    await expect(page.locator('body')).toContainText('Match 49');
    await expect(page.locator('body')).toContainText('Match 50');
    await expect(page.locator('body')).toContainText('Match 51');
    await expect(page.locator('body')).toContainText('Match 52');
  });

  test('debería permitir seleccionar un ganador', async ({ page }) => {
    const firstMatch = page.locator('.match-card').first();
    const firstTeam = firstMatch.locator('.team-option').first();
    
    await firstTeam.click();
    
    await expect(firstTeam).toHaveClass(/selected/);
    await expect(firstTeam.locator('.check-icon')).toBeVisible();
  });

  test('debería deseleccionar al cambiar de opción en el mismo partido', async ({ page }) => {
    const firstMatch = page.locator('.match-card').first();
    const firstTeam = firstMatch.locator('.team-option').first();
    const secondTeam = firstMatch.locator('.team-option').nth(1);
    
    await firstTeam.click();
    await expect(firstTeam).toHaveClass(/selected/);
    
    await secondTeam.click();
    await expect(firstTeam).not.toHaveClass(/selected/);
    await expect(secondTeam).toHaveClass(/selected/);
  });

  test('debería permitir seleccionar ganadores en múltiples partidos', async ({ page }) => {
    const matchCards = page.locator('.match-card');
    
    for (let i = 0; i < await matchCards.count(); i++) {
      const match = matchCards.nth(i);
      const firstTeam = match.locator('.team-option').first();
      await firstTeam.click();
      await expect(firstTeam).toHaveClass(/selected/);
    }
    
    const selectedOptions = page.locator('.team-option.selected');
    await expect(selectedOptions).toHaveCount(4);
  });

  test('debería resetear todas las selecciones al hacer click en Reset', async ({ page }) => {
    const firstMatch = page.locator('.match-card').first();
    const firstTeam = firstMatch.locator('.team-option').first();
    
    await firstTeam.click();
    await expect(firstTeam).toHaveClass(/selected/);
    
    await page.click('#reset-sim');
    
    const selectedOptions = page.locator('.team-option.selected');
    await expect(selectedOptions).toHaveCount(0);
  });

  test('debería mostrar las banderas de los equipos', async ({ page }) => {
    const flags = page.locator('.match-card img[alt*="Flag"]');
    await expect(flags).toHaveCount(8);
  });

  test('debería mostrar los nombres de los equipos', async ({ page }) => {
    await expect(page.locator('body')).toContainText('Brazil');
    await expect(page.locator('body')).toContainText('Uruguay');
    await expect(page.locator('body')).toContainText('France');
    await expect(page.locator('body')).toContainText('Spain');
    await expect(page.locator('body')).toContainText('Argentina');
    await expect(page.locator('body')).toContainText('England');
  });
});

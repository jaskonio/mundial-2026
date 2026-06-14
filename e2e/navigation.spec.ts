import { test, expect } from '@playwright/test';

test.describe('Navegación entre pestañas', () => {
  test('debería mostrar la página de partidos por defecto', async ({ page }) => {
    await page.goto('/');
    
    await expect(page.locator('h2')).toContainText('PARTIDOS DE HOY');
    await expect(page.locator('#matches-grid')).toBeVisible();
  });

  test('debería navegar a bracket al hacer click en Brackets (mobile)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Bottom nav solo visible en mobile');
    
    await page.goto('/');
    await page.getByRole('link', { name: 'Brackets' }).click();
    
    await expect(page).toHaveURL('/bracket');
    await expect(page.locator('h2')).toContainText('Knockout Stage');
  });

  test('debería navegar a simulador al hacer click en Simulator (mobile)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Bottom nav solo visible en mobile');
    
    await page.goto('/');
    await page.getByRole('link', { name: 'Simulator' }).click();
    
    await expect(page).toHaveURL('/simulator');
    await expect(page.locator('h2')).toContainText('Simulator');
  });

  test('debería navegar de vuelta a partidos desde bracket (mobile)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Bottom nav solo visible en mobile');
    
    await page.goto('/bracket');
    await page.getByRole('link', { name: 'Matches' }).click();
    
    await expect(page).toHaveURL('/matches');
    await expect(page.locator('h2')).toContainText('PARTIDOS DE HOY');
  });

  test('debería navegar de vuelta a partidos desde simulador (mobile)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Bottom nav solo visible en mobile');
    
    await page.goto('/simulator');
    await page.getByRole('link', { name: 'Matches' }).click();
    
    await expect(page).toHaveURL('/matches');
    await expect(page.locator('h2')).toContainText('PARTIDOS DE HOY');
  });

  test('debería marcar la pestaña activa correctamente (mobile)', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Bottom nav solo visible en mobile');
    
    await page.goto('/');
    
    const matchesNav = page.getByRole('link', { name: 'Matches' });
    await expect(matchesNav).toHaveClass(/bg-secondary-container/);
    
    await page.getByRole('link', { name: 'Brackets' }).click();
    const bracketNav = page.getByRole('link', { name: 'Brackets' });
    await expect(bracketNav).toHaveClass(/bg-secondary-container/);
    
    await page.getByRole('link', { name: 'Simulator' }).click();
    const simulatorNav = page.getByRole('link', { name: 'Simulator' });
    await expect(simulatorNav).toHaveClass(/bg-secondary-container/);
  });

  test('debería navegar directamente por hash URL', async ({ page }) => {
    await page.goto('/bracket');
    await expect(page.locator('h2')).toContainText('Knockout Stage');
    
    await page.goto('/simulator');
    await expect(page.locator('h2')).toContainText('Simulator');
    
    await page.goto('/matches');
    await expect(page.locator('h2')).toContainText('PARTIDOS DE HOY');
  });
});

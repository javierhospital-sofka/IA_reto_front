import { expect, test } from '@playwright/test';

test('renders the folio entry screen', async ({ page }) => {
  await page.goto('/cotizador');

  await expect(page.getByRole('heading', { name: 'Cotizador de danos' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Crear u abrir folio' })).toBeVisible();
});
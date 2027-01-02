import { expect, test } from '@playwright/test';

// Google Analytics es el único servicio externo que usa el editor.
const ANALYTICS = /(^|\.)(googletagmanager\.com|google-analytics\.com)$/;

// Corta todo lo que sale a Internet y devuelve la lista de lo que lo ha intentado.
const blockInternet = async (page) => {
  const blocked = [];
  await page.route((url) => url.hostname !== '127.0.0.1', async (route) => {
    const { hostname, href } = new URL(route.request().url());
    if (!ANALYTICS.test(hostname)) blocked.push(href);
    await route.abort();
  });
  return blocked;
};

test.describe('Editor without access to the Internet', () => {
  test('keeps its styles', async ({ page }) => {
    const blocked = await blockInternet(page);
    await page.goto('/?locale=es');

    // Bulma pinta los botones primarios; sin él quedan con el gris del navegador.
    await page.locator('file-menu #fileInput').setInputFiles({
      name: 'numeros.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ type: 'numerical', data: { a: ['1', '2', '3'], b: ['8', '9', '10'] } }))
    });
    const learn = page.getByRole('button', { name: /Aprender a reconocer números/i });
    await expect(learn).toHaveCSS('background-color', 'rgb(0, 209, 178)');

    expect(blocked.filter((url) => url.includes('bulma'))).toEqual([]);
  });
});

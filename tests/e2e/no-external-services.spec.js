import { expect, test } from '@playwright/test';
import { waitForTrainingToFinish } from './helpers/training.js';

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

// Un sonido con toda la energía en una banda de frecuencias: 43 instantes de 232 valores.
const FRAMES = 43;
const FRAME_SIZE = 232;
const sound = (band) => ({
  rawAudio: { data: { 0: 0 }, sampleRateHz: 44100 },
  spectrogram: {
    data: Object.fromEntries(
      Array.from({ length: FRAMES * FRAME_SIZE }, (_, i) => [i, Math.abs((i % FRAME_SIZE) - band) < 10 ? 2 : -0.5])
    ),
    frameSize: FRAME_SIZE
  }
});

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

    expect(blocked).toEqual([]);
  });

  test('learns sounds', async ({ page }) => {
    const blocked = await blockInternet(page);
    const models = [];
    page.on('request', (request) => {
      if (request.url().includes('/models/speech-commands')) models.push(request.url());
    });
    await page.goto('/?locale=es');
    await expect(page.locator('file-menu #fileInput')).toBeAttached();
    expect(models).toEqual([]);

    await page.locator('file-menu #fileInput').setInputFiles({
      name: 'sonidos.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({
        type: 'audio',
        data: { grave: [0, 1, 2].map((i) => sound(20 + i)), agudo: [0, 1, 2].map((i) => sound(180 + i)) }
      }))
    });
    await page.locator('model-learn').getByRole('button', { name: /Aprende a reconocer sonidos/i }).click();
    await waitForTrainingToFinish(page);

    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('lmlModel')).data.type)).toBe('audio');
    expect(models.length).toBeGreaterThan(0);
    expect(blocked).toEqual([]);
  });
});

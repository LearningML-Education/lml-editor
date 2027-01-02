import { expect, test } from '@playwright/test';

const DATASET = {
  name: 'numeros.json',
  mimeType: 'application/json',
  buffer: Buffer.from(JSON.stringify({ type: 'numerical', data: { a: ['1', '2', '3'], b: ['8', '9', '10'] } }))
};

const startAgain = {
  'File → New': async (page, { file, create }) => {
    await page.locator('file-menu').getByText(file, { exact: true }).click();
    await page.locator('file-menu').getByText(create, { exact: true }).click();
  },
  'the genie': async (page) => {
    await page.locator('main-menu').getByRole('img', { name: /LearningML/ }).click();
  }
};

test.describe('Start a new project', () => {
  for (const [name, start] of Object.entries(startAgain)) {
    test(`keeps the language with ${name}`, async ({ page }) => {
      await page.goto('/?locale=es');
      await page.locator('file-menu #fileInput').setInputFiles(DATASET);
      await expect(page.locator('dataset-manager')).toHaveCount(2);

      await start(page, { file: 'Archivo', create: 'Nuevo' });

      await expect(page.getByRole('heading', { name: 'Reconocimiento de textos' })).toBeVisible();
      await expect(page.locator('dataset-manager')).toHaveCount(0);
    });
  }

  test('keeps a language chosen in the menu', async ({ page }) => {
    await page.goto('/?locale=es');
    await page.locator('language-menu').getByText('Français', { exact: true }).evaluate((el) => el.click());
    await expect(page.locator('file-menu').getByText('Fichier', { exact: true })).toBeVisible();

    await startAgain['the genie'](page);
    await page.waitForURL(/locale=fr/);
    await expect(page.locator('file-menu').getByText('Fichier', { exact: true })).toBeVisible();
  });
});

import { expect, test } from '@playwright/test';
import { waitForTrainingToFinish } from './helpers/training.js';

const dataset = (type, data) => ({
  name: `${type}.json`,
  mimeType: 'application/json',
  buffer: Buffer.from(JSON.stringify({ type, data }))
});

// El punto 2,1.2 está junto a «cerca», pero en la misma dirección que «lejos».
const NUMBERS = dataset('numerical', {
  cerca: ['1,1', '1.1,1', '1,1.1'],
  lejos: ['100,60', '101,60', '100,61']
});
const TEXTS = dataset('text', {
  saludo: ['hola', 'buenos dias', 'buenas tardes'],
  despedida: ['adios', 'hasta luego', 'hasta pronto']
});

const openKNN = async (page, file) => {
  await page.goto('/?locale=es');
  await page.locator('file-menu #fileInput').setInputFiles(file);
  await page.getByRole('button', { name: 'Avanzado' }).click();
  await page.getByRole('listitem').getByText('Aprender', { exact: true }).click();
  await page.locator('model-learn select').first().selectOption('knn');
};

const distance = (page) => page.locator('model-learn').getByLabel('Distancia:');

test.describe('KNN distance', () => {
  test('starts as euclidean for numbers and cosine for texts', async ({ page }) => {
    await openKNN(page, NUMBERS);
    await expect(distance(page)).toHaveValue('euclidean');

    // Cargar otro tipo de datos vuelve a la distancia inicial de ese tipo.
    await page.locator('file-menu #fileInput').setInputFiles(TEXTS);
    await page.locator('model-learn select').first().selectOption('knn');
    await expect(distance(page)).toHaveValue('cosine');
  });

  for (const [value, winner] of [['euclidean', 'cerca'], ['cosine', 'lejos']]) {
    test(`is used to classify and is saved with the model (${value})`, async ({ page }) => {
      await openKNN(page, NUMBERS);
      await page.locator('#numofneighbours').fill('3');
      await distance(page).selectOption(value);
      await page.locator('model-learn').getByRole('button', { name: /Aprender a reconocer n[uú]meros/i }).click();
      await waitForTrainingToFinish(page);

      await expect.poll(() => page.evaluate(() =>
        JSON.parse(localStorage.getItem('lmlModel') || '{}').model?.metadata.hyperparameters
      )).toEqual({ K: 3, distance: value });

      await page.getByRole('listitem').getByText('Probar', { exact: true }).click();
      const modelEval = page.locator('model-eval').first();
      await modelEval.locator('#numberInput').fill('2,1.2');
      await modelEval.getByRole('button', { name: /Comprobar/i }).click();
      await expect(modelEval.locator('progress.progress').first()).toBeVisible();
      expect(await modelEval.evaluate((el) => el.results?.[0]?.[0])).toBe(winner);
    });
  }

  test('can be chosen in the playground', async ({ page }) => {
    await openKNN(page, NUMBERS);
    await page.locator('main-menu').getByText('Laboratorio de ML').click();
    const playground = page.locator('model-playground');
    await playground.locator('select').filter({ hasText: 'KNN' }).selectOption('knn');

    const selector = playground.getByLabel('Distancia');
    await expect(selector).toHaveValue('euclidean');
    await selector.selectOption('cosine');
    await playground.locator('button.is-primary').last().click();
    await expect.poll(() => playground.evaluate((el) => el.currentModel?.hyperparams))
      .toEqual({ K: 7, distance: 'cosine' });
  });
});

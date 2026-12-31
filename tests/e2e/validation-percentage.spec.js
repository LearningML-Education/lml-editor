import { expect, test } from '@playwright/test';
import { waitForTrainingToFinish } from './helpers/training.js';

const smallDataset = {
  name: 'pequeno.json',
  mimeType: 'application/json',
  buffer: Buffer.from(JSON.stringify({
    type: 'numerical',
    data: {
      bajo: ['1,1', '1,2', '2,1', '2,2', '1,3'],
      alto: ['8,8', '8,9', '9,8', '9,9', '8,7']
    }
  }))
};

const openAdvancedMode = async (page, algorithm) => {
  await page.goto('/?locale=es');
  await page.locator('file-menu #fileInput').setInputFiles(smallDataset);
  await page.getByRole('button', { name: 'Avanzado' }).click();
  await page.getByRole('listitem').getByText('Aprender', { exact: true }).click();
  const select = page.locator('model-learn select').first();
  await expect(select).toBeVisible();
  await select.selectOption(algorithm);
  await select.dispatchEvent('click');
};

const train = async (page, percentage) => {
  await page.locator('#percentageforvalidation').fill(String(percentage));
  await page.locator('model-learn').getByRole('button', { name: /Aprender a reconocer n[uú]meros/i }).click();
  await waitForTrainingToFinish(page, { timeout: 30_000 });
};

const matrix = (page) => page.locator('#confusionMatrixModalFrame');

test.describe('Percentage of samples for validation', () => {
  test('cannot go over 90 %, which still leaves data on both sides', async ({ page }) => {
    await openAdvancedMode(page, 'knn');

    const slider = page.locator('#percentageforvalidation');
    await slider.focus();
    await slider.press('End');
    await expect(slider).toHaveValue('90');

    await train(page, 90);
    await expect(matrix(page)).toBeVisible();
  });

  for (const algorithm of ['ann', 'knn', 'nb']) {
    test(`trains without a confusion matrix when no sample is reserved (${algorithm})`, async ({ page }) => {
      await openAdvancedMode(page, algorithm);

      // 5 % of 10 examples rounds down to 0.
      await train(page, 5);
      await expect(matrix(page)).toHaveCount(0);

      // Moving the slider afterwards must not reveal an empty matrix.
      await page.locator('#percentageforvalidation').fill('50');
      await expect(matrix(page)).toHaveCount(0);
    });
  }

  for (const viewport of [{ width: 1280, height: 720 }, { width: 768, height: 1024 }]) {
    test(`shows both training charts without scrolling (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await openAdvancedMode(page, 'ann');
      await page.setViewportSize(viewport);
      await train(page, 20);

      await expect(page.locator('#learningHistoryModalFrame')).toBeInViewport({ ratio: 1 });
      await expect(matrix(page)).toBeInViewport({ ratio: 1 });
    });
  }
});

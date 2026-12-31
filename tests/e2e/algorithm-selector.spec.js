import { expect, test } from '@playwright/test';
import { smallDataset } from './helpers/datasets.js';
import { waitForTrainingToFinish } from './helpers/training.js';

const openLearnTab = (page) =>
  page.getByRole('listitem').getByText('Aprender', { exact: true }).click();

const selector = (page) => page.locator('model-learn select').first();

const currentModel = (page) =>
  page.locator('file-menu').evaluate((el) => {
    const model = el._modelConsumer.value;
    return {
      algorithm: model.getAlgorithmName(),
      trained: Boolean(model.model || model.isTrained),
      K: model.hyperparams?.K
    };
  });

const train = async (page) => {
  await page.locator('model-learn').getByRole('button', { name: /Aprender a reconocer n[uú]meros/i }).click();
  await waitForTrainingToFinish(page);
};

const basicButton = (page) => page.getByRole('button', { name: /^(Basic|Básico)$/ });

const closeCharts = (page) =>
  page.locator('model-learn .modal.is-active').getByRole('button', { name: 'Cerrar' }).click();

test.describe('Algorithm selector', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/?locale=es');
    await page.locator('file-menu #fileInput').setInputFiles(smallDataset);
    await page.getByRole('button', { name: 'Avanzado' }).click();
    await openLearnTab(page);
  });

  for (const [option, name] of [['knn', 'KNN'], ['nb', 'NaiveBayes']]) {
    test(`basic mode always uses the neural network (${option})`, async ({ page }) => {
      await selector(page).selectOption(option);
      expect((await currentModel(page)).algorithm).toBe(name);

      await basicButton(page).click();
      await train(page);
      expect(await currentModel(page)).toMatchObject({ algorithm: 'LMLSequential', trained: true });

      await page.getByRole('button', { name: 'Avanzado' }).click();
      await openLearnTab(page);
      await expect(selector(page)).toHaveValue('ann');
    });
  }

  test('switching to basic mode keeps a trained neural network', async ({ page }) => {
    await train(page);
    await closeCharts(page);

    await basicButton(page).click();
    expect(await currentModel(page)).toMatchObject({ algorithm: 'LMLSequential', trained: true });
  });

  test('shows the algorithm in use after visiting the playground, and trains it', async ({ page }) => {
    await selector(page).selectOption('knn');

    await page.locator('main-menu').getByText('Laboratorio de ML').click();
    const playground = page.locator('model-playground');
    await expect(playground).toBeVisible();
    await playground.evaluate((el) => el.dispatchEvent(new CustomEvent('back-to-editor')));
    await openLearnTab(page);

    await expect(selector(page)).toHaveValue('knn');
    await page.locator('#numofneighbours').fill('7');
    await train(page);
    expect(await currentModel(page)).toEqual({ algorithm: 'KNN', trained: true, K: 7 });
  });

  test('keeps the trained model when the selector is opened without changing it', async ({ page }) => {
    await train(page);
    await closeCharts(page);

    await selector(page).click();
    await page.keyboard.press('Escape');
    expect(await currentModel(page)).toMatchObject({ algorithm: 'LMLSequential', trained: true });
  });
});

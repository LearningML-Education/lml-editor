import path from 'node:path';
import { expect, test } from '@playwright/test';
import { waitForTrainingToFinish } from './helpers/training.js';

const fixture = (name) => path.join(process.cwd(), 'tests/fixtures', name);

const uploadDataset = async (page, name) => {
  await page.locator('file-menu #fileInput').setInputFiles(fixture(name));
};

const datasetLabels = (page) =>
  page.locator('file-menu').evaluate((el) => [...el._datasetConsumer.value.keys()].sort());

test.describe('Editor state after loading a dataset', () => {
  test('discards the model trained with the previous data', async ({ page }) => {
    const dialogs = [];
    page.on('dialog', async (dialog) => {
      dialogs.push(dialog.message());
      await dialog.accept();
    });

    await page.goto('/?locale=es');
    await uploadDataset(page, 'iris.json');

    const modelLearn = page.locator('model-learn');
    await modelLearn.getByRole('button', { name: /Aprender a reconocer n[uú]meros/i }).click();
    await waitForTrainingToFinish(page);

    const trainedMessage = modelLearn.getByText(/segundos en construirse|seconds to build/i);
    await expect(trainedMessage).toBeVisible();

    const modelEval = page.locator('model-eval').first();
    await modelEval.locator('#numberInput').fill('5.1,3.5,1.4,0.2');
    await modelEval.getByRole('button', { name: /Comprobar/i }).click();
    await expect(modelEval.locator('progress.progress').first()).toBeVisible();

    // The production build renames classes; the dev server used here does not.
    await page.locator('file-menu').evaluate((el) => {
      const model = el._modelConsumer.value;
      window.previousModel = model;
      Object.defineProperty(model.constructor, 'name', { value: 'Kye', configurable: true });
    });

    await uploadDataset(page, 'insectos.json');
    await expect.poll(() => datasetLabels(page)).toContain('hormiga');

    const state = await page.locator('file-menu').evaluate((el) => {
      const model = el._modelConsumer.value;
      return {
        replaced: model !== window.previousModel,
        sameAlgorithm: model.getAlgorithmName() === window.previousModel.getAlgorithmName(),
        trained: Boolean(model.model || model.isTrained)
      };
    });
    expect(state).toEqual({ replaced: true, sameAlgorithm: true, trained: false });

    await expect(trainedMessage).toHaveCount(0);
    await expect(modelEval.locator('progress.progress')).toHaveCount(0);

    await page.locator('file-menu').evaluate((el) => el.saveModel());
    await expect.poll(() => dialogs.length).toBe(1);
  });

  test('shows the dataset name, also after the user has edited it', async ({ page }) => {
    await page.goto('/?locale=es');
    const nameInput = page.getByPlaceholder('Nombre del modelo');

    await uploadDataset(page, 'iris.json');
    await expect(nameInput).toHaveValue('iris');

    await nameInput.fill('mis flores');
    await nameInput.press('Tab');
    await expect(nameInput).toHaveValue('mis flores');

    await uploadDataset(page, 'iris.json');
    await expect(nameInput).toHaveValue('iris');

    await uploadDataset(page, 'insectos.json');
    await expect(nameInput).toHaveValue('insectos');
  });
});

import { expect } from '@playwright/test';

export const waitForTrainingToFinish = async (page, { timeout = 150_000 } = {}) => {
  // Locators pierce the Shadow DOM; document.querySelector does not.
  const modelLearn = page.locator('model-learn').first();
  const app = page.locator('lml-app');
  let apiError = '';

  await expect
    .poll(async () => {
      apiError = await app.evaluate((el) => String(el.apiErrorMessage || '').trim());
      if (apiError) return 'api-error';
      return (await modelLearn.evaluate((el) => Boolean(el.modelHasBeenTrained)))
        ? 'trained'
        : 'training';
    }, { timeout })
    .not.toBe('training');

  if (apiError) {
    throw new Error(`Training ended with API error: ${apiError}`);
  }
};

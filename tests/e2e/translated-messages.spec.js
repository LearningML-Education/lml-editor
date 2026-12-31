import { expect, test } from '@playwright/test';

const CASES = [
  { locale: 'en', message: /^Wrong file\./, placeholder: 'Introduce numbers separated by commas' },
  { locale: 'es', message: /^Fichero erróneo\./, placeholder: 'Introduce números separados por comas' }
];

test.describe('Messages follow the interface language', () => {
  for (const { locale, message, placeholder } of CASES) {
    test(`wrong file notice and number field (${locale})`, async ({ page }) => {
      const dialogs = [];
      page.on('dialog', async (dialog) => {
        dialogs.push(dialog.message());
        await dialog.accept();
      });

      await page.goto(`/?locale=${locale}`);
      const fileInput = page.locator('file-menu #fileInput');
      await fileInput.setInputFiles({
        name: 'broken.json',
        mimeType: 'application/json',
        buffer: Buffer.from('this is not a dataset')
      });
      await expect.poll(() => dialogs).toEqual([expect.stringMatching(message)]);

      await fileInput.setInputFiles('tests/fixtures/iris.json');
      await expect(page.locator('model-eval').first().locator('#numberInput'))
        .toHaveAttribute('placeholder', placeholder);
    });
  }
});

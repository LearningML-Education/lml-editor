import { expect, test } from '@playwright/test';

const CASES = [
  { locale: 'en', message: /^Wrong file\./, placeholder: 'Introduce numbers separated by commas', license: 'GNU AGPL license, version 3 or later', aboutButton: 'About', sourceCode: 'Source code' },
  { locale: 'es', message: /^Fichero erróneo\./, placeholder: 'Introduce números separados por comas', license: 'licencia GNU AGPL, versión 3 o posterior', aboutButton: 'Acerca de', sourceCode: 'Código fuente' }
];

test.describe('Messages follow the interface language', () => {
  for (const { locale, message, placeholder, license, aboutButton, sourceCode } of CASES) {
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

    test(`license in the footer and in About (${locale})`, async ({ page }) => {
      await page.goto(`/?locale=${locale}`);
      await expect(page.locator('footer-copyright')).toContainText(license);

      const about = page.locator('about-menu').first();
      await about.getByRole('button', { name: aboutButton }).click();
      await expect(about.getByRole('link', { name: sourceCode })).toBeVisible();
      await expect(about).toContainText(license);
    });
  }
});

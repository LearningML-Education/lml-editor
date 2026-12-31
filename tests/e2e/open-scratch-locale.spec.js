import { expect, test } from '@playwright/test';

test.describe('Open Scratch from the editor', () => {
  test('passes the editor locale', async ({ page }) => {
    await page.addInitScript(() => {
      window.openedUrls = [];
      window.open = (url) => {
        window.openedUrls.push(String(url));
        return { closed: false, focus() {} };
      };
    });

    await page.goto('/?locale=es');
    await page.locator('file-menu #fileInput').setInputFiles('tests/fixtures/iris.json');
    await page.locator('main-menu a').filter({ has: page.locator('img[src*="scratch_icon"]') }).click();

    const urls = await page.evaluate(() => window.openedUrls);
    expect(urls).toHaveLength(1);
    expect(new URL(urls[0]).search).toBe('?locale=es');
  });
});

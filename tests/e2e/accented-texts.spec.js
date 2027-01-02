import { expect, test } from '@playwright/test';
import { waitForTrainingToFinish } from './helpers/training.js';

// Cada texto de prueba está escrito de otra forma que los de entrenamiento:
// sin tildes, en mayúsculas o con las dos cosas.
const CASES = [
  {
    language: 'Spanish',
    data: {
      musica: ['una canción', 'la música', 'qué canción', 'otra melodía'],
      comida: ['un plátano', 'el jamón', 'qué sabor', 'otro limón']
    },
    vocabulary: ['cancion', 'musica', 'platano', 'limon'],
    examples: [['cancion', 'musica'], ['LIMÓN', 'comida']]
  },
  {
    language: 'Greek',
    data: {
      ζώα: ['μια γάτα', 'ο σκύλος', 'το άλογο', 'η γάτα'],
      χρώματα: ['το κόκκινο', 'πράσινο φως', 'το μπλε', 'κόκκινο χρώμα']
    },
    vocabulary: ['γατα', 'σκυλος', 'κοκκινο'],
    examples: [['ΓΑΤΑ', 'ζώα'], ['κοκκινο', 'χρώματα']]
  }
];

test.describe('Texts with accents and other alphabets', () => {
  for (const { language, data, vocabulary, examples } of CASES) {
    test(`are learnt and recognised (${language})`, async ({ page }) => {
      await page.goto('/?locale=es');
      await page.locator('file-menu #fileInput').setInputFiles({
        name: 'textos.json',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify({ type: 'text', data }))
      });
      await page.getByRole('button', { name: 'Avanzado' }).click();
      await page.getByRole('listitem').getByText('Aprender', { exact: true }).click();
      await page.locator('model-learn select').first().selectOption('knn');
      await page.locator('#numofneighbours').fill('1');
      await page.locator('model-learn').getByRole('button', { name: /Aprender a reconocer textos/i }).click();
      await waitForTrainingToFinish(page);

      const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('lmlModel')).encoder.vocabulary);
      expect(saved).toEqual(expect.arrayContaining(vocabulary));

      await page.getByRole('listitem').getByText('Probar', { exact: true }).click();
      const modelEval = page.locator('model-eval').first();
      for (const [text, winner] of examples) {
        await modelEval.locator('#textInput').fill(text);
        await modelEval.getByRole('button', { name: /Comprobar/i }).click();
        await expect.poll(() => modelEval.evaluate((el) => el.results?.[0]?.[0])).toBe(winner);
      }
    });
  }
});

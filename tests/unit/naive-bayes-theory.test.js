import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';
import { NaiveBayes } from '../../node_modules/lml-algorithms/src/algorithms/naive-bayes.js';

const root = path.join(import.meta.dir, '../..');
const dir = path.join(root, 'src/components/model-editor/algorithm-theory');
const files = readdirSync(dir).filter((name) => /^naive-bayes\..+\.md$/.test(name));

// Entrena y clasifica con el algoritmo de la librería, sin crear tensores.
const learn = (classes) => {
  const model = new NaiveBayes();
  model.labels = Object.keys(classes);
  const rows = Object.values(classes);
  model.model = model._buildGaussianModel(
    rows.flat(),
    rows.flatMap((examples, index) => examples.map(() => index)),
    rows.length
  );
  return model;
};
const classify = async (model, input) => {
  const results = await model.classify({ array: async () => [input], dispose() {} });
  return Object.fromEntries(results.map(([label, value]) => [label, Number((100 * value).toFixed(1))]));
};

// `count` de cada 10 mensajes contienen la palabra.
const messages = (counts) =>
  Array.from({ length: 10 }, (_, i) => counts.map((count) => (i < count ? 1 : 0)));

const smoothingLabel = (locale) => {
  if (locale === 'en') return 'Variance smoothing';
  const xliff = readFileSync(path.join(root, `xliff/${locale}.xlf`), 'utf8');
  const [, target] = xliff.match(/<source>Variance smoothing:<\/source>\s*<target>([^<]+)<\/target>/);
  return target.replace(/\s*:$/, '');
};

describe('Gaussian example in the Naive Bayes theory', () => {
  test('is available in the 11 languages', () => {
    expect(files).toHaveLength(11);
  });

  for (const file of files) {
    const text = readFileSync(path.join(dir, file), 'utf8');

    test(`the numbers match what LearningML calculates (${file})`, async () => {
      const classes = [...text.matchAll(/^- \*\*([^*:]+?)\s*:\*\* ([\d, ]+) \(\D+ (\d+), \D+ ([\d.]+)\)$/gm)]
        .map(([, label, values, mean, variance]) => ({
          label, mean: Number(mean), variance: Number(variance), rows: values.split(',').map((value) => [Number(value)])
        }));
      expect(classes).toHaveLength(2);

      const model = learn(Object.fromEntries(classes.map(({ label, rows }) => [label, rows])));
      classes.forEach(({ mean, variance }, i) => {
        expect(mean).toBe(model.model.means[i][0]);
        expect(variance).toBe(Number(model.model.variances[i][0].toFixed(2)));
      });

      const shown = Object.fromEntries(
        [...text.matchAll(/`P\(([^|]+)\|7 kg\) = ([\d.]+)%`/g)].map(([, label, value]) => [label, Number(value)])
      );
      expect(shown).toEqual(await classify(model, [7]));
    });

    test(`the spam figure matches the counts of the first example (${file})`, async () => {
      const counts = [...text.matchAll(/= (\d+)\/10 = /g)].map(([, count]) => Number(count));
      expect(counts).toHaveLength(4);

      const model = learn({ spam: messages(counts.slice(0, 2)), other: messages(counts.slice(2)) });
      const { spam } = await classify(model, [1, 1]);
      expect(text).toContain(`**${spam}%**`);
    });

    test(`names the smoothing parameter as the editor does (${file})`, () => {
      expect(text).toContain(`- **${smoothingLabel(file.split('.')[1])}`);
    });
  }
});

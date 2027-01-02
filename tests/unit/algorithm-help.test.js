import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';

const root = path.join(import.meta.dir, '../..');
const dir = path.join(root, 'src/components/model-editor/algorithm-help');
const read = (algorithm, locale) => readFileSync(path.join(dir, `${algorithm}.${locale}.md`), 'utf8');

const { sourceLocale, targetLocales } = JSON.parse(readFileSync(path.join(root, 'lit-localize.json'), 'utf8'));
const LOCALES = [sourceLocale, ...targetLocales];

// Los parámetros que muestra el editor con cada algoritmo, en el mismo orden.
const PARAMETERS = {
  'neural-network': ['Epochs:', 'Batch size:', 'Learning rate:'],
  knn: ['Number of neighbours:', 'Distance:'],
  'naive-bayes': ['Variance smoothing:', 'Class prior smoothing:']
};

const interfaceText = (source, locale) => {
  if (locale === sourceLocale) return source;
  const xliff = readFileSync(path.join(root, `xliff/${locale}.xlf`), 'utf8');
  const unit = xliff.split('<trans-unit').find((text) => text.includes(`<source>${source}</source>`));
  return unit.match(/<target>([^<]+)<\/target>/)[1].replaceAll('&apos;', "'");
};

describe('Brief help of the algorithms', () => {
  test('exists in every language of the editor', () => {
    const expected = Object.keys(PARAMETERS).flatMap((algorithm) => LOCALES.map((locale) => `${algorithm}.${locale}.md`));
    expect(readdirSync(dir).sort()).toEqual(expected.sort());
  });

  test('can be loaded in every language', () => {
    const source = readFileSync(path.join(root, 'src/components/model-editor/model-learn.js'), 'utf8');
    const supported = source.match(/SUPPORTED_HELP_LOCALES = \[([^\]]+)\]/)[1].match(/\w+/g);
    expect(supported.sort()).toEqual([...LOCALES].sort());
  });

  for (const [algorithm, parameters] of Object.entries(PARAMETERS)) {
    for (const locale of LOCALES) {
      test(`names the parameters as the editor does (${algorithm}, ${locale})`, () => {
        const names = [...read(algorithm, locale).matchAll(/^- \*\*([^*]+)\*\* \S/gm)].map(([, name]) => name);
        expect(names).toEqual(parameters.map((parameter) => interfaceText(parameter, locale)));
      });
    }

    test(`is translated (${algorithm})`, () => {
      const sentences = (locale) => read(algorithm, locale).split('\n').filter((line) => line.length > 40);
      const english = sentences(sourceLocale);
      for (const locale of targetLocales) {
        expect(sentences(locale)).toHaveLength(english.length);
        expect(sentences(locale).filter((line) => english.includes(line))).toEqual([]);
      }
    });
  }
});

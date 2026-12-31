import path from 'node:path';
import { describe, expect, test } from 'bun:test';
import { readConfigFileAndWriteSchema } from '@lit/localize-tools/lib/config.js';
import { RuntimeLitLocalizer } from '@lit/localize-tools/lib/modes/runtime.js';

const root = path.join(import.meta.dir, '../..');
const config = readConfigFileAndWriteSchema(path.join(root, 'lit-localize.json'));
const localizer = new RuntimeLitLocalizer(config);

const { messages, errors } = localizer.extractSourceMessages();
const { translations } = localizer.readTranslationsSync();
const sourceIds = [...new Set(messages.map(({ name }) => name))].sort();
const textOf = (contents) => contents
  .map((part) => (typeof part === 'string' ? part : part.untranslatable))
  .join('');

// If this fails: bun run translate-extract, translate the new entries in
// xliff/*.xlf and run bun run translate-build.
describe('interface translations', () => {
  test('the texts can be extracted from the source', () => {
    expect(errors).toEqual([]);
    expect(sourceIds.length).toBeGreaterThan(0);
  });

  for (const locale of config.targetLocales) {
    test(`every text is translated and built (${locale})`, async () => {
      const translated = (translations.get(locale) ?? [])
        .filter(({ contents }) => textOf(contents).trim() !== '')
        .map(({ name }) => name)
        .sort();
      expect(translated).toEqual(sourceIds);

      const { templates } = await import(path.join(root, `src/i18n/${locale}.js`));
      expect(Object.keys(templates).sort()).toEqual(sourceIds);
    });
  }

  test('placeholders are kept in every translation', () => {
    expect(localizer.validateTranslations().errors).toEqual([]);
  });
});

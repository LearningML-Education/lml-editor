import { describe, expect, test } from 'bun:test';
import { buildScratchUrl } from '../../src/utils/scratch-url.js';

const page = 'https://learningml.org/lml-editor/?locale=es';
const scratch = 'https://learningml.org/lml-scratch-gui/';

describe('buildScratchUrl', () => {
  test('adds the locale to a plain URL', () => {
    expect(buildScratchUrl(scratch, 'es', page)).toBe(`${scratch}?locale=es`);
  });

  test('does not duplicate the question mark when the URL already ends in one', () => {
    expect(buildScratchUrl(`${scratch}?`, 'es', page)).toBe(`${scratch}?locale=es`);
  });

  test('keeps other parameters and replaces a previous locale', () => {
    expect(buildScratchUrl(`${scratch}?mode=demo&locale=en`, 'eu', page))
      .toBe(`${scratch}?mode=demo&locale=eu`);
  });

  test('resolves a relative URL against the page', () => {
    expect(buildScratchUrl('/scratch/', 'es', page)).toBe('https://learningml.org/scratch/?locale=es');
  });

  test('does not add the parameter without a locale', () => {
    expect(buildScratchUrl(scratch, null, page)).toBe(scratch);
    expect(buildScratchUrl(scratch, '', page)).toBe(scratch);
  });
});

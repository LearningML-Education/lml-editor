import { beforeAll, describe, expect, test } from 'bun:test';
import { installDomShim } from '../helpers/dom-shim.js';
import { LICENSE_URL, SOURCE_URL } from '../../src/utils/project-links.js';
import packageJson from '../../package.json';

const markupOf = (value) => {
  if (Array.isArray(value)) return value.map(markupOf).join('');
  if (!value?.strings) return typeof value === 'string' ? value : '';
  return value.strings.reduce(
    (markup, text, i) => markup + text + markupOf(value.values[i]),
    ''
  );
};

describe('license texts', () => {
  const markup = {};

  beforeAll(async () => {
    installDomShim();
    const { FooterCopyRight } = await import('../../src/components/footers/footer-copyright.js');
    const { AboutMenu } = await import('../../src/components/main-menu/about-menu.js');
    markup.footer = markupOf(new FooterCopyRight().render());
    markup.about = markupOf(new AboutMenu().render());
  });

  for (const name of ['footer', 'about']) {
    test(`${name} states the AGPL and links the license and the source code`, () => {
      expect(markup[name]).toContain('GNU AGPL license, version 3 or later');
      expect(markup[name]).toContain(`href="${LICENSE_URL}"`);
      expect(markup[name]).toContain(`href="${SOURCE_URL}"`);
      expect(markup[name]).not.toMatch(/prohibida|derechos reservados/i);
    });
  }

  test('footer states the duty to share modified versions and the contact address', () => {
    expect(markup.footer).toContain('access to the source code of your version');
    expect(markup.footer).toContain('href="mailto:info@learningml.org"');
  });

  test('package.json declares the same license', () => {
    expect(packageJson.license).toBe('AGPL-3.0-or-later');
  });
});

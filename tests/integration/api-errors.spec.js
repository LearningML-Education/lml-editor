import { afterAll, afterEach, beforeAll, describe, expect, test } from 'bun:test';
import { installDomShim } from '../helpers/dom-shim.js';

const CASES = [
  [429, 'All student seats are in use right now.', 'Ahora mismo todos los accesos de estudiantes están ocupados.'],
  [503, 'The algorithms service is not available', 'El servicio de algoritmos no está disponible'],
  [401, 'Your access to the algorithms is not active.', 'Tu acceso a los algoritmos no está activo.'],
  [403, 'Your access to the algorithms is not active.', 'Tu acceso a los algoritmos no está activo.'],
  [500, 'We are having a temporary problem', 'Tenemos un problema temporal'],
  [400, 'We cannot use the algorithms right now.', 'No podemos usar los algoritmos ahora mismo.']
];

describe('API error messages', () => {
  const originalFetch = globalThis.fetch;
  const originalMode = process.env.LML_ALGO_MODE;
  let buildVocabulary;
  let setLocale;

  const messageFor = async (locale, fetchMock) => {
    await setLocale(locale);
    globalThis.fetch = fetchMock;
    const received = [];
    const listener = (event) => received.push(event.detail.message);
    window.addEventListener('lml-api-error', listener);
    await expect(buildVocabulary(['hola'])).rejects.toThrow();
    window.removeEventListener('lml-api-error', listener);
    expect(received).toHaveLength(1);
    return received[0];
  };

  beforeAll(async () => {
    installDomShim({ href: 'http://localhost/' });
    // The bridge reads the mode once, when it is imported.
    process.env.LML_ALGO_MODE = 'server';
    ({ buildVocabulary } = await import('../../src/services/lml-algorithms-bridge.js'));
    ({ setLocale } = await import('../../src/components/main-menu/localization.js'));
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  afterAll(async () => {
    await setLocale('en');
    if (originalMode === undefined) delete process.env.LML_ALGO_MODE;
    else process.env.LML_ALGO_MODE = originalMode;
  });

  for (const [status, english, spanish] of CASES) {
    test(`status ${status} is reported in the active language`, async () => {
      const respond = async () => new Response(JSON.stringify({ error: 'internal detail' }), { status });
      expect(await messageFor('en', respond)).toStartWith(english);
      expect(await messageFor('es', respond)).toStartWith(spanish);
    });
  }

  test('a network failure is reported in the active language', async () => {
    const fail = async () => { throw new TypeError('network down'); };
    expect(await messageFor('en', fail)).toStartWith('We cannot connect to the algorithms.');
    expect(await messageFor('es', fail)).toStartWith('No podemos conectar con los algoritmos.');
  });
});

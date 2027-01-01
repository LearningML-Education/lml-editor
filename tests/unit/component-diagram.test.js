import path from 'node:path';
import { expect, test } from 'bun:test';
import { Glob } from 'bun';

const root = path.join(import.meta.dir, '../..');

test('the README diagram shows every component', async () => {
  const defined = [];
  for await (const file of new Glob('src/components/**/*.js').scan(root)) {
    const source = await Bun.file(path.join(root, file)).text();
    defined.push(...[...source.matchAll(/customElements\.define\('([^']+)'/g)].map(([, name]) => name));
  }
  const readme = await Bun.file(path.join(root, 'README.md')).text();
  const diagram = readme.match(/```mermaid\n([\s\S]*?)```/)[1];
  const shown = [...diagram.matchAll(/\["?([a-z]+(?:-[a-z]+)+)/g)].map(([, name]) => name);

  expect(defined.length).toBeGreaterThan(0);
  expect(shown.sort()).toEqual(defined.sort());
});

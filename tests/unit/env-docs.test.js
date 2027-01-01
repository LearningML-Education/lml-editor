import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import viteConfig from '../../vite.config.js';

const root = path.join(import.meta.dir, '../..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');

const assignments = (text, pattern) => Object.fromEntries(
  [...text.matchAll(pattern)].map(([, name, value]) => [name, value.replace(/^'(.*)'$/, '$1')])
);
const envDist = assignments(read('.env.dist'), /^([A-Z_]+)=(.*)$/gm);
const dockerfile = assignments(read('Dockerfile'), /^ARG ([A-Z_]+)=(.*)$/gm);

const documentedValue = (cell) => {
  if (cell === 'sin definir') return undefined;
  if (cell === 'vacío') return '';
  return cell.replace(/^`(.*)`$/, '$1');
};
const rows = read('README.md').split('\n')
  .filter((line) => /^\|`[A-Z_]+`\|/.test(line))
  .map((line) => line.split('|').slice(1, 5))
  .map(([name, ...cells]) => [name.replaceAll('`', ''), ...cells.map(documentedValue)]);

// The table in the README has to match what each way of configuring does.
describe('environment variables documented in the README', () => {
  const names = rows.map(([name]) => name);
  const savedEnv = {};
  const savedCwd = process.cwd();
  let emptyDir;
  let config;

  beforeAll(() => {
    // Vite reads .env from the working directory: leave out the local one.
    for (const name of names) {
      savedEnv[name] = process.env[name];
      delete process.env[name];
    }
    emptyDir = mkdtempSync(path.join(tmpdir(), 'lml-env-'));
    process.chdir(emptyDir);
    config = viteConfig({ command: 'build', mode: 'production' });
    process.chdir(savedCwd);
  });

  afterAll(() => {
    rmSync(emptyDir, { recursive: true });
    for (const [name, value] of Object.entries(savedEnv)) {
      if (value !== undefined) process.env[name] = value;
    }
  });

  test('every variable used by Vite is documented', () => {
    const used = Object.keys(config.define).map((key) => key.replace('process.env.', ''));
    expect([...names].sort()).toEqual([...used, 'BASE_URL'].sort());
  });

  test('every variable can be set when building the Docker image', () => {
    expect(Object.keys(dockerfile).sort()).toEqual([...names].sort());
  });

  for (const [name, unset, dist, docker] of rows) {
    test(`${name} has the documented values`, () => {
      const defined = config.define[`process.env.${name}`];
      const actual = name === 'BASE_URL'
        ? config.base
        : typeof defined === 'string' ? JSON.parse(defined) : defined;
      expect(actual === undefined ? undefined : String(actual)).toBe(unset);
      expect(envDist[name]).toBe(dist);
      expect(dockerfile[name]).toBe(docker);
    });
  }
});

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';

const dir = path.join(import.meta.dir, '../../src/components/model-editor/algorithm-theory');
const files = readdirSync(dir).filter((name) => /^neural-network\..+\.md$/.test(name));

const matches = (text, regex) => [...text.matchAll(regex)].map((m) => [m[1].trim(), Number(m[2])]);

const softmax = (scores) => {
  const exps = scores.map(Math.exp);
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((value) => Number(((100 * value) / sum).toFixed(1)));
};

describe('Softmax example in the neural network theory', () => {
  test('is available in the 11 languages', () => {
    expect(files).toHaveLength(11);
  });

  for (const file of files) {
    test(`text and drawing match the calculation (${file})`, () => {
      const text = readFileSync(path.join(dir, file), 'utf8');
      const scores = matches(text, /`([^`()=]+) = (\d+\.\d+)`/g);
      const probabilities = matches(text, /`P\(([^)]+)\) = (\d+(?:\.\d+)?)%`/g);
      const drawing = matches(text, />([^<>:]+):\s*(\d+(?:\.\d+)?)%<\/text>/g);

      expect(scores).toHaveLength(3);
      const expected = softmax(scores.map(([, score]) => score))
        .map((value, i) => [scores[i][0], value]);

      expect(probabilities).toEqual(expected);
      expect(drawing).toEqual(expected);
    });
  }
});

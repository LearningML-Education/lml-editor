import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';

const dir = path.join(import.meta.dir, '../../src/components/model-editor/algorithm-theory');
const files = readdirSync(dir).filter((name) => /^knn\..+\.md$/.test(name));

const BLUE = '#2563eb';
const ORANGE = '#f97316';
const pointsOf = (text, color) =>
  [...text.match(new RegExp(`<g fill="${color}">([\\s\\S]*?)</g>`))[1].matchAll(/cx="(\d+)" cy="(\d+)"/g)]
    .map(([, x, y]) => ({ x: Number(x), y: Number(y), color }));

describe('drawing in the KNN theory', () => {
  test('is available in the 11 languages', () => {
    expect(files).toHaveLength(11);
  });

  for (const file of files) {
    test(`joins the new point with its 5 nearest neighbours, 3 of them blue (${file})`, () => {
      const text = readFileSync(path.join(dir, file), 'utf8');
      const [, x, y] = text.match(/<circle cx="(\d+)" cy="(\d+)" r="10"/).map(Number);
      const nearest = [...pointsOf(text, BLUE), ...pointsOf(text, ORANGE)]
        .map((point) => ({ ...point, distance: Math.hypot(point.x - x, point.y - y) }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 5);
      const joined = [...text.matchAll(new RegExp(`x1="${x}" y1="${y}" x2="(\\d+)" y2="(\\d+)"`, 'g'))]
        .map(([, x2, y2]) => `${x2},${y2}`);

      expect(joined.sort()).toEqual(nearest.map((point) => `${point.x},${point.y}`).sort());
      expect(nearest.filter((point) => point.color === BLUE)).toHaveLength(3);
    });
  }
});

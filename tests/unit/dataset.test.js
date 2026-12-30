import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { parseDataset, renameClass } from '../../src/utils/dataset.js';

const json = (value) => JSON.stringify(value);

describe('parseDataset', () => {
  test('reads classes and drops empty and repeated examples', () => {
    const { type, classes, dimension } = parseDataset(json({
      type: 'text',
      data: { a: ['uno', '', 'dos', 'uno'], b: ['tres'], vacia: [] }
    }));

    expect(type).toBe('text');
    expect([...classes.keys()]).toEqual(['a', 'b']);
    expect([...classes.get('a')]).toEqual(['uno', 'dos']);
    expect(dimension).toBeNull();
  });

  test('rounds numbers to 4 decimals and reports the dimension', () => {
    const { classes, dimension } = parseDataset(json({
      type: 'numerical',
      data: { I: ['1.23456,2'] }
    }));

    expect([...classes.get('I')]).toEqual(['1.2346,2.0000']);
    expect(dimension).toBe(2);
  });

  test('restores audio examples as typed arrays', () => {
    const { classes } = parseDataset(json({
      type: 'audio',
      data: {
        a: [{
          rawAudio: { data: { 0: 0.5, 1: 1 }, sampleRateHz: 44100 },
          spectrogram: { data: { 0: 2 }, frameSize: 232 }
        }]
      }
    }));

    const [example] = classes.get('a');
    expect(example.rawAudio.data).toEqual(new Float32Array([0.5, 1]));
    expect(example.rawAudio.sampleRateHz).toBe(44100);
    expect(example.spectrogram.data).toEqual(new Float32Array([2]));
    expect(example.spectrogram.frameSize).toBe(232);
  });

  test.each([
    ['not JSON', 'esto no es JSON'],
    ['null', 'null'],
    ['unknown type', json({ type: 'video', data: {} })],
    ['missing data', json({ type: 'text' })],
    ['classes as a list', json({ type: 'text', data: ['a'] })],
    ['examples that are not a list', json({ type: 'text', data: { a: 'uno' } })],
    ['an invalid example after valid ones', json({ type: 'text', data: { a: ['uno', 3] } })],
    ['incomplete audio', json({ type: 'audio', data: { a: [{ rawAudio: {} }] } })]
  ])('rejects %s', (_, contents) => {
    expect(() => parseDataset(contents)).toThrow();
  });

  test('accepts every sample dataset', () => {
    const dir = new URL('../../examples/datasets/', import.meta.url).pathname;
    const files = readdirSync(dir).filter((file) => file.endsWith('.json'));

    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      expect(parseDataset(readFileSync(dir + file, 'utf8')).classes.size).toBeGreaterThan(1);
    }
  });
});

describe('renameClass', () => {
  const build = () => new Map([['a', new Set(['1'])], ['b', new Set(['2'])]]);

  test('moves the examples to the new name', () => {
    const dataset = build();

    expect(renameClass(dataset, 'a', 'c')).toBe(true);
    expect(dataset.has('a')).toBe(false);
    expect([...dataset.get('c')]).toEqual(['1']);
  });

  test('keeps both classes when the name is already used', () => {
    const dataset = build();

    expect(renameClass(dataset, 'a', 'b')).toBe(false);
    expect(dataset).toEqual(build());
  });

  test('keeps the class when the name does not change', () => {
    const dataset = build();

    expect(renameClass(dataset, 'a', 'a')).toBe(true);
    expect(dataset).toEqual(build());
  });
});

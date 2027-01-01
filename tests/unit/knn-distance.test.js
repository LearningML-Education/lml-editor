import { describe, expect, test } from 'bun:test';
import { KNN_DISTANCES, defaultDistance } from '../../src/utils/knn-distance.js';

describe('initial KNN distance', () => {
  test('is euclidean for numbers', () => {
    expect(defaultDistance('numerical')).toBe(KNN_DISTANCES.EUCLIDEAN);
  });

  for (const type of ['text', 'image', 'audio', undefined]) {
    test(`is cosine for ${type}`, () => {
      expect(defaultDistance(type)).toBe(KNN_DISTANCES.COSINE);
    });
  }
});

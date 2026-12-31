import { describe, expect, test } from 'bun:test';
import { selectorKey, isSequentialModel } from '../../src/utils/model-kind.js';

describe('model-kind', () => {
  test('detects sequential model from getAlgorithmName even when constructor name is minified', () => {
    const model = {
      constructor: { name: 'a' },
      getAlgorithmName: () => 'LMLSequential'
    };

    expect(isSequentialModel(model)).toBe(true);
  });

  test('returns false for non-sequential models', () => {
    const model = {
      constructor: { name: 'LMLSequential' },
      getAlgorithmName: () => 'KNN'
    };

    expect(isSequentialModel(model)).toBe(false);
  });

  test('returns false when model does not define getAlgorithmName', () => {
    expect(isSequentialModel({ constructor: { name: 'LMLSequential' } })).toBe(false);
    expect(isSequentialModel(null)).toBe(false);
  });

  test('maps each model to its option in the algorithm selector', () => {
    const model = (name) => ({ getAlgorithmName: () => name });

    expect(selectorKey(model('LMLSequential'))).toBe('ann');
    expect(selectorKey(model('KNN'))).toBe('knn');
    expect(selectorKey(model('NaiveBayes'))).toBe('nb');
  });

  test('falls back to the neural network for unknown or missing models', () => {
    expect(selectorKey({ getAlgorithmName: () => 'Other' })).toBe('ann');
    expect(selectorKey(null)).toBe('ann');
  });
});

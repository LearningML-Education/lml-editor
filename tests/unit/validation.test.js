import { describe, expect, test } from 'bun:test';
import { MAX_VALIDATION_PERCENTAGE, usableValidationPercentage } from '../../src/utils/validation.js';

describe('usableValidationPercentage', () => {
  test('keeps a percentage that reserves at least one example', () => {
    expect(usableValidationPercentage(10, 10)).toBe(10);
    expect(usableValidationPercentage(147, 20)).toBe(20);
  });

  test('disables validation when the percentage rounds down to no examples', () => {
    expect(usableValidationPercentage(10, 9)).toBe(0);
    expect(usableValidationPercentage(1, 90)).toBe(0);
    expect(usableValidationPercentage(0, 50)).toBe(0);
  });

  test('never goes over the maximum', () => {
    expect(MAX_VALIDATION_PERCENTAGE).toBe(90);
    expect(usableValidationPercentage(10, 100)).toBe(90);
  });

  test('treats zero and invalid values as no validation', () => {
    expect(usableValidationPercentage(10, 0)).toBe(0);
    expect(usableValidationPercentage(10, -5)).toBe(0);
    expect(usableValidationPercentage(10, NaN)).toBe(0);
  });

  test('always leaves examples on both sides when it validates', () => {
    for (let total = 1; total <= 200; total++) {
      for (let percentage = 1; percentage <= 100; percentage++) {
        const usable = usableValidationPercentage(total, percentage);
        if (usable === 0) continue;
        const reserved = Math.floor(total * (usable / 100));
        expect(reserved).toBeGreaterThan(0);
        expect(reserved).toBeLessThan(total);
      }
    }
  });
});

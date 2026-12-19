import { beforeEach, describe, expect, it } from 'vitest';
import { FEATURE_FLAGS, applyFlagAttributes, enabledFlags, setFlag } from '../../src/platform/featureFlags';

describe('feature flags', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-flag-wake-blur');
  });

  it('every flag starts off', () => {
    expect(enabledFlags('').size).toBe(0);
    applyFlagAttributes();
    expect(document.documentElement.hasAttribute('data-flag-wake-blur')).toBe(false);
  });

  it('stores a choice and mirrors it onto <html>', () => {
    setFlag('wake-blur', true);
    expect(enabledFlags('').has('wake-blur')).toBe(true);
    expect(document.documentElement.hasAttribute('data-flag-wake-blur')).toBe(true);
    setFlag('wake-blur', false);
    expect(document.documentElement.hasAttribute('data-flag-wake-blur')).toBe(false);
  });

  it('turns flags on from a ?flags= link and ignores unknown ids', () => {
    const on = enabledFlags('?flags=wake-blur,not-a-flag');
    expect([...on]).toEqual(['wake-blur']);
  });

  it('every flag documents what changes and how to test it', () => {
    for (const f of FEATURE_FLAGS) {
      expect(f.id).toMatch(/^[a-z0-9-]+$/);
      expect(f.summary.length).toBeGreaterThan(10);
      expect(f.howToTest.length).toBeGreaterThan(10);
    }
  });
});

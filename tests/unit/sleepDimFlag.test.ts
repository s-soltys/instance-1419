import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FEATURE_FLAGS } from '../../src/platform/featureFlags';

describe('flag sleep-dim', () => {
  it('is registered for the ?dev=1 flags panel', () => {
    const flag = FEATURE_FLAGS.find((f) => f.id === 'sleep-dim');
    expect(flag?.howToTest).toMatch(/Shift 2/);
  });

  it('only restyles the sleep button while the flag is on and targets are open', () => {
    const css = readFileSync('src/ui/styles/25-feature-flag-experiments.css', 'utf8');
    const rules = css.split('}').filter((r) => r.includes('#btn-enter-dream'));
    expect(rules.length).toBeGreaterThan(0);
    for (const r of rules) expect(r).toContain('html[data-flag-sleep-dim]');
    expect(css).toContain('html[data-flag-sleep-dim] #btn-enter-dream.is-gated {');
  });
});

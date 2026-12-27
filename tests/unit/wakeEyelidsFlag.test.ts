import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FEATURE_FLAGS } from '../../src/platform/featureFlags';

const css = readFileSync('src/ui/styles/25-feature-flag-experiments.css', 'utf8');

describe('flag wake-eyelids', () => {
  it('is registered for the ?dev=1 flags panel', () => {
    expect(FEATURE_FLAGS.find((f) => f.id === 'wake-eyelids')?.howToTest).toMatch(/RESET SAVE/);
  });

  it('only touches the prologue wake pane while the flag is on', () => {
    const rules = css.split('}').filter((r) => r.includes('i1419-wake-eyelids') && r.includes('.dream-visual-pane'));
    expect(rules.length).toBeGreaterThan(0);
    for (const r of rules) {
      expect(r).toMatch(/html(\[data-flag-[a-z-]+\])*\[data-flag-wake-eyelids\]/);
      expect(r).toContain("data-boot-visual='prologue_assistant'");
    }
  });

  it('keeps the wake-blur animation when both flags are on', () => {
    expect(css).toMatch(/html\[data-flag-wake-blur\]\[data-flag-wake-eyelids\][^{]*\{\s*animation:\s*i1419-wake-blur[^;]*,\s*i1419-wake-eyelids/);
  });
});

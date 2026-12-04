import { describe, expect, it } from 'vitest';
import { DreamCanvas } from '../../src/engine/DreamCanvas';
import { DREAM_FRAGMENT } from '../../src/engine/shaders/dreamShaders';

describe('#3 Candidate K Memory Frost (Hover Warmth-Wipe removed)', () => {
  it('excludes hover Warmth-Wipe uniforms/code while preserving uMaxHumanity and rawFaceMask in DREAM_FRAGMENT', () => {
    expect(DREAM_FRAGMENT).not.toContain('uPointerUv');
    expect(DREAM_FRAGMENT).not.toContain('uPointerHeat');
    expect(DREAM_FRAGMENT).not.toContain('effectiveWipe');
    expect(DREAM_FRAGMENT).not.toContain('wipeRing');
    expect(DREAM_FRAGMENT).toContain('uniform float uMaxHumanity;');
    expect(DREAM_FRAGMENT).toContain('rawFaceMask');
  });

  it('initializes and disposes cleanly with setMaxHumanity and no triggerWarmthWipeAt', () => {
    const container = document.createElement('div');
    const canvas = new DreamCanvas(container);
    expect('triggerWarmthWipeAt' in canvas).toBe(false);
    expect(() => canvas.setMaxHumanity(34)).not.toThrow();
    expect(() => canvas.setMaxHumanity(140)).not.toThrow();
    canvas.setState(100, false, false, 'phantom_upload_witness', 'base', false);
    expect(canvas.getCurrentPersonaId()).toBe('phantom_upload_witness');
    expect(canvas.getCurrentVariantKey()).toBe('base');
    canvas.dispose();
  });
});

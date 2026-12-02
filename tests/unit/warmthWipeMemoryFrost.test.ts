import { describe, expect, it } from 'vitest';
import { DreamCanvas } from '../../src/engine/DreamCanvas';
import { DREAM_FRAGMENT } from '../../src/engine/shaders/dreamShaders';

describe('#3 Warmth-Wipe Memory Frost', () => {
  it('declares pointer halo and Max_H face-wipe guard uniforms in DREAM_FRAGMENT', () => {
    expect(DREAM_FRAGMENT).toContain('uniform vec2 uPointerUv;');
    expect(DREAM_FRAGMENT).toContain('uniform float uPointerHeat;');
    expect(DREAM_FRAGMENT).toContain('uniform float uMaxHumanity;');
    expect(DREAM_FRAGMENT).toContain('faceWipeResist');
    expect(DREAM_FRAGMENT).toContain('effectiveWipe');
    expect(DREAM_FRAGMENT).toContain('wipeRing');
  });

  it('safely handles setMaxHumanity and triggerWarmthWipeAt before WebGL initialization', () => {
    const container = document.createElement('div');
    const canvas = new DreamCanvas(container);
    expect(() => canvas.setMaxHumanity(34)).not.toThrow();
    expect(() => canvas.setMaxHumanity(140)).not.toThrow();
    expect(() => canvas.triggerWarmthWipeAt(0.4, 0.6)).not.toThrow();
    expect(() => canvas.triggerWarmthWipeAt(-0.5, 2.0)).not.toThrow();
    canvas.dispose();
  });
});

import { describe, expect, it } from 'vitest';
import { SKY_FRAGMENT, STAR_VERTEX } from '../../src/engine/shaders/opticsShaders';
import { skyFragments } from '../../src/studio/live/skyFragments';
import { computeLuminousApertureOptics } from '../../src/ui/views/wakeupBriefingEffects';

describe('Director sky optics', () => {
  it('specializes both sky paths and preserves the production visibility gate', () => {
    expect(SKY_FRAGMENT).not.toContain('uPreviewStrength');
    expect(STAR_VERTEX).toContain('radialBend(edge - bend)');
    expect(SKY_FRAGMENT).toContain('caustic * (0.35 + phaseGain)');
    expect(new Set(Object.values(skyFragments)).size).toBe(4);
    for (const source of [SKY_FRAGMENT, ...Object.values(skyFragments)]) {
      expect(source).toContain('aperture <= 0.0 || stageEnable');
      expect(source).toContain('finish + sampleMultiBandSky');
      expect(source).toContain('col + finish');
      expect(source).toContain('smoothstep(1.0, 6.0, uFractalStage)');
      expect(source).toContain('anomalyAdd * activeMask');
      if (source !== SKY_FRAGMENT) expect(source).toContain('growth * proposal, uPreviewStrength');
    }
  });

  it.each([[1280, 720], [844, 390]])('opens from the resting iris at %i × %i', (w, h) => {
    const preview = computeLuminousApertureOptics(0, w, h, false);
    const opening = computeLuminousApertureOptics(0, w, h, true);
    expect(opening.sweepR).toEqual(preview.sweepR);
    expect(opening.outerBlurPx).toBeLessThan(3);
    expect(opening.outerDim).toBeLessThan(0.1);
  });
});

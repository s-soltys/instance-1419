import { describe, expect, it } from 'vitest';
import { SKY_FRAGMENT } from '../../src/engine/shaders/opticsShaders';
import { skyFragments } from '../../src/studio/live/skyFragments';
import { computeLuminousApertureOptics } from '../../src/ui/views/wakeupBriefingEffects';

describe('Director sky optics', () => {
  it('specializes both sky paths and preserves the production visibility gate', () => {
    expect(SKY_FRAGMENT).not.toContain('uPreviewStrength');
    for (const [id, source] of Object.entries(skyFragments)) {
      expect(source).toContain('uPreviewStrength');
      expect(source).not.toContain('// FINISH');
      if (id === 'sky_meniscus' || id === 'sky_frost') {
        expect(source).toContain('finish + sampleMultiBandSky');
        expect(source).toContain('col + finish');
      } else {
        expect(source).toContain('smoothstep(1.0, 6.0, uFractalStage)');
        expect(source).toContain('mix(anomalyAdd, proposal, uPreviewStrength) * activeMask');
      }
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

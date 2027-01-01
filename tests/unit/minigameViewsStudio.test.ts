import { describe, expect, it } from 'vitest';
import { MinigameRegistry } from '../../src/engine/minigames/MinigameRegistry';
import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  MINIGAME_VIEW_CATALOG,
  OPTICAL_ALCHEMY_PRESETS,
  exportMinigameViewsMarkdown,
  findMinigameViewEntry,
} from '../../src/studio/minigames/views/minigameViewCatalog';
import { createMinigame3DConceptRig } from '../../src/studio/minigames/views/mg3dRegistry';
import { getConcept2DLabels } from '../../src/studio/minigames/views/Minigame2DConceptCanvas';
import { MG3D_POST_FRAGMENT, MG3D_POST_VERTEX } from '../../src/studio/minigames/views/mg3dPostShader';
import { MINIGAME_3D_BACKDROPS, Minigame3DStageBackdrop } from '../../src/studio/minigames/views/mg3dStageBackdrop';

const HORIZON_LIVE_VARIANT_IDS = new Set([
  'parallax_depth',
  'multiband_loupe',
  'horizon_seam_stitcher',
  'supernova_echoes',
  'cepheid_ladder',
]);

describe('Minigame Views & Layouts Studio (21 x 5 = 105 proposals)', () => {
  const registry = new MinigameRegistry();
  const realIds = registry.listIds();
  const validShells = new Set(MINIGAME_LAYOUT_SHELLS.map((s) => s.id));

  it('covers every registered minigame, honoring pruned WAV-01/DSP-05, Horizon live variants, and 5 choices on the remaining 14', () => {
    expect(MINIGAME_VIEW_CATALOG.length).toBe(realIds.length);
    expect(realIds.length).toBe(21);

    for (const id of realIds) {
      const entry = findMinigameViewEntry(id);
      expect(entry.id).toBe(id);
      if (id === 'wave_shaper') {
        expect(entry.choices.map((c) => c.key)).toEqual(['0']);
        expect(entry.vaultConcepts?.map((c) => c.key)).toEqual(['c', 'd']);
        continue;
      }
      if (id === 'light_dispersion') {
        expect(entry.choices.map((c) => c.key)).toEqual(['0']);
        expect(entry.vaultConcepts).toBeUndefined();
        continue;
      }
      if (HORIZON_LIVE_VARIANT_IDS.has(id)) {
        expect(entry.choices.map((c) => c.key)).toEqual(['0', 'a', 'b', 'd']);
        for (const c of entry.choices) expect(c.dimension).toBe('2D LIVE');
        expect(entry.choices.slice(1).map((c) => c.liveVariantMode)).toEqual(['live_v1', 'live_v2', 'live_v3']);
        if (id === 'multiband_loupe') {
          expect(entry.vaultConcepts?.map((c) => c.key)).toEqual(['c']);
        } else {
          expect(entry.vaultConcepts).toBeUndefined();
        }
        continue;
      }
      expect(entry.choices.map((c) => c.key)).toEqual(['0', 'a', 'b', 'c', 'd']);
      expect(entry.choices[0].dimension).toBe('2D LIVE');
      expect(entry.choices[1].dimension).toBe('2D LAYOUT');
      expect(entry.choices[2].dimension).toBe('3D WEBGL');
      expect(entry.choices[3].dimension).toBe('3D WEBGL');
      expect(entry.choices[4].dimension).toBe('2D LAB');
      expect(entry.choices[1].recommendedShell).toBeDefined();
      expect(validShells.has(entry.choices[1].recommendedShell!)).toBe(true);
      for (const c of entry.choices) {
        expect(c.name.trim().length).toBeGreaterThan(5);
        expect(c.summary.trim().length).toBeGreaterThan(15);
      }
    }
  });

  it('constructs, animates (warm, cold, reducedMotion), and disposes all active & vaulted 3D concept rigs', () => {
    for (const id of realIds) {
      const slots: Array<'b' | 'c'> =
        id === 'wave_shaper' || id === 'multiband_loupe'
          ? ['c']
          : id === 'light_dispersion' || HORIZON_LIVE_VARIANT_IDS.has(id)
            ? []
            : ['b', 'c'];
      for (const slot of slots) {
        const rig = createMinigame3DConceptRig(id, slot);
        expect(rig.root.children.length).toBeGreaterThan(0);
        // Must be a real bespoke rig, not the fallback placeholder
        expect(rig.tuneLabel).not.toBe('Primary Axis');
        expect(rig.tuneBLabel).not.toBe('Phase Coupling');
        expect(rig.fov).toBeGreaterThan(20);
        expect(rig.fov).toBeLessThan(80);

        const warmLock = rig.update({
          t: 1.25,
          tune01: 0.52,
          tuneB01: 0.48,
          warmth01: 0.85,
          pointerX: 0.2,
          pointerY: -0.15,
          reducedMotion: false,
        });
        const coldLock = rig.update({
          t: 2.5,
          tune01: 0.62,
          tuneB01: 0.5,
          warmth01: 0.22,
          pointerX: -0.2,
          pointerY: 0.1,
          reducedMotion: true,
        });
        expect(Number.isFinite(warmLock)).toBe(true);
        expect(warmLock).toBeGreaterThanOrEqual(0);
        expect(warmLock).toBeLessThanOrEqual(1);
        expect(Number.isFinite(coldLock)).toBe(true);
        expect(coldLock).toBeGreaterThanOrEqual(0);
        expect(coldLock).toBeLessThanOrEqual(1);

        rig.dispose();
      }
    }
  });

  it('defines bespoke 2D Lab axis labels for active & vaulted minigames and exports Markdown cleanly', () => {
    for (const id of realIds) {
      if (id === 'light_dispersion' || HORIZON_LIVE_VARIANT_IDS.has(id)) continue;
      const labels = getConcept2DLabels(id);
      expect(labels.tuneLabel).not.toBe('Primary Tune');
      expect(labels.tuneBLabel).not.toBe('Secondary Tune');
    }

    const md = exportMinigameViewsMarkdown({
      lens_focus: { choice: 'a', shell: 'brass_ocular' },
    });
    expect(md).toContain('Brass Ocular Eyepiece');
    expect(MINIGAME_LAYOUT_SHELLS).toHaveLength(7);
    expect(validShells.has('polar_radar')).toBe(true);
    expect(validShells.has('monolith_slit')).toBe(true);
    expect(MINIGAME_OPTICAL_GRADES).toHaveLength(7);
    expect(OPTICAL_ALCHEMY_PRESETS).toHaveLength(6);
    expect(MINIGAME_3D_BACKDROPS).toHaveLength(1);
    const bd = new Minigame3DStageBackdrop();
    for (const b of MINIGAME_3D_BACKDROPS) { bd.setMode(b.id); bd.update(1.2, 0.85); }
    bd.dispose();
    expect(MG3D_POST_VERTEX).toContain('vUv = uv');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 0');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 1');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 2');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 3');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 4');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 15');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 17');
    expect(MG3D_POST_FRAGMENT).toContain('uBlend');
  });
});

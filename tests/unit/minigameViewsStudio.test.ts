import { instrumentFrames } from '../../src/engine/minigames/render/instrumentFrames';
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

describe('Minigame Views & Layouts Studio', () => {
  const realIds = new MinigameRegistry().listIds();
  const validShells = new Set(MINIGAME_LAYOUT_SHELLS.map((s) => s.id));

  it('covers the active registry with production and two playable optical finishes', () => {
    expect(MINIGAME_VIEW_CATALOG.map(e => e.id).sort()).toEqual([...realIds].sort());
    for (const entry of MINIGAME_VIEW_CATALOG) {
      expect(entry.choices.map(c => c.key)).toEqual(['0', 'study', 'glass', 'silver']);
      expect(entry.choices.every(c => c.dimension === (c.key === 'study' ? '2D LAB' : '2D LIVE'))).toBe(true);
    }
  });

  it('promotes only the four approved production frames', () => {
    expect(Object.fromEntries(instrumentFrames)).toEqual({
      lens_focus: 'brass_ocular',
      polarization_filter: 'brass_ocular',
      constellation_recall: 'blueprint_plate',
      blink_spotter: 'blueprint_plate',
    });
  });

  it('constructs, animates (warm, cold, reducedMotion), and disposes all active & vaulted 3D concept rigs', () => {
    for (const id of realIds) {
      const slots = (findMinigameViewEntry(id).vaultConcepts ?? [])
        .map(c => c.key).filter(slot => slot === 'b' || slot === 'c');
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
      if (!findMinigameViewEntry(id).vaultConcepts?.some(c => c.key === 'd')) continue;
      const labels = getConcept2DLabels(id);
      expect(labels.tuneLabel).not.toBe('Primary Tune');
      expect(labels.tuneBLabel).not.toBe('Secondary Tune');
    }

    const md = exportMinigameViewsMarkdown({
      lens_focus: { choice: 'glass', shell: 'brass_ocular' },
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

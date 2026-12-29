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
import { MinigameConceptChallenge } from '../../src/studio/minigames/views/MinigameConceptChallenge';
import { MG3D_POST_FRAGMENT, MG3D_POST_VERTEX } from '../../src/studio/minigames/views/mg3dPostShader';
import { MINIGAME_3D_BACKDROPS, Minigame3DStageBackdrop } from '../../src/studio/minigames/views/mg3dStageBackdrop';

describe('Minigame Views & Layouts Studio (21 x 5 = 105 proposals)', () => {
  const registry = new MinigameRegistry();
  const realIds = registry.listIds();
  const validShells = new Set(MINIGAME_LAYOUT_SHELLS.map((s) => s.id));

  it('covers every single registered minigame with exactly 5 distinct choices (0, A, B, C, D)', () => {
    expect(MINIGAME_VIEW_CATALOG.length).toBe(realIds.length);
    expect(realIds.length).toBe(21);

    for (const id of realIds) {
      const entry = findMinigameViewEntry(id);
      expect(entry.id).toBe(id);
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

  it('constructs, animates (warm, cold, reducedMotion), and disposes all 42 bespoke 3D concept rigs', () => {
    for (const id of realIds) {
      for (const slot of ['b', 'c'] as const) {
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

  it('defines bespoke 2D Lab axis labels for all 21 minigames and exports Markdown cleanly', () => {
    for (const id of realIds) {
      const labels = getConcept2DLabels(id);
      expect(labels.tuneLabel).not.toBe('Primary Tune');
      expect(labels.tuneBLabel).not.toBe('Secondary Tune');
    }

    const md = exportMinigameViewsMarkdown({
      wave_shaper: { choice: 'b', shell: 'fullbleed', note: 'Love the Carina standing-wave canyon' },
      lens_focus: { choice: 'a', shell: 'brass_ocular' },
    });
    expect(md).toContain('WAV-01 · Carina Wave Tuner');
    expect(md).toContain('3D Volumetric Standing-Wave Ribbon');
    expect(md).toContain('Love the Carina standing-wave canyon');
    expect(md).toContain('Brass Ocular Eyepiece');
    expect(MINIGAME_LAYOUT_SHELLS).toHaveLength(20);
    expect(validShells.has('chrono_jade_sundial')).toBe(true);
    expect(validShells.has('celestial_gold_folio')).toBe(true);
    expect(MINIGAME_OPTICAL_GRADES).toHaveLength(24);
    expect(OPTICAL_ALCHEMY_PRESETS).toHaveLength(16);
    expect(MINIGAME_3D_BACKDROPS).toHaveLength(12);
    const bd = new Minigame3DStageBackdrop();
    for (const b of MINIGAME_3D_BACKDROPS) { bd.setMode(b.id); bd.update(1.2, 0.85); }
    bd.dispose();
    expect(MG3D_POST_VERTEX).toContain('vUv = uv');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 5');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 8');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 13');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 14');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 15');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 16');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 17');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 18');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 19');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 20');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 21');
    expect(MG3D_POST_FRAGMENT).toContain('mode == 22');
    expect(MG3D_POST_FRAGMENT).toContain('evalExtraLens');
    expect(MG3D_POST_FRAGMENT).toContain('uBlend');
  });

  it('progresses cleanly through all 3 passes in Playable Optical Resonance Challenge', () => {
    let latest = { active: false, passIndex: 1, passCount: 3, holdProgress: 0, completed: false, audioOn: false };
    const ch = new MinigameConceptChallenge((s) => { latest = s; });
    ch.start();
    expect(latest.active).toBe(true);
    expect(latest.passIndex).toBe(1);
    for (let pass = 1; pass <= 3; pass++) {
      for (let i = 0; i < 12; i++) ch.tick(0.95, 0.08);
    }
    expect(latest.completed).toBe(true);
    expect(latest.passIndex).toBe(3);
    ch.dispose();
  });
});

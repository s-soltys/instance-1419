import { describe, expect, it } from 'vitest';
import {
  CINEMA_TOUR_CHAPTERS,
  defaultVariantForStage,
  DREAM_ATMOSPHERE_FX,
  DREAM_LIGHT_MOODS,
  DREAM_PRISM_MODES,
  EERIE_FILTERS,
  exportStudioDirectionMarkdown,
  findStage,
  OPUS_CURATED_PRESETS,
  OVERSEER_PHASES,
  QUAD_MATRIX_SETS,
  STUDIO_STAGES,
  TRIPPY_LAB_RECIPES,
} from '../../src/studio/visual/catalog';
import type { StudioStoreData } from '../../src/studio/visual/types';

describe('Visual Direction Studio catalog & export contracts', () => {
  it('defines 10 sequential stages with unique IDs and valid defaults', () => {
    expect(STUDIO_STAGES).toHaveLength(10);
    const ids = new Set<string>();
    let totalVariants = 0;

    for (let i = 0; i < STUDIO_STAGES.length; i++) {
      const stage = STUDIO_STAGES[i];
      expect(stage.index).toBe(i + 1);
      expect(ids.has(stage.id)).toBe(false);
      ids.add(stage.id);

      const keys = new Set(stage.variants.map((v) => v.key));
      expect(keys.size).toBe(stage.variants.length);
      expect(keys.has(stage.defaultVariant)).toBe(true);

      if (stage.defaultFilter) {
        expect(EERIE_FILTERS.some((f) => f.id === stage.defaultFilter)).toBe(true);
      }
      totalVariants += stage.variants.length;
    }

    expect(totalVariants).toBe(96);
  });

  it('exposes exactly 19 kept art/trippy dream shaders, 6 Overseer phases, and 13 lens modes (incl. Normal)', () => {
    expect(EERIE_FILTERS).toHaveLength(19);
    expect(EERIE_FILTERS.map((f) => f.id)).toEqual([
      'impasto_reverie',
      'lucid_palimpsest',
      'velvet_phosphene',
      'shimmer_refraction',
      'abyssal_stargate',
      'melting_solarium',
      'bioluminescent_sumie',
      'aerochrome_kirlian',
      'copperplate_etching',
      'turner_stormlight',
      'batik_silk',
      'thermal_aurora',
      'chagall_gouache',
      'prismatic_soapfilm',
      'crystalline_borealis',
      'arrival_ink_wash',
      'bismuth_iridescent_prism',
      'astral_gold_leaf_wash',
      'hyper_chromatic_aurora',
    ]);
    expect(OVERSEER_PHASES).toHaveLength(6);
    expect(CINEMA_TOUR_CHAPTERS).toHaveLength(8);
    expect(DREAM_PRISM_MODES).toHaveLength(13);
    for (const f of EERIE_FILTERS) {
      expect(f.swatch).toHaveLength(2);
    }
  });

  it('resolves saved picks safely and exports preferredFilter, intensity, and notes to Markdown', () => {
    const hub = findStage('dream_hub');
    expect(defaultVariantForStage(hub, {})).toBe(hub.defaultVariant);
    expect(defaultVariantForStage(hub, { dream_hub: { pick: 'c', notes: {} } })).toBe('c');
    expect(
      defaultVariantForStage(hub, {
        dream_hub: { pick: 'invalid_v' as never, notes: {} },
      })
    ).toBe(hub.defaultVariant);

    const sampleStore: StudioStoreData = {
      title: { pick: 'c', notes: { c: 'Silver disk + Zeiss serif feels photographed.' } },
      dream_hub: {
        pick: 'q',
        preferredFilter: 'velvet_phosphene',
        preferredIntensity: 0.88,
        notes: { q: 'Amber Sakura Observatory glows gently.' },
      },
    };
    const md = exportStudioDirectionMarkdown(sampleStore);
    expect(md).toContain('01. Title Screen');
    expect(md).toContain('[x] **C · 0×A · Quiet Zeiss Aperture Eclipse**');
    expect(md).toContain('04. Dream Hub (Open 3D)');
    expect(md).toContain('5 · Velvet Phosphene (88% intensity)');
    expect(md).toContain('Amber Sakura Observatory glows gently.');
  });

  it('validates all 8 curated showcase presets against live stages and kept filters', () => {
    expect(OPUS_CURATED_PRESETS).toHaveLength(8);
    const seenFilters = new Set<string>();
    for (const p of OPUS_CURATED_PRESETS) {
      const stage = findStage(p.stageId);
      expect(stage.id).toBe(p.stageId);
      expect(stage.variants.some((v) => v.key === p.variant)).toBe(true);
      if (p.filter) {
        expect(EERIE_FILTERS.some((f) => f.id === p.filter)).toBe(true);
        seenFilters.add(p.filter);
      }
    }
    expect(seenFilters.size).toBe(5);
  });

  it('validates trippy lab recipes, atmosphere FX, light moods, and quad matrix sets', () => {
    expect(TRIPPY_LAB_RECIPES).toHaveLength(12);
    expect(DREAM_ATMOSPHERE_FX).toHaveLength(3);
    expect(DREAM_LIGHT_MOODS).toHaveLength(6);
    expect(QUAD_MATRIX_SETS).toHaveLength(5);
    for (const qset of QUAD_MATRIX_SETS) {
      expect(qset.filters).toHaveLength(4);
      for (const fid of qset.filters) {
        expect(EERIE_FILTERS.some((f) => f.id === fid)).toBe(true);
      }
    }
    for (const r of TRIPPY_LAB_RECIPES) {
      const st = findStage(r.stageId);
      expect(st.variants.some((v) => v.key === r.variant)).toBe(true);
      expect(EERIE_FILTERS.some((f) => f.id === r.filter)).toBe(true);
      if (r.leftFilter) expect(EERIE_FILTERS.some((f) => f.id === r.leftFilter)).toBe(true);
      if (r.atmosphereFx) expect(DREAM_ATMOSPHERE_FX.some((a) => a.id === r.atmosphereFx)).toBe(true);
    }
  });
});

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
import { parseStudioUrlParams, serializeStudioUrlParams } from '../../src/studio/visual/studioUrl';
import type { StudioStoreData } from '../../src/studio/visual/types';

describe('Visual Direction Studio catalog & export contracts', () => {
  it('defines 10 sequential stages with unique IDs, valid defaults, and 0xA hybrids', () => {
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
      expect(stage.variants.some((v) => v.origin === 'hybrid')).toBe(true);

      if (stage.defaultFilter) {
        expect(EERIE_FILTERS.some((f) => f.id === stage.defaultFilter)).toBe(true);
      }
      totalVariants += stage.variants.length;
    }

    expect(totalVariants).toBe(202);
  });

  it('exposes exactly 2 clean reference filters and 39 organic-psychedelic & sci-fi 3D filters', () => {
    const clean = EERIE_FILTERS.filter((f) => f.category === 'clean');
    const psy = EERIE_FILTERS.filter((f) => f.category === 'psychedelic');
    expect(clean).toHaveLength(2);
    expect(psy).toHaveLength(39);
    expect(psy.map((f) => f.id)).toEqual([
      'oneiric_mikoshi',
      'impasto_reverie',
      'opaline_mirage',
      'lucid_palimpsest',
      'velvet_phosphene',
      'shimmer_refraction',
      'kintsugi_cyanotype',
      'abyssal_stargate',
      'melting_solarium',
      'bioluminescent_sumie',
      'stained_glass_caustics',
      'aerochrome_kirlian',
      'solar_risograph',
      'liquid_mercury',
      'ukiyoe_woodblock',
      'klimt_mosaic',
      'copperplate_etching',
      'turner_stormlight',
      'batik_silk',
      'thermal_aurora',
      'chagall_gouache',
      'prismatic_soapfilm',
      'ebru_marbling',
      'crystalline_borealis',
      'redon_pastel_velour',
      'cloisonne_enamel',
      'sophon_sky_circuit',
      'dune_spice_mirage',
      'dimensional_foil_fold',
      'solaris_liquid_prism',
      'arrival_ink_wash',
      'gargantua_doppler_warp',
      'shimmer_refraction_bloom',
      'chiaroscuro_velvet_veil',
      'sacred_geometric_lattice',
      'anamorphic_eclipse_flare',
      'bismuth_iridescent_prism',
      'astral_gold_leaf_wash',
      'hyper_chromatic_aurora',
    ]);
    expect(OVERSEER_PHASES).toHaveLength(7);
    expect(CINEMA_TOUR_CHAPTERS).toHaveLength(30);
    expect(DREAM_PRISM_MODES).toHaveLength(16);
    for (const f of psy) {
      expect(f.swatch).toHaveLength(2);
    }
  });

  it('resolves saved picks safely and exports preferredFilter, intensity, and notes to Markdown', () => {
    const hub = findStage('dream_hub');
    expect(defaultVariantForStage(hub, {})).toBe(hub.defaultVariant);
    expect(defaultVariantForStage(hub, { dream_hub: { pick: 'c', notes: {} } })).toBe('c');
    // Invalid saved key falls back to stage default
    expect(
      defaultVariantForStage(hub, {
        dream_hub: { pick: 'invalid_v' as never, notes: {} },
      })
    ).toBe(hub.defaultVariant);

    const sampleStore: StudioStoreData = {
      title: { pick: 'c', notes: { c: 'Silver disk + Zeiss serif feels photographed.' } },
      dream_hub: {
        pick: 'b',
        preferredFilter: 'oneiric_mikoshi',
        preferredIntensity: 0.88,
        notes: { b: 'Twilight Mist indigo 3D matches original Dream Cloud mood.' },
      },
    };
    const md = exportStudioDirectionMarkdown(sampleStore);
    expect(md).toContain('01. Title Screen');
    expect(md).toContain('[x] **C · 0×A · Quiet Zeiss Aperture Eclipse**');
    expect(md).toContain('04. Dream Hub · Multi-Room 3D vs 2D Cloud');
    expect(md).toContain('1 · Oneiric Mikoshi (88% intensity)');
    expect(md).toContain('Twilight Mist indigo 3D matches original Dream Cloud mood.');
  });

  it('validates all 8 Claude Opus curated showcase presets against live stages and all 5 psychedelic filters', () => {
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

  it('round-trips shareable ?visualstudio=1 deep-link URL params and sanitizes invalid values', () => {
    const query = serializeStudioUrlParams({
      stageId: 'dream_hub',
      variant: 'b',
      supportsWalk: true,
      supportsOverseerPhase: false,
      supportsWarmth: true,
      filterId: 'velvet_phosphene',
      leftFilterId: 'oneiric_mikoshi',
      intensity: 0.88,
      splitCompareOn: true,
      splitX: 0.5,
      blendModeOn: true,
      quadMatrixOn: true,
      quadSetIdx: 2,
      loupeOn: true,
      timeScale: 0.25,
      atmosphereFx: 'aurora_ribbons',
      lightMood: 'blood_eclipse',
      moodCycleOn: true,
      prismFold: 11,
      camRigMode: 'aerial',
      chromaDriftOn: true,
      hueShiftDeg: 140,
      dreamWarpOn: true,
      humanityPct: 28,
      overseerPhase: 'point_bloom',
    });
    expect(query).toContain('visualstudio=1');
    const parsed = parseStudioUrlParams(query);
    expect(parsed).toEqual({
      stage: 'dream_hub',
      variant: 'b',
      filter: 'velvet_phosphene',
      leftFilter: 'oneiric_mikoshi',
      intensity: 0.88,
      split: 0.5,
      blend: true,
      quad: true,
      quadSet: 2,
      loupe: true,
      timeScale: 0.25,
      fx: 'aurora_ribbons',
      mood: 'blood_eclipse',
      moodCycle: true,
      prism: 11,
      cam: 'aerial',
      drift: true,
      hue: 140,
      warp: true,
      warmth: 28,
    });

    expect(TRIPPY_LAB_RECIPES).toHaveLength(76);
    expect(DREAM_ATMOSPHERE_FX).toHaveLength(24);
    expect(DREAM_LIGHT_MOODS).toHaveLength(6);
    expect(QUAD_MATRIX_SETS).toHaveLength(11);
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

    const dirty = parseStudioUrlParams(
      '?visualstudio=1&stage=nonexistent&variant=invalid_v&filter=bogus&intensity=5&warmth=3&split=0&phase=bad'
    );
    expect(dirty.stage).toBeUndefined();
    expect(dirty.variant).toBeUndefined();
    expect(dirty.filter).toBeUndefined();
    expect(dirty.intensity).toBe(1);
    expect(dirty.warmth).toBe(18);
    expect(dirty.split).toBeUndefined();
    expect(dirty.phase).toBeUndefined();
  });
});

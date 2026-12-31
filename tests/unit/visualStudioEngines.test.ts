import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import {
  DREAM_WATER_FRAGMENT,
  DREAM_WATER_VERTEX,
  EERIE_POST_FRAGMENT,
  EERIE_POST_VERTEX,
  FEEDBACK_BLIT_FRAGMENT,
  FEEDBACK_BLIT_VERTEX,
} from '../../src/studio/visual/renderers/eeriePostShaders';
import {
  buildDreamWalkEnvironment,
  type DreamBiomeId,
  type DreamLayoutMode,
} from '../../src/studio/visual/models/dreamWalkModels';
import {
  createDreamAtmosphereFx,
  type DreamAtmosphereFxId,
} from '../../src/studio/visual/models/dreamAtmosphereFx';
import {
  createFirstSignalBlackHole,
  createOverseerDiagrams,
  type CosmicSpectralMode,
  type OverseerDiagramShot,
} from '../../src/studio/visual/models/cosmicModels';
import { createGlassNebulaEyeRig } from '../../src/studio/visual/models/glassNebulaEye';
import { createAcousticMonolithRig, createGargantuaTidalRig } from '../../src/studio/visual/models/cosmicArrivalSubjects';
import { EERIE_FILTERS } from '../../src/studio/visual/catalog';
import { StudioAmbienceAudio } from '../../src/studio/visual/StudioAmbienceAudio';

function makeCanvasCtxStub(): CanvasRenderingContext2D {
  const noop = () => {};
  const grad = { addColorStop: noop };
  const ctx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    fillRect: noop,
    clearRect: noop,
    strokeRect: noop,
    beginPath: noop,
    closePath: noop,
    moveTo: noop,
    lineTo: noop,
    arc: noop,
    ellipse: noop,
    fill: noop,
    stroke: noop,
    save: noop,
    restore: noop,
    translate: noop,
    rotate: noop,
    scale: noop,
    createRadialGradient: () => grad,
    createLinearGradient: () => grad,
    createImageData: (w: number, h: number) => ({
      width: w,
      height: h,
      data: new Uint8ClampedArray(w * h * 4),
    }),
    putImageData: noop,
  };
  return ctx as unknown as CanvasRenderingContext2D;
}

describe('Visual Direction Studio 3D, shader & ambience contracts', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => makeCanvasCtxStub()
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('keeps Pass 2 eerie shaders linear HDR and Pass 3 blit tonemapped with all kept shaders & lenses', () => {
    for (const src of [
      DREAM_WATER_VERTEX,
      DREAM_WATER_FRAGMENT,
      EERIE_POST_VERTEX,
      EERIE_POST_FRAGMENT,
      FEEDBACK_BLIT_VERTEX,
      FEEDBACK_BLIT_FRAGMENT,
    ]) {
      expect(src.trim().length).toBeGreaterThan(40);
    }

    for (const uniform of [
      'uFrame',
      'uDepth',
      'uPrevFrame',
      'uFilterMode',
      'uIntensity',
      'uWarmth',
      'uInvProjection',
      'uCameraWorld',
      'uCameraPos',
      'uPulseOrigin',
      'uPulseRadius',
      'uPulseStrength',
      'uDreamWarp',
    ]) {
      expect(EERIE_POST_FRAGMENT).toContain(uniform);
    }
    expect(EERIE_POST_FRAGMENT).toContain('shimmer(');
    expect(EERIE_POST_FRAGMENT).toContain('stargate(');
    expect(EERIE_POST_FRAGMENT).toContain('solarium(');
    expect(EERIE_POST_FRAGMENT).toContain('sumie(');
    expect(EERIE_POST_FRAGMENT).toContain('aerochrome(');
    expect(EERIE_POST_FRAGMENT).toContain('copperplateEtching(');
    expect(EERIE_POST_FRAGMENT).toContain('turnerStormlight(');
    expect(EERIE_POST_FRAGMENT).toContain('batikSilk(');
    expect(EERIE_POST_FRAGMENT).toContain('thermalAurora(');
    expect(EERIE_POST_FRAGMENT).toContain('chagallGouache(');
    expect(EERIE_POST_FRAGMENT).toContain('prismaticOilSlick(');
    expect(EERIE_POST_FRAGMENT).toContain('crystallineBorealis(');
    expect(EERIE_POST_FRAGMENT).toContain('arrivalInkWash(');
    expect(EERIE_POST_FRAGMENT).toContain('bismuthIridescentPrism(');
    expect(EERIE_POST_FRAGMENT).toContain('astralGoldLeafWash(');
    expect(EERIE_POST_FRAGMENT).toContain('hyperChromaticAurora(');
    expect(DREAM_WATER_FRAGMENT).toContain('uDreamSheen');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('uSplitX');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('uBlendMode');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('uPrismFold');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 4');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 8');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 9');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 10');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 11');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 13');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('foldMode == 14');
    expect(FEEDBACK_BLIT_FRAGMENT).not.toContain('foldMode == 7');
    expect(FEEDBACK_BLIT_FRAGMENT).not.toContain('foldMode == 12');
    expect(FEEDBACK_BLIT_FRAGMENT).not.toContain('foldMode == 15');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('uHueShift');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('uAudioPulse');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('uLoupeOn');

    // Pass 2 must stay linear HDR; Pass 3 owns tonemapping + sRGB colorspace conversion
    expect(EERIE_POST_FRAGMENT).not.toContain('#include <tonemapping_fragment>');
    expect(EERIE_POST_FRAGMENT).not.toContain('#include <colorspace_fragment>');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('#include <tonemapping_fragment>');
    expect(FEEDBACK_BLIT_FRAGMENT).toContain('#include <colorspace_fragment>');
  });

  it('builds, animates, warms, prunes, and cleanly disposes all 17 kept dream biomes across all 4 layouts', () => {
    const cases: Array<[DreamLayoutMode, DreamBiomeId]> = [
      ['open_hub', 'last_meridian'],
      ['open_hub', 'astral_glass'],
      ['pilgrimage_mirror', 'drowned_cathedral'],
      ['pilgrimage_threshold', 'solaris_mirror_atoll'],
      ['pilgrimage_threshold', 'mycelium_star_forest'],
      ['pilgrimage_mirror', 'sunken_aqueduct_escher'],
      ['pilgrimage_threshold', 'floating_cloud_temple'],
      ['pilgrimage_mirror', 'coral_glass_reef'],
      ['pilgrimage_kitchen', 'amber_sakura_observatory'],
      ['open_hub', 'trisol_syzygy_plain'],
      ['pilgrimage_mirror', 'sophon_sky_lattice'],
      ['open_hub', 'brutalist_desert_cathedral'],
      ['pilgrimage_mirror', 'two_d_foil_horizon'],
      ['open_hub', 'acoustic_monolith_fog'],
      ['pilgrimage_mirror', 'gargantua_tidal_pier'],
      ['pilgrimage_mirror', 'prismatic_shimmer_glade'],
      ['open_hub', 'bismuth_eclipse_sanctum'],
    ];
    const cam = new THREE.Vector3(0, 1.7, 12);

    for (const [layout, biome] of cases) {
      const rig = buildDreamWalkEnvironment(layout, biome);
      expect(rig.landmarks.some((l) => l.id === 'spawn')).toBe(true);
      expect(rig.echoes.length).toBeGreaterThanOrEqual(3);
      expect(Number.isFinite(rig.getFloorElevation(0, 6))).toBe(true);

      const fogBefore = rig.fogConfig.color;
      rig.setWarmth(0.28);
      rig.setMirrorPruned(true);
      rig.update(1.5, cam, false);
      expect(Number.isFinite(rig.fogConfig.density)).toBe(true);
      expect(typeof fogBefore).toBe('number');

      rig.dispose();
      expect(rig.root.children).toHaveLength(0);
    }
  }, 30000);

  it('covers all 6 kept Overseer 3D diagram shots and 4 cosmic subjects with clean disposal', () => {
    const diagrams = createOverseerDiagrams();
    const cases: Array<[OverseerDiagramShot, boolean]> = [
      ['none', false],
      ['home', true],
      ['net', true],
      ['pair', true],
      ['hull', true],
      ['aperture', false],
    ];

    for (const [shot, expectedHide] of cases) {
      for (const zeissTint of [0, 0.85]) {
        const res = diagrams.update({
          shot,
          t: 2.4,
          age: 2.1,
          az: 0.15,
          el: -0.05,
          voiceLevel: 0.6,
          zeissTint,
        });
        expect(res.hidesPrimarySubject).toBe(expectedHide);
      }
    }

    diagrams.dispose();
    expect(diagrams.root.children).toHaveLength(0);

    const nebulaEye = createGlassNebulaEyeRig();
    for (const mode of ['title', 'hibernation', 'wake'] as const) {
      nebulaEye.update({
        t: 2.2,
        mode,
        voiceLevel: 0.72,
        az: 0.14,
        el: -0.04,
        zeissTint: mode === 'hibernation' ? 0.74 : 0.36,
        transparentComposite: mode === 'title',
        reducedMotion: false,
      });
    }
    nebulaEye.dispose();
    expect(nebulaEye.root.children).toHaveLength(0);

    for (const arrivalRig of [createAcousticMonolithRig(), createGargantuaTidalRig()]) {
      arrivalRig.triggerFlare?.();
      arrivalRig.update(2.0, 0.65, 0.25, false);
      arrivalRig.update(3.0, 0.2, 0.85, true);
      arrivalRig.dispose();
      expect(arrivalRig.root.children).toHaveLength(0);
    }

    const bh = createFirstSignalBlackHole();
    const bands: CosmicSpectralMode[] = [
      'default',
      'infrared',
      'cherenkov',
      'solarized',
      'ultraviolet_x',
      'crimson_horizon',
    ];
    for (const spectralMode of bands) {
      const res = bh.update({
        t: 1.8,
        mode: 'title',
        bloomProgress: 1.0,
        voiceLevel: 0.4,
        az: 0.1,
        el: -0.05,
        hiddenByMap: false,
        reducedMotion: false,
        zeissTint: 0.4,
        relayMintTint: 0.5,
        transparentComposite: true,
        flareProgress: 0.35,
        spectralMode,
      });
      expect(Number.isFinite(res.skyExposure)).toBe(true);
    }
    bh.dispose();
    expect(bh.root.children).toHaveLength(0);
  });

  it('manages StudioAmbienceAudio lifecycle safely across all 19 kept filters even without AudioContext', () => {
    const audio = new StudioAmbienceAudio();
    expect(audio.isEnabled()).toBe(false);
    audio.setMood(true, 90);
    for (const f of EERIE_FILTERS) {
      audio.setFilter(f.id);
    }
    audio.toggle();
    expect(audio.isEnabled()).toBe(true);
    audio.playMemoryPulse(90);
    audio.playPruneDissolve(72);
    audio.playOpticalAperture();
    audio.playRelativisticFlare();
    audio.setMood(false, 28);
    audio.dispose();
    audio.dispose();
    expect(audio.isEnabled()).toBe(false);
  });

  it('cycles and disposes all kept 3D DreamAtmosphereFx phenomena cleanly', () => {
    const fx = createDreamAtmosphereFx();
    const cam = new THREE.Vector3(0, 1.7, 6);
    const modes: DreamAtmosphereFxId[] = [
      'prism_butterflies',
      'chrono_sand_vortex',
      'none',
    ];
    for (const m of modes) {
      fx.setMode(m);
      expect(fx.getMode()).toBe(m);
      fx.setWarmth(0.35);
      fx.update(2.4, cam, false);
    }
    fx.dispose();
    expect(fx.root.children).toHaveLength(0);
  });
});

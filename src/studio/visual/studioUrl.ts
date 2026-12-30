import { DREAM_LIGHT_MOODS, EERIE_FILTERS, OVERSEER_PHASES, STUDIO_STAGES } from './catalog';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import type { DreamLightMoodId, DreamPrismFoldMode, EerieFilterId, OverseerPhaseId, StageId, VariantKey } from './types';

const VALID_ATMOS: readonly DreamAtmosphereFxId[] = [
  'none',
  'inverted_rain',
  'starlight_spores',
  'eclipse_shards',
  'aurora_ribbons',
  'celestial_rings',
  'ember_lanterns',
  'memory_frames',
  'biolum_jellyfish',
  'portal_vortex',
  'crystal_chimes',
  'nebula_whales',
  'prism_butterflies',
  'gravity_fountains',
  'stained_rose_petals',
  'foucault_pendulums',
  'droplet_fleet',
  'spice_sand_ribbons',
  'calligraphic_ink_rings',
  'chrono_sand_vortex',
  'robed_vigil_choir',
  'robed_drifting_echoes',
  'celestial_glass_monoliths',
  'solar_crown_seraph_rings',
];

export interface StudioUrlState {
  stage?: StageId;
  variant?: VariantKey;
  filter?: EerieFilterId;
  leftFilter?: 'raw' | EerieFilterId;
  intensity?: number;
  split?: number;
  blend?: boolean;
  quad?: boolean;
  quadSet?: number;
  loupe?: boolean;
  timeScale?: number;
  fx?: DreamAtmosphereFxId;
  mood?: DreamLightMoodId;
  moodCycle?: boolean;
  prism?: DreamPrismFoldMode;
  cam?: 'eye' | 'levitate' | 'aerial';
  drift?: boolean;
  hue?: number;
  warp?: boolean;
  robedFiguresOff?: boolean;
  warmth?: number;
  phase?: OverseerPhaseId;
  hudHidden?: boolean;
  tour?: boolean;
}

/** Parse and validate ?visualstudio=1 URL parameters safely. */
export function parseStudioUrlParams(search: string): StudioUrlState {
  const params = new URLSearchParams(search);
  const out: StudioUrlState = {};

  const stage = params.get('stage') as StageId | null;
  if (stage && STUDIO_STAGES.some((s) => s.id === stage)) {
    out.stage = stage;
  }

  const stageSpec = STUDIO_STAGES.find((s) => s.id === (out.stage ?? 'title')) ?? STUDIO_STAGES[0];
  const variant = params.get('variant') as VariantKey | null;
  if (variant && stageSpec.variants.some((v) => v.key === variant)) {
    out.variant = variant;
  }

  const filter = params.get('filter') as EerieFilterId | null;
  if (filter && EERIE_FILTERS.some((f) => f.id === filter)) {
    out.filter = filter;
  }

  const leftFilter = params.get('leftFilter');
  if (leftFilter === 'raw' || (leftFilter && EERIE_FILTERS.some((f) => f.id === leftFilter))) {
    out.leftFilter = leftFilter as 'raw' | EerieFilterId;
  }

  if (params.has('intensity')) {
    const val = Number(params.get('intensity'));
    if (Number.isFinite(val)) out.intensity = Math.max(0, Math.min(1, val));
  }

  if (params.has('split')) {
    const val = Number(params.get('split'));
    if (Number.isFinite(val) && val > 0.01 && val < 0.99) out.split = val;
  }

  if (params.get('blend') === '1') {
    out.blend = true;
  }

  if (params.get('quad') === '1') {
    out.quad = true;
  }

  if (params.has('quadSet')) {
    const qv = Number(params.get('quadSet'));
    if (Number.isInteger(qv) && qv >= 0 && qv <= 10) out.quadSet = qv;
  }

  if (params.get('loupe') === '1') {
    out.loupe = true;
  }

  if (params.has('time')) {
    const tv = Number(params.get('time'));
    if (Number.isFinite(tv)) out.timeScale = Math.max(0, Math.min(3, tv));
  }

  const fx = params.get('fx') as DreamAtmosphereFxId | null;
  if (fx && VALID_ATMOS.includes(fx)) {
    out.fx = fx;
  }

  const mood = params.get('mood') as DreamLightMoodId | null;
  if (mood && mood !== 'default' && DREAM_LIGHT_MOODS.some((m) => m.id === mood)) {
    out.mood = mood;
  }

  if (params.get('moodCycle') === '1') {
    out.moodCycle = true;
  }

  if (params.has('prism')) {
    const pv = Number(params.get('prism'));
    if (Number.isInteger(pv) && pv >= 1 && pv <= 15) out.prism = pv as DreamPrismFoldMode;
  }

  const cam = params.get('cam');
  if (cam === 'levitate' || cam === 'aerial') {
    out.cam = cam;
  }

  if (params.get('drift') === '1') {
    out.drift = true;
  }

  if (params.has('hue')) {
    const hv = Number(params.get('hue'));
    if (Number.isFinite(hv)) out.hue = ((Math.round(hv) % 360) + 360) % 360;
  }

  if (params.get('warp') === '1') {
    out.warp = true;
  }

  if (params.get('figures') === '0') {
    out.robedFiguresOff = true;
  }

  if (params.has('warmth')) {
    const val = Number(params.get('warmth'));
    if (Number.isFinite(val)) out.warmth = Math.max(18, Math.min(100, Math.round(val)));
  }

  const phase = params.get('phase') as OverseerPhaseId | null;
  if (phase && OVERSEER_PHASES.some((p) => p.id === phase)) {
    out.phase = phase;
  }

  if (params.get('hud') === '0') {
    out.hudHidden = true;
  }

  if (params.get('tour') === '1') {
    out.tour = true;
  }

  return out;
}

/** Build a clean, shareable ?visualstudio=1 query string for the active studio state. */
export function serializeStudioUrlParams(state: {
  stageId: StageId;
  variant: VariantKey;
  supportsWalk: boolean;
  supportsOverseerPhase: boolean;
  supportsWarmth: boolean;
  filterId: EerieFilterId;
  leftFilterId?: 'raw' | EerieFilterId;
  intensity: number;
  splitCompareOn: boolean;
  splitX: number;
  blendModeOn?: boolean;
  quadMatrixOn?: boolean;
  quadSetIdx?: number;
  loupeOn?: boolean;
  timeScale?: number;
  atmosphereFx?: DreamAtmosphereFxId;
  lightMood?: DreamLightMoodId;
  moodCycleOn?: boolean;
  prismFold?: DreamPrismFoldMode;
  camRigMode?: 'eye' | 'levitate' | 'aerial';
  chromaDriftOn?: boolean;
  hueShiftDeg?: number;
  dreamWarpOn?: boolean;
  robedFiguresVisible?: boolean;
  humanityPct: number;
  overseerPhase: OverseerPhaseId;
}): string {
  const params = new URLSearchParams();
  params.set('visualstudio', '1');
  params.set('stage', state.stageId);
  params.set('variant', state.variant);

  const is3DWalk = state.supportsWalk && !(state.stageId === 'dream_hub' && state.variant === '0');
  if (is3DWalk) {
    params.set('filter', state.filterId);
    params.set('intensity', state.intensity.toFixed(2));
    if (state.splitCompareOn) {
      params.set('split', state.splitX.toFixed(2));
      if (state.leftFilterId && state.leftFilterId !== 'raw') {
        params.set('leftFilter', state.leftFilterId);
      }
      if (state.blendModeOn) {
        params.set('blend', '1');
      }
    }
    if (state.quadMatrixOn) {
      params.set('quad', '1');
      if (typeof state.quadSetIdx === 'number' && state.quadSetIdx > 0) {
        params.set('quadSet', String(state.quadSetIdx));
      }
    }
    if (state.loupeOn) {
      params.set('loupe', '1');
    }
    if (typeof state.timeScale === 'number' && Math.abs(state.timeScale - 1) > 0.01) {
      params.set('time', String(state.timeScale));
    }
    if (state.atmosphereFx && state.atmosphereFx !== 'none') {
      params.set('fx', state.atmosphereFx);
    }
    if (state.lightMood && state.lightMood !== 'default') {
      params.set('mood', state.lightMood);
    }
    if (state.moodCycleOn) {
      params.set('moodCycle', '1');
    }
    if (state.prismFold && state.prismFold > 0) {
      params.set('prism', String(state.prismFold));
    }
    if (state.camRigMode && state.camRigMode !== 'eye') {
      params.set('cam', state.camRigMode);
    }
    if (state.chromaDriftOn) {
      params.set('drift', '1');
    }
    if (state.hueShiftDeg && state.hueShiftDeg > 0) {
      params.set('hue', String(Math.round(state.hueShiftDeg)));
    }
    if (state.dreamWarpOn) {
      params.set('warp', '1');
    }
    if (state.robedFiguresVisible === false) {
      params.set('figures', '0');
    }
  }
  if (state.supportsOverseerPhase) {
    params.set('phase', state.overseerPhase);
  }
  if (state.supportsWarmth && state.humanityPct !== 90) {
    params.set('warmth', String(Math.round(state.humanityPct)));
  }
  return `?${params.toString()}`;
}

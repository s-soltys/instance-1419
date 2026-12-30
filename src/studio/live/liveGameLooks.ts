import { MINIGAME_LAYOUT_SHELLS, type MinigameLayoutShellId } from '../minigames/views/minigameViewCatalog';
import { DREAM_ATMOSPHERE_FX, DREAM_PRISM_MODES, EERIE_FILTERS } from '../visual/catalog';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId } from '../visual/types';
import {
  COSMIC_SUBJECT_OPTIONS, DREAM_BIOME_OPTIONS,
  SECTION_OVERLAY_OPTIONS, SPECTRAL_OPTIONS, type LiveSectionId,
} from './liveGameDetector';

export type OpeningAnimation = 'original' | 'focus' | 'blink';
export type TitleAnimation = 'original' | 'fade' | 'iris' | 'bloom' | 'flare';
export type SceneAnimationField = 'openingAnimation' | 'titleAnimation';

type ImageGrade = 'original' | 'warm' | 'cool';

export interface LiveTuneConfig {
  imageGrade: ImageGrade;
  openingAnimation: OpeningAnimation;
  titleAnimation: TitleAnimation;
  titleSubject: 'original' | CosmicSubjectKind;
  titleSpectral: CosmicSpectralMode;
  overseerOverlay: OverlayEffectKind;
  skyOverlay: OverlayEffectKind;
  siblingOverlay: OverlayEffectKind;
  minigameShell: MinigameLayoutShellId;
  dreamBiome: 'original_2d' | DreamBiomeId;
  dreamFilter: EerieFilterId;
  dreamAtmosphere: DreamAtmosphereFxId;
  dreamLens: DreamPrismFoldMode;
  dreamRobedFigures: boolean;
  dreamPortraitOverlay: OverlayEffectKind;
  cryoSubject: 'original' | CosmicSubjectKind;
  cryoOverlay: OverlayEffectKind;
}

export function createOriginalTuneConfig(): LiveTuneConfig {
  return {
    imageGrade: 'original',
    openingAnimation: 'original',
    titleAnimation: 'original',
    titleSubject: 'original',
    titleSpectral: 'default',
    overseerOverlay: 'none',
    skyOverlay: 'none',
    siblingOverlay: 'none',
    minigameShell: 'fullbleed',
    dreamBiome: 'original_2d',
    dreamFilter: 'oneiric_mikoshi',
    dreamAtmosphere: 'none',
    dreamLens: 0,
    dreamRobedFigures: true,
    dreamPortraitOverlay: 'none',
    cryoSubject: 'original',
    cryoOverlay: 'none',
  };
}

type FieldKey = keyof LiveTuneConfig;

type LookField<K extends FieldKey> = {
  label: string;
  options: ReadonlyArray<{ id: LiveTuneConfig[K]; label: string }>;
};

export const LOOK_FIELDS: { [K in FieldKey]: LookField<K> } = {
  imageGrade: { label: 'Image tone', options: [
    { id: 'original', label: 'Original' },
    { id: 'warm', label: 'Warm lamplight' },
    { id: 'cool', label: 'Cool dusk' },
  ] },
  openingAnimation: { label: 'Wake-up animation', options: [
    { id: 'original', label: '0 · Original wake' },
    { id: 'focus', label: 'Slow focus' },
    { id: 'blink', label: 'Double blink' },
  ] },
  titleAnimation: { label: 'Title animation', options: [
    { id: 'original', label: 'Original title reveal' },
    { id: 'fade', label: 'Afterlight fade' },
    { id: 'iris', label: 'Aperture opens' },
    { id: 'bloom', label: 'Black hole forms' },
    { id: 'flare', label: 'Accretion flare' },
  ] },
  titleSubject: { label: 'Animated background', options: COSMIC_SUBJECT_OPTIONS },
  titleSpectral: { label: 'Color palette', options: SPECTRAL_OPTIONS },
  overseerOverlay: { label: 'Optical overlay', options: shortlist(SECTION_OVERLAY_OPTIONS.overseer_briefing, ['none', 'overseer_zeiss_glass', 'overseer_harmonic_scope', 'overseer_orrery_rings']) },
  skyOverlay: { label: 'Reticle', options: SECTION_OVERLAY_OPTIONS.sky_optics },
  siblingOverlay: { label: 'Signal overlay', options: SECTION_OVERLAY_OPTIONS.sibling_comms },
  minigameShell: { label: 'Instrument frame', options: shortlist(MINIGAME_LAYOUT_SHELLS, ['fullbleed', 'brass_ocular', 'blueprint_plate', 'split_console']) },
  dreamBiome: { label: 'Environment', options: DREAM_BIOME_OPTIONS },
  dreamFilter: { label: 'Image filter', options: EERIE_FILTERS },
  dreamAtmosphere: { label: 'Atmosphere', options: DREAM_ATMOSPHERE_FX.map(({ id, label }) => ({ id, label: label.replace('Atmos: ', '') })) },
  dreamLens: { label: 'Lens', options: DREAM_PRISM_MODES.map(({ id, label }) => ({ id, label: label.replace('Lens: ', '') })) },
  dreamRobedFigures: { label: 'Robed figures', options: [
    { id: false, label: 'Hidden' },
    { id: true, label: 'Visible' },
  ] },
  dreamPortraitOverlay: { label: 'Portrait atmosphere', options: SECTION_OVERLAY_OPTIONS.dream_dialogue },
  cryoSubject: { label: 'Background', options: shortlist(COSMIC_SUBJECT_OPTIONS, ['original', 'chrono_jade_ring', 'orrery']) },
  cryoOverlay: { label: 'Cryo overlay', options: SECTION_OVERLAY_OPTIONS.hibernation },
};

interface SceneLook {
  label: string;
  values: Partial<LiveTuneConfig>;
}

function shortlist<T extends string | number>(options: ReadonlyArray<{ id: T; label: string }>, ids: readonly T[]) {
  return options.filter(({ id }) => ids.includes(id));
}

const portraitLooks: SceneLook[] = [
  { label: 'Candlelight', values: { dreamPortraitOverlay: 'dream_motes_warm' } },
  { label: 'Rain glass', values: { dreamPortraitOverlay: 'dream_motes_rain_glass' } },
];
export const LIVE_SCENE_LOOKS: Record<LiveSectionId, { fields: FieldKey[]; looks: SceneLook[] }> = {
  opening: { fields: ['openingAnimation', 'imageGrade'], looks: [
    { label: 'Slow focus', values: { openingAnimation: 'focus' } },
    { label: 'Double blink', values: { openingAnimation: 'blink' } },
  ] },
  intake: { fields: ['dreamPortraitOverlay', 'imageGrade'], looks: [
    { label: 'Lamplight', values: { imageGrade: 'warm' } },
    { label: 'Cool dusk', values: { imageGrade: 'cool' } },
    { label: 'Steam and dust', values: { dreamPortraitOverlay: 'dream_motes_whisper' } },
  ] },
  title: { fields: ['titleSubject', 'titleAnimation', 'titleSpectral'], looks: [
    { label: 'Black hole', values: { titleSubject: 'first_signal' } },
    { label: 'Tidal horizon', values: { titleSubject: 'gargantua_tidal' } },
    { label: 'Turning astrolabe', values: { titleSubject: 'celestial_astrolabe', titleAnimation: 'fade' } },
  ] },
  overseer_handoff: { fields: ['imageGrade'], looks: [
    { label: 'Warm signal', values: { imageGrade: 'warm' } },
    { label: 'Cool signal', values: { imageGrade: 'cool' } },
  ] },
  overseer_briefing: { fields: ['overseerOverlay', 'imageGrade'], looks: [
    { label: 'Glass calipers', values: { overseerOverlay: 'overseer_zeiss_glass' } },
    { label: 'Signal traces', values: { overseerOverlay: 'overseer_harmonic_scope' } },
  ] },
  overseer_audit: { fields: ['overseerOverlay', 'imageGrade'], looks: [
    { label: 'Glass calipers', values: { overseerOverlay: 'overseer_zeiss_glass' } },
    { label: 'Cool light', values: { imageGrade: 'cool' } },
  ] },
  sky_optics: { fields: ['skyOverlay'], looks: [
    { label: 'Brass reticle', values: { skyOverlay: 'sky_zeiss_brass_ticks' } },
    { label: 'Prism reticle', values: { skyOverlay: 'sky_spectral_prism_scanner' } },
  ] },
  sibling_comms: { fields: ['siblingOverlay'], looks: [
    { label: 'Signal ribbon', values: { siblingOverlay: 'sibling_quantum_ribbon' } },
    { label: 'Light cone', values: { siblingOverlay: 'sibling_light_cone' } },
  ] },
  minigame: { fields: ['minigameShell'], looks: [
    { label: 'Brass ocular', values: { minigameShell: 'brass_ocular' } },
    { label: 'Blueprint', values: { minigameShell: 'blueprint_plate' } },
  ] },
  dream_hub: { fields: ['dreamBiome', 'dreamFilter', 'dreamAtmosphere', 'dreamLens', 'dreamRobedFigures'], looks: [
    { label: 'Twilight court', values: { dreamBiome: 'twilight_mist' } },
    { label: 'Mirror hall', values: { dreamBiome: 'mirror_hall_robed_endless', dreamAtmosphere: 'none' } },
  ] },
  dream_dialogue: { fields: ['dreamPortraitOverlay'], looks: portraitLooks },
  hibernation: { fields: ['cryoSubject', 'cryoOverlay'], looks: [
    { label: 'Frosted glass', values: { cryoOverlay: 'instrument_cryo_frost' } },
    { label: 'Clockwork', values: { cryoSubject: 'chrono_jade_ring' } },
  ] },
  ending: { fields: [], looks: [] },
};

const STORAGE_KEY = 'i1419_live_tune_scenes_v2';
type SavedSceneLooks = Record<string, Partial<LiveTuneConfig> & { basedOn?: string }>;

export function loadSceneLooks(): SavedSceneLooks {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) ?? {};
    // The earlier tuner saved one configuration across the run. Preserve its settings
    // for the original scene categories without carrying the Overseer look into Intake.
    const legacy = JSON.parse(localStorage.getItem('i1419_live_tune_v1') ?? 'null') as Partial<LiveTuneConfig> | null;
    if (!legacy) return {};
    return Object.fromEntries(
      (['title', 'overseer_briefing', 'sky_optics', 'sibling_comms', 'minigame', 'dream_hub', 'dream_dialogue', 'hibernation'] as const)
        .map((id) => [id, pickSceneLook(id, { ...createOriginalTuneConfig(), ...legacy })]),
    );
  } catch {
    return {};
  }
}

export function saveSceneLooks(looks: SavedSceneLooks): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(looks)); } catch { /* Storage can be disabled. */ }
}

export function pickSceneLook(id: LiveSectionId, cfg: LiveTuneConfig): Partial<LiveTuneConfig> {
  return Object.fromEntries(LIVE_SCENE_LOOKS[id].fields.map((key) => [key, cfg[key]]));
}

export function visibleLookFields(id: LiveSectionId, cfg: LiveTuneConfig): FieldKey[] {
  return LIVE_SCENE_LOOKS[id].fields.filter((key) => {
    if (key === 'titleSpectral') return cfg.titleSubject === 'first_signal';
    if (key === 'cryoOverlay') return cfg.cryoSubject === 'original';
    if (id !== 'dream_hub' || key === 'dreamBiome') return true;
    return cfg.dreamBiome !== 'original_2d';
  });
}

export function primaryLookFields(id: LiveSectionId): FieldKey[] {
  return LIVE_SCENE_LOOKS[id].fields.slice(0, id === 'title' ? 2 : 1);
}

export function animationField(id: LiveSectionId): SceneAnimationField | undefined {
  if (id === 'opening') return 'openingAnimation';
  if (id === 'title') return 'titleAnimation';
  return undefined;
}

export function fieldOptions(key: FieldKey, cfg: LiveTuneConfig) {
  return LOOK_FIELDS[key].options.filter(({ id }) => {
    if (key !== 'titleAnimation') return true;
    if (id === 'bloom') return cfg.titleSubject === 'first_signal';
    if (id === 'flare') return cfg.titleSubject === 'first_signal';
    return true;
  });
}

export function resolveSceneLook(id: LiveSectionId, values: Partial<LiveTuneConfig> = {}): LiveTuneConfig {
  const original = createOriginalTuneConfig();
  const valid = Object.fromEntries(LIVE_SCENE_LOOKS[id].fields
    .filter((key) => LOOK_FIELDS[key].options.some((option) => option.id === values[key]))
    .map((key) => [key, values[key]]));
  const cfg = { ...original, ...valid };
  if (!fieldOptions('titleAnimation', cfg).some(({ id }) => id === cfg.titleAnimation)) {
    cfg.titleAnimation = original.titleAnimation;
  }
  return { ...original, ...Object.fromEntries(visibleLookFields(id, cfg).map((key) => [key, cfg[key]])) };
}

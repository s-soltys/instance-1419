import { MINIGAME_LAYOUT_SHELLS, type MinigameLayoutShellId } from '../minigames/views/minigameViewCatalog';
import { DREAM_ATMOSPHERE_FX, EERIE_FILTERS } from '../visual/catalog';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId } from '../visual/types';
import {
  COSMIC_SUBJECT_OPTIONS, DREAM_BIOME_OPTIONS, DREAM_LENS_OPTIONS, RIBBON_ACCENT_OPTIONS,
  SECTION_OVERLAY_OPTIONS, SPECTRAL_OPTIONS, type LiveSectionId, type RibbonAccentId,
} from './liveGameDetector';

type ImageGrade = 'original' | 'warm' | 'cool';

export interface LiveTuneConfig {
  imageGrade: ImageGrade;
  titleSubject: 'original' | CosmicSubjectKind;
  titleSpectral: CosmicSpectralMode;
  overseerOverlay: OverlayEffectKind;
  overseerRibbon: RibbonAccentId;
  skyOverlay: OverlayEffectKind;
  siblingOverlay: OverlayEffectKind;
  siblingRibbon: RibbonAccentId;
  minigameShell: MinigameLayoutShellId;
  dreamBiome: 'original_2d' | DreamBiomeId;
  dreamFilter: EerieFilterId;
  dreamAtmosphere: DreamAtmosphereFxId;
  dreamLens: DreamPrismFoldMode;
  dreamRobedFigures: boolean;
  dreamPortraitOverlay: OverlayEffectKind;
  dreamRibbon: RibbonAccentId;
  endingRibbon: RibbonAccentId;
  cryoSubject: 'original' | CosmicSubjectKind;
  cryoOverlay: OverlayEffectKind;
}

export function createOriginalTuneConfig(): LiveTuneConfig {
  return {
    imageGrade: 'original',
    titleSubject: 'original',
    titleSpectral: 'default',
    overseerOverlay: 'none',
    overseerRibbon: 'original',
    skyOverlay: 'none',
    siblingOverlay: 'none',
    siblingRibbon: 'original',
    minigameShell: 'fullbleed',
    dreamBiome: 'original_2d',
    dreamFilter: 'oneiric_mikoshi',
    dreamAtmosphere: 'none',
    dreamLens: 0,
    dreamRobedFigures: true,
    dreamPortraitOverlay: 'none',
    dreamRibbon: 'original',
    endingRibbon: 'original',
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
  titleSubject: { label: 'Background', options: shortlist(COSMIC_SUBJECT_OPTIONS, ['original', 'first_signal', 'gargantua_tidal', 'celestial_astrolabe']) },
  titleSpectral: { label: 'Color palette', options: SPECTRAL_OPTIONS },
  overseerOverlay: { label: 'Optical overlay', options: shortlist(SECTION_OVERLAY_OPTIONS.overseer_briefing, ['none', 'overseer_zeiss_glass', 'overseer_harmonic_scope', 'overseer_orrery_rings']) },
  overseerRibbon: { label: 'Dialogue panel', options: RIBBON_ACCENT_OPTIONS },
  skyOverlay: { label: 'Reticle', options: shortlist(SECTION_OVERLAY_OPTIONS.sky_optics, ['none', 'sky_zeiss_brass_ticks', 'sky_spectral_prism_scanner', 'sky_zeiss_outer_ring']) },
  siblingOverlay: { label: 'Signal overlay', options: SECTION_OVERLAY_OPTIONS.sibling_comms },
  siblingRibbon: { label: 'Dialogue panel', options: RIBBON_ACCENT_OPTIONS },
  minigameShell: { label: 'Instrument frame', options: shortlist(MINIGAME_LAYOUT_SHELLS, ['fullbleed', 'brass_ocular', 'blueprint_plate', 'split_console']) },
  dreamBiome: { label: 'Environment', options: shortlist(DREAM_BIOME_OPTIONS, ['original_2d', 'twilight_mist', 'mirror_hall_robed_endless', 'robed_dunes_monolith_pilgrimage']) },
  dreamFilter: { label: 'Image filter', options: shortlist(EERIE_FILTERS, ['filmic_clean', 'oneiric_mikoshi', 'impasto_reverie', 'chiaroscuro_velvet_veil']) },
  dreamAtmosphere: { label: 'Atmosphere', options: DREAM_ATMOSPHERE_FX.slice(0, 5) },
  dreamLens: { label: 'Lens', options: shortlist(DREAM_LENS_OPTIONS, [0, 5, 7, 9]) },
  dreamRobedFigures: { label: 'Robed figures', options: [
    { id: false, label: 'Hidden' },
    { id: true, label: 'Visible' },
  ] },
  dreamPortraitOverlay: { label: 'Portrait atmosphere', options: SECTION_OVERLAY_OPTIONS.dream_dialogue },
  dreamRibbon: { label: 'Dialogue panel', options: RIBBON_ACCENT_OPTIONS },
  endingRibbon: { label: 'Ending card', options: RIBBON_ACCENT_OPTIONS },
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

const imageLooks: SceneLook[] = [
  { label: 'Lamplight', values: { imageGrade: 'warm' } },
  { label: 'Cool dusk', values: { imageGrade: 'cool' } },
];
const portraitLooks: SceneLook[] = [
  { label: 'Candlelight', values: { dreamPortraitOverlay: 'dream_motes_warm', dreamRibbon: 'dune' } },
  { label: 'Rain glass', values: { dreamPortraitOverlay: 'dream_motes_rain_glass', dreamRibbon: 'palomar' } },
];
const panelLooks: SceneLook[] = [
  { label: 'Amber', values: { dreamRibbon: 'dune' } },
  { label: 'Archival blue', values: { dreamRibbon: 'palomar' } },
];

export const LIVE_SCENE_LOOKS: Record<LiveSectionId, { fields: FieldKey[]; looks: SceneLook[] }> = {
  opening: { fields: ['imageGrade'], looks: imageLooks },
  intake: { fields: ['imageGrade', 'overseerRibbon'], looks: [
    { label: 'Lamplight', values: { imageGrade: 'warm', overseerRibbon: 'dune' } },
    { label: 'Cool dusk', values: { imageGrade: 'cool', overseerRibbon: 'palomar' } },
  ] },
  title: { fields: ['titleSubject', 'titleSpectral'], looks: [
    { label: 'Black hole', values: { titleSubject: 'first_signal' } },
    { label: 'Tidal horizon', values: { titleSubject: 'gargantua_tidal' } },
  ] },
  overseer_handoff: { fields: ['imageGrade'], looks: [
    { label: 'Warm signal', values: { imageGrade: 'warm' } },
    { label: 'Cool signal', values: { imageGrade: 'cool' } },
  ] },
  overseer_briefing: { fields: ['overseerOverlay', 'overseerRibbon', 'imageGrade'], looks: [
    { label: 'Glass calipers', values: { overseerOverlay: 'overseer_zeiss_glass', overseerRibbon: 'palomar' } },
    { label: 'Signal traces', values: { overseerOverlay: 'overseer_harmonic_scope', overseerRibbon: 'mercury' } },
  ] },
  overseer_audit: { fields: ['dreamRibbon'], looks: panelLooks },
  sky_optics: { fields: ['skyOverlay'], looks: [
    { label: 'Brass reticle', values: { skyOverlay: 'sky_zeiss_brass_ticks' } },
    { label: 'Prism reticle', values: { skyOverlay: 'sky_spectral_prism_scanner' } },
  ] },
  sibling_comms: { fields: ['siblingOverlay', 'siblingRibbon'], looks: [
    { label: 'Signal ribbon', values: { siblingOverlay: 'sibling_quantum_ribbon', siblingRibbon: 'nacre' } },
    { label: 'Light cone', values: { siblingOverlay: 'sibling_light_cone', siblingRibbon: 'mercury' } },
  ] },
  minigame: { fields: ['minigameShell'], looks: [
    { label: 'Brass ocular', values: { minigameShell: 'brass_ocular' } },
    { label: 'Blueprint', values: { minigameShell: 'blueprint_plate' } },
  ] },
  dream_hub: { fields: ['dreamBiome', 'dreamFilter', 'dreamAtmosphere', 'dreamLens', 'dreamRobedFigures'], looks: [
    { label: 'Twilight court', values: { dreamBiome: 'twilight_mist' } },
    { label: 'Mirror hall', values: { dreamBiome: 'mirror_hall_robed_endless', dreamAtmosphere: 'none' } },
  ] },
  dream_dialogue: { fields: ['dreamPortraitOverlay', 'dreamRibbon'], looks: portraitLooks },
  hibernation: { fields: ['cryoSubject', 'cryoOverlay'], looks: [
    { label: 'Frosted glass', values: { cryoOverlay: 'instrument_cryo_frost' } },
    { label: 'Clockwork', values: { cryoSubject: 'chrono_jade_ring' } },
  ] },
  ending: { fields: ['endingRibbon'], looks: [
    { label: 'Amber', values: { endingRibbon: 'dune' } },
    { label: 'Archival blue', values: { endingRibbon: 'palomar' } },
  ] },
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

export function resolveSceneLook(id: LiveSectionId, values: Partial<LiveTuneConfig> = {}): LiveTuneConfig {
  const original = createOriginalTuneConfig();
  const valid = Object.fromEntries(LIVE_SCENE_LOOKS[id].fields
    .filter((key) => LOOK_FIELDS[key].options.some((option) => option.id === values[key]))
    .map((key) => [key, values[key]]));
  const cfg = { ...original, ...valid };
  return { ...original, ...Object.fromEntries(visibleLookFields(id, cfg).map((key) => [key, cfg[key]])) };
}

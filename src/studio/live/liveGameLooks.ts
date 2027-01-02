import { directions, directionInfo } from '../minigames/views/instrumentVariants';
import {
  findMinigameViewEntry,
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  type MinigameLayoutShellId,
  type MinigameOpticalGradeId,
  type MinigameViewChoice,
} from '../minigames/views/minigameViewCatalog';
import { DREAM_ATMOSPHERE_FX, DREAM_PRISM_MODES, EERIE_FILTERS } from '../visual/catalog';
import { type StudioTransitionId } from '../visual/StudioTransitionLab';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId } from '../visual/types';
import {
  COSMIC_SUBJECT_OPTIONS,
  CRYO_TRANSITION_OPTIONS,
  DREAM_BIOME_OPTIONS,
  SECTION_OVERLAY_OPTIONS,
  type LiveSectionId,
} from './liveGameDetector';
import type { LiveAreaId } from './liveSceneCatalog';
import { OVERSEER_PHASE_PROPOSALS, proposalsForPhase, type OverseerProposalId } from './overseerProposals';
import { SIBLING_PROPOSALS, type SiblingProposalId } from './SiblingCommsProposalRenderer';

type ImageGrade = 'original' | 'warm' | 'cool';

export interface LiveTuneConfig {
  imageGrade: ImageGrade;
  overseerProposal: OverseerProposalId;
  overseerOverlay: OverlayEffectKind;
  skyOverlay: OverlayEffectKind;
  siblingOverlay: SiblingProposalId;
  minigameView: MinigameViewChoice;
  minigameShell: MinigameLayoutShellId;
  minigameGrade: MinigameOpticalGradeId;
  dreamBiome: 'original_2d' | DreamBiomeId;
  dreamFilter: EerieFilterId;
  dreamAtmosphere: DreamAtmosphereFxId;
  dreamLens: DreamPrismFoldMode;
  dreamPortraitOverlay: OverlayEffectKind;
  cryoSubject: 'original' | CosmicSubjectKind;
  cryoOverlay: OverlayEffectKind;
  cryoTransition: 'original' | StudioTransitionId;
  // Fine-tune numeric / toggle parameters
  gradeStrength: number;
  cosmicOpacity: number;
  cosmicSpeed: number;
  overlayOpacity: number;
  dreamFilterIntensity: number;
  dreamSplitCompare: boolean;
  dreamAutoGlide: boolean;
  dreamSpeed: number;
  minigameShellOpacity: number;
}

export type LookFieldKey =
  | 'imageGrade'
  | 'overseerProposal'
  | 'skyOverlay'
  | 'siblingOverlay'
  | 'minigameView'
  | 'minigameShell'
  | 'minigameGrade'
  | 'dreamBiome'
  | 'dreamFilter'
  | 'dreamAtmosphere'
  | 'dreamLens'
  | 'dreamPortraitOverlay'
  | 'cryoSubject'
  | 'cryoOverlay'
  | 'cryoTransition'
  | 'overseerOverlay';

export type FineTuneFieldKey =
  | 'gradeStrength'
  | 'cosmicOpacity'
  | 'cosmicSpeed'
  | 'overlayOpacity'
  | 'dreamFilterIntensity'
  | 'dreamSplitCompare'
  | 'dreamAutoGlide'
  | 'dreamSpeed'
  | 'minigameShellOpacity';

export type FineTuneControlSpec =
  | {
      kind: 'range';
      key: Exclude<FineTuneFieldKey, 'dreamSplitCompare' | 'dreamAutoGlide'>;
      label: string;
      min: number;
      max: number;
      step: number;
      unit: string;
    }
  | {
      kind: 'toggle';
      key: 'dreamSplitCompare' | 'dreamAutoGlide';
      label: string;
    };

export function createOriginalTuneConfig(): LiveTuneConfig {
  return {
    imageGrade: 'original',
    overseerProposal: 'original',
    overseerOverlay: 'none',
    skyOverlay: 'none',
    siblingOverlay: 'none',
    minigameView: '0',
    minigameShell: 'fullbleed',
    minigameGrade: 'zeiss',
    dreamBiome: 'original_2d',
    dreamFilter: 'velvet_phosphene',
    dreamAtmosphere: 'none',
    dreamLens: 0,
    dreamPortraitOverlay: 'none',
    cryoSubject: 'original',
    cryoOverlay: 'none',
    cryoTransition: 'original',
    gradeStrength: 100,
    cosmicOpacity: 100,
    cosmicSpeed: 1.2,
    overlayOpacity: 100,
    dreamFilterIntensity: 85,
    dreamSplitCompare: false,
    dreamAutoGlide: true,
    dreamSpeed: 1.0,
    minigameShellOpacity: 100,
  };
}

const ALL_PROPOSAL_OPTIONS = Object.values(OVERSEER_PHASE_PROPOSALS)
  .flat()
  .filter((item, idx, arr) => arr.findIndex((other) => other.id === item.id) === idx)
  .map(({ id, label }) => ({ id, label }));

type LookField<K extends LookFieldKey> = {
  label: string;
  options: ReadonlyArray<{ id: LiveTuneConfig[K]; label: string }>;
};

export const LOOK_FIELDS: { [K in LookFieldKey]: LookField<K> } = {
  imageGrade: { label: 'Image tone', options: [
    { id: 'original', label: 'Original' },
    { id: 'warm', label: 'Warm lamplight' },
    { id: 'cool', label: 'Cool dusk' },
  ] },
  overseerProposal: { label: 'Phase proposal', options: ALL_PROPOSAL_OPTIONS },
  overseerOverlay: { label: 'Optical overlay', options: SECTION_OVERLAY_OPTIONS.overseer_briefing },
  skyOverlay: { label: 'Sky optics', options: SECTION_OVERLAY_OPTIONS.sky_optics },
  siblingOverlay: { label: 'Signal overlay', options: SIBLING_PROPOSALS.map(({ id, label }) => ({ id, label })) },
  minigameView: { label: 'View proposal', options: [
    { id: '0', label: '0 · Original Live Reticle' },
    ...directions.map(id => ({ id, label: directionInfo[id].badge + ' · ' + directionInfo[id].label })),
    { id: 'b', label: 'B · 3D WebGL Concept' },
    { id: 'c', label: 'C · 3D WebGL Concept (Alt)' },
    { id: 'd', label: 'D · 2D Lab Plate' },
  ] },
  minigameShell: { label: 'Instrument frame', options: MINIGAME_LAYOUT_SHELLS },
  minigameGrade: { label: 'Optical lens', options: MINIGAME_OPTICAL_GRADES },
  dreamBiome: { label: 'Environment', options: DREAM_BIOME_OPTIONS },
  dreamFilter: { label: 'Image filter', options: EERIE_FILTERS },
  dreamAtmosphere: { label: 'Atmosphere', options: DREAM_ATMOSPHERE_FX.map(({ id, label }) => ({ id, label: label.replace('Atmos: ', '') })) },
  dreamLens: { label: 'Lens', options: DREAM_PRISM_MODES.map(({ id, label }) => ({ id, label: label.replace('Lens: ', '') })) },
  dreamPortraitOverlay: { label: 'Portrait atmosphere', options: SECTION_OVERLAY_OPTIONS.dream_dialogue },
  cryoSubject: { label: 'Background', options: shortlist(COSMIC_SUBJECT_OPTIONS, ['original', 'gargantua_tidal', 'glass_nebula_eye']) },
  cryoOverlay: { label: 'Cryo overlay', options: SECTION_OVERLAY_OPTIONS.hibernation },
  cryoTransition: { label: 'Transition preview', options: CRYO_TRANSITION_OPTIONS },
};

const FINE_CONTROL_SPECS: Readonly<Record<FineTuneFieldKey, FineTuneControlSpec>> = {
  gradeStrength: { kind: 'range', key: 'gradeStrength', label: 'Tone strength', min: 0, max: 100, step: 5, unit: '%' },
  cosmicOpacity: { kind: 'range', key: 'cosmicOpacity', label: '3D opacity', min: 20, max: 100, step: 5, unit: '%' },
  cosmicSpeed: { kind: 'range', key: 'cosmicSpeed', label: 'Motion speed', min: 0.2, max: 2.0, step: 0.1, unit: '×' },
  overlayOpacity: { kind: 'range', key: 'overlayOpacity', label: 'Overlay opacity', min: 15, max: 100, step: 5, unit: '%' },
  dreamFilterIntensity: { kind: 'range', key: 'dreamFilterIntensity', label: 'Filter intensity', min: 0, max: 100, step: 5, unit: '%' },
  dreamSplitCompare: { kind: 'toggle', key: 'dreamSplitCompare', label: 'Split Before / After' },
  dreamAutoGlide: { kind: 'toggle', key: 'dreamAutoGlide', label: 'Auto-Glide' },
  dreamSpeed: { kind: 'range', key: 'dreamSpeed', label: 'Motion speed', min: 0.2, max: 2.0, step: 0.1, unit: '×' },
  minigameShellOpacity: { kind: 'range', key: 'minigameShellOpacity', label: 'Frame opacity', min: 20, max: 100, step: 5, unit: '%' },
};

interface SceneLook {
  label: string;
  values: Partial<LiveTuneConfig>;
}

function shortlist<T extends string | number>(options: ReadonlyArray<{ id: T; label: string }>, ids: readonly T[]) {
  return options.filter(({ id }) => ids.includes(id));
}

const portraitLooks: SceneLook[] = [
  { label: 'Whisper steam', values: { dreamPortraitOverlay: 'dream_motes_whisper' } },
  { label: 'Warm candle motes', values: { dreamPortraitOverlay: 'dream_motes_warm' } },
  { label: 'Watercolor aura', values: { dreamPortraitOverlay: 'dream_motes_halo' } },
];

export const LIVE_SCENE_LOOKS: Record<LiveSectionId, { fields: LookFieldKey[]; looks: SceneLook[] }> = {
  opening: { fields: [], looks: [] },
  intake: { fields: [], looks: [] },
  title: { fields: [], looks: [] },
  overseer_handoff: { fields: [], looks: [] },
  overseer_briefing: { fields: ['overseerProposal'], looks: [] },
  overseer_audit: { fields: ['overseerOverlay', 'imageGrade'], looks: [
    { label: 'Glass calipers', values: { overseerOverlay: 'overseer_zeiss_glass' } },
    { label: 'Cool light', values: { imageGrade: 'cool' } },
  ] },
  sky_optics: { fields: ['skyOverlay'], looks: SECTION_OVERLAY_OPTIONS.sky_optics.slice(1).map(({ id, label }) => ({
    label, values: { skyOverlay: id },
  })) },
  sibling_comms: { fields: ['siblingOverlay'], looks: [
    { label: 'Proposal A · Anchored Orbital Relay', values: { siblingOverlay: 'sibling_ribbon_anchored' } },
    { label: 'Proposal B · Deep-Zoom Twin Probe Tether', values: { siblingOverlay: 'sibling_ribbon_twin_orbit' } },
    { label: 'Proposal C · Precision Optical Carrier', values: { siblingOverlay: 'sibling_ribbon_carrier' } },
  ] },
  minigame: { fields: ['minigameView', 'minigameShell', 'minigameGrade'], looks: [] },
  dream_hub: { fields: ['dreamBiome', 'dreamFilter', 'dreamAtmosphere', 'dreamLens'], looks: [
    { label: 'Sakura observatory', values: { dreamBiome: 'amber_sakura_observatory' } },
    { label: 'Cloud-step temple', values: { dreamBiome: 'floating_cloud_temple', dreamAtmosphere: 'none' } },
    { label: 'Three-sun plain', values: { dreamBiome: 'trisol_syzygy_plain', dreamAtmosphere: 'none' } },
  ] },
  dream_dialogue: { fields: ['dreamPortraitOverlay'], looks: portraitLooks },
  hibernation: { fields: ['cryoSubject', 'cryoOverlay', 'cryoTransition'], looks: [
    { label: 'Cryo interferometer', values: { cryoOverlay: 'instrument_quantum_interferometer' } },
    { label: 'Tidal horizon', values: { cryoSubject: 'gargantua_tidal' } },
    { label: 'Sleep Dive (Iris)', values: { cryoTransition: 'sleep_dive' } },
  ] },
  ending: { fields: [], looks: [] },
};

const STORAGE_KEY = 'i1419_live_tune_scenes_v3';

export interface SavedScenePick extends Partial<LiveTuneConfig> {
  basedOn?: string;
  lookLabel?: string;
  sceneLabel?: string;
  sectionId?: LiveSectionId;
  sceneTypeId?: LiveAreaId;
  specificSceneId?: string;
  warmthPct?: number;
  note?: string;
  logged?: boolean;
  updatedAt?: string;
}

export type SavedSceneLooks = Record<string, SavedScenePick>;

export function loadSceneLooks(): SavedSceneLooks {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return {};
    return JSON.parse(saved) ?? {};
  } catch {
    return {};
  }
}

export function saveSceneLooks(looks: SavedSceneLooks): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(looks)); } catch { /* Storage can be disabled. */ }
}

export function clearAllSceneLooks(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* Storage can be disabled. */ }
}

function isLiveMinigameView(view: MinigameViewChoice, activeMinigameId?: string | null): boolean {
  return findMinigameViewEntry(activeMinigameId ?? 'wave_shaper').choices.some(c => c.key === view);
}

export function visibleLookFields(
  id: LiveSectionId,
  cfg: LiveTuneConfig,
  activeMinigameId?: string | null,
): LookFieldKey[] {
  return LIVE_SCENE_LOOKS[id].fields.filter((key) => {
    if (key === 'cryoOverlay') return cfg.cryoSubject === 'original';
    if (id === 'minigame') {
      if (key === 'minigameShell') return isLiveMinigameView(cfg.minigameView, activeMinigameId);
      if (key === 'minigameGrade') {
        return (cfg.minigameView === 'b' || cfg.minigameView === 'c') && !isLiveMinigameView(cfg.minigameView, activeMinigameId);
      }
      return true;
    }
    // Dream Worlds: stage (dreamBiome) and effects pipeline (filter/atmosphere/lens) are decoupled.
    return true;
  });
}

export function visibleFineTuneControls(
  id: LiveSectionId,
  cfg: LiveTuneConfig,
  activeMinigameId?: string | null,
): FineTuneControlSpec[] {
  const keys: FineTuneFieldKey[] = [];
  switch (id) {
    case 'opening':
    case 'title':
      break;
    case 'overseer_briefing':
      if (cfg.overseerProposal !== 'original') keys.push('cosmicOpacity', 'cosmicSpeed');
      break;
    case 'overseer_audit':
      if (cfg.overseerOverlay !== 'none') keys.push('overlayOpacity');
      if (cfg.imageGrade !== 'original') keys.push('gradeStrength');
      break;
    case 'overseer_handoff':
      if (cfg.imageGrade !== 'original') keys.push('gradeStrength');
      break;
    case 'sky_optics':
      if (cfg.skyOverlay !== 'none') keys.push('overlayOpacity');
      break;
    case 'sibling_comms':
      if (cfg.siblingOverlay !== 'none') keys.push('overlayOpacity', 'cosmicSpeed');
      break;
    case 'dream_dialogue':
      if (cfg.dreamPortraitOverlay !== 'none') keys.push('overlayOpacity');
      break;
    case 'dream_hub':
      keys.push('dreamFilterIntensity', 'dreamSplitCompare', 'dreamAutoGlide', 'dreamSpeed');
      break;
    case 'hibernation':
      if (cfg.cryoSubject !== 'original') keys.push('cosmicOpacity', 'cosmicSpeed');
      if (cfg.cryoOverlay !== 'none') keys.push('overlayOpacity');
      break;
    case 'minigame':
      if (isLiveMinigameView(cfg.minigameView, activeMinigameId) && cfg.minigameShell !== 'fullbleed') {
        keys.push('minigameShellOpacity');
      }
      break;
    case 'ending':
      break;
  }
  return keys.map((key) => FINE_CONTROL_SPECS[key]);
}

export function pickSceneLook(
  id: LiveSectionId,
  cfg: LiveTuneConfig,
  activeMinigameId?: string | null,
): Partial<LiveTuneConfig> {
  const picked: Partial<LiveTuneConfig> = {};
  for (const key of LIVE_SCENE_LOOKS[id].fields) {
    (picked as Record<string, unknown>)[key] = cfg[key];
  }
  for (const ctrl of visibleFineTuneControls(id, cfg, activeMinigameId)) {
    (picked as Record<string, unknown>)[ctrl.key] = cfg[ctrl.key];
  }
  return picked;
}

/** Compares all active look fields AND visible fine-tune parameters for exact equality. */
export function sameFullLook(
  id: LiveSectionId,
  a: LiveTuneConfig,
  b: LiveTuneConfig,
  activeMinigameId?: string | null,
): boolean {
  const fieldsA = visibleLookFields(id, a, activeMinigameId);
  const fieldsB = visibleLookFields(id, b, activeMinigameId);
  if (fieldsA.length !== fieldsB.length || fieldsA.some((k, i) => k !== fieldsB[i])) return false;
  if (!fieldsA.every((key) => a[key] === b[key])) return false;
  const fineA = visibleFineTuneControls(id, a, activeMinigameId);
  const fineB = visibleFineTuneControls(id, b, activeMinigameId);
  if (fineA.length !== fineB.length || fineA.some((c, i) => c.key !== fineB[i].key)) return false;
  return fineA.every((c) => a[c.key] === b[c.key]);
}

export function primaryLookFields(id: LiveSectionId): LookFieldKey[] {
  return LIVE_SCENE_LOOKS[id].fields.slice(0, 1);
}

export function hasReplayAction(id: LiveSectionId, cfg: LiveTuneConfig, briefingPhase?: string): boolean {
  if (id === 'overseer_briefing') {
    return (
      briefingPhase === 'anim_aperture' ||
      briefingPhase === 'anim_epochs' ||
      briefingPhase === 'anim_shell'
    );
  }
  if (id === 'hibernation') return cfg.cryoTransition !== 'original';
  return false;
}

export function fieldOptions<K extends LookFieldKey>(
  key: K,
  _cfg: LiveTuneConfig,
  briefingPhase?: string,
  activeMinigameId?: string | null,
) {
  if (key === 'overseerProposal' && briefingPhase) {
    const allowed = new Set<string>(proposalsForPhase(briefingPhase).map((p) => p.id));
    return LOOK_FIELDS[key].options.filter(({ id }) => allowed.has(String(id)));
  }
  if (key === 'minigameView') {
    const entry = findMinigameViewEntry(activeMinigameId ?? 'wave_shaper');
    const items = entry.choices.map((c) => ({
      id: c.key as LiveTuneConfig[K],
      label: c.key === '0' ? '0 · Original Live Reticle' : `${c.badge} · ${c.name} (${c.dimension})`,
    }));

    return items;
  }
  return LOOK_FIELDS[key].options;
}

function stepDecimals(step: number): number {
  return step < 0.1 ? 2 : step < 1 ? 1 : 0;
}

function clampStepped(raw: unknown, fallback: number, min: number, max: number, step: number): number {
  const n = typeof raw === 'number' ? raw : Number(raw);
  if (!Number.isFinite(n)) return fallback;
  const clamped = Math.min(max, Math.max(min, n));
  const rounded = Math.round(clamped / step) * step;
  return Number(rounded.toFixed(stepDecimals(step)));
}

export function formatFineTuneValue(spec: FineTuneControlSpec, value: LiveTuneConfig[FineTuneFieldKey]): string {
  if (spec.kind === 'toggle') return value ? 'On' : 'Off';
  const num = typeof value === 'number' ? value : Number(value);
  const formatted = num.toFixed(stepDecimals(spec.step));
  return `${formatted}${spec.unit}`;
}

export function resolveSceneLook(
  id: LiveSectionId,
  values: Partial<LiveTuneConfig> = {},
  briefingPhase?: string,
  activeMinigameId?: string | null,
): LiveTuneConfig {
  const original = createOriginalTuneConfig();
  if (id === 'minigame' && values.minigameView && activeMinigameId) {
    const entry = findMinigameViewEntry(activeMinigameId);
    // Drop stale saved proposals and their old frame together. Vault previews remain valid.
    if (![...entry.choices, ...(entry.vaultConcepts ?? [])].some(c => c.key === values.minigameView)) return original;
  }
  const validLook = Object.fromEntries(
    LIVE_SCENE_LOOKS[id].fields
      .filter((key) => {
        const validIds = key === 'overseerProposal' && briefingPhase
          ? proposalsForPhase(briefingPhase).map((p) => p.id)
          : LOOK_FIELDS[key].options.map((option) => option.id);
        return (validIds as readonly unknown[]).includes(values[key]);
      })
      .map((key) => [key, values[key]]),
  );
  const draft: LiveTuneConfig = { ...original, ...validLook };
  const activeLookFields = visibleLookFields(id, draft, activeMinigameId);
  const resolved: LiveTuneConfig = {
    ...original,
    ...Object.fromEntries(activeLookFields.map((key) => [key, draft[key]])),
  };
  for (const ctrl of visibleFineTuneControls(id, resolved, activeMinigameId)) {
    const raw = values[ctrl.key];
    if (ctrl.kind === 'range') {
      (resolved as unknown as Record<string, unknown>)[ctrl.key] = clampStepped(
        raw,
        original[ctrl.key] as number,
        ctrl.min,
        ctrl.max,
        ctrl.step,
      );
    } else {
      (resolved as unknown as Record<string, unknown>)[ctrl.key] = typeof raw === 'boolean' ? raw : original[ctrl.key];
    }
  }
  return resolved;
}

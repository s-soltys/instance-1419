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
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId, OverseerPhaseId } from '../visual/types';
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

export type OpeningAnimation = 'original' | 'focus' | 'blink';
export type TitleAnimation = 'original' | 'fade' | 'iris' | 'bloom' | 'flare';
export type TitleStyle = 'engraved_seal' | 'engraved_seal_ornate' | 'golden_serif';
export type SceneAnimationField = 'openingAnimation' | 'titleAnimation';
export type CosmicAlign = 'right' | 'center' | 'left';

type ImageGrade = 'original' | 'warm' | 'cool';

export interface LiveTuneConfig {
  imageGrade: ImageGrade;
  openingAnimation: OpeningAnimation;
  titleAnimation: TitleAnimation;
  titleStyle: TitleStyle;
  titleHorizonScale: number;
  titleHorizonOffset: number;
  titleSubject: 'original' | CosmicSubjectKind;
  titleSpectral: CosmicSpectralMode;
  overseerProposal: OverseerProposalId;
  overseerPhase3d: 'original' | OverseerPhaseId;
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
  // Fine-tune numeric / toggle / alignment parameters
  wakeDurationSec: number;
  gradeStrength: number;
  cosmicOpacity: number;
  cosmicZeissTint: number;
  cosmicSpeed: number;
  cosmicAlign: CosmicAlign;
  overlayOpacity: number;
  dreamFilterIntensity: number;
  dreamSplitCompare: boolean;
  dreamAutoGlide: boolean;
  dreamSpeed: number;
  minigameShellOpacity: number;
}

export type LookFieldKey =
  | 'imageGrade'
  | 'openingAnimation'
  | 'titleAnimation'
  | 'titleStyle'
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
  | 'titleHorizonScale'
  | 'titleHorizonOffset'
  | 'wakeDurationSec'
  | 'gradeStrength'
  | 'cosmicOpacity'
  | 'cosmicZeissTint'
  | 'cosmicSpeed'
  | 'cosmicAlign'
  | 'overlayOpacity'
  | 'dreamFilterIntensity'
  | 'dreamSplitCompare'
  | 'dreamAutoGlide'
  | 'dreamSpeed'
  | 'minigameShellOpacity';

export type FineTuneControlSpec =
  | {
      kind: 'range';
      key: Exclude<FineTuneFieldKey, 'cosmicAlign' | 'dreamSplitCompare' | 'dreamAutoGlide'>;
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
    }
  | {
      kind: 'select';
      key: 'cosmicAlign';
      label: string;
      options: ReadonlyArray<{ id: CosmicAlign; label: string }>;
    };

export function createOriginalTuneConfig(): LiveTuneConfig {
  return {
    imageGrade: 'original',
    openingAnimation: 'original',
    titleAnimation: 'original',
    titleStyle: 'engraved_seal',
    titleHorizonScale: 0.75,
    titleHorizonOffset: 28,
    titleSubject: 'original',
    titleSpectral: 'default',
    overseerProposal: 'original',
    overseerPhase3d: 'original',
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
    wakeDurationSec: 3.2,
    gradeStrength: 100,
    cosmicOpacity: 100,
    cosmicZeissTint: 42,
    cosmicSpeed: 1.2,
    cosmicAlign: 'right',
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
  titleStyle: { label: 'Title typography', options: [
    { id: 'engraved_seal', label: 'Ornate Gold Seal (Applied)' },
    { id: 'engraved_seal_ornate', label: 'Ornate Seal + Star Rule' },
    { id: 'golden_serif', label: 'Golden Serif' },
  ] },
  overseerProposal: { label: 'Phase proposal', options: ALL_PROPOSAL_OPTIONS },
  overseerOverlay: { label: 'Optical overlay', options: SECTION_OVERLAY_OPTIONS.overseer_briefing },
  skyOverlay: { label: 'Reticle', options: SECTION_OVERLAY_OPTIONS.sky_optics },
  siblingOverlay: { label: 'Signal overlay', options: SIBLING_PROPOSALS.map(({ id, label }) => ({ id, label })) },
  minigameView: { label: 'View proposal', options: [
    { id: '0', label: '0 · Original Live Reticle' },
    { id: 'hybrid', label: 'H · Playable 3D Hybrid (Live)' },
    { id: 'a', label: 'A · 2D Layout Shell (Live Playable)' },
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
  titleHorizonScale: { kind: 'range', key: 'titleHorizonScale', label: 'Black hole size', min: 0.55, max: 1.35, step: 0.05, unit: '×' },
  titleHorizonOffset: { kind: 'range', key: 'titleHorizonOffset', label: 'Right offset', min: 8, max: 36, step: 1, unit: '°' },
  wakeDurationSec: { kind: 'range', key: 'wakeDurationSec', label: 'Wake duration', min: 1.8, max: 5.0, step: 0.2, unit: 's' },
  gradeStrength: { kind: 'range', key: 'gradeStrength', label: 'Tone strength', min: 0, max: 100, step: 5, unit: '%' },
  cosmicOpacity: { kind: 'range', key: 'cosmicOpacity', label: '3D opacity', min: 20, max: 100, step: 5, unit: '%' },
  cosmicZeissTint: { kind: 'range', key: 'cosmicZeissTint', label: 'Zeiss tint', min: 0, max: 100, step: 2, unit: '%' },
  cosmicSpeed: { kind: 'range', key: 'cosmicSpeed', label: 'Motion speed', min: 0.2, max: 2.0, step: 0.1, unit: '×' },
  cosmicAlign: {
    kind: 'select',
    key: 'cosmicAlign',
    label: 'Framing',
    options: [
      { id: 'right', label: 'Right' },
      { id: 'center', label: 'Center' },
      { id: 'left', label: 'Left' },
    ],
  },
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
  intake: { fields: ['dreamPortraitOverlay', 'imageGrade'], looks: portraitLooks },
  title: { fields: ['titleStyle'], looks: [
    { label: 'Ornate Seal + Star Rule', values: { titleStyle: 'engraved_seal_ornate' } },
    { label: 'Golden Serif', values: { titleStyle: 'golden_serif' } },
  ] },
  overseer_handoff: { fields: [], looks: [] },
  overseer_briefing: { fields: ['overseerProposal'], looks: [] },
  overseer_audit: { fields: ['overseerOverlay', 'imageGrade'], looks: [
    { label: 'Glass calipers', values: { overseerOverlay: 'overseer_zeiss_glass' } },
    { label: 'Cool light', values: { imageGrade: 'cool' } },
  ] },
  sky_optics: { fields: ['skyOverlay'], looks: [
    { label: 'Zeiss minimal ring', values: { skyOverlay: 'sky_zeiss' } },
  ] },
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

export function visibleLookFields(id: LiveSectionId, cfg: LiveTuneConfig): LookFieldKey[] {
  return LIVE_SCENE_LOOKS[id].fields.filter((key) => {
    if (key === 'cryoOverlay') return cfg.cryoSubject === 'original';
    if (id === 'minigame') {
      if (key === 'minigameShell') return cfg.minigameView === '0' || cfg.minigameView === 'a' || cfg.minigameView === 'hybrid';
      if (key === 'minigameGrade') return cfg.minigameView === 'b' || cfg.minigameView === 'c';
      return true;
    }
    if (id !== 'dream_hub' || key === 'dreamBiome') return true;
    return cfg.dreamBiome !== 'original_2d';
  });
}

export function visibleFineTuneControls(id: LiveSectionId, cfg: LiveTuneConfig): FineTuneControlSpec[] {
  const keys: FineTuneFieldKey[] = [];
  switch (id) {
    case 'opening':
      break;
    case 'title':
      keys.push('titleHorizonScale', 'titleHorizonOffset', 'cosmicZeissTint', 'cosmicSpeed');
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
    case 'intake':
      if (cfg.dreamPortraitOverlay !== 'none') keys.push('overlayOpacity');
      if (id === 'intake' && cfg.imageGrade !== 'original') keys.push('gradeStrength');
      break;
    case 'dream_hub':
      if (cfg.dreamBiome !== 'original_2d') {
        keys.push('dreamFilterIntensity', 'dreamSplitCompare', 'dreamAutoGlide', 'dreamSpeed');
      }
      break;
    case 'hibernation':
      if (cfg.cryoSubject !== 'original') keys.push('cosmicOpacity', 'cosmicSpeed');
      if (cfg.cryoOverlay !== 'none') keys.push('overlayOpacity');
      break;
    case 'minigame':
      if ((cfg.minigameView === '0' || cfg.minigameView === 'a' || cfg.minigameView === 'hybrid') && cfg.minigameShell !== 'fullbleed') {
        keys.push('minigameShellOpacity');
      }
      break;
    case 'ending':
      break;
  }
  return keys.map((key) => FINE_CONTROL_SPECS[key]);
}

export function pickSceneLook(id: LiveSectionId, cfg: LiveTuneConfig): Partial<LiveTuneConfig> {
  const picked: Partial<LiveTuneConfig> = {};
  for (const key of LIVE_SCENE_LOOKS[id].fields) {
    (picked as Record<string, unknown>)[key] = cfg[key];
  }
  for (const ctrl of visibleFineTuneControls(id, cfg)) {
    (picked as Record<string, unknown>)[ctrl.key] = cfg[ctrl.key];
  }
  return picked;
}

export function primaryLookFields(id: LiveSectionId): LookFieldKey[] {
  return LIVE_SCENE_LOOKS[id].fields.slice(0, 1);
}

export function animationField(_id: LiveSectionId): SceneAnimationField | undefined {
  return undefined;
}

export function hasReplayAction(id: LiveSectionId, cfg: LiveTuneConfig, briefingPhase?: string): boolean {
  if (id === 'overseer_briefing') {
    return (
      briefingPhase === 'anim_aperture' ||
      briefingPhase === 'anim_epochs' ||
      (briefingPhase === 'anim_shell' && cfg.overseerProposal !== 'original')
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
    if (entry.hybrid) {
      items.splice(1, 0, {
        id: 'hybrid' as LiveTuneConfig[K],
        label: `${entry.hybrid.badge} · ${entry.hybrid.name} (3D LIVE)`,
      });
    }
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
  if (spec.kind === 'select') return spec.options.find((opt) => opt.id === value)?.label ?? String(value);
  const num = typeof value === 'number' ? value : Number(value);
  const formatted = num.toFixed(stepDecimals(spec.step));
  return `${formatted}${spec.unit}`;
}

export function resolveSceneLook(
  id: LiveSectionId,
  values: Partial<LiveTuneConfig> = {},
  briefingPhase?: string,
): LiveTuneConfig {
  const original = createOriginalTuneConfig();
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
  const activeLookFields = visibleLookFields(id, draft);
  const resolved: LiveTuneConfig = {
    ...original,
    ...Object.fromEntries(activeLookFields.map((key) => [key, draft[key]])),
  };
  for (const ctrl of visibleFineTuneControls(id, resolved)) {
    const raw = values[ctrl.key];
    if (ctrl.kind === 'range') {
      (resolved as unknown as Record<string, unknown>)[ctrl.key] = clampStepped(
        raw,
        original[ctrl.key] as number,
        ctrl.min,
        ctrl.max,
        ctrl.step,
      );
    } else if (ctrl.kind === 'toggle') {
      (resolved as unknown as Record<string, unknown>)[ctrl.key] = typeof raw === 'boolean' ? raw : original[ctrl.key];
    } else {
      const ok = ctrl.options.some((opt) => opt.id === raw);
      (resolved as unknown as Record<string, unknown>)[ctrl.key] = ok ? raw : original[ctrl.key];
    }
  }
  return resolved;
}

export type DreamWorldId =
  | 'c1_cloud_surfaces'
  | 'c2_mist_windowpanes'
  | 'c3_vapor_curtains'
  | 'c4_submerged_surfaces'
  | 'c5_resonant_cloud';

export type RitualTransitionId =
  | 'r2a_coolant_eyelid'
  | 'r2b_iris_to_eyelid'
  | 'r2c_pigment_blinks'
  | 'r2d_breath_threshold';

export type RoomTransitionId =
  | 'd1_blurred_charcoal'
  | 'd2_frosted_surface_melt'
  | 'd3_dream_halfblink'
  | 'd4_cloud_nucleation';

export type TransitionDirection = 'enter' | 'exit';
export type RoomTransitionDirection = 'enter_room' | 'leave_room';
export type CastingRating = 'unset' | 'top' | 'like' | 'skip';

export type CloudPaletteId = 'prussian_amber' | 'slate_ochre' | 'velvet_candle' | 'twilight_indigo';
export type FlashStyleId = 'ghost_vignette' | 'surface_wipe' | 'emulsion_stutter' | 'object_silhouette';
export type OverseerStyleId = 'vacuum_caliper' | 'frost_partition' | 'closing_aperture' | 'grid_projection';
export type RoomCadenceId = 'heavy_blur_8s' | 'balanced_soft_6s' | 'crisp_pull_4s';

export interface DreamVisualTuning {
  cloudPalette: CloudPaletteId;
  flashStyle: FlashStyleId;
  overseerStyle: OverseerStyleId;
  roomCadence: RoomCadenceId;
  blurSoftness: number; // 0.5..1.6
}

export interface DreamPersonaPreview {
  id: string;
  tagLabel: string;
  roomLabel: string;
  accentColor: string;
  imageKey: string;
  postureKey: string;
  objectCue: string;
  openingLines: string[];
  choices: Array<{
    kind: 'ask' | 'reply' | 'prune';
    label: string;
    response: string;
  }>;
}

export interface MemoryFlashSpec {
  id: string;
  title: string;
  sensoryTag: string;
  whisper: string;
  accentColor: string;
  imageKey: string;
  audioCue: 'rain_gutter' | 'kettle_hum' | 'clinic_chime' | 'radiator_tick' | 'train_glass' | 'archive_static';
}

export interface DreamWorldSpec {
  id: DreamWorldId;
  index: number;
  title: string;
  subtitle: string;
  metaphor: string;
  interactionHint: string;
  overseerBehavior: string;
  flashBehavior: string;
  strengths: string;
  cluster: 'spatial' | 'tactile' | 'temporal';
}

export interface RitualActSpec {
  startSec: number;
  endSec: number;
  label: string;
  whisper: string;
}

export interface RitualTransitionSpec {
  id: RitualTransitionId;
  code: string;
  title: string;
  subtitle: string;
  enterDurationSec: number;
  exitDurationSec: number;
  interactiveHint: string;
  enterActs: RitualActSpec[];
  exitActs: RitualActSpec[];
}

export interface RoomTransitionSpec {
  id: RoomTransitionId;
  code: string; // "D1".."D4"
  title: string;
  subtitle: string;
  durationSec: number; // 5.5..8.0
  description: string;
  acts: RitualActSpec[];
}

export interface DreamAssetBank {
  images: Record<string, HTMLImageElement>;
  ready: boolean;
}

export interface DreamWorldInputState {
  humanity: number;
  anomalyBleed: number;
  overseerActive: boolean;
  overseerIntensity: number;
  pointerX: number;
  pointerY: number;
  pointerDown: boolean;
  pointerActive: boolean;
  tuning: DreamVisualTuning;
}

export interface DreamWorldCallbacks {
  onOpenPersona: (persona: DreamPersonaPreview) => void;
  onTriggerFlash: (flash: MemoryFlashSpec) => void;
  onAudioHint: (kind: 'hover' | 'ripple' | 'wipe' | 'lock' | 'flash' | 'overseer_ping', intensity?: number) => void;
  onStatusUpdate?: (hintText: string) => void;
}

export interface DreamWorldInstance {
  readonly id: DreamWorldId;
  reset(): void;
  onWheel(deltaX: number, deltaY: number): void;
  onPointerDown(nx: number, ny: number): void;
  onPointerMove(nx: number, ny: number, dx: number, dy: number, down: boolean): void;
  onPointerUp(nx: number, ny: number): void;
  triggerExternalFlash(): void;
  render(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    dtSec: number,
    elapsedSec: number,
    input: DreamWorldInputState
  ): void;
  dispose(): void;
}

export interface RitualRenderState {
  ritualId: RitualTransitionId;
  direction: TransitionDirection;
  tSec: number;
  durationSec: number;
  humanity: number;
  anomalyBleed: number;
  pointerX: number;
  pointerY: number;
  pointerDown: boolean;
  showWhispers: boolean;
  cloudPalette: CloudPaletteId;
}

export interface RoomTransitionRenderState {
  transitionId: RoomTransitionId;
  direction: RoomTransitionDirection;
  tSec: number;
  durationSec: number;
  humanity: number;
  anomalyBleed: number;
  blurSoftness: number;
  cloudPalette: CloudPaletteId;
  personaImageKey: string;
  roomLabel: string;
}

export interface RitualFrameTelemetry {
  normalizedProgress: number;
  activeActIndex: number;
  activeActLabel: string;
  activeWhisper: string;
  audioWarmth: number;
  audioTension: number;
  audioSubmersion: number;
}

export interface VisualQuizQuestion {
  id: string;
  number: number;
  title: string;
  prompt: string;
  multiSelect?: boolean;
  options: Array<{
    id: string;
    label: string;
    tagline: string;
    detail: string;
    previewKind: string;
  }>;
}

export interface DreamCastingDecisions {
  worldRatings: Partial<Record<DreamWorldId, CastingRating>>;
  worldNotes: Partial<Record<DreamWorldId, string>>;
  ritualRatings: Partial<Record<RitualTransitionId, CastingRating>>;
  ritualNotes: Partial<Record<RitualTransitionId, string>>;
  roomTransitionRatings: Partial<Record<RoomTransitionId, CastingRating>>;
  roomTransitionNotes: Partial<Record<RoomTransitionId, string>>;
  tuning: DreamVisualTuning;
  lockedAxes: Record<string, boolean>;
  directorGeneralNotes: string;
  updatedAt: string;
}

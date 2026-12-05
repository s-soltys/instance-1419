export type AnomalyPolishId =
  | 'v1_balanced_facet'
  | 'v2_deep_moire_refraction'
  | 'v3_dark_glass_restraint'
  | 'v4_high_causal_surge';

export type PlaqueDesignId =
  | 'd1_archetypal_diptych'
  | 'd2_luminous_moire'
  | 'd3_sacred_wedge'
  | 'd4_monolithic_gold';

export type OutboundAnimId =
  | 's1_plaque_wakeup'
  | 's2_fractured_corridor'
  | 's3_corridor_to_net';

export type SymbolicReplyId =
  | 'k1_seam_awakening'
  | 'k2_monolithic_pulses'
  | 'k3_kintsugi_constellation'
  | 'k4_threshold_dawn';

export type RunPresetId = 'sweet_spot' | 'cold_complete' | 'whole_incomplete';

export type ReplyState = 'responded' | 'silent_archive' | 'warm_drift';

export type EndingOutcomeId =
  | 'ending_sweet_spot'
  | 'ending_cold_complete'
  | 'ending_whole_incomplete';

export type DreamRecordingSoundCue =
  | 'rec_rain_mug'
  | 'rec_mirror_watch'
  | 'rec_radiator_glasses'
  | 'rec_tram_ticket';

export interface DreamRecordingSpec {
  id: string;
  tagLabel: string;
  roomTitle: string;
  objectCue: string;
  soundLabel: string;
  soundCue: DreamRecordingSoundCue;
  imageKey: string;
  archetypeTitle: string;
  archetypeKey: 'vesica' | 'helix' | 'lineage' | 'gaze';
  glyphKey: string;
  accentColor: string;
  plaqueCaption: string;
  humanWeight: number;
}

export interface WakingObservationSpec {
  id: string;
  code: string;
  label: string;
  shift: number;
  glyphKind: 'sol_bearing' | 'j1419_notch' | 'phase_dipole' | 'closed_shell';
  proofWeight: number;
  plaqueCaption: string;
}

export interface EndgameRunState {
  presetId: RunPresetId;
  humanity: number;
  maxHumanity: number;
  anomalyProgress: number;
  primarySiblingH: number;
  secondarySiblingFound: boolean;
  crudeSmileyForced: boolean;
  elapsedRealYears: number;
  prunedPersonaIds: string[];
  includedRecordingIds: string[];
  includedObservationIds: string[];
}

export interface RunPresetSpec {
  id: RunPresetId;
  label: string;
  subtitle: string;
  description: string;
  runState: EndgameRunState;
}

export interface ResolvedSymbolicOutcome {
  replyState: ReplyState;
  endingId: EndingOutcomeId;
  title: string;
  eyebrow: string;
  balanceRatio: number;
  balanceZone: 'too_cold' | 'balanced' | 'unproven';
  balanceLabel: string;
  symbolicSummary: string;
  eerieCodaLine: string;
  siblingLine: string;
  caretakerLog: string;
}

export interface AnomalyPolishSpec {
  id: AnomalyPolishId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  refractionStrength: number;
  moireGain: number;
  surgeSpeed: number;
  voidDarkening: number;
  originRaDeg: number;
  originDecDeg: number;
  stageCoverage: [number, number, number, number, number, number];
}

export interface PlaqueDesignSpec {
  id: PlaqueDesignId;
  code: string;
  title: string;
  subtitle: string;
  metaphor: string;
  visualFocus: string;
}

export interface OutboundActSpec {
  startNorm: number;
  endNorm: number;
  code: string;
  label: string;
  caption: string;
}

export interface OutboundAnimSpec {
  id: OutboundAnimId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  durationSec: number;
  acts: OutboundActSpec[];
}

export interface SymbolicReplyPhaseSpec {
  code: string;
  label: string;
  caption: string;
}

export interface SymbolicReplyStepSpec {
  startNorm: number;
  endNorm: number;
  numeral: string;
  title: string;
  whisper: string;
}

export interface SymbolicReplySpec {
  id: SymbolicReplyId;
  code: string;
  title: string;
  subtitle: string;
  metaphor: string;
  respondedVisual: string;
  silentVisual: string;
  driftVisual: string;
  durationSec: number;
  phases: SymbolicReplyPhaseSpec[];
  steps?: SymbolicReplyStepSpec[];
}

export interface EndgameAssetBank {
  images: Record<string, HTMLImageElement>;
  ready: boolean;
}

export interface Round5Decisions {
  selectedAnomalyPolish: AnomalyPolishId;
  selectedPlaqueDesign: PlaqueDesignId;
  selectedOutboundAnim: OutboundAnimId;
  selectedSymbolicReply: SymbolicReplyId;
  notes: Record<string, string>;
  directorSummaryNote: string;
  updatedAt: string;
}

import type { TelemetryEvent } from '../TelemetryLogger';

export type FeedbackCategory =
  | 'prose'
  | 'visual'
  | 'ux'
  | 'pacing'
  | 'audio'
  | 'bug'
  | 'other';

export interface FeedbackPin {
  xPct: number;
  yPct: number;
}

export interface FeedbackConsoleEntry {
  tsIso: string;
  level: 'warn' | 'error' | 'uncaught';
  message: string;
}

export interface FeedbackPerfSnapshot {
  mode: string;
  active: boolean;
  calls: number;
  triangles: number;
  geometries: number;
  textures: number;
  dpr: number;
  frameMs?: number;
  resolutionScale?: number;
  qualityChanges?: number;
}

export interface FeedbackDialogueEntryContext {
  lineId?: string;
  speaker: string;
  emotion?: string;
  tableauCue?: string;
  text: string;
  isPlayerChoice?: boolean;
}

export interface FeedbackDialogueChoiceContext {
  index: number;
  kind?: string;
  weight?: string;
  text: string;
  costHint?: string;
}

export interface FeedbackDialogueContext {
  channel: 'prologue' | 'comms' | 'dream' | 'overseer' | 'future';
  knot: string;
  tableau?: string;
  activeVoiceLineId: string | null;
  activeVoiceSpeaker: string | null;
  visibleEntryCount: number;
  recentEntries: FeedbackDialogueEntryContext[];
  currentChoices: FeedbackDialogueChoiceContext[];
}

export interface FeedbackOpticsContext {
  raDeg: number;
  decDeg: number;
  fovDeg: number;
  zoomStage: string;
  alignmentScore: number;
  wavelengthMatch: number;
  lockProgress: number;
  focusedTargetId: string | null;
  focusedTargetLabel: string | null;
}

export interface FeedbackMinigameContext {
  id: string;
  targetId: string | null;
  instrumentCode: string;
  title: string;
  stageLabel: string;
  backdrop3DMode: string;
}

export interface FeedbackContextSnapshot {
  capturedAtIso: string;
  url: string;
  viewport: {
    width: number;
    height: number;
    dpr: number;
  };
  screenSummary: string;
  gameState: Record<string, unknown>;
  activeSurfaces: Record<string, boolean>;
  dialogue: FeedbackDialogueContext | null;
  optics: FeedbackOpticsContext | null;
  minigame: FeedbackMinigameContext | null;
  audio: {
    activeMusicCueLabel: string;
    muted: boolean;
    voiceEnabled: boolean;
    dialoguePacing: string;
  };
  perf: FeedbackPerfSnapshot | null;
  recentConsole: FeedbackConsoleEntry[];
  recentTelemetryEvents: TelemetryEvent[];
}

export type DirectorReviewKind = 'decision' | 'note' | 'vault_park' | 'vault_assign';

export interface DirectorReviewDiffItem {
  label: string;
  value: string;
  code?: string;
}

export interface DirectorReviewMeta {
  kind: DirectorReviewKind;
  sceneId: string;
  areaId: string;
  areaTitle: string;
  sceneLabel: string;
  sectionKey: string;
  lookLabel: string;
  proposalId?: string;
  settingsDiff: DirectorReviewDiffItem[];
  warmthPct?: number;
  pruneAlternatives?: boolean;
  vaultItemId?: string;
  vaultItemLabel?: string;
  sourceSceneId?: string;
  targetSceneId?: string;
  configSnapshot?: Record<string, unknown>;
}

export interface FeedbackNoteRecord {
  id: string;
  sessionId: string;
  createdAtIso: string;
  updatedAtIso: string;
  comment: string;
  categories: FeedbackCategory[];
  pin: FeedbackPin | null;
  screenshotBlob: Blob | null;
  screenshotMime: string | null;
  screenshotWidth: number;
  screenshotHeight: number;
  context: FeedbackContextSnapshot;
  directorReview?: DirectorReviewMeta;
}

export interface FeedbackScreenshotResult {
  blob: Blob;
  mime: string;
  width: number;
  height: number;
}

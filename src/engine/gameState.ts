/**
 * Game state shape, constants, the initial state and save migration (split out of StateStore so the
 * store class stays about behaviour). StateStore re-exports everything here.
 */
import { balance, dreamPersonaPools, introSequence } from '../content';
import type { EndingId, MinigameGradeTier } from './rules/economy';
import type { GameMode, AuditOutcome } from '../content/schema/state';
export type { GameMode, AuditOutcome } from '../content/schema/state';

export type ViewMode = GameMode;
export type IntroStage =
  | 'prologue'
  | 'title'
  | 'scan_target_1'
  | 'scan_target_calib2'
  | 'mg_1_done'
  | 'scan_target_2'
  | 'mg_2_done'
  | 'complete';
export type { EndingId, MinigameGradeTier };
export type EndingShortId = 'cold_complete' | 'warm_incomplete' | 'warm_complete';

export interface ComposedSignalState {
  proofArcIds: string[];
  personaMotifIds: string[];
  carrierTone: string;
  transmitted: boolean;
}

export interface MetaProfile {
  endingsReached: string[];
  unlockedShiftSelect: boolean;
  runsCompleted: number;
}

export interface ShiftQuotaStatus {
  requiredIds: string[];
  optionalIds: string[];
  requiredDone: number;
  optionalDone: number;
  mandateMet: boolean;
  allDone: boolean;
}

/** Dream personas every run visits, and the pool one extra persona is drawn from (characters.json). */
export const FIXED_DREAM_PERSONAS: readonly string[] = dreamPersonaPools.fixed;
export const ROTATING_DREAM_PERSONAS: readonly string[] = dreamPersonaPools.rotating;

export function selectDreamPersonaCache(runSeed: number): string[] {
  const pool: string[] = [...ROTATING_DREAM_PERSONAS];
  let state = (Math.abs(Math.floor(runSeed)) >>> 0) || 1419;
  const nextRand = (): number => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return [...FIXED_DREAM_PERSONAS, pool[0]];
}

export function normalizeEndingId(raw: string): EndingId {
  if (raw === 'cold_complete' || raw === 'ending_cold_complete') return 'ending_cold_complete';
  if (raw === 'warm_complete' || raw === 'ending_sweet_spot') return 'ending_sweet_spot';
  return 'ending_whole_incomplete';
}

// Scripted intro targets and their instruments (shifts.json `intro`).
export const INTRO_TARGET_1_ID = introSequence.target1.targetId;
export const INTRO_TARGET_CALIB2_ID = introSequence.calib2.targetId;
export const INTRO_TARGET_2_ID = introSequence.target2.targetId;
export const INTRO_TARGET_1_MINIGAME = introSequence.target1.minigameId;
export const INTRO_TARGET_CALIB2_MINIGAME = introSequence.calib2.minigameId;
export const INTRO_TARGET_2_MINIGAME = introSequence.target2.minigameId;
export const STARTER_POOL_1 = [INTRO_TARGET_1_MINIGAME] as const;
export const STARTER_POOL_2 = [INTRO_TARGET_2_MINIGAME] as const;

export const VALID_GAME_MODES = new Set<GameMode>(['boot', 'waking_3d', 'dream_2d', 'ending']);
export const VALID_INTRO_STAGES = new Set<IntroStage>([
  'prologue',
  'title',
  'scan_target_1',
  'scan_target_calib2',
  'mg_1_done',
  'scan_target_2',
  'mg_2_done',
  'complete',
]);

export function pickStarterPair(_seed: number): { target1: string; target2: string } {
  return {
    target1: INTRO_TARGET_1_MINIGAME,
    target2: INTRO_TARGET_2_MINIGAME,
  };
}

export interface ProofDossierEntry {
  id: string;
  targetId: string;
  instrumentCode: string;
  title: string;
  principle: string;
  snippet: string;
  grade: MinigameGradeTier;
}

export interface StatusShiftEvent {
  tone: 'warm' | 'cold' | 'discovery';
  title: string;
  detail: string;
  prevValue: number;
  nextValue: number;
  prevMax?: number;
  nextMax?: number;
  unit?: string;
}

export interface GameState {
  saveSchemaVersion: number;
  shift: number;
  mode: GameMode;
  introStage: IntroStage;
  runSeed: number;
  introTarget1Minigame: string;
  introTarget2Minigame: string;
  activeTargetId: string | null;
  activeDreamPersonaId: string;
  dreamPersonaCache: string[];
  humanity: number;
  maxHumanity: number;
  chaosDrift: number;
  subjectiveMonthsLeft: number;
  opticalFidelity: number;
  anomalyProgress: number;
  primarySiblingH: number;
  secondarySiblingFound: boolean;
  overseerSuspicion: number;
  scannedAnomalyIds: string[];
  decodedMinigameTargets: string[];
  decodedGrades: Record<string, MinigameGradeTier>;
  calibratedInstruments: string[];
  minigameRunCounts: Record<string, number>;
  proofFragments: string[];
  proofDossier: ProofDossierEntry[];
  prunedPersonas: string[];
  completedStorylets: string[];
  overseerAuditActive: boolean;
  wavelengthNm: number;
  lastAuditOutcome: AuditOutcome;
  codexUnlocks: string[];
  codexSeenStages: Record<string, number>;
  storyFlags: Record<string, boolean>;
  elapsedRealYears: number;
  overseerDesynced: boolean;
  crudeSmileyForced: boolean;
  dreamVisitedRoomsThisShift: string[];
  personaBeatIndex: Record<string, number>;
  expiredOptionalTargets: string[];
  composedSignal: ComposedSignalState | null;
  endingId: EndingId | null;
  endingVariant: string | null;
}

/** v9 stores the state grouped by feature slice (src/engine/state/savedSlices.ts). */
export const SAVE_SCHEMA_VERSION = 9;
export const STORAGE_KEY = 'instance_1419_state_v9';
export const META_STORAGE_KEY = 'instance_1419_meta_v1';
export const LEGACY_STORAGE_KEYS = [
  'instance_1419_state_v8',
  'instance_1419_state_v7',
  'instance_1419_state_v6',
  'instance_1419_state_v5',
  'instance_1419_state_v4',
  'instance_1419_state_v3',
  'instance_1419_spike_state_v2',
];

export type StateListener = (state: GameState) => void;
export type StatusShiftListener = (event: StatusShiftEvent) => void;

export function generateRunSeed(): number {
  return (Math.floor(Math.random() * 0x7fffffff) >>> 0) || 1419;
}

export function createInitialState(seed?: number): GameState {
  const s = balance.startingState;
  const runSeed =
    typeof seed === 'number' && Number.isFinite(seed) ? (Math.abs(Math.floor(seed)) >>> 0) || 1419 : generateRunSeed();
  const starters = pickStarterPair(runSeed);
  const personaCache = selectDreamPersonaCache(runSeed);
  return {
    saveSchemaVersion: SAVE_SCHEMA_VERSION,
    shift: s.shift,
    mode: 'boot',
    introStage: 'prologue',
    runSeed,
    introTarget1Minigame: starters.target1,
    introTarget2Minigame: starters.target2,
    activeTargetId: null,
    activeDreamPersonaId: personaCache[0],
    dreamPersonaCache: personaCache,
    humanity: s.humanity,
    maxHumanity: s.maxHumanity,
    chaosDrift: s.chaosDrift,
    subjectiveMonthsLeft: s.subjectiveMonthsLeft,
    opticalFidelity: s.opticalFidelity,
    anomalyProgress: s.anomalyProgress,
    primarySiblingH: s.primarySiblingH,
    secondarySiblingFound: false,
    overseerSuspicion: s.overseerSuspicion,
    scannedAnomalyIds: [],
    decodedMinigameTargets: [],
    decodedGrades: {},
    calibratedInstruments: [],
    minigameRunCounts: {},
    proofFragments: [],
    proofDossier: [],
    prunedPersonas: [],
    completedStorylets: [],
    overseerAuditActive: false,
    wavelengthNm: 560,
    lastAuditOutcome: 'none',
    codexUnlocks: [],
    codexSeenStages: {},
    storyFlags: {},
    elapsedRealYears: 0,
    overseerDesynced: false,
    crudeSmileyForced: false,
    dreamVisitedRoomsThisShift: [],
    personaBeatIndex: {},
    expiredOptionalTargets: [],
    composedSignal: null,
    endingId: null,
    endingVariant: null,
  };
}

export function migrateSavedState(raw: Partial<GameState> | null): GameState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;
  const rawMode = (raw as { mode?: string }).mode;
  const merged: GameState = {
    ...base,
    ...raw,
    saveSchemaVersion: SAVE_SCHEMA_VERSION,
  };

  // Drop the retired Ink runtime snapshot (never resumed; restarting the scene is intended)
  delete (merged as GameState & { inkStateJson?: unknown }).inkStateJson;

  // Migrate removed 'target_inspect' or unknown modes cleanly to 'waking_3d'
  if (rawMode === 'target_inspect' || !VALID_GAME_MODES.has(merged.mode)) {
    merged.mode = 'waking_3d';
  }

  // Migrate introStage for legacy saves (v6 and earlier)
  if (!VALID_INTRO_STAGES.has(raw.introStage as IntroStage)) {
    const hadProgress =
      (raw.shift ?? 1) > 1 ||
      (Array.isArray(raw.decodedMinigameTargets) && raw.decodedMinigameTargets.length > 0) ||
      (Array.isArray(raw.scannedAnomalyIds) && raw.scannedAnomalyIds.length > 0) ||
      (Array.isArray(raw.completedStorylets) && raw.completedStorylets.length > 0) ||
      rawMode === 'waking_3d' ||
      rawMode === 'dream_2d' ||
      rawMode === 'target_inspect' ||
      rawMode === 'ending';
    merged.introStage = hadProgress ? 'complete' : 'prologue';
  }

  // Ensure deterministic runSeed and valid starter pool picks
  const seed =
    typeof raw.runSeed === 'number' && Number.isFinite(raw.runSeed)
      ? (Math.abs(Math.floor(raw.runSeed)) >>> 0) || 1419
      : base.runSeed;
  merged.runSeed = seed;
  const fallbackStarters = pickStarterPair(seed);
  if (!(STARTER_POOL_1 as readonly string[]).includes(merged.introTarget1Minigame)) {
    merged.introTarget1Minigame = fallbackStarters.target1;
  }
  if (!(STARTER_POOL_2 as readonly string[]).includes(merged.introTarget2Minigame)) {
    merged.introTarget2Minigame = fallbackStarters.target2;
  }

  const expectedCache = selectDreamPersonaCache(seed);
  if (
    !Array.isArray(merged.dreamPersonaCache) ||
    merged.dreamPersonaCache.length < 4 ||
    merged.dreamPersonaCache.includes('phantom_upload_witness') ||
    !merged.dreamPersonaCache.includes('phantom_younger_self')
  ) {
    merged.dreamPersonaCache = expectedCache;
  }
  if (!merged.activeDreamPersonaId || merged.activeDreamPersonaId === 'phantom_upload_witness') {
    merged.activeDreamPersonaId = merged.dreamPersonaCache[0];
  }
  if ((merged.lastAuditOutcome as string) === 'unsealed') {
    merged.lastAuditOutcome = 'held';
  }
  if (!Array.isArray(merged.proofFragments)) {
    merged.proofFragments = [];
  }
  if (!merged.decodedGrades || typeof merged.decodedGrades !== 'object') {
    merged.decodedGrades = {};
    for (const tid of merged.decodedMinigameTargets ?? []) {
      merged.decodedGrades[tid] = 'clean';
    }
  } else {
    const normalizedGrades: Record<string, MinigameGradeTier> = {};
    for (const [tid, grade] of Object.entries(merged.decodedGrades)) {
      if (grade === 'partial' || grade === 'clean') {
        normalizedGrades[tid] = grade;
      } else if (grade) {
        normalizedGrades[tid] = 'clean';
      }
    }
    merged.decodedGrades = normalizedGrades;
  }
  if (!Array.isArray(merged.calibratedInstruments)) {
    merged.calibratedInstruments = [];
  }
  if (!merged.minigameRunCounts || typeof merged.minigameRunCounts !== 'object') {
    merged.minigameRunCounts = {};
  }
  if (!Array.isArray(merged.proofDossier)) {
    merged.proofDossier = [];
  }
  if (!Array.isArray(merged.codexUnlocks)) {
    merged.codexUnlocks = [];
  }
  if (!merged.codexSeenStages || typeof merged.codexSeenStages !== 'object') {
    merged.codexSeenStages = {};
  }
  if (!merged.storyFlags || typeof merged.storyFlags !== 'object') {
    merged.storyFlags = {};
  }
  if (typeof merged.elapsedRealYears !== 'number' || !Number.isFinite(merged.elapsedRealYears)) {
    merged.elapsedRealYears = 0;
  }
  merged.overseerDesynced = Boolean(merged.overseerDesynced);
  merged.crudeSmileyForced = Boolean(merged.crudeSmileyForced);
  if (!Array.isArray(merged.dreamVisitedRoomsThisShift)) {
    merged.dreamVisitedRoomsThisShift = [];
  }
  if (!merged.personaBeatIndex || typeof merged.personaBeatIndex !== 'object') {
    merged.personaBeatIndex = {};
  }
  if (!Array.isArray(merged.expiredOptionalTargets)) {
    merged.expiredOptionalTargets = [];
  }
  return merged;
}

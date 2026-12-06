import { balance, defaultDreamPersonaId, dreamPersonaPools, introSequence, shiftsData, uiCopy } from '../content';
import { platform } from '../platform/PlatformAdapter';
import {
  applyDeeperScan,
  applyPrune,
  applyShiftAdvance,
  evaluateEnding as evaluateEndingRule,
  evaluateEndingDetail as evaluateEndingDetailRule,
  evolveSiblingH,
  firstDecodePayout,
  GRADE_RANK,
  isOptionalTarget as isOptionalTargetRule,
  normalizeStats,
  upgradeDecodePayout,
  type EndingId,
  type MinigameGradeTier,
} from './rules/economy';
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

const VALID_GAME_MODES = new Set<GameMode>(['boot', 'waking_3d', 'dream_2d', 'ending']);
const VALID_INTRO_STAGES = new Set<IntroStage>([
  'prologue',
  'title',
  'scan_target_1',
  'scan_target_calib2',
  'mg_1_done',
  'scan_target_2',
  'mg_2_done',
  'complete',
]);

function pickStarterPair(_seed: number): { target1: string; target2: string } {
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

const SAVE_SCHEMA_VERSION = 8;
const STORAGE_KEY = 'instance_1419_state_v8';
const META_STORAGE_KEY = 'instance_1419_meta_v1';
const LEGACY_STORAGE_KEYS = [
  'instance_1419_state_v7',
  'instance_1419_state_v6',
  'instance_1419_state_v5',
  'instance_1419_state_v4',
  'instance_1419_state_v3',
  'instance_1419_spike_state_v2',
];

export type StateListener = (state: GameState) => void;
export type StatusShiftListener = (event: StatusShiftEvent) => void;

function generateRunSeed(): number {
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

export class StateStore {
  private state: GameState;
  private listeners = new Set<StateListener>();
  private shiftListeners = new Set<StatusShiftListener>();
  private saveTimerId: ReturnType<typeof setTimeout> | null = null;
  private dirtySave = false;
  private readonly onPageHideBound = () => this.flushSave();
  private readonly onVisibilityChangeBound = () => {
    if (typeof document !== 'undefined' && document.hidden) {
      this.flushSave();
    }
  };

  constructor() {
    let saved = platform.loadState<Partial<GameState>>(STORAGE_KEY);
    if (!saved) {
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        const legacy = platform.loadState<Partial<GameState>>(legacyKey);
        if (legacy) {
          saved = legacy;
          platform.clearState(legacyKey);
          break;
        }
      }
    }
    this.state = migrateSavedState(saved);
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', this.onPageHideBound);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChangeBound);
    }
  }

  getState(): GameState {
    return this.state;
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  subscribeStatusShift(listener: StatusShiftListener): () => void {
    this.shiftListeners.add(listener);
    return () => this.shiftListeners.delete(listener);
  }

  emitStatusShift(event: StatusShiftEvent): void {
    for (const l of this.shiftListeners) {
      l(event);
    }
  }

  private scheduleSave(): void {
    this.dirtySave = true;
    if (this.saveTimerId !== null) {
      clearTimeout(this.saveTimerId);
    }
    this.saveTimerId = setTimeout(() => {
      this.saveTimerId = null;
      if (this.dirtySave) {
        this.dirtySave = false;
        platform.saveState(STORAGE_KEY, this.state);
      }
    }, 250);
  }

  flushSave(): void {
    if (this.saveTimerId !== null) {
      clearTimeout(this.saveTimerId);
      this.saveTimerId = null;
    }
    if (this.dirtySave) {
      this.dirtySave = false;
      platform.saveState(STORAGE_KEY, this.state);
    }
  }

  dispose(): void {
    this.flushSave();
    if (typeof window !== 'undefined') {
      window.removeEventListener('pagehide', this.onPageHideBound);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChangeBound);
    }
  }

  private commit(next: GameState): void {
    this.state = next;
    this.scheduleSave();
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  /**
   * Raw field write for the Director tools (`?dev=1` overlay, devBridge) and test setup only.
   * Game code changes state through the named actions below, which keep transition rules here.
   */
  devPatch(partial: Partial<GameState>): void {
    this.update(partial);
  }

  private update(partial: Partial<GameState>): void {
    const merged: GameState = { ...this.state, ...partial, saveSchemaVersion: SAVE_SCHEMA_VERSION };
    if (!VALID_GAME_MODES.has(merged.mode)) {
      merged.mode = 'waking_3d';
    }
    if (!VALID_INTRO_STAGES.has(merged.introStage)) {
      merged.introStage = this.state.introStage;
    }
    Object.assign(merged, normalizeStats(merged, balance));
    const maxCap = balance.startingState.maxHumanity;
    merged.primarySiblingH = Math.max(10, Math.min(maxCap, Math.round(merged.primarySiblingH)));
    merged.wavelengthNm = Math.max(200, Math.min(1800, Math.round(merged.wavelengthNm)));
    merged.shift = Math.max(1, Math.min(shiftsData.shifts.length, Math.round(merged.shift)));
    this.commit(merged);
  }

  // ---- Named state actions (the game's only write path besides the economy methods). ----

  setMode(mode: GameMode): void {
    this.update({ mode });
  }

  /** Back to the title overlay from anywhere (Settings → Return to title). */
  returnToTitle(): void {
    this.update({ mode: 'boot', introStage: 'title' });
  }

  /** The prologue hands over to the first guided scan. */
  beginFirstScan(): void {
    this.update({ mode: 'waking_3d', introStage: 'scan_target_1' });
  }

  setWavelength(nm: number): void {
    this.update({ wavelengthNm: nm });
  }

  /** Engage a target's instrument (minigame) from the sky. */
  engageTarget(targetId: string): void {
    this.update({ mode: 'waking_3d', activeTargetId: targetId });
  }

  /** Leave the instrument and return to the sky. */
  disengageTarget(): void {
    this.update({ mode: 'waking_3d', activeTargetId: null });
  }

  setOverseerAuditActive(active: boolean): void {
    this.update({ overseerAuditActive: active });
  }

  /** Sink into the dream layer with a clean audit slate. */
  enterDream(): void {
    this.update({ mode: 'dream_2d', overseerAuditActive: false, lastAuditOutcome: 'none' });
  }

  /** Wake from the dream (or an interrupted audit) back to the sky. */
  wakeToSky(): void {
    this.update({ mode: 'waking_3d', overseerAuditActive: false });
  }

  /** Ink `shift_chaos(delta)`. Clamped to 0..100 on commit. */
  shiftChaos(delta: number): void {
    this.update({ chaosDrift: this.state.chaosDrift + delta });
  }

  /** Ink `record_suspicion(delta)`. */
  recordSuspicion(delta: number): void {
    this.update({ overseerSuspicion: this.state.overseerSuspicion + delta });
  }

  setIntroStage(stage: IntroStage): void {
    this.update({ introStage: stage });
  }

  getMinigameIdForTarget(targetId: string, defaultId: string): string {
    if (targetId === INTRO_TARGET_1_ID) {
      return this.state.introTarget1Minigame || defaultId;
    }
    if (targetId === INTRO_TARGET_CALIB2_ID) {
      return INTRO_TARGET_CALIB2_MINIGAME;
    }
    if (targetId === INTRO_TARGET_2_ID) {
      return this.state.introTarget2Minigame || defaultId;
    }
    return defaultId;
  }

  hasSavedProgress(): boolean {
    const s = this.state;
    return (
      s.introStage !== 'prologue' ||
      s.decodedMinigameTargets.length > 0 ||
      s.scannedAnomalyIds.length > 0 ||
      s.shift > 1 ||
      s.completedStorylets.length > 0
    );
  }

  pruneHumanity(delta: number, personaId: string): void {
    const prevH = this.state.humanity;
    const prevMax = this.state.maxHumanity;
    const next = applyPrune(this.state, balance, delta);
    const nextH = next.humanity;
    const nextMax = next.maxHumanity;
    const resolvedPersonaId =
      (typeof personaId === 'string' ? personaId.trim() : '') ||
      this.state.activeDreamPersonaId ||
      defaultDreamPersonaId;

    const pruned = this.state.prunedPersonas.includes(resolvedPersonaId)
      ? this.state.prunedPersonas
      : [...this.state.prunedPersonas, resolvedPersonaId];

    this.update({
      humanity: next.humanity,
      maxHumanity: next.maxHumanity,
      chaosDrift: next.chaosDrift,
      subjectiveMonthsLeft: next.subjectiveMonthsLeft,
      opticalFidelity: next.opticalFidelity,
      prunedPersonas: pruned,
      lastAuditOutcome: 'pruned',
    });

    const copy = uiCopy.statusAlerts.prunePermanent;

    this.emitStatusShift({
      tone: 'cold',
      title: copy.title,
      detail: copy.detail,
      prevValue: prevH,
      nextValue: nextH,
      prevMax,
      nextMax,
      unit: '%',
    });
    platform.hapticPulse('medium');
  }

  setAuditOutcome(outcome: AuditOutcome): void {
    this.update({ lastAuditOutcome: outcome });
  }

  pushDeeperScan(): void {
    const prevAnom = this.state.anomalyProgress;
    const next = applyDeeperScan(this.state, balance);
    const nextAnom = next.anomalyProgress;
    this.update({
      anomalyProgress: next.anomalyProgress,
      chaosDrift: next.chaosDrift,
      overseerSuspicion: next.overseerSuspicion,
    });
    this.emitStatusShift({
      tone: 'discovery',
      title: uiCopy.statusAlerts.deeperScan.title,
      detail: uiCopy.statusAlerts.deeperScan.detail,
      prevValue: prevAnom,
      nextValue: nextAnom,
      unit: '%',
    });
    platform.hapticPulse('medium');
  }

  recordAnomalyScan(anomalyId: string, gain: number, label?: string): boolean {
    if (this.state.scannedAnomalyIds.includes(anomalyId)) return false;
    const prevAnom = this.state.anomalyProgress;
    const nextAnom = Math.min(100, prevAnom + gain);
    this.update({
      scannedAnomalyIds: [...this.state.scannedAnomalyIds, anomalyId],
      anomalyProgress: nextAnom,
    });
    const copy = uiCopy.statusAlerts.targetLocked;
    this.emitStatusShift({
      tone: 'discovery',
      title: label ? `${label} ${copy.titleSuffix}` : copy.fallbackTitle,
      detail: copy.detail,
      prevValue: prevAnom,
      nextValue: nextAnom,
      unit: '%',
    });
    platform.hapticPulse('light');
    return true;
  }

  recordMinigameCompletion(
    targetId: string,
    label: string,
    options?:
      | number
      | {
          anomalyGain?: number;
          grade?: MinigameGradeTier;
          chaosDelta?: number;
          suspicionDelta?: number;
          humanityDelta?: number;
          proofFragmentId?: string;
          dossierSnippet?: string;
          instrumentCode?: string;
          physicalPrinciple?: string;
        }
  ): boolean {
    const opts = typeof options === 'number' ? { anomalyGain: options } : options ?? {};
    const nextGrade: MinigameGradeTier = opts.grade ?? 'clean';
    const already = this.state.decodedMinigameTargets.includes(targetId);
    const prevGrade: MinigameGradeTier | undefined =
      this.state.decodedGrades[targetId] ?? (already ? 'clean' : undefined);

    const isUpgrade =
      already &&
      prevGrade !== undefined &&
      GRADE_RANK[nextGrade] > GRADE_RANK[prevGrade];
    const storedGrade: MinigameGradeTier =
      already && prevGrade && !isUpgrade ? prevGrade : nextGrade;

    let awardedGain = 0;
    let chaosDeltaToApply = 0;
    let suspicionDeltaToApply = 0;
    let humanityDeltaToApply = 0;
    if (!already) {
      const payout = firstDecodePayout(
        {
          grade: nextGrade,
          isOptional: isOptionalTargetRule(targetId, shiftsData.shifts),
          opticalFidelity: this.state.opticalFidelity,
          baseAnomalyGain: opts.anomalyGain,
        },
        balance
      );
      awardedGain = payout.anomalyGain;
      chaosDeltaToApply = opts.chaosDelta ?? payout.chaosDelta;
      suspicionDeltaToApply = opts.suspicionDelta ?? payout.suspicionDelta;
      humanityDeltaToApply = opts.humanityDelta ?? 0;
    } else if (isUpgrade && prevGrade) {
      const payout = upgradeDecodePayout(prevGrade, nextGrade, balance, {
        anomalyGain: opts.anomalyGain,
        chaosDelta: opts.chaosDelta,
        suspicionDelta: opts.suspicionDelta,
      });
      awardedGain = payout.anomalyGain;
      chaosDeltaToApply = payout.chaosDelta;
      suspicionDeltaToApply = payout.suspicionDelta;
      humanityDeltaToApply = opts.humanityDelta ?? 0;
    }

    const prevAnom = this.state.anomalyProgress;
    const nextAnom = Math.min(100, prevAnom + awardedGain);

    const nextChaos = Math.max(0, Math.min(100, this.state.chaosDrift + chaosDeltaToApply));
    const nextSusp = Math.max(0, this.state.overseerSuspicion + suspicionDeltaToApply);
    const nextH = Math.max(5, Math.min(this.state.maxHumanity, this.state.humanity + humanityDeltaToApply));

    const nextProofs =
      opts.proofFragmentId && !this.state.proofFragments.includes(opts.proofFragmentId)
        ? [...this.state.proofFragments, opts.proofFragmentId]
        : this.state.proofFragments;

    const nextGrades = { ...this.state.decodedGrades, [targetId]: storedGrade };

    let nextDossier = this.state.proofDossier;
    if (opts.proofFragmentId || opts.physicalPrinciple || opts.dossierSnippet) {
      const entryId = opts.proofFragmentId ?? `proof_${targetId}`;
      const existingIdx = nextDossier.findIndex((e) => e.targetId === targetId || e.id === entryId);
      const entry: ProofDossierEntry = {
        id: entryId,
        targetId,
        instrumentCode: opts.instrumentCode ?? 'OPT',
        title: label,
        principle: opts.physicalPrinciple ?? opts.dossierSnippet ?? 'Horizon correlation verified.',
        snippet: opts.dossierSnippet ?? '',
        grade: storedGrade,
      };
      if (existingIdx >= 0) {
        nextDossier = nextDossier.map((e, i) => (i === existingIdx ? entry : e));
      } else {
        nextDossier = [...nextDossier, entry];
      }
    } else if (isUpgrade) {
      nextDossier = nextDossier.map((e) =>
        e.targetId === targetId ? { ...e, grade: storedGrade } : e
      );
    }

    if (
      !already ||
      isUpgrade ||
      opts.proofFragmentId ||
      opts.physicalPrinciple ||
      opts.dossierSnippet
    ) {
      this.update({
        decodedMinigameTargets: already
          ? this.state.decodedMinigameTargets
          : [...this.state.decodedMinigameTargets, targetId],
        decodedGrades: nextGrades,
        anomalyProgress: nextAnom,
        chaosDrift: nextChaos,
        overseerSuspicion: nextSusp,
        humanity: nextH,
        proofFragments: nextProofs,
        proofDossier: nextDossier,
      });
    }

    if (nextGrade === 'partial') {
      const copy = uiCopy.statusAlerts.partialScan;
      this.emitStatusShift({
        tone: 'discovery',
        title: `${label} ${copy.titleSuffix}`,
        detail: opts.dossierSnippet || copy.detail,
        prevValue: prevAnom,
        nextValue: nextAnom,
        unit: '%',
      });
    } else {
      const copy = uiCopy.statusAlerts.targetDecoded;
      this.emitStatusShift({
        tone: 'discovery',
        title: `${label} ${copy.titleSuffix}`,
        detail: opts.dossierSnippet || (already && !isUpgrade ? copy.detailRepeat : copy.detailFirst),
        prevValue: prevAnom,
        nextValue: nextAnom,
        unit: '%',
      });
    }
    platform.triggerHaptic('shutterCommit', 1.0);
    return !already || isUpgrade;
  }

  getShiftQuotaStatus(shift = this.state.shift): ShiftQuotaStatus {
    const shiftDef =
      shiftsData.shifts.find((sh) => sh.shift === shift) ?? shiftsData.shifts[0];
    const requiredIds = [...(shiftDef?.requiredTargets ?? [])];
    const optionalIds = [...(shiftDef?.optionalTargets ?? [])];
    const decoded = new Set(this.state.decodedMinigameTargets);
    const requiredDone = requiredIds.filter((id) => decoded.has(id)).length;
    const optionalDone = optionalIds.filter((id) => decoded.has(id)).length;
    const mandateMet = requiredDone >= requiredIds.length;
    const allDone = mandateMet && optionalDone >= optionalIds.length;
    return {
      requiredIds,
      optionalIds,
      requiredDone,
      optionalDone,
      mandateMet,
      allDone,
    };
  }

  markInstrumentCalibrated(instrumentId: string): void {
    if (this.state.calibratedInstruments.includes(instrumentId)) return;
    this.update({
      calibratedInstruments: [...this.state.calibratedInstruments, instrumentId],
    });
  }

  recordMinigameRun(minigameId: string): number {
    const prev = this.state.minigameRunCounts[minigameId] ?? 0;
    const next = prev + 1;
    this.update({
      minigameRunCounts: {
        ...this.state.minigameRunCounts,
        [minigameId]: next,
      },
    });
    return next;
  }

  getNextIterationIndex(minigameId: string, variantCount = 4): number {
    const count = Math.max(1, Math.floor(variantCount));
    const runs = this.state.minigameRunCounts[minigameId] ?? 0;
    return runs % count;
  }

  evolvePrimarySiblingH(shift: number): number {
    const def = shiftsData.shifts.find((sh) => sh.shift === shift) ?? shiftsData.shifts[0];
    return evolveSiblingH(this.state.primarySiblingH, this.state.humanity, def);
  }

  markOptionalTargetsExpired(shiftNum: number): string[] {
    const def = shiftsData.shifts.find((sh) => sh.shift === shiftNum);
    const optIds = def?.optionalTargets ?? [];
    const decoded = new Set(this.state.decodedMinigameTargets);
    const nextExpired = new Set(this.state.expiredOptionalTargets);
    for (const id of optIds) {
      if (!decoded.has(id)) nextExpired.add(id);
    }
    const result = [...nextExpired];
    if (result.length !== this.state.expiredOptionalTargets.length) {
      this.update({ expiredOptionalTargets: result });
    }
    return result;
  }

  advanceShift(opts?: { silent?: boolean }): void {
    const currentIdx = Math.max(0, this.state.shift - 1);
    const currentDef = shiftsData.shifts[currentIdx] ?? shiftsData.shifts[0];
    const prevShift = this.state.shift;
    const nextShift = Math.min(shiftsData.shifts.length, prevShift + 1);
    const nextDef = shiftsData.shifts[nextShift - 1] ?? currentDef;

    const decoded = new Set(this.state.decodedMinigameTargets);
    const nextExpiredSet = new Set(this.state.expiredOptionalTargets);
    for (const id of currentDef?.optionalTargets ?? []) {
      if (!decoded.has(id)) nextExpiredSet.add(id);
    }
    const yearsDelta = currentDef?.realHibernationYearsAfter ?? 5.0;
    const nextSiblingH = this.evolvePrimarySiblingH(nextShift);

    const advanced = applyShiftAdvance(this.state, currentDef, nextDef, balance);

    this.update({
      shift: nextShift,
      chaosDrift: advanced.chaosDrift,
      subjectiveMonthsLeft: advanced.subjectiveMonthsLeft,
      elapsedRealYears: Number((this.state.elapsedRealYears + yearsDelta).toFixed(1)),
      primarySiblingH: nextSiblingH,
      dreamVisitedRoomsThisShift: [],
      expiredOptionalTargets: [...nextExpiredSet],
    });

    if (!opts?.silent) {
      this.emitStatusShift({
        tone: 'discovery',
        title: `${uiCopy.statusAlerts.shiftAdvance.titlePrefix} ${nextShift}`,
        detail: `${nextDef.title} — ${uiCopy.statusAlerts.shiftAdvance.detail}`,
        prevValue: prevShift,
        nextValue: nextShift,
      });
    }
  }

  setStoryFlag(name: string, value = true): void {
    if (!name || this.state.storyFlags[name] === value) return;
    this.update({
      storyFlags: {
        ...this.state.storyFlags,
        [name]: value,
      },
    });
  }

  setActiveDreamPersona(personaId: string): void {
    if (!personaId || this.state.activeDreamPersonaId === personaId) return;
    this.update({ activeDreamPersonaId: personaId });
  }

  recordDreamRoomVisit(personaId: string): void {
    if (!personaId) return;
    const visited = this.state.dreamVisitedRoomsThisShift.includes(personaId)
      ? this.state.dreamVisitedRoomsThisShift
      : [...this.state.dreamVisitedRoomsThisShift, personaId];
    const prevBeat = this.state.personaBeatIndex[personaId] ?? 0;
    const alreadyVisited = this.state.dreamVisitedRoomsThisShift.includes(personaId);
    const nextBeat = alreadyVisited ? prevBeat : Math.min(2, prevBeat + 1);
    this.update({
      activeDreamPersonaId: personaId,
      dreamVisitedRoomsThisShift: visited,
      personaBeatIndex: {
        ...this.state.personaBeatIndex,
        [personaId]: nextBeat,
      },
    });
  }

  markSecondarySiblingFound(): void {
    if (this.state.secondarySiblingFound && this.state.storyFlags.secondary_sibling_found) return;
    this.update({
      secondarySiblingFound: true,
      storyFlags: {
        ...this.state.storyFlags,
        secondary_sibling_found: true,
      },
    });
  }

  adjustPrimarySiblingH(delta: number): void {
    this.update({
      primarySiblingH: Math.max(5, Math.min(95, this.state.primarySiblingH + delta)),
    });
  }

  setOverseerDesynced(flag: boolean): void {
    this.update({ overseerDesynced: Boolean(flag) });
  }

  setCrudeSmileyForced(flag: boolean): void {
    this.update({ crudeSmileyForced: Boolean(flag) });
  }

  setComposedSignal(signal: ComposedSignalState | null): void {
    this.update({ composedSignal: signal });
  }

  getMetaProfile(): MetaProfile {
    const raw = platform.loadState<Partial<MetaProfile>>(META_STORAGE_KEY);
    if (!raw || typeof raw !== 'object') {
      return { endingsReached: [], unlockedShiftSelect: false, runsCompleted: 0 };
    }
    return {
      endingsReached: Array.isArray(raw.endingsReached) ? raw.endingsReached.filter((x) => typeof x === 'string') : [],
      unlockedShiftSelect: Boolean(raw.unlockedShiftSelect),
      runsCompleted: typeof raw.runsCompleted === 'number' && Number.isFinite(raw.runsCompleted) ? raw.runsCompleted : 0,
    };
  }

  recordEnding(rawEndingId: string, variant = 'standard'): MetaProfile {
    const endingId = normalizeEndingId(rawEndingId);
    this.update({
      mode: 'ending',
      endingId,
      endingVariant: variant,
    });
    const prev = this.getMetaProfile();
    const endings = prev.endingsReached.includes(endingId)
      ? prev.endingsReached
      : [...prev.endingsReached, endingId];
    const nextMeta: MetaProfile = {
      endingsReached: endings,
      unlockedShiftSelect: true,
      runsCompleted: prev.runsCompleted + 1,
    };
    platform.saveState(META_STORAGE_KEY, nextMeta);
    this.flushSave();
    return nextMeta;
  }

  startFromShift(shiftNum: number): void {
    const clampedShift = Math.max(1, Math.min(shiftsData.shifts.length, Math.round(shiftNum)));
    const fresh = createInitialState();
    const priorDecoded: string[] = [];
    const priorScanned: string[] = [];
    const priorGrades: Record<string, MinigameGradeTier> = {};
    let elapsedYears = 0;
    let monthsSpent = 0;

    for (const sh of shiftsData.shifts) {
      if (sh.shift < clampedShift) {
        for (const tid of sh.requiredTargets) {
          if (!priorDecoded.includes(tid)) priorDecoded.push(tid);
          if (!priorScanned.includes(tid)) priorScanned.push(tid);
          priorGrades[tid] = 'clean';
        }
        elapsedYears += sh.realHibernationYearsAfter ?? 5.0;
        monthsSpent += sh.monthsPerShift;
      }
    }

    const seeded: GameState = {
      ...fresh,
      shift: clampedShift,
      mode: 'waking_3d',
      introStage: 'complete',
      scannedAnomalyIds: priorScanned,
      decodedMinigameTargets: priorDecoded,
      decodedGrades: priorGrades,
      anomalyProgress: Math.min(70, priorDecoded.length * 6),
      elapsedRealYears: Number(elapsedYears.toFixed(1)),
      subjectiveMonthsLeft: Math.max(4, fresh.subjectiveMonthsLeft - monthsSpent),
    };
    this.commit(seeded);
    this.flushSave();
  }

  evaluateEnding(): EndingId {
    return evaluateEndingRule(this.state, shiftsData.endings);
  }

  evaluateEndingDetail(): { id: EndingId; variant: 'standard' | 'cold_incomplete' } {
    return evaluateEndingDetailRule(this.state, shiftsData.endings);
  }

  markStoryletDone(id: string): void {
    if (this.state.completedStorylets.includes(id)) return;
    this.update({
      completedStorylets: [...this.state.completedStorylets, id],
    });
  }

  unlockCodexKey(key: string): boolean {
    if (!key || this.state.codexUnlocks.includes(key)) return false;
    this.update({
      codexUnlocks: [...this.state.codexUnlocks, key],
    });
    return true;
  }

  markCodexEntrySeen(entryId: string, stageCount: number): void {
    const prev = this.state.codexSeenStages[entryId] ?? 0;
    if (stageCount <= prev) return;
    this.update({
      codexSeenStages: {
        ...this.state.codexSeenStages,
        [entryId]: stageCount,
      },
    });
  }

  reset(): void {
    if (this.saveTimerId !== null) {
      clearTimeout(this.saveTimerId);
      this.saveTimerId = null;
    }
    this.dirtySave = false;
    platform.clearState(STORAGE_KEY);
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      platform.clearState(legacyKey);
    }
    this.state = createInitialState();
    platform.saveState(STORAGE_KEY, this.state);
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }
}

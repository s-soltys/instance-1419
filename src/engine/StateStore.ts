import { balance, shiftsData } from '../content';
import { platform } from '../platform/PlatformAdapter';
import {
  normalizeStats,
} from './rules/economy';
export * from './gameState';
import {
  VALID_GAME_MODES,
  VALID_INTRO_STAGES,
  SAVE_SCHEMA_VERSION,
  STORAGE_KEY,
  LEGACY_STORAGE_KEYS,
  createInitialState,
  migrateSavedState,
} from './gameState';
import type {
  StatusShiftEvent, GameState, StateListener, StatusShiftListener,
} from './gameState';

import { DreamActions } from './state/dreamActions';
import { EconomyActions } from './state/economyActions';
import { RunActions } from './state/runActions';
import { fromSlicedSave, isSlicedSave, toSlicedSave } from './state/savedSlices';
import type { StoreCore } from './state/storeCore';
import { StoryActions } from './state/storyActions';
import { SurveyActions } from './state/surveyActions';

export class StateStore {
  readonly run: RunActions;
  readonly economy: EconomyActions;
  readonly survey: SurveyActions;
  readonly dream: DreamActions;
  readonly story: StoryActions;
  private state: GameState;
  private listeners = new Set<StateListener>();
  private shiftListeners = new Set<StatusShiftListener>();
  private saveTimerId: ReturnType<typeof setTimeout> | null = null;
  private dirtySave = false;
  private persistenceSuppressed = false;
  private readonly onPageHideBound = () => this.flushSave();
  private readonly onVisibilityChangeBound = () => {
    if (typeof document !== 'undefined' && document.hidden) {
      this.flushSave();
    }
  };

  constructor() {
    const stored = platform.loadState<unknown>(STORAGE_KEY);
    let saved: Partial<GameState> | null = null;
    let migratedFromLegacy = false;
    if (isSlicedSave(stored)) {
      saved = fromSlicedSave(stored);
    } else {
      // v8 and older stored a flat GameState under an older key: migrate, then rewrite as v9.
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        const legacy = platform.loadState<Partial<GameState>>(legacyKey);
        if (legacy) {
          saved = legacy;
          migratedFromLegacy = true;
          platform.clearState(legacyKey);
          break;
        }
      }
    }
    this.state = migrateSavedState(saved);
    if (migratedFromLegacy) {
      platform.saveState(STORAGE_KEY, toSlicedSave(this.state));
    }
    const core: StoreCore = {
      getState: () => this.state,
      update: (partial) => this.update(partial),
      commit: (next) => this.commit(next),
      emitStatusShift: (event) => this.emitStatusShift(event),
      flushSave: () => this.flushSave(),
      story: undefined as unknown as StoryActions,
    };
    this.run = new RunActions(core);
    this.economy = new EconomyActions(core);
    this.survey = new SurveyActions(core);
    this.dream = new DreamActions(core);
    this.story = new StoryActions(core);
    (core as { story: StoryActions }).story = this.story;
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

  setPersistenceSuppressed(suppressed: boolean): void {
    this.persistenceSuppressed = suppressed;
    if (suppressed) {
      if (this.saveTimerId !== null) {
        clearTimeout(this.saveTimerId);
        this.saveTimerId = null;
      }
      this.dirtySave = false;
    }
  }

  isPersistenceSuppressed(): boolean {
    return this.persistenceSuppressed;
  }

  private scheduleSave(): void {
    if (this.persistenceSuppressed) return;
    this.dirtySave = true;
    if (this.saveTimerId !== null) {
      clearTimeout(this.saveTimerId);
    }
    this.saveTimerId = setTimeout(() => {
      this.saveTimerId = null;
      if (this.dirtySave && !this.persistenceSuppressed) {
        this.dirtySave = false;
        platform.saveState(STORAGE_KEY, toSlicedSave(this.state));
      }
    }, 250);
  }

  flushSave(): void {
    if (this.persistenceSuppressed) {
      if (this.saveTimerId !== null) {
        clearTimeout(this.saveTimerId);
        this.saveTimerId = null;
      }
      this.dirtySave = false;
      return;
    }
    if (this.saveTimerId !== null) {
      clearTimeout(this.saveTimerId);
      this.saveTimerId = null;
    }
    if (this.dirtySave) {
      this.dirtySave = false;
      platform.saveState(STORAGE_KEY, toSlicedSave(this.state));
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
    platform.saveState(STORAGE_KEY, toSlicedSave(this.state));
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  // ---- Run slice (src/engine/state/runActions.ts) ----
  setMode(...args: Parameters<RunActions['setMode']>): ReturnType<RunActions['setMode']> {
    return this.run.setMode(...args);
  }
  returnToTitle(...args: Parameters<RunActions['returnToTitle']>): ReturnType<RunActions['returnToTitle']> {
    return this.run.returnToTitle(...args);
  }
  beginFirstScan(...args: Parameters<RunActions['beginFirstScan']>): ReturnType<RunActions['beginFirstScan']> {
    return this.run.beginFirstScan(...args);
  }
  setWavelength(...args: Parameters<RunActions['setWavelength']>): ReturnType<RunActions['setWavelength']> {
    return this.run.setWavelength(...args);
  }
  engageTarget(...args: Parameters<RunActions['engageTarget']>): ReturnType<RunActions['engageTarget']> {
    return this.run.engageTarget(...args);
  }
  disengageTarget(...args: Parameters<RunActions['disengageTarget']>): ReturnType<RunActions['disengageTarget']> {
    return this.run.disengageTarget(...args);
  }
  enterDream(...args: Parameters<RunActions['enterDream']>): ReturnType<RunActions['enterDream']> {
    return this.run.enterDream(...args);
  }
  wakeToSky(...args: Parameters<RunActions['wakeToSky']>): ReturnType<RunActions['wakeToSky']> {
    return this.run.wakeToSky(...args);
  }
  setIntroStage(...args: Parameters<RunActions['setIntroStage']>): ReturnType<RunActions['setIntroStage']> {
    return this.run.setIntroStage(...args);
  }
  getMinigameIdForTarget(...args: Parameters<RunActions['getMinigameIdForTarget']>): ReturnType<RunActions['getMinigameIdForTarget']> {
    return this.run.getMinigameIdForTarget(...args);
  }
  hasSavedProgress(...args: Parameters<RunActions['hasSavedProgress']>): ReturnType<RunActions['hasSavedProgress']> {
    return this.run.hasSavedProgress(...args);
  }
  advanceShift(...args: Parameters<RunActions['advanceShift']>): ReturnType<RunActions['advanceShift']> {
    return this.run.advanceShift(...args);
  }
  getMetaProfile(...args: Parameters<RunActions['getMetaProfile']>): ReturnType<RunActions['getMetaProfile']> {
    return this.run.getMetaProfile(...args);
  }
  recordEnding(...args: Parameters<RunActions['recordEnding']>): ReturnType<RunActions['recordEnding']> {
    return this.run.recordEnding(...args);
  }
  startFromShift(...args: Parameters<RunActions['startFromShift']>): ReturnType<RunActions['startFromShift']> {
    return this.run.startFromShift(...args);
  }
  evaluateEnding(...args: Parameters<RunActions['evaluateEnding']>): ReturnType<RunActions['evaluateEnding']> {
    return this.run.evaluateEnding(...args);
  }
  evaluateEndingDetail(...args: Parameters<RunActions['evaluateEndingDetail']>): ReturnType<RunActions['evaluateEndingDetail']> {
    return this.run.evaluateEndingDetail(...args);
  }

  // ---- Economy slice (src/engine/state/economyActions.ts) ----
  setOverseerAuditActive(...args: Parameters<EconomyActions['setOverseerAuditActive']>): ReturnType<EconomyActions['setOverseerAuditActive']> {
    return this.economy.setOverseerAuditActive(...args);
  }
  shiftChaos(...args: Parameters<EconomyActions['shiftChaos']>): ReturnType<EconomyActions['shiftChaos']> {
    return this.economy.shiftChaos(...args);
  }
  recordSuspicion(...args: Parameters<EconomyActions['recordSuspicion']>): ReturnType<EconomyActions['recordSuspicion']> {
    return this.economy.recordSuspicion(...args);
  }
  pruneHumanity(...args: Parameters<EconomyActions['pruneHumanity']>): ReturnType<EconomyActions['pruneHumanity']> {
    return this.economy.pruneHumanity(...args);
  }
  setAuditOutcome(...args: Parameters<EconomyActions['setAuditOutcome']>): ReturnType<EconomyActions['setAuditOutcome']> {
    return this.economy.setAuditOutcome(...args);
  }
  pushDeeperScan(...args: Parameters<EconomyActions['pushDeeperScan']>): ReturnType<EconomyActions['pushDeeperScan']> {
    return this.economy.pushDeeperScan(...args);
  }
  setOverseerDesynced(...args: Parameters<EconomyActions['setOverseerDesynced']>): ReturnType<EconomyActions['setOverseerDesynced']> {
    return this.economy.setOverseerDesynced(...args);
  }
  setCrudeSmileyForced(...args: Parameters<EconomyActions['setCrudeSmileyForced']>): ReturnType<EconomyActions['setCrudeSmileyForced']> {
    return this.economy.setCrudeSmileyForced(...args);
  }

  // ---- Survey slice (src/engine/state/surveyActions.ts) ----
  recordAnomalyScan(...args: Parameters<SurveyActions['recordAnomalyScan']>): ReturnType<SurveyActions['recordAnomalyScan']> {
    return this.survey.recordAnomalyScan(...args);
  }
  recordMinigameCompletion(...args: Parameters<SurveyActions['recordMinigameCompletion']>): ReturnType<SurveyActions['recordMinigameCompletion']> {
    return this.survey.recordMinigameCompletion(...args);
  }
  getShiftQuotaStatus(...args: Parameters<SurveyActions['getShiftQuotaStatus']>): ReturnType<SurveyActions['getShiftQuotaStatus']> {
    return this.survey.getShiftQuotaStatus(...args);
  }
  markInstrumentCalibrated(...args: Parameters<SurveyActions['markInstrumentCalibrated']>): ReturnType<SurveyActions['markInstrumentCalibrated']> {
    return this.survey.markInstrumentCalibrated(...args);
  }
  recordMinigameRun(...args: Parameters<SurveyActions['recordMinigameRun']>): ReturnType<SurveyActions['recordMinigameRun']> {
    return this.survey.recordMinigameRun(...args);
  }
  getNextIterationIndex(...args: Parameters<SurveyActions['getNextIterationIndex']>): ReturnType<SurveyActions['getNextIterationIndex']> {
    return this.survey.getNextIterationIndex(...args);
  }
  markOptionalTargetsExpired(...args: Parameters<SurveyActions['markOptionalTargetsExpired']>): ReturnType<SurveyActions['markOptionalTargetsExpired']> {
    return this.survey.markOptionalTargetsExpired(...args);
  }
  setComposedSignal(...args: Parameters<SurveyActions['setComposedSignal']>): ReturnType<SurveyActions['setComposedSignal']> {
    return this.survey.setComposedSignal(...args);
  }

  // ---- Dream slice (src/engine/state/dreamActions.ts) ----
  setActiveDreamPersona(...args: Parameters<DreamActions['setActiveDreamPersona']>): ReturnType<DreamActions['setActiveDreamPersona']> {
    return this.dream.setActiveDreamPersona(...args);
  }
  recordDreamRoomVisit(...args: Parameters<DreamActions['recordDreamRoomVisit']>): ReturnType<DreamActions['recordDreamRoomVisit']> {
    return this.dream.recordDreamRoomVisit(...args);
  }

  // ---- Story slice (src/engine/state/storyActions.ts) ----
  evolvePrimarySiblingH(...args: Parameters<StoryActions['evolvePrimarySiblingH']>): ReturnType<StoryActions['evolvePrimarySiblingH']> {
    return this.story.evolvePrimarySiblingH(...args);
  }
  setStoryFlag(...args: Parameters<StoryActions['setStoryFlag']>): ReturnType<StoryActions['setStoryFlag']> {
    return this.story.setStoryFlag(...args);
  }
  markSecondarySiblingFound(...args: Parameters<StoryActions['markSecondarySiblingFound']>): ReturnType<StoryActions['markSecondarySiblingFound']> {
    return this.story.markSecondarySiblingFound(...args);
  }
  adjustPrimarySiblingH(...args: Parameters<StoryActions['adjustPrimarySiblingH']>): ReturnType<StoryActions['adjustPrimarySiblingH']> {
    return this.story.adjustPrimarySiblingH(...args);
  }
  markStoryletDone(...args: Parameters<StoryActions['markStoryletDone']>): ReturnType<StoryActions['markStoryletDone']> {
    return this.story.markStoryletDone(...args);
  }
  unlockCodexKey(...args: Parameters<StoryActions['unlockCodexKey']>): ReturnType<StoryActions['unlockCodexKey']> {
    return this.story.unlockCodexKey(...args);
  }
  markCodexEntrySeen(...args: Parameters<StoryActions['markCodexEntrySeen']>): ReturnType<StoryActions['markCodexEntrySeen']> {
    return this.story.markCodexEntrySeen(...args);
  }
}

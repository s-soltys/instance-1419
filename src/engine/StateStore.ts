import { balance, defaultDreamPersonaId, shiftsData, uiCopy } from '../content';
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
} from './rules/economy';
export * from './gameState';
import {
  normalizeEndingId,
  INTRO_TARGET_1_ID,
  INTRO_TARGET_CALIB2_ID,
  INTRO_TARGET_2_ID,
  INTRO_TARGET_CALIB2_MINIGAME,
  VALID_GAME_MODES,
  VALID_INTRO_STAGES,
  SAVE_SCHEMA_VERSION,
  STORAGE_KEY,
  META_STORAGE_KEY,
  LEGACY_STORAGE_KEYS,
  createInitialState,
  migrateSavedState,
} from './gameState';
import type {
  IntroStage,
  ComposedSignalState, MetaProfile, ShiftQuotaStatus, ProofDossierEntry, StatusShiftEvent, GameState, StateListener, StatusShiftListener,
  GameMode,
  AuditOutcome,
  EndingId,
  MinigameGradeTier,
} from './gameState';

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

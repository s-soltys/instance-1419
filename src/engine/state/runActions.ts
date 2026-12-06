import { balance, shiftsData, uiCopy } from '../../content';
import { platform } from '../../platform/PlatformAdapter';
import {
  applyShiftAdvance,
  evaluateEnding as evaluateEndingRule,
  evaluateEndingDetail as evaluateEndingDetailRule,
} from '../rules/economy';
import {
  INTRO_TARGET_1_ID,
  INTRO_TARGET_CALIB2_ID,
  INTRO_TARGET_2_ID,
  INTRO_TARGET_CALIB2_MINIGAME,
  META_STORAGE_KEY,
  createInitialState,
  normalizeEndingId,
} from '../gameState';
import type { EndingId, GameMode, GameState, IntroStage, MetaProfile, MinigameGradeTier, StatusShiftEvent } from '../gameState';
import type { StoreCore } from './storeCore';

/** Run lifecycle: mode, intro stage, shift advance, endings and meta profile. StateStore exposes these through its facade. */
export class RunActions {
  private readonly core: StoreCore;

  constructor(core: StoreCore) {
    this.core = core;
  }

  private get state(): GameState {
    return this.core.getState();
  }

  private update(partial: Partial<GameState>): void {
    this.core.update(partial);
  }

  private commit(next: GameState): void {
    this.core.commit(next);
  }

  private emitStatusShift(event: StatusShiftEvent): void {
    this.core.emitStatusShift(event);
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


  /** Sink into the dream layer with a clean audit slate. */
  enterDream(): void {
    this.update({ mode: 'dream_2d', overseerAuditActive: false, lastAuditOutcome: 'none' });
  }


  /** Wake from the dream (or an interrupted audit) back to the sky. */
  wakeToSky(): void {
    this.update({ mode: 'waking_3d', overseerAuditActive: false });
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
    const nextSiblingH = this.core.story.evolvePrimarySiblingH(nextShift);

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
    this.core.flushSave();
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
    this.core.flushSave();
  }


  evaluateEnding(): EndingId {
    return evaluateEndingRule(this.state, shiftsData.endings);
  }


  evaluateEndingDetail(): { id: EndingId; variant: 'standard' | 'cold_incomplete' } {
    return evaluateEndingDetailRule(this.state, shiftsData.endings);
  }
}

import { shifts, uiCopy, type ShiftDef } from '../../content';
import {
  INTRO_TARGET_1_ID,
  INTRO_TARGET_CALIB2_ID,
  INTRO_TARGET_2_ID,
  type GameState,
  type IntroStage,
  type StateStore,
} from '../StateStore';

export type { ShiftDef };

export interface MandateStatus {
  shift: number;
  shiftTitle: string;
  requiredDone: number;
  requiredTotal: number;
  mandateMet: boolean;
  canEnterDream: boolean;
  canTransmitCapstone: boolean;
  reason?: string;
}

/** Shift progression rules: which targets are open, the required-target mandate, dream knots. */
export function getShiftDef(shift: number): ShiftDef {
  return shifts.find((s) => s.shift === shift) ?? shifts[0];
}

/** Targets the guided intro shows at a stage, or null once the survey is open. */
function introTargetsAt(stage: IntroStage): string[] | null {
  if (stage === 'prologue' || stage === 'title' || stage === 'scan_target_1') return [INTRO_TARGET_1_ID];
  if (stage === 'scan_target_calib2' || stage === 'mg_1_done') return [INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID];
  if (stage === 'scan_target_2') return [INTRO_TARGET_1_ID, INTRO_TARGET_CALIB2_ID, INTRO_TARGET_2_ID];
  return null;
}

export function getUnlockedAnomalyIds(state: GameState): string[] {
  const intro = introTargetsAt(state.introStage);
  if (intro) return intro;
  const unlocked = new Set<string>();
  for (const sh of shifts) {
    if (sh.shift <= state.shift) {
      for (const id of sh.targetAnomalies) unlocked.add(id);
    }
  }
  for (const id of state.scannedAnomalyIds) unlocked.add(id);
  for (const id of state.decodedMinigameTargets) unlocked.add(id);
  return [...unlocked];
}

export function getIntroVisibleIds(stage: IntroStage, state: GameState): string[] {
  return introTargetsAt(stage) ?? getUnlockedAnomalyIds(state);
}

export function getMandateStatus(store: StateStore, state = store.getState()): MandateStatus {
  const def = getShiftDef(state.shift);
  const quota = store.getShiftQuotaStatus(state.shift);
  const copy = uiCopy.flow.mandate;
  const isCapstoneReady = state.shift >= 6 && quota.mandateMet;
  const needsShift1SleepBrief =
    state.shift === 1 && state.introStage === 'mg_2_done' && !state.storyFlags?.shift1_sleep_explained;
  const isIntroLocked = state.shift === 1 && state.introStage !== 'complete' && state.introStage !== 'mg_2_done';
  const canEnterDream = !isIntroLocked && !needsShift1SleepBrief && quota.mandateMet && state.shift < 6;
  const remaining = quota.requiredIds.length - quota.requiredDone;
  const reason = isIntroLocked
    ? copy.introLocked
    : needsShift1SleepBrief
      ? copy.sleepBriefPending
      : !quota.mandateMet
        ? (remaining === 1 ? copy.decodeMoreOne : copy.decodeMoreMany)
            .replace('{count}', String(remaining))
            .replace('{shift}', String(state.shift))
        : undefined;

  return {
    shift: state.shift,
    shiftTitle: def.title,
    requiredDone: quota.requiredDone,
    requiredTotal: quota.requiredIds.length,
    mandateMet: quota.mandateMet,
    canEnterDream,
    canTransmitCapstone: isCapstoneReady,
    reason,
  };
}

export function resolveDreamKnotForShift(shift: number): string {
  if (shift <= 1) return 'dream_shift1_audit';
  return getShiftDef(shift).narrativeHooks?.dreamKnot ?? 'dream_shift1_audit';
}

export function resolveDreamKnotForPersona(shift: number, personaId: string): string {
  if (personaId === 'phantom_parent' && shift >= 2) return resolveDreamKnotForShift(2);
  if (shift <= 1 || personaId === 'phantom_younger_self' || personaId === 'phantom_spouse') {
    return personaId === 'phantom_younger_self' ? 'dream_shift1_younger_self' : 'dream_shift1_audit';
  }
  return resolveDreamKnotForShift(shift);
}

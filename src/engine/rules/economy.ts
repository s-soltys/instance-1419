/**
 * Pure game-economy rules: pruning, scan payouts, shift advance, endings and stat clamps.
 *
 * Shared by the runtime (`StateStore`) and the 500-run simulator (`scripts/sim-playthroughs.mjs`),
 * so the simulation always exercises the same rules the player gets.
 *
 * Keep this file runnable by Node's built-in TypeScript type stripping: no runtime imports
 * (content arrives as parameters), only `import type`, and only erasable syntax (no enums,
 * namespaces or parameter properties).
 */
import type balanceJson from '../../content/balance.json';
import type shiftsJson from '../../content/shifts.json';

export type BalanceRules = typeof balanceJson;
export type ShiftsData = typeof shiftsJson;
export type ShiftDef = ShiftsData['shifts'][number];
export type EndingRules = ShiftsData['endings'];

export type EndingId = 'ending_whole_incomplete' | 'ending_cold_complete' | 'ending_sweet_spot';
export type EndingVariant = 'standard' | 'cold_incomplete';
export type MinigameGradeTier = 'partial' | 'clean';

/** The numeric axes the economy acts on. */
export interface EconomyStats {
  humanity: number;
  maxHumanity: number;
  chaosDrift: number;
  subjectiveMonthsLeft: number;
  opticalFidelity: number;
  anomalyProgress: number;
  overseerSuspicion: number;
}

export interface ScanPayout {
  anomalyGain: number;
  chaosDelta: number;
  suspicionDelta: number;
}

export const GRADE_RANK: Record<MinigameGradeTier, number> = { partial: 0, clean: 1 };

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Persisted-state clamps (applied on every state commit): integer percentages, the permanent
 * humanity ceiling never above the starting ceiling nor below `pruning.minMaxHumanity`.
 */
export function normalizeStats<T extends Omit<EconomyStats, 'subjectiveMonthsLeft' | 'overseerSuspicion'>>(
  stats: T,
  balance: BalanceRules
): T {
  const maxHumanity = clamp(
    Math.round(stats.maxHumanity),
    balance.pruning.minMaxHumanity,
    balance.startingState.maxHumanity
  );
  return {
    ...stats,
    maxHumanity,
    humanity: clamp(Math.round(stats.humanity), 0, maxHumanity),
    chaosDrift: clamp(Math.round(stats.chaosDrift), 0, 100),
    anomalyProgress: clamp(Math.round(stats.anomalyProgress), 0, 100),
    opticalFidelity: clamp(stats.opticalFidelity, 0.25, 1.0),
  };
}

/**
 * Prune a memory: lowers humanity by `delta` (default `pruning.defaultDelta`) and permanently
 * lowers the ceiling to the new humanity, trading for chaos relief, lifespan and optical fidelity.
 */
export function applyPrune<T extends EconomyStats>(stats: T, balance: BalanceRules, delta?: number): T {
  const p = balance.pruning;
  const step = delta !== undefined && delta > 0 ? delta : p.defaultDelta;
  const nextH = Math.max(p.minHumanity ?? 12, stats.humanity - step);
  const nextMax = Math.max(p.minMaxHumanity, Math.min(stats.maxHumanity, nextH));
  return {
    ...stats,
    humanity: Math.min(nextMax, nextH),
    maxHumanity: nextMax,
    chaosDrift: Math.max(0, stats.chaosDrift - p.chaosRelief),
    subjectiveMonthsLeft: stats.subjectiveMonthsLeft + p.lifespanGainMonths,
    opticalFidelity: Math.min(1.0, stats.opticalFidelity + p.opticalFidelityBonus),
  };
}

/** Push a deeper scan: anomaly progress for chaos and Overseer suspicion. */
export function applyDeeperScan<T extends EconomyStats>(stats: T, balance: BalanceRules): T {
  const p = balance.deeperScanPush;
  return {
    ...stats,
    anomalyProgress: Math.min(100, stats.anomalyProgress + p.anomalyGain),
    chaosDrift: Math.min(100, stats.chaosDrift + p.chaosCost),
    overseerSuspicion: stats.overseerSuspicion + p.suspicionGain,
  };
}

export function payoutForGrade(grade: MinigameGradeTier, balance: BalanceRules): ScanPayout {
  return balance.minigames.payouts[grade];
}

export function isOptionalTarget(targetId: string, shifts: readonly ShiftDef[]): boolean {
  return shifts.some((sh) => ((sh.optionalTargets ?? []) as readonly string[]).includes(targetId));
}

/**
 * Effects of decoding a target's minigame for the first time: grade payout, plus the optional-target
 * risk/bonus and the clarity bonus when optical fidelity is high enough.
 */
export function firstDecodePayout(
  input: { grade: MinigameGradeTier; isOptional: boolean; opticalFidelity: number; baseAnomalyGain?: number },
  balance: BalanceRules
): ScanPayout {
  const mg = balance.minigames;
  const payout = payoutForGrade(input.grade, balance);
  const optionalBonus = input.isOptional ? (mg.optionalAnomalyBonus ?? 3) : 0;
  const clarityBonus =
    input.opticalFidelity >= (mg.clarityProofBonusThreshold ?? 0.68) ? (mg.clarityProofBonusAnomaly ?? 2) : 0;
  return {
    anomalyGain: (input.baseAnomalyGain ?? payout.anomalyGain) + optionalBonus + clarityBonus,
    chaosDelta: payout.chaosDelta + (input.isOptional ? (mg.optionalChaosDelta ?? 6) : 0),
    suspicionDelta: payout.suspicionDelta + (input.isOptional ? (mg.optionalSuspicionDelta ?? 1) : 0),
  };
}

/** Effects of re-decoding a target at a better grade: only the difference is awarded. */
export function upgradeDecodePayout(
  prevGrade: MinigameGradeTier,
  nextGrade: MinigameGradeTier,
  balance: BalanceRules,
  overrides: Partial<ScanPayout> = {}
): ScanPayout {
  const prev = payoutForGrade(prevGrade, balance);
  const next = payoutForGrade(nextGrade, balance);
  return {
    anomalyGain: Math.max(0, (overrides.anomalyGain ?? next.anomalyGain) - prev.anomalyGain),
    chaosDelta: Math.max(0, (overrides.chaosDelta ?? next.chaosDelta) - prev.chaosDelta),
    suspicionDelta: Math.max(0, (overrides.suspicionDelta ?? next.suspicionDelta) - prev.suspicionDelta),
  };
}

/** Apply a scan payout to the stats (anomaly and chaos clamped to 0..100, suspicion floored at 0). */
export function applyScanPayout<T extends EconomyStats>(stats: T, payout: ScanPayout): T {
  return {
    ...stats,
    anomalyProgress: Math.min(100, stats.anomalyProgress + payout.anomalyGain),
    chaosDrift: clamp(stats.chaosDrift + payout.chaosDelta, 0, 100),
    overseerSuspicion: Math.max(0, stats.overseerSuspicion + payout.suspicionDelta),
  };
}

/** Hibernation between shifts: next shift's base chaos minus dream defrag relief, lifespan spent. */
export function applyShiftAdvance<T extends EconomyStats>(
  stats: T,
  currentDef: Pick<ShiftDef, 'monthsPerShift'>,
  nextDef: Pick<ShiftDef, 'baseChaosPerShift'>,
  balance: BalanceRules
): T {
  return {
    ...stats,
    chaosDrift: clamp(stats.chaosDrift + nextDef.baseChaosPerShift - balance.dreamDefrag.chaosRelief, 0, 100),
    subjectiveMonthsLeft: Math.max(0, stats.subjectiveMonthsLeft - currentDef.monthsPerShift),
  };
}

/** The sibling's humanity drifts toward the opposite of the player's posture within the shift's range. */
export function evolveSiblingH(
  primarySiblingH: number,
  humanity: number,
  shiftDef: Pick<ShiftDef, 'siblingDriftRange'> | undefined
): number {
  const [lo, hi] = (shiftDef?.siblingDriftRange as [number, number] | undefined) ?? [40, 76];
  const postureTarget = humanity >= 60 ? lo : humanity < 45 ? hi : Math.round((lo + hi) * 0.5);
  return clamp(Math.round(primarySiblingH * 0.35 + postureTarget * 0.65), 5, 95);
}

export function evaluateEnding(
  stats: Pick<EconomyStats, 'anomalyProgress' | 'humanity'>,
  rules: EndingRules
): EndingId {
  if (stats.anomalyProgress >= rules.completeThresholdAnomaly) {
    return stats.humanity < rules.coldThresholdHumanity ? 'ending_cold_complete' : 'ending_sweet_spot';
  }
  return 'ending_whole_incomplete';
}

export function evaluateEndingDetail(
  stats: Pick<EconomyStats, 'anomalyProgress' | 'humanity'>,
  rules: EndingRules
): { id: EndingId; variant: EndingVariant } {
  const id = evaluateEnding(stats, rules);
  if (id === 'ending_whole_incomplete' && stats.humanity < rules.coldThresholdHumanity) {
    return { id, variant: 'cold_incomplete' };
  }
  return { id, variant: 'standard' };
}

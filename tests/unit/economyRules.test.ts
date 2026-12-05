import { describe, expect, it } from 'vitest';
import balance from '../../src/content/balance.json';
import shiftsData from '../../src/content/shifts.json';
import {
  applyPrune,
  applyShiftAdvance,
  evaluateEndingDetail,
  firstDecodePayout,
  upgradeDecodePayout,
  type EconomyStats,
} from '../../src/engine/rules/economy';
import { StateStore } from '../../src/engine/StateStore';

const base: EconomyStats = {
  humanity: 90,
  maxHumanity: 90,
  chaosDrift: 40,
  subjectiveMonthsLeft: 24,
  opticalFidelity: 0.55,
  anomalyProgress: 0,
  overseerSuspicion: 0,
};

describe('economy rules', () => {
  it('pruning permanently drops the ceiling to the new humanity', () => {
    const next = applyPrune(base, balance);
    expect(next.humanity).toBe(90 - balance.pruning.defaultDelta);
    expect(next.maxHumanity).toBe(next.humanity);
    expect(next.chaosDrift).toBe(40 - balance.pruning.chaosRelief);
  });

  it('optional targets pay a bonus and cost chaos; clarity adds a bonus', () => {
    const req = firstDecodePayout({ grade: 'clean', isOptional: false, opticalFidelity: 0.5 }, balance);
    const opt = firstDecodePayout({ grade: 'clean', isOptional: true, opticalFidelity: 0.9 }, balance);
    expect(opt.anomalyGain - req.anomalyGain).toBe(
      balance.minigames.optionalAnomalyBonus + balance.minigames.clarityProofBonusAnomaly
    );
    expect(opt.chaosDelta - req.chaosDelta).toBe(balance.minigames.optionalChaosDelta);
  });

  it('a grade upgrade only awards the difference', () => {
    const up = upgradeDecodePayout('partial', 'clean', balance);
    expect(up.anomalyGain).toBe(
      balance.minigames.payouts.clean.anomalyGain - balance.minigames.payouts.partial.anomalyGain
    );
  });

  it('shift advance applies next shift chaos minus defrag relief', () => {
    const [s1, s2] = shiftsData.shifts;
    const next = applyShiftAdvance(base, s1, s2, balance);
    expect(next.chaosDrift).toBe(40 + s2.baseChaosPerShift - balance.dreamDefrag.chaosRelief);
    expect(next.subjectiveMonthsLeft).toBe(24 - s1.monthsPerShift);
  });

  it('endings follow the thresholds in shifts.json', () => {
    const e = shiftsData.endings;
    expect(evaluateEndingDetail({ anomalyProgress: e.completeThresholdAnomaly, humanity: 80 }, e).id).toBe(
      'ending_sweet_spot'
    );
    expect(evaluateEndingDetail({ anomalyProgress: e.completeThresholdAnomaly, humanity: 20 }, e).id).toBe(
      'ending_cold_complete'
    );
    expect(evaluateEndingDetail({ anomalyProgress: 0, humanity: 20 }, e)).toEqual({
      id: 'ending_whole_incomplete',
      variant: 'cold_incomplete',
    });
  });

  it('StateStore.pruneHumanity matches the pure rule', () => {
    localStorage.clear();
    const store = new StateStore();
    const before = store.getState();
    const expected = applyPrune(before, balance);
    store.pruneHumanity(0, 'phantom_spouse');
    const after = store.getState();
    expect(after.humanity).toBe(expected.humanity);
    expect(after.maxHumanity).toBe(expected.maxHumanity);
    expect(after.chaosDrift).toBe(Math.round(expected.chaosDrift));
    store.dispose();
  });
});

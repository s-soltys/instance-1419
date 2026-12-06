import { describe, expect, it } from 'vitest';
import { uiCopy } from '../../src/content';
import { buildCommsToastMessage, commsHeaderTitle, resolveChannelMode } from '../../src/engine/flow/commsRules';
import { getIntroVisibleIds, getMandateStatus, getUnlockedAnomalyIds, resolveDreamKnotForPersona } from '../../src/engine/flow/shiftRules';
import { INTRO_TARGET_1_ID, INTRO_TARGET_2_ID, INTRO_TARGET_CALIB2_ID, StateStore } from '../../src/engine/StateStore';

describe('shiftRules', () => {
  it('opens intro targets one stage at a time, then the shift survey', () => {
    const store = new StateStore();
    store.devPatch({ introStage: 'scan_target_1' });
    expect(getUnlockedAnomalyIds(store.getState())).toEqual([INTRO_TARGET_1_ID]);
    store.devPatch({ introStage: 'scan_target_2' });
    expect(getIntroVisibleIds('scan_target_2', store.getState())).toEqual([
      INTRO_TARGET_1_ID,
      INTRO_TARGET_CALIB2_ID,
      INTRO_TARGET_2_ID,
    ]);
    store.devPatch({ introStage: 'complete' });
    expect(getUnlockedAnomalyIds(store.getState()).length).toBeGreaterThan(3);
  });

  it('explains why sleep is locked with copy from ui_copy.json', () => {
    const store = new StateStore();
    store.devPatch({ shift: 1, introStage: 'scan_target_2' });
    expect(getMandateStatus(store).reason).toBe(uiCopy.flow.mandate.introLocked);
    store.devPatch({ introStage: 'mg_2_done' });
    expect(getMandateStatus(store).reason).toBe(uiCopy.flow.mandate.sleepBriefPending);
    store.devPatch({ shift: 2, introStage: 'complete' });
    const status = getMandateStatus(store);
    expect(status.canEnterDream).toBe(false);
    expect(status.reason).toContain(`${status.requiredTotal - status.requiredDone} more required`);
    expect(status.reason).toContain('Shift 2');
  });

  it('picks the Shift 1 dream knot by persona', () => {
    expect(resolveDreamKnotForPersona(1, 'phantom_younger_self')).toBe('dream_shift1_younger_self');
    expect(resolveDreamKnotForPersona(1, 'phantom_spouse')).toBe('dream_shift1_audit');
  });
});

describe('commsRules', () => {
  it('routes 1418 calls to the off-phase channel', () => {
    const snap = { knot: 'sibling_1418_ping', entries: [], choices: [], ended: false } as never;
    expect(resolveChannelMode(snap, null)).toBe('secondary_1418');
    expect(commsHeaderTitle('secondary_1418')).toBe(uiCopy.flow.commsHeader.secondary1418);
    expect(commsHeaderTitle('sibling')).toBe(uiCopy.flow.commsHeader.sibling);
  });

  it('fills the toast template with the target label', () => {
    const spec = { id: 'x', label: 'TEST TARGET' } as never;
    const msg = buildCommsToastMessage({ id: 'some_storylet' } as never, spec);
    expect(msg).toContain('TEST TARGET');
  });
});

import { balance, defaultDreamPersonaId, uiCopy } from '../../content';
import { platform } from '../../platform/PlatformAdapter';
import {
  applyDeeperScan,
  applyPrune,
} from '../rules/economy';
import type { AuditOutcome, GameState, StatusShiftEvent } from '../gameState';
import type { StoreCore } from './storeCore';

/** Humanity / chaos / suspicion economy and the Overseer audit. StateStore exposes these through its facade. */
export class EconomyActions {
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


  private emitStatusShift(event: StatusShiftEvent): void {
    this.core.emitStatusShift(event);
  }


  setOverseerAuditActive(active: boolean): void {
    this.update({ overseerAuditActive: active });
  }


  /** Ink `shift_chaos(delta)`. Clamped to 0..100 on commit. */
  shiftChaos(delta: number): void {
    this.update({ chaosDrift: this.state.chaosDrift + delta });
  }


  /** Ink `record_suspicion(delta)`. */
  recordSuspicion(delta: number): void {
    this.update({ overseerSuspicion: this.state.overseerSuspicion + delta });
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


  setOverseerDesynced(flag: boolean): void {
    this.update({ overseerDesynced: Boolean(flag) });
  }


  setCrudeSmileyForced(flag: boolean): void {
    this.update({ crudeSmileyForced: Boolean(flag) });
  }
}

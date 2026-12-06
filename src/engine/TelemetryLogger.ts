import { shiftsData } from '../content';
import { platform } from '../platform/PlatformAdapter';
import type { GameMode, GameState } from './StateStore';

const REQUIRED_TARGET_IDS = new Set(shiftsData.shifts.flatMap((sh) => sh.requiredTargets ?? []));
const OPTIONAL_TARGET_IDS = new Set(shiftsData.shifts.flatMap((sh) => sh.optionalTargets ?? []));

export type TelemetryEventType =
  | 'session_start'
  | 'mode_change'
  | 'anomaly_scan'
  | 'minigame_complete'
  | 'dialogue_choice'
  | 'prune'
  | 'petition'
  | 'shift_advance'
  | 'instrument_hint';

export interface TelemetryEvent {
  tSec: number;
  type: TelemetryEventType;
  humanity: number;
  maxHumanity: number;
  chaosDrift: number;
  anomalyProgress: number;
  data?: Record<string, string | number | boolean>;
}

const MAX_EVENTS = 500;

/**
 * Lightweight playtest analytics ring-buffer for pacing calibration and QA inspection.
 */
export class TelemetryLogger {
  private readonly startedAtMs = performance.now();
  private readonly startedIso = new Date().toISOString();
  private readonly events: TelemetryEvent[] = [];
  private lastMode: GameMode | null = null;
  private lastShift: number;
  private shiftStartedAtMs: number;
  private readonly shiftDurationsSec: Record<string, number> = {};
  private minHumanity: number;
  private maxHumanity: number;

  constructor(initialState: GameState) {
    this.lastMode = initialState.mode;
    this.lastShift = initialState.shift;
    this.shiftStartedAtMs = this.startedAtMs;
    this.minHumanity = initialState.humanity;
    this.maxHumanity = initialState.humanity;
    this.record('session_start', initialState, { mode: initialState.mode, shift: initialState.shift });
  }

  private flushShiftDuration(shiftNum: number, nowMs: number): void {
    const deltaSec = Math.max(0, (nowMs - this.shiftStartedAtMs) / 1000);
    const key = String(shiftNum);
    this.shiftDurationsSec[key] = Number(((this.shiftDurationsSec[key] ?? 0) + deltaSec).toFixed(2));
  }

  private trackHumanity(humanity: number): void {
    this.minHumanity = Math.min(this.minHumanity, humanity);
    this.maxHumanity = Math.max(this.maxHumanity, humanity);
  }

  record(
    type: TelemetryEventType,
    state: GameState,
    data?: Record<string, string | number | boolean>
  ): void {
    const nowMs = performance.now();
    this.trackHumanity(state.humanity);

    if (type === 'shift_advance') {
      const fromShift = typeof data?.fromShift === 'number' ? data.fromShift : this.lastShift;
      this.flushShiftDuration(fromShift, nowMs);
      this.lastShift = typeof data?.toShift === 'number' ? data.toShift : state.shift;
      this.shiftStartedAtMs = nowMs;
    }

    if (this.events.length >= MAX_EVENTS) {
      this.events.shift();
    }
    this.events.push({
      tSec: Number(((nowMs - this.startedAtMs) / 1000).toFixed(2)),
      type,
      humanity: state.humanity,
      maxHumanity: state.maxHumanity,
      chaosDrift: state.chaosDrift,
      anomalyProgress: state.anomalyProgress,
      data,
    });
  }

  observeMode(state: GameState): void {
    this.trackHumanity(state.humanity);
    if (state.shift !== this.lastShift) {
      const prevShift = this.lastShift;
      this.record('shift_advance', state, { fromShift: prevShift, toShift: state.shift });
    }
    if (state.mode !== this.lastMode) {
      this.lastMode = state.mode;
      this.record('mode_change', state, { mode: state.mode, targetId: state.activeTargetId ?? '' });
    }
  }

  getEvents(): TelemetryEvent[] {
    return [...this.events];
  }

  exportSummary(state: GameState): Record<string, unknown> {
    const nowMs = performance.now();
    const minigameCompletes = this.events.filter((e) => e.type === 'minigame_complete');
    const dialogueChoiceCount = this.events.filter((e) => e.type === 'dialogue_choice').length;

    const shiftDurationsSec: Record<string, number> = { ...this.shiftDurationsSec };
    const activeShiftKey = String(state.shift);
    const activeShiftElapsed = Math.max(0, (nowMs - this.shiftStartedAtMs) / 1000);
    shiftDurationsSec[activeShiftKey] = Number(
      ((shiftDurationsSec[activeShiftKey] ?? 0) + activeShiftElapsed).toFixed(2)
    );

    const decodedSet = new Set(state.decodedMinigameTargets);
    let requiredScansCount = 0;
    let optionalScansCount = 0;
    for (const targetId of decodedSet) {
      if (REQUIRED_TARGET_IDS.has(targetId)) requiredScansCount++;
      else if (OPTIONAL_TARGET_IDS.has(targetId)) optionalScansCount++;
    }

    const humanityTrajectory = {
      min: Math.min(this.minHumanity, state.humanity),
      max: Math.max(this.maxHumanity, state.humanity),
      final: state.humanity,
    };

    return {
      schemaVersion: 2,
      startedAt: this.startedIso,
      exportedAt: new Date().toISOString(),
      elapsedSec: Number(((nowMs - this.startedAtMs) / 1000).toFixed(2)),
      eventCount: this.events.length,
      minigamesCompletedCount: minigameCompletes.length,
      endingId: state.endingId ?? null,
      shiftDurationsSec,
      requiredScansCount,
      optionalScansCount,
      prunedCount: state.prunedPersonas.length,
      dialogueChoiceCount,
      humanityTrajectory,
      finalStateSnapshot: {
        shift: state.shift,
        mode: state.mode,
        humanity: state.humanity,
        maxHumanity: state.maxHumanity,
        chaosDrift: state.chaosDrift,
        opticalFidelity: Number(state.opticalFidelity.toFixed(2)),
        anomalyProgress: state.anomalyProgress,
        scannedCount: state.scannedAnomalyIds.length,
        decodedCount: state.decodedMinigameTargets.length,
        prunedPersonas: state.prunedPersonas,
      },
      events: this.events,
    };
  }

  downloadSummary(state: GameState): void {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    platform.exportJsonFile(`instance-1419-telemetry-${stamp}.json`, this.exportSummary(state));
  }
}

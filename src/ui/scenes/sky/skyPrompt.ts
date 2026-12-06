import { uiCopy } from '../../../content';
import type { OpticsTelemetry } from '../../../engine/OpticsScene';
import type { GameState } from '../../../engine/StateStore';
import { getScaleLabel } from '../shared/scaleGlyphs';

export interface SkyPromptInput {
  telemetry: Pick<OpticsTelemetry, 'focusedAnomaly' | 'fovDeg' | 'wavelengthMatch' | 'lockProgress'>;
  state: Pick<GameState, 'introStage' | 'scannedAnomalyIds' | 'decodedMinigameTargets' | 'storyFlags'>;
  /** Minigame chosen for the focused target and its instrument code (OPT when unknown). */
  instrument: { minigameId: string; code: string } | null;
  /** The focused target was just exited; its locked brief stays down until the player refocuses. */
  suppressedTargetId: string | null;
  idleDragHintShown: boolean;
}

export interface SkyPrompt {
  /** Reticle caption. */
  text: string;
  /** Semantic key: the caption only plays its morph animation when this changes. */
  key: string;
  /** Locked-brief content for a scanned, not yet decoded target (shown unless suppressed). */
  brief: { meta: string; minigameId: string } | null;
  /** The focused target is the one just exited: keep its brief down until the player refocuses. */
  suppressed: boolean;
  isCompletedTarget: boolean;
  /** Focused target is scanned, not decoded and not suppressed: auto-dive may start. */
  readyTargetId: string | null;
  /** The inspect button label for a scanned, not yet decoded target. */
  inspectLabel: string | null;
}

/** What the reticle says and offers for the current telemetry frame. Pure, so it is unit-tested. */
export function resolveSkyPrompt(input: SkyPromptInput): SkyPrompt {
  const { telemetry: t, state } = input;
  const spec = t.focusedAnomaly;
  if (spec) {
    const scanned = state.scannedAnomalyIds.includes(spec.id);
    const decoded = state.decodedMinigameTargets.includes(spec.id);
    const code = input.instrument?.code ?? 'OPT';
    const verb = spec.actionVerb ?? 'CALIBRATE';
    const base = { isCompletedTarget: decoded, brief: null, suppressed: false, readyTargetId: null };
    const inspectLabel = scanned && !decoded ? `${verb} · ${code} [SPACE] ▸` : null;
    if (decoded) {
      return { ...base, text: `${spec.label} · COMPLETED`, key: `decoded:${spec.id}`, inspectLabel };
    }
    if (scanned) {
      const scaleLabel = getScaleLabel(spec.scaleClass);
      const distLabel = spec.distanceLabel ?? spec.bandName;
      const suppressed = spec.id === input.suppressedTargetId;
      return {
        isCompletedTarget: false,
        text: suppressed ? `${spec.label} · LOCKED · [SPACE]` : `${spec.label} · LOCKED`,
        key: suppressed ? `ready_suppressed:${spec.id}` : `ready:${spec.id}`,
        brief: { meta: `${scaleLabel} · ${distLabel} · ${code}`, minigameId: input.instrument?.minigameId ?? '' },
        suppressed,
        readyTargetId: suppressed ? null : spec.id,
        inspectLabel,
      };
    }
    if (t.fovDeg > spec.recommendedFovMax + 10) {
      const cue = state.introStage === 'scan_target_1' ? uiCopy.sky.zoomCue.toUpperCase() : 'ZOOM CLOSER';
      return { ...base, text: `${spec.label} · ${cue}`, key: `zoom:${spec.id}`, inspectLabel };
    }
    if (t.wavelengthMatch < 0.48) {
      return { ...base, text: `${spec.label} · TUNE SPECTRUM TO ${spec.bandName}`, key: `tune:${spec.id}`, inspectLabel };
    }
    // Constant semantic key while locking: the caption does not re-animate on every 1% tick.
    return {
      ...base,
      text: `${spec.label} · LOCKING ${Math.round(t.lockProgress * 100)}%`,
      key: `locking:${spec.id}`,
      inspectLabel,
    };
  }

  const idle = (text: string, key: string): SkyPrompt => ({
    text,
    key,
    brief: null,
    suppressed: false,
    isCompletedTarget: false,
    readyTargetId: null,
    inspectLabel: null,
  });
  switch (state.introStage) {
    case 'scan_target_1':
      return input.idleDragHintShown ? idle(uiCopy.sky.idleDragCue.toUpperCase(), 'idle_drag_cue') : idle('', 'idle_quiet');
    case 'scan_target_calib2':
      return idle('FOLLOW BEACON TO M57 SPECTRAL SHELL · CALIBRATE SPECTRUM', 'idle_calib2');
    case 'scan_target_2':
      return idle(`${uiCopy.sky.irCue.toUpperCase()} · CLUSTER J1419-A`, 'idle_t2');
    case 'mg_2_done':
      if (!state.storyFlags?.shift1_sleep_explained) return idle('OTHER ME CALLING · OPEN RELAY', 'idle_m2_call2');
      if (!state.decodedMinigameTargets.includes('carina_rift_nebula')) {
        return idle('SWEEP CARINA RIFT NURSERY · OR SLEEP WHEN READY', 'idle_m2_carina');
      }
      return idle('READY FOR SLEEP · ENTER DREAM', 'idle_m2_sleep');
    case 'complete':
      return idle('DRAG TO LOOK AROUND · SWEEP LIGHT SPECTRUM BELOW', 'idle_open');
    default:
      return idle('', 'idle_quiet');
  }
}

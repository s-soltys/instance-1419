import { pacing } from '../../content';
import { FlowDirector } from '../../engine/flow/FlowDirector';
import type { FlowCondition } from '../../engine/flow/flowTypes';
import { MAIN_FLOW } from '../../engine/flow/mainFlow';
import type { AnomalySpec } from '../../engine/OpticsScene';
import type { IntroStage } from '../../engine/StateStore';
import type { ShellParts } from '../shell/composeShell';
import { FlowCueRunner } from './FlowCueRunner';

/** A decoded target's psyche echo over the sky, if it has one. */
export function showPsycheEcho(p: ShellParts, spec: AnomalySpec): void {
  const echo = spec.postScanEcho;
  if (!echo?.psycheLine) return;
  p.sky.whisper.show(echo.psycheVoice, echo.psycheLine, pacing.postScan.psycheWhisperDurationMs);
}

/** The run's story flow (decision D1) and the UI side that carries out its cues. */
export function createFlow(p: ShellParts): FlowDirector {
  const check = (cond: FlowCondition | undefined) => flow.check(cond);
  const cues = new FlowCueRunner({
    check,
    specById: (id) => p.r.optics.getAnomalySpecs().find((spec) => spec.id === id) ?? null,
    sky: {
      setDetent: (targetId) => p.r.optics.setMagneticDetentTarget(targetId),
      scheduleWhisper: (delayMs, fn) => p.sky.whisper.schedule(delayMs, fn),
      showGuidance: (voiceId, text) => p.sky.whisper.show(voiceId, text, null),
      showLine: (voiceId, text, autoHideMs) => p.sky.whisper.show(voiceId, text, autoHideMs),
      showPsycheEcho: (spec) => showPsycheEcho(p, spec),
      setVernierNudge: (on) => p.sky.setVernierNudge(on),
    },
    comms: {
      scheduleProactive: (delayMs, fn) => p.comms.scheduleProactive(delayMs, fn),
      showToast: (text) => p.comms.showProactiveCommsToast(text),
      queueSecondCall: () => {
        p.comms.pendingShift1SecondCall = true;
      },
      triggerProactiveFor: (spec) => {
        p.comms.maybeTriggerProactiveComms(spec);
      },
    },
    story: {
      markStoryletDone: (id) => p.store.markStoryletDone(id),
      setFlag: (flag) => p.store.setStoryFlag(flag, true),
    },
    after: (key, delayMs, fn) => p.timers.after(`shell:${key}`, delayMs, fn),
  });
  const flow: FlowDirector = new FlowDirector([MAIN_FLOW], {
    getState: () => p.store.getState(),
    setStage: (stage) => p.store.setIntroStage(stage as IntroStage),
    markDone: (flag) => p.store.setStoryFlag(flag, true),
    emit: (cue, event) => cues.run(cue, event),
    isInstrumentActive: () =>
      p.minigameHost.isActive() || p.instrument.isDiving || p.instrument.activeTargetId !== null,
  });
  return flow;
}

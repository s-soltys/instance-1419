import type { ShellHooks, ShellParts } from './composeShell';
import type { StageSync } from './StageSync';

/** Restart the run from the prologue: close every surface, clear timers, reset the store. */
export function resetRun(
p: ShellParts,
stage: StageSync,
hooks: Pick<ShellHooks, 'clearTimers' | 'renderBearingIndex'>,
refreshHud: () => void
): void {
  hooks.clearTimers();
  p.audio.updateProbeSignal(0, 0, 0);
  p.voice.stop();
  p.instrument.resetRun();
  p.codexView.close();
  p.comms.closeSiblingComms();
  p.comms.hideCommsToast();
  p.dreamCtl.hideOverseerPanel();
  p.dreamWorld.setActive(false);
  p.dreamCtl.setDreamSubmode('dialogue');
  p.dreamCtl.lastDreamCloudConfigSig = '';
  p.wakeupCanvas.setActive(false);
  p.r.dream.setHumanityOscillation?.(null);
  p.r.dream.setDrowsyPeek?.(false);
  p.r.dream.setWakeProgress?.(1.0);
  p.signalComposerView.close();
  p.endgameCinema.hide();
  p.endingView.hide();
  p.root.querySelector('#future-panel')?.classList.add('hidden');
  p.root.querySelector('#minigame-layer')?.classList.add('hidden');
  p.sky.resetRun();
  p.comms.reset();
  p.dreamCtl.activeDreamSnapshot = null;
  p.dreamCtl.activeOverseerSnapshot = null;
  p.dreamCtl.pendingOverseerInterruptKnot = null;
  p.dreamCtl.isWakingFromDream = false;
  stage.resetRun();
  p.prologue.resumeModeAfterTitle = 'waking_3d';
  p.r.optics.setDecodedTargetIds?.(new Set());
  stage.setDevAnomalyOverride(null);
  p.store.reset();
  refreshHud();
  hooks.renderBearingIndex();
  p.prologue.enterPrologueBreath();
}

import { getMandateStatus, getUnlockedAnomalyIds } from '../../engine/flow/shiftRules';
import type { Intent } from '../input';
import { activateFocusedChoice, moveChoiceFocus, selectChoiceAt } from '../views/DialogueFeedView';
import type { ShellParts } from './composeShell';

/** The game's answer to each player intent (decision D4), whatever device or script sent it. */
export class IntentRouter {
  constructor(
    private readonly p: ShellParts,
    private readonly resetRun: () => void
  ) {}

  /** The game's response to every player intent (buttons, keyboard, dev console, Playwright). */
  handle(intent: Intent): boolean {
    switch (intent.type) {
      case 'prologue.advance':
        this.p.prologue.advancePrologue();
        return true;
      case 'prologue.choose':
        this.p.prologue.choosePrologueOption(intent.index);
        return true;
      case 'title.primary':
        this.p.prologue.handleTitlePrimaryAction();
        return true;
      case 'run.new':
        this.resetRun();
        return true;
      case 'run.startFromShift':
        this.p.audio.playCue('boot_click');
        this.p.endingView.hide();
        this.p.endgameCinema.hide();
        this.p.signalComposerView.close();
        this.p.store.startFromShift(intent.shift);
        this.p.prologue.enterTitleOverlay(true);
        this.p.prologue.handleTitlePrimaryAction();
        return true;
      case 'settings.open':
        this.p.audio.playCue('choice');
        this.p.settingsView.open();
        return true;
      case 'settings.toggle':
        this.p.audio.playCue('choice');
        this.p.codexView.close();
        this.p.settingsView.toggle();
        return true;
      case 'sky.zoom':
        if (intent.direction === 'in') {
          this.p.audio.playCue('zoom_in');
          this.p.r.optics.zoomBy(0.72);
        } else {
          this.p.audio.playCue('zoom_out');
          this.p.r.optics.zoomBy(1.38);
        }
        return true;
      case 'sky.inspectFocused':
        if (!this.p.sky.focusedSpec) return false;
        this.p.instrument.enter(this.p.sky.focusedSpec.id);
        return true;
      case 'sky.holdAutoDive':
        this.p.audio.playCue('tick');
        this.p.sky.cancelAutoDive(true);
        return true;
      case 'sky.focusTarget':
        this.focusTarget(intent.targetId);
        return true;
      case 'instrument.closeGuide':
        return this.p.instrument.dismissBrief({ includeDiving: false, requireActive: false });
      case 'instrument.dismissBrief':
        return this.p.instrument.dismissBrief({ includeDiving: true, requireActive: true });
      case 'codex.toggle':
        this.p.audio.playCue('choice');
        this.p.settingsView.close();
        this.p.comms.closeSiblingComms();
        this.p.codexView.toggle();
        return true;
      case 'codex.openArchiveHint':
        this.p.audio.playCue('choice');
        this.p.settingsView.close();
        this.p.comms.closeSiblingComms();
        this.p.codexView.open('world', 'inst_prior_copies');
        return true;
      case 'comms.open':
        this.p.audio.playCue('comms_ping');
        this.p.codexView.close();
        this.p.comms.openSiblingComms();
        return true;
      case 'comms.close':
        this.p.audio.playCue('tick');
        this.p.comms.closeSiblingComms();
        return true;
      case 'toast.open':
        this.p.audio.playCue('comms_ping');
        this.p.codexView.close();
        this.p.settingsView.close();
        if (this.p.store.getState().mode !== 'waking_3d') {
          this.p.r.optics.setAmbientDrift(false);
          this.p.store.setMode('waking_3d');
        }
        this.p.comms.openSiblingComms();
        return true;
      case 'toast.dismiss':
        this.p.audio.playCue('tick');
        this.p.comms.hideCommsToast();
        return true;
      case 'future.close':
        this.p.voice.stop();
        this.p.root.querySelector('#future-panel')?.classList.add('hidden');
        return true;
      case 'dream.enter':
        this.requestEnterDream();
        return true;
      case 'feedback.capture':
        if (!this.p.settingsStore.getSettings().feedbackMode) {
          this.p.settingsStore.patch({ feedbackMode: true });
        }
        void this.p.ensureFeedbackOverlay().then((o) => o.openCapture('capture'));
        return true;
      case 'back':
        return this.handleBack();
      case 'advance':
        return this.handleAdvance();
      case 'confirm':
        return this.handleAdvance() || activateFocusedChoice(this.activeChoicesEl());
      case 'choice.select':
        return selectChoiceAt(this.activeChoicesEl(), intent.index);
      case 'choice.move':
        return moveChoiceFocus(this.activeChoicesEl(), intent.delta);
      case 'dialogue.skipRead':
        if (this.p.settingsView.isOpen() || this.p.codexView.isOpen()) return false;
        return this.p.dialogueFeed.skipReadLines();
      default: {
        const unhandled: never = intent;
        console.warn('[intents] unhandled intent', unhandled);
        return false;
      }
    }
  }

  private requestEnterDream(): void {
    const st = this.p.store.getState();
    const mandate = getMandateStatus(this.p.store, st);
    if (mandate.canTransmitCapstone) {
      this.p.audio.playCue('choice');
      this.p.codexView.close();
      void this.p.endgameCinema.preload();
      this.p.signalComposerView.open();
      return;
    }
    if (!mandate.canEnterDream && (st.introStage === 'complete' || st.introStage === 'mg_2_done')) {
      this.p.audio.playCue('tick');
      this.p.statusShift.show({
        tone: 'discovery',
        title: `Shift ${st.shift} Mandate Pending`,
        detail: mandate.reason ?? 'Complete the required sky calibrations before entering hibernation.',
        prevValue: mandate.requiredDone,
        nextValue: mandate.requiredTotal,
      });
      return;
    }
    this.p.codexView.close();
    this.p.dreamCtl.enterDreamCloudSequence();
  }

  /** Esc / gamepad B: close the top-most panel; on the title screen, open Settings. */
  private handleBack(): boolean {
    if (this.p.signalComposerView.isOpen()) {
      this.p.audio.playCue('tick');
      this.p.signalComposerView.close();
      return true;
    }
    if (this.p.settingsView.isOpen()) {
      this.p.audio.playCue('tick');
      this.p.settingsView.close();
      return true;
    }
    if (this.p.codexView.isOpen()) {
      this.p.audio.playCue('tick');
      this.p.codexView.close();
      return true;
    }
    this.p.statusShift.dismiss();
    this.p.root.querySelector('#future-panel')?.classList.add('hidden');
    const commsPanel = this.p.root.querySelector('#comms-panel');
    if (commsPanel && !commsPanel.classList.contains('hidden')) {
      this.p.comms.closeSiblingComms();
      return true;
    }
    // Quiet Esc shortcut for Settings on Title screen
    const st = this.p.store.getState();
    if (st.mode === 'boot' && st.introStage === 'title') {
      this.p.audio.playCue('choice');
      this.p.settingsView.open();
    }
    return true;
  }

  private isPanelOpen(selector: string): boolean {
    return !this.p.root.querySelector(selector)?.classList.contains('hidden');
  }

  /** Space / Enter: finish a revealing dialogue line, else inspect the focused, scanned target. */
  private handleAdvance(): boolean {
    if (this.p.settingsView.isOpen() || this.p.codexView.isOpen()) return false;
    const overseerOpen = this.isPanelOpen('#overseer-panel');
    const commsOpen = this.isPanelOpen('#comms-panel');
    const stateNow = this.p.store.getState();
    const focused = this.p.sky.focusedSpec;
    if ((overseerOpen || commsOpen || stateNow.mode === 'dream_2d') && this.p.dialogueFeed.isRevealing()) {
      this.p.dialogueFeed.advanceReveal();
      return true;
    }
    if (
      stateNow.mode === 'waking_3d' &&
      this.p.instrument.activeTargetId === null &&
      !this.p.instrument.isDiving &&
      !overseerOpen &&
      !commsOpen &&
      focused &&
      stateNow.scannedAnomalyIds.includes(focused.id) &&
      !stateNow.decodedMinigameTargets.includes(focused.id)
    ) {
      this.p.instrument.enter(focused.id);
      return true;
    }
    return false;
  }

  /** The dialogue-choice list that keyboard / gamepad navigation drives right now, if any. */
  private activeChoicesEl(): HTMLElement | null {
    if (this.p.settingsView.isOpen() || this.p.codexView.isOpen()) return null;
    const overseerOpen = this.isPanelOpen('#overseer-panel');
    if (overseerOpen) return this.p.root.querySelector<HTMLElement>('#overseer-choices');
    if (this.isPanelOpen('#comms-panel')) return this.p.root.querySelector<HTMLElement>('#comms-choices');
    if (this.p.store.getState().mode === 'dream_2d') return this.p.root.querySelector<HTMLElement>('#dream-choices');
    return null;
  }

  /** A [[target:...]] link in dialogue or a whisper: close comms and slew the sky to it. */
  focusTarget(targetId: string): void {
    this.p.audio.playCue('slew');
    const commsOpen = !this.p.root.querySelector('#comms-panel')?.classList.contains('hidden');
    if (commsOpen) {
      if (
        this.p.comms.activeCommsSnapshot?.knot === this.p.comms.getShift1SecondCallKnot() &&
        targetId === 'carina_rift_nebula' &&
        !this.p.store.getState().storyFlags?.shift1_sleep_explained
      ) {
        this.p.store.setStoryFlag('shift1_sleep_explained', true);
      }
      this.p.comms.closeSiblingComms();
    }
    if (this.p.instrument.activeTargetId !== null || this.p.minigameHost.isActive() || this.p.instrument.isDiving) {
      return;
    }
    const state = this.p.store.getState();
    if (state.mode !== 'waking_3d') {
      this.p.r.optics.setAmbientDrift(false);
      this.p.store.setMode('waking_3d');
    }
    if (getUnlockedAnomalyIds(state).includes(targetId)) {
      this.p.r.optics.slewToAnomaly(targetId);
    }
  }
}

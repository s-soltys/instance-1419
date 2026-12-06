import type { TimerScope } from '../../engine/time/Sequencer';
import { pacing, uiCopy } from '../../content';
import type { DialogueRunner, DialogueSnapshot } from '../../engine/DialogueRunner';
import type { AnomalySpec } from '../../engine/OpticsScene';
import type { StateStore } from '../../engine/StateStore';
import type { StoryletScheduler, StoryletSpec } from '../../engine/StoryletScheduler';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import { isColdBand, isWarmBand } from '../../engine/warmthBand';
import { CommsDirector } from '../directors/CommsDirector';
import type { FlowDispatchResult } from '../../engine/flow/FlowDirector';
import type { FlowEvent } from '../../engine/flow/flowTypes';
import type { ShiftDirector } from '../directors/ShiftDirector';
import { renderSpeakerAvatar } from '../SpeakerAvatar';
import type { DialogueFeedView } from '../views/DialogueFeedView';
import type { MinigameHostView } from '../views/MinigameHostView';
import { snapshotRequestsDream } from './dialogueHelpers';

export interface CommsControllerDeps {
  root: HTMLElement;
  store: StateStore;
  audio: AudioEngine;
  voice: VoiceEngine;
  scheduler: StoryletScheduler;
  dialogueFeed: DialogueFeedView;
  commsDialogue: DialogueRunner;
  futureDialogue: DialogueRunner;
  shiftDirector: ShiftDirector;
  minigameHost: MinigameHostView;
  /** The relay's timer scope on the game sequencer. */
  timers: TimerScope;
}

/** What the comms relay needs from the rest of the UI. */
export interface CommsControllerHost {
  /** True while a target's instrument is engaged or being dived into. */
  hasActiveTarget(): boolean;
  hideSkyPsycheWhisper(): void;
  hideInstrumentBrief(): void;
  enterDreamCloudSequence(): void;
  /** The intro's first sibling call closed: nudge the player toward the IR end of the vernier. */
  /** Hand a story event to the flow; it decides whether the run moves on. */
  dispatchFlow(event: FlowEvent): FlowDispatchResult;
}

/**
 * The sibling relay (comms panel, proactive comms toast and its timers) and the future-humanity
 * echo panel. Owns the relay's dialogue state; the rest of the UI talks to it through these methods.
 */
export class CommsController {
  activeCommsSnapshot: DialogueSnapshot | null = null;
  pendingCommsStorylet: StoryletSpec | null = null;
  pendingShift1SecondCall = false;
  proactiveCommsSent = false;

  private readonly root: HTMLElement;
  private readonly store: StateStore;
  private readonly audio: AudioEngine;
  private readonly voice: VoiceEngine;
  private readonly scheduler: StoryletScheduler;
  private readonly dialogueFeed: DialogueFeedView;
  readonly commsDialogue: DialogueRunner;
  private readonly futureDialogue: DialogueRunner;
  private readonly shiftDirector: ShiftDirector;
  private readonly minigameHost: MinigameHostView;
  private readonly timers: TimerScope;
  private readonly commsDirector = new CommsDirector();

  constructor(
    deps: CommsControllerDeps,
    private readonly host: CommsControllerHost
  ) {
    this.root = deps.root;
    this.store = deps.store;
    this.audio = deps.audio;
    this.voice = deps.voice;
    this.scheduler = deps.scheduler;
    this.dialogueFeed = deps.dialogueFeed;
    this.commsDialogue = deps.commsDialogue;
    this.futureDialogue = deps.futureDialogue;
    this.shiftDirector = deps.shiftDirector;
    this.minigameHost = deps.minigameHost;
    this.timers = deps.timers;
  }

  isOpen(): boolean {
    const panel = this.root.querySelector('#comms-panel');
    return Boolean(panel && !panel.classList.contains('hidden'));
  }

  /** Cancels any pending proactive toast. */
  cancelProactiveTimer(): void {
    this.timers.cancel('proactive');
  }

  /** Runs `fn` after `delayMs` in the proactive-toast slot, replacing anything already queued there. */
  scheduleProactive(delayMs: number, fn: () => void): void {
    this.timers.after('proactive', delayMs, fn);
  }

  /** Clears relay state for a new run. */
  reset(): void {
    this.activeCommsSnapshot = null;
    this.pendingCommsStorylet = null;
    this.pendingShift1SecondCall = false;
    this.proactiveCommsSent = false;
  }

  /** Only reachable from the Director Overlay (`devBridge.openFutureEchoWithWarmth`) until wired into the main flow. */
  openFutureHumanityEcho(): void {
    const panel = this.root.querySelector<HTMLElement>('#future-panel')!;
    const scroll = this.root.querySelector<HTMLElement>('#future-scroll')!;

    const snap = this.futureDialogue.startKnot('future_humanity_echo');
    this.dialogueFeed.renderEntriesOnly(scroll, snap.entries, { animateFromIndex: 0, deferScroll: true });
    panel.classList.remove('hidden');
    this.dialogueFeed.scrollToLatest(scroll, { instant: true });
    this.dialogueFeed.speakEntries(snap.lastAddedEntries);
  }

  scheduleProactiveComms(): void {
    // Suppress blind 6.2s comms timer during the scripted intro
    if (this.store.getState().introStage !== 'complete') return;
    if (this.proactiveCommsSent || this.timers.isPending('proactive')) return;
    this.timers.after('proactive', pacing.postScan.shiftWakeCommsDelayMs, () => {
      const st = this.store.getState();
      if (st.mode !== 'waking_3d' || st.introStage !== 'complete') return;
      if (this.host.hasActiveTarget() || this.minigameHost.isActive()) return;
      const panelOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
      const overseerOpen = !this.root.querySelector('#overseer-panel')?.classList.contains('hidden');
      if (!panelOpen && !overseerOpen && !this.proactiveCommsSent) {
        this.proactiveCommsSent = true;
        this.showProactiveCommsToast();
      }
    });
  }

  maybeTriggerProactiveComms(spec?: AnomalySpec): boolean {
    const state = this.store.getState();
    if (state.introStage !== 'complete' && state.introStage !== 'mg_2_done') return false;
    const explicitUnlockId = spec?.postScanEcho?.unlocksStoryletId;
    const storylet =
      (explicitUnlockId && !state.completedStorylets.includes(explicitUnlockId)
        ? this.scheduler.getById?.(explicitUnlockId) ?? this.scheduler.pickAvailable(state, 'waking_3d')
        : this.scheduler.pickAvailable(state, 'waking_3d')) ?? null;
    if (!storylet) return false;
    this.pendingCommsStorylet = storylet;
    this.proactiveCommsSent = true;
    const msg = this.commsDirector.buildToastMessage(storylet, spec);
    this.showProactiveCommsToast(msg);
    return true;
  }

  showProactiveCommsToast(customText?: string): void {
    const panelOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
    if (panelOpen || this.minigameHost.isActive() || this.host.hasActiveTarget()) return;

    const s = this.store.getState();
    const preview =
      customText ??
      (isWarmBand(s.humanity) && isWarmBand(s.primarySiblingH)
        ? uiCopy.commsToast.warm
        : isColdBand(s.humanity) && isColdBand(s.primarySiblingH)
          ? uiCopy.commsToast.cold
          : uiCopy.commsToast.mid);

    const toast = this.root.querySelector<HTMLElement>('#comms-toast');
    const avEl = this.root.querySelector<HTMLElement>('#comms-toast-avatar');
    const previewEl = this.root.querySelector<HTMLElement>('#comms-toast-preview');
    if (avEl) avEl.innerHTML = renderSpeakerAvatar('sibling_primary', s.primarySiblingH, 34, true);
    if (previewEl) previewEl.textContent = preview;
    if (toast) {
      toast.classList.remove('hidden');
      this.audio.playCue('comms_ping');
    }
  }

  hideCommsToast(): void {
    this.root.querySelector('#comms-toast')?.classList.add('hidden');
  }

  getShift1SecondCallKnot(): string {
    const configured = this.shiftDirector.getShiftDef(1).narrativeHooks?.postRequiredKnot;
    if (configured && configured !== 'intro_post_target2_overseer') {
      return configured;
    }
    return 'intro_sibling_second_call';
  }

  openSiblingComms(): void {
    this.hideCommsToast();
    this.host.hideSkyPsycheWhisper();
    this.host.hideInstrumentBrief();
    this.audio.updateProbeSignal(0, 0, 0);
    this.proactiveCommsSent = true;

    const panel = this.root.querySelector<HTMLElement>('#comms-panel')!;
    panel.classList.remove('hidden');
    this.root.querySelector('.stage')?.classList.add('is-comms-open');

    const state = this.store.getState();
    const pending =
      this.pendingCommsStorylet &&
      !state.completedStorylets.includes(this.pendingCommsStorylet.id)
        ? this.pendingCommsStorylet
        : null;
    const secondCallKnot = this.getShift1SecondCallKnot();
    const wantsSecondCall =
      this.pendingShift1SecondCall ||
      (state.shift === 1 &&
        state.introStage === 'mg_2_done' &&
        !state.storyFlags?.shift1_sleep_explained);

    let desiredKnot: string;
    if (state.introStage === 'mg_1_done') {
      desiredKnot = 'intro_sibling_first_call';
    } else if (wantsSecondCall && this.commsDialogue.hasKnot(secondCallKnot)) {
      desiredKnot = secondCallKnot;
      this.pendingShift1SecondCall = false;
    } else {
      desiredKnot = pending?.knot ?? 'sibling_comms_hub';
    }

    if (
      !this.activeCommsSnapshot ||
      this.activeCommsSnapshot.ended ||
      (pending && this.activeCommsSnapshot.knot !== pending.knot) ||
      (desiredKnot === 'intro_sibling_first_call' && this.activeCommsSnapshot.knot !== 'intro_sibling_first_call') ||
      (desiredKnot === secondCallKnot && this.activeCommsSnapshot.knot !== secondCallKnot)
    ) {
      this.activeCommsSnapshot = this.commsDialogue.startKnot(desiredKnot);
      this.dialogueFeed.speakEntriesIfImmediate(this.activeCommsSnapshot.lastAddedEntries);
    }
    this.updateCommsHeader();
    this.renderCommsDialogue();
  }

  closeSiblingComms(): void {
    this.dialogueFeed.clearReplyBeatTimer();
    this.voice.stop();
    const panel = this.root.querySelector('#comms-panel');
    const wasOpen = Boolean(panel && !panel.classList.contains('hidden'));
    panel?.classList.add('hidden');
    this.root.querySelector('.stage')?.classList.remove('is-comms-open');

    const secondCallKnot = this.getShift1SecondCallKnot();
    if (wasOpen && this.activeCommsSnapshot?.knot === secondCallKnot) {
      if (this.activeCommsSnapshot.ended || this.store.getState().storyFlags?.shift1_sleep_explained) {
        if (!this.store.getState().storyFlags?.shift1_sleep_explained) {
          this.store.setStoryFlag('shift1_sleep_explained', true);
        }
        this.pendingShift1SecondCall = false;
        this.activeCommsSnapshot = null;
      }
    }

    if (wasOpen && this.pendingCommsStorylet) {
      this.store.markStoryletDone(this.pendingCommsStorylet.id);
      this.pendingCommsStorylet = null;
      this.activeCommsSnapshot = null;
    }

    if (wasOpen) {
      const knot = this.activeCommsSnapshot?.knot;
      // A call that a flow beat waited on is finished; the next open starts fresh.
      if (this.host.dispatchFlow({ type: 'comms.closed', knot }).advanced) this.activeCommsSnapshot = null;
    }
  }

  renderCommsDialogue(): void {
    if (!this.activeCommsSnapshot) return;
    const secondCallKnot = this.getShift1SecondCallKnot();
    const wantsDream = Boolean(
      this.activeCommsSnapshot.ended && snapshotRequestsDream(this.activeCommsSnapshot)
    );
    this.dialogueFeed.renderInto('#comms-scroll', '#comms-choices', this.activeCommsSnapshot, {
      onChoose: (idx) => {
        this.dialogueFeed.handleChoice('#comms-scroll', '#comms-choices', this.commsDialogue, idx, (snap) => {
          this.activeCommsSnapshot = snap;
          if (snap.ended) {
            if (snap.knot === secondCallKnot) {
              if (!this.store.getState().storyFlags?.shift1_sleep_explained) {
                this.store.setStoryFlag('shift1_sleep_explained', true);
              }
              this.pendingShift1SecondCall = false;
            }
            if (this.pendingCommsStorylet) {
              this.store.markStoryletDone(this.pendingCommsStorylet.id);
              this.pendingCommsStorylet = null;
            } else if (snap.knot === 'intro_sibling_first_call') {
              this.store.markStoryletDone('sibling_first_contact');
            }
          }
          this.renderCommsDialogue();
        });
      },
      onEnterDream: wantsDream
        ? () => {
            if (
              this.activeCommsSnapshot?.knot === secondCallKnot &&
              !this.store.getState().storyFlags?.shift1_sleep_explained
            ) {
              this.store.setStoryFlag('shift1_sleep_explained', true);
            }
            this.pendingShift1SecondCall = false;
            this.activeCommsSnapshot = null;
            this.closeSiblingComms();
            this.host.enterDreamCloudSequence();
          }
        : undefined,
      enterDreamLabel: 'Close relay · Drift into sleep',
      onCloseComms: () => this.closeSiblingComms(),
      closeCommsLabel: 'Close relay',
    });
  }

  updateCommsHeader(): void {
    const mode = this.commsDirector.resolveChannelMode(
      this.activeCommsSnapshot,
      this.pendingCommsStorylet
    );
    const headerTitle = this.root.querySelector<HTMLElement>('#comms-header-title');
    if (headerTitle) {
      headerTitle.textContent = this.commsDirector.getHeaderTitle(mode);
    }
  }
}

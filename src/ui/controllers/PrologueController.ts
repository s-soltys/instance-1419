import type { TimerScope } from '../../engine/time/Sequencer';
import type { FlowDispatchResult } from '../../engine/flow/FlowDirector';
import type { FlowEvent } from '../../engine/flow/flowTypes';
import { pacing, uiCopy } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { DialogueRunner, DialogueSnapshot } from '../../engine/DialogueRunner';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { OpticsScene } from '../../engine/OpticsScene';
import { INTRO_TARGET_1_ID, type GameState, type IntroStage, type StateStore } from '../../engine/StateStore';
import type { TelemetryLogger } from '../../engine/TelemetryLogger';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import type { TransitionDirector } from '../kit/TransitionDirector';
import type { BootView } from '../views/BootView';
import { filterVisibleDialogueEntries, stripInlineHighlights, type DialogueFeedView } from '../views/DialogueFeedView';
import type { IntakeAuraOverlay } from '../views/IntakeAuraOverlay';
import type { WakeupBriefingCanvas } from '../views/WakeupBriefingCanvas';

export interface PrologueControllerDeps {
  /** This controller's timer scope on the game sequencer. */
  timers: TimerScope;
  root: HTMLElement;
  store: StateStore;
  audio: AudioEngine;
  voice: VoiceEngine;
  telemetry: TelemetryLogger;
  dialogueFeed: DialogueFeedView;
  prologueDialogue: DialogueRunner;
  bootView: BootView;
  wakeupCanvas: WakeupBriefingCanvas;
  intakeAura?: IntakeAuraOverlay;
  transitions: TransitionDirector;
  /** Renderers attached after construction. */
  late: () => { dream: DreamCanvas; optics: OpticsScene };
}

/** What the prologue and title flow need from the rest of the UI. */
export interface PrologueControllerHost {
  /** Hand a story event to the flow; it decides whether the run moves on. */
  dispatchFlow(event: FlowEvent): FlowDispatchResult;
  clearTimers(): void;
  applyIntroOpticsConstraints(stage: IntroStage): void;
  startIdleDragHintTimer(): void;
  syncAudioMusic(state: GameState): void;
  /** Hides the signal composer, endgame cinematic and ending screen. */
  closeEndOverlays(): void;
  /** Resets the first-scan drag and zoom hints. */
  resetIntroSkyHints(): void;
  enterDreamVariant(variant: 'current' | 'high' | 'low'): void;
}

/**
 * The boot sequence: prologue breath, upload-assistant dialogue, wake-up briefing, and the live title
 * overlay that hands over to the sky (or back into a saved dream).
 */
export class PrologueController {
  prologuePhase: 'breath' | 'assistant' | 'transitioning' | 'wakeup' | 'title' = 'breath';
  prologueTableau = 'base';
  prologueCalibHumanity = 100;
  activePrologueSnap: DialogueSnapshot | null = null;
  resumeModeAfterTitle: 'waking_3d' | 'dream_2d' = 'waking_3d';
  private prologueSweepActive = false;
  private prologueRevealedCount = 0;

  private readonly root: HTMLElement;
  private readonly store: StateStore;
  private readonly audio: AudioEngine;
  private readonly voice: VoiceEngine;
  private readonly telemetry: TelemetryLogger;
  private readonly dialogueFeed: DialogueFeedView;
  private readonly prologueDialogue: DialogueRunner;
  private readonly bootView: BootView;
  private readonly wakeupCanvas: WakeupBriefingCanvas;
  private readonly transitions: TransitionDirector;

  private get timers(): TimerScope {
    return this.deps.timers;
  }

  constructor(
    private readonly deps: PrologueControllerDeps,
    private readonly host: PrologueControllerHost
  ) {
    this.root = deps.root;
    this.store = deps.store;
    this.audio = deps.audio;
    this.voice = deps.voice;
    this.telemetry = deps.telemetry;
    this.dialogueFeed = deps.dialogueFeed;
    this.prologueDialogue = deps.prologueDialogue;
    this.bootView = deps.bootView;
    this.wakeupCanvas = deps.wakeupCanvas;
    this.transitions = deps.transitions;
  }

  private get dream(): DreamCanvas {
    return this.deps.late().dream;
  }

  private get optics(): OpticsScene {
    return this.deps.late().optics;
  }

  clearTimers(): void { this.timers.cancelAll(); this.deps.intakeAura?.setActive(false); }
  enterPrologueBreath(): void {
    this.host.clearTimers(); this.voice.stop();
    this.prologuePhase = 'breath'; this.prologueTableau = 'base'; this.prologueCalibHumanity = 100;
    this.activePrologueSnap = null; this.prologueRevealedCount = 0;
    this.wakeupCanvas.setActive(false); this.deps.intakeAura?.setActive(false);

    // Render softly veiled half-closed intake suite canvas behind Frame 0 breath prompt
    this.root.querySelector('#optics-layer')?.classList.add('hidden');
    this.root.querySelector('#dream-layer')?.classList.remove('hidden');
    this.optics.setAmbientDrift(false);
    this.optics.setActive(false);

    this.dream.setHumanityOscillation?.(null);
    this.dream.setState(100, false, false, 'phantom_upload_witness', 'base', false);
    this.dream.setDrowsyPeek?.(true);
    this.dream.setActive(true);
    this.bootView.showBreath();
  }

  advancePrologue(): void {
    this.audio.unlock();
    if (this.prologuePhase === 'transitioning') return;

    if (this.prologuePhase === 'breath') {
      this.prologuePhase = 'transitioning';
      this.bootView.setInputLocked(true);
      this.bootView.dissolveBreathPanel();
      this.audio.playCue('wake_up');
      this.dream.triggerWakeSequence?.();
      this.timers.after('step', 1250, () => {
        this.startPrologueAssistant();
      });
      return;
    }

    const snap = this.activePrologueSnap;
    if (!snap) {
      this.enterTitleOverlay(false);
      return;
    }

    // Step through consecutive visible character lines one at a time at the player's own pace
    const allVisible = filterVisibleDialogueEntries(snap.entries);
    if (this.prologueRevealedCount < allVisible.length) {
      this.prologueRevealedCount += 1;
      this.renderPrologueStep(true);
      return;
    }

    // If Ink is waiting for a player choice, do not skip past choices on background click
    if (snap.choices.length > 0) return;

    // Knot finished -> slow meditative transition to next beat
    if (this.prologuePhase === 'assistant') {
      this.transitionAssistantToWakeup();
    } else if (this.prologuePhase === 'wakeup') {
      this.transitionWakeupToTitle();
    }
  }

  startPrologueAssistant(): void {
    const s = this.store.getState();
    this.prologuePhase = 'assistant';
    this.prologueTableau = 'base';
    this.prologueCalibHumanity = 100;
    this.prologueSweepActive = false;
    this.bootView.setInputLocked(false);
    this.wakeupCanvas.setActive(false);

    this.root.querySelector('#optics-layer')?.classList.add('hidden');
    this.root.querySelector('#dream-layer')?.classList.remove('hidden');
    this.optics.setAmbientDrift(false);
    this.optics.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setState(100, false, false, 'phantom_upload_witness', 'base', false);
    this.dream.setActive(true);
    this.deps.intakeAura?.setWarmth(100);
    this.deps.intakeAura?.setActive(true);

    this.bootView.showPrologueConversation('prologue_assistant');

    // Sync warm Rhodes/cello dream music bed softly under intake calibration
    this.host.syncAudioMusic({ ...s, mode: 'dream_2d', humanity: 100, activeDreamPersonaId: 'phantom_upload_witness' });

    const snap = this.prologueDialogue.startKnot('intro_prologue_assistant');
    this.activePrologueSnap = snap;
    const allVisible = filterVisibleDialogueEntries(snap.entries);
    this.prologueRevealedCount = Math.min(1, allVisible.length);
    this.renderPrologueStep(true);
  }

  transitionAssistantToWakeup(): void {
    this.prologuePhase = 'transitioning';
    this.bootView.setInputLocked(true);
    this.voice.stop();
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.triggerSleepClose?.();
    this.deps.intakeAura?.setActive(false);
    this.bootView.dissolvePrologueRibbon();
    this.audio.playCue('handoff_static');

    const prologuePacing = pacing.prologue;
    const handoffStaticMs = prologuePacing?.handoffStaticMs ?? 5200;
    const transferRampMs = prologuePacing?.transferRampMs ?? 15000;

    // Stage 1 (1.25s): Eyelids drift shut and intake room powers down into white-noise standby
    this.timers.after('standby', 1250, () => {
      this.dream.setActive(false);
      this.root.querySelector('#dream-layer')?.classList.add('hidden');
      this.root.querySelector('#optics-layer')?.classList.add('hidden');
      this.optics.setActive(false);
      this.wakeupCanvas.setPhase('anim_handoff_static');
      this.wakeupCanvas.setActive(true);
      this.bootView.showHandoff();

      const scrollEl = this.root.querySelector<HTMLElement>('#prologue-scroll');
      const choicesEl = this.root.querySelector<HTMLElement>('#prologue-choices');
      if (scrollEl) scrollEl.innerHTML = '';
      if (choicesEl) choicesEl.innerHTML = '';

      const s = this.store.getState();
      this.host.syncAudioMusic({ ...s, mode: 'boot' });
    });

    // Stage 2 (after full standby static readout completes): crisp Overseer slice enters 15s signal ramp
    this.timers.after('wake', 1250 + handoffStaticMs, () => {
      this.audio.playCue('overseer_slice');
      this.transitions.playOverlayPulse(
        'overseer_slice',
        uiCopy.prologue.fractureCaption,
        () => {
          const canvasWithDuration = this.wakeupCanvas as WakeupBriefingCanvas & {
            setTransferDurationSec?: (seconds: number) => void;
          };
          canvasWithDuration.setTransferDurationSec?.(transferRampMs / 1000);
          this.wakeupCanvas.setPhase('anim_transfer');
          this.wakeupCanvas.setActive(true);
          // Keep right-hand Overseer ribbon hidden throughout the signal ramp so the canvas breathes
          this.audio.playCue('transfer_acquire');
          const s = this.store.getState();
          this.host.syncAudioMusic({ ...s, mode: 'boot' });

          const ribbonDelayMs = Math.max(0, transferRampMs - 800);
          this.timers.after('ribbon', ribbonDelayMs, () => {
            if (this.prologuePhase !== 'transitioning') return;
            this.bootView.showPrologueConversation('prologue_wakeup');
          });

          this.timers.after('step', transferRampMs, () => {
            if (this.prologuePhase !== 'transitioning') return;
            this.startPrologueWakeup();
          });
        },
        {
          midpointMs: 300,
          durationMs: 1200,
        }
      );
    });

  }

  startPrologueWakeup(): void {
    this.prologuePhase = 'wakeup';
    this.bootView.setInputLocked(false);
    this.wakeupCanvas.setPhase('anim_transfer');
    this.wakeupCanvas.setActive(true);
    this.bootView.showPrologueConversation('prologue_wakeup');

    const snap = this.prologueDialogue.startKnot('intro_overseer_wakeup');
    this.activePrologueSnap = snap;
    const allVisible = filterVisibleDialogueEntries(snap.entries);
    this.prologueRevealedCount = Math.min(1, allVisible.length);
    this.renderPrologueStep(true);
  }

  transitionWakeupToTitle(): void {
    this.prologuePhase = 'transitioning';
    this.bootView.setInputLocked(true);
    this.voice.stop();
    this.bootView.dissolvePrologueRibbon();
    this.wakeupCanvas.triggerApertureDismiss();
    this.audio.playCue('aperture_unseal');
    // Ensure live drifting 3D cosmos is glowing softly behind the unsealing Zeiss shutter arcs
    this.root.querySelector('#optics-layer')?.classList.remove('hidden');
    this.optics.setVisibleTargetIds([INTRO_TARGET_1_ID]);
    this.optics.setAmbientDrift(true);
    this.optics.setTitleHorizonActive?.(false);
    this.optics.setActive(true);
    this.timers.after('step', 1850, () => {
      this.wakeupCanvas.setActive(false);
      this.host.dispatchFlow({ type: 'prologue.finished' });
      this.enterTitleOverlay(false);
    });
  }

  choosePrologueOption(choiceIndex: number): void {
    if (this.prologuePhase !== 'assistant' && this.prologuePhase !== 'wakeup') return;
    this.audio.playCue('choice');
    this.voice.stop();
    this.bootView.setInputLocked(true);

    const prevCount = this.activePrologueSnap
      ? filterVisibleDialogueEntries(this.activePrologueSnap.entries).length
      : 0;
    const nextSnap = this.prologueDialogue.choose(choiceIndex);
    this.telemetry.record('dialogue_choice', this.store.getState(), {
      knot: nextSnap.knot,
      choiceIndex,
    });

    this.timers.after('step', 260, () => {
      this.bootView.setInputLocked(false);
      this.activePrologueSnap = nextSnap;
      const allVisible = filterVisibleDialogueEntries(nextSnap.entries);
      // Show player echo + first character response immediately, then step remaining lines smoothly
      const hasPlayerEcho = Boolean(allVisible[prevCount]?.isPlayerChoice);
      const stepDelta = hasPlayerEcho ? 2 : 1;
      this.prologueRevealedCount = Math.min(allVisible.length, prevCount + stepDelta);
      this.renderPrologueStep(true);
    });
  }

  renderPrologueStep(speakLatest: boolean): void {
    const snap = this.activePrologueSnap;
    const scrollEl = this.root.querySelector<HTMLElement>('#prologue-scroll');
    if (!snap || !scrollEl) return;

    const allVisible = filterVisibleDialogueEntries(snap.entries);
    const visibleEntries = allVisible.slice(0, this.prologueRevealedCount);
    const latestEntry = visibleEntries[visibleEntries.length - 1];

    // Drive intake suite tableaus + H% calibration wave during assistant prologue
    if (this.prologuePhase === 'assistant' && latestEntry) {
      if (latestEntry.tableauCue) {
        this.prologueTableau = latestEntry.tableauCue;
        this.dream.setState(
          this.prologueCalibHumanity,
          false,
          false,
          'phantom_upload_witness',
          this.prologueTableau
        );
      }
      if (latestEntry.hWaveCue === 'hold_100') {
        this.prologueCalibHumanity = 100;
        this.prologueSweepActive = false;
        this.dream.setHumanityOscillation?.(null);
        this.dream.setState(100, false, false, 'phantom_upload_witness', this.prologueTableau);
      } else if (latestEntry.hWaveCue === 'sweep') {
        if (!this.prologueSweepActive) {
          this.prologueSweepActive = true;
          this.dream.setState(this.prologueCalibHumanity, false, false, 'phantom_upload_witness', this.prologueTableau);
          this.dream.setHumanityOscillation?.({
            center: 59,
            amplitude: 41,
            periodSec: 9.0,
            startPhase: Math.PI * 0.5,
          });
        }
      } else if (latestEntry.hWaveCue === 'settle_70' || latestEntry.hWaveCue === 'settle_90') {
        const targetH = this.store.getState().humanity;
        this.prologueCalibHumanity = targetH;
        this.prologueSweepActive = false;
        this.dream.setHumanityOscillation?.(null);
        this.dream.setState(targetH, false, false, 'phantom_upload_witness', this.prologueTableau);
      }
    }

    // Drive 5-phase WakeupBriefingCanvas in lockstep with Overseer # anim: tags
    if (this.prologuePhase === 'wakeup' && latestEntry?.animCue) {
      this.wakeupCanvas.setPhase(latestEntry.animCue);
      if (latestEntry.animCue === 'anim_aperture') {
        this.root.querySelector('#optics-layer')?.classList.remove('hidden');
        this.optics.setVisibleTargetIds([INTRO_TARGET_1_ID]);
        this.optics.setAmbientDrift(true);
        this.optics.setTitleHorizonActive?.(false);
        this.optics.setActive(true);
      }
    }
    const animateFrom = Math.max(0, visibleEntries.length - 1);
    this.dialogueFeed.renderEntriesOnly(scrollEl, visibleEntries, {
      animateFromIndex: animateFrom,
      channel: this.prologuePhase === 'wakeup' ? 'overseer' : 'prologue',
      deferScroll: true,
    });

    if (speakLatest && latestEntry) {
      if (latestEntry.audioCue) this.audio.playCue(latestEntry.audioCue);
      if (!latestEntry.isPlayerChoice) {
        this.voice.stop();
        this.voice.speakSingle(
          stripInlineHighlights(latestEntry.text),
          latestEntry.speaker,
          latestEntry.emotion,
          latestEntry.lineId
        );
      }
    }

    const hasMoreLines = this.prologueRevealedCount < allVisible.length;
    if (hasMoreLines) {
      this.bootView.renderPrologueControls({
        continueLabel: 'Continue',
        onHover: () => this.audio.playHoverTick(),
        onAdvance: () => this.advancePrologue(),
      });
    } else if (snap.choices.length > 0) {
      this.bootView.renderPrologueControls({
        choices: snap.choices,
        onHover: () => this.audio.playHoverTick(),
      });
    } else {
      const endLabel =
        this.prologuePhase === 'assistant' ? 'Step through the handoff' : 'Step toward the glass';
      this.bootView.renderPrologueControls({
        continueLabel: endLabel,
        onHover: () => this.audio.playHoverTick(),
        onAdvance: () => this.advancePrologue(),
      });
    }

    // Re-pin after #prologue-choices resizes the bottom of the flex column
    this.dialogueFeed.scrollToLatest(scrollEl);
  }

  enterTitleOverlay(isReturningBoot: boolean): void {
    this.prologuePhase = 'title';
    this.activePrologueSnap = null;
    this.host.closeEndOverlays();
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);
    this.dream.setActive(false);
    this.root.querySelector('#dream-layer')?.classList.add('hidden');
    this.root.querySelector('#optics-layer')?.classList.remove('hidden');

    const s = this.store.getState();
    this.host.applyIntroOpticsConstraints(s.introStage === 'prologue' ? 'scan_target_1' : s.introStage);
    this.optics.setAmbientDrift(true);
    this.optics.setTitleHorizonActive?.(false);
    this.optics.setActive(true);
    this.deps.intakeAura?.setActive(false);
    this.bootView.showTitle(
      s,
      this.store.hasSavedProgress(),
      isReturningBoot ? 250 : 1100,
      this.store.getMetaProfile().unlockedShiftSelect
    );
    this.host.syncAudioMusic({ ...s, mode: 'boot' });
  }

  handleTitlePrimaryAction(): void {
    this.audio.unlock();
    this.audio.playCue('boot_click');
    this.audio.playCue('aperture_unseal');
    this.wakeupCanvas.setActive(false);

    const s = this.store.getState();
    const enteringFirstScan = s.introStage === 'prologue' || s.introStage === 'title';

    if (enteringFirstScan) {
      this.host.resetIntroSkyHints();
      this.root.querySelector('.stage')?.classList.remove('is-zoom-hint-ready');
      this.optics.setVisibleTargetIds([INTRO_TARGET_1_ID]);
      this.optics.setMagneticDetentTarget(INTRO_TARGET_1_ID);
      this.transitions.play({
        kind: 'aperture_boot',
        label: 'OPENING SKY APERTURE…',
        tone: 'cold',
        fromSelector: '#boot-screen',
        toSelector: '#optics-layer',
        onMidpoint: () => {
          this.optics.pullInToTarget1();
          this.host.dispatchFlow({ type: 'title.begun' }); // flow: title -> first scan
          this.store.beginFirstScan();
        },
        onComplete: () => {
          this.host.startIdleDragHintTimer();
        },
      });
    } else if (this.resumeModeAfterTitle === 'dream_2d') {
      this.resumeModeAfterTitle = 'waking_3d';
      this.host.enterDreamVariant('current');
    } else {
      this.resumeModeAfterTitle = 'waking_3d';
      this.transitions.play({
        kind: 'aperture_boot',
        label: 'OPENING SKY APERTURE…',
        tone: 'cold',
        fromSelector: '#boot-screen',
        toSelector: '#optics-layer',
        onMidpoint: () => {
          this.optics.setAmbientDrift(false);
          this.host.applyIntroOpticsConstraints(s.introStage);
          if (s.introStage === 'scan_target_1') {
            this.optics.pullInToTarget1();
            this.host.startIdleDragHintTimer();
          }
          this.store.setMode('waking_3d');
        },
      });
    }
  }
}

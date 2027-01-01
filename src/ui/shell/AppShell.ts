import { uiCopy } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import type { DialogueRunner } from '../../engine/DialogueRunner';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { MinigameRegistry } from '../../engine/minigames/MinigameRegistry';
import type { AnomalySpec, OpticsScene, OpticsTelemetry } from '../../engine/OpticsScene';
import type { SettingsStore } from '../../engine/SettingsStore';
import type { StateStore } from '../../engine/StateStore';
import type { StoryletScheduler } from '../../engine/StoryletScheduler';
import type { TargetShowcaseScene } from '../../engine/TargetShowcaseScene';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import type { Binding } from '../kit/bind';
import type { DevBridgeHost } from '../../dev/devBridge';
import { mountHud } from '../hud';
import { getUnlockedAnomalyIds } from '../../engine/flow/shiftRules';
import { InputAdapterSlot, IntentDispatcher } from '../input';
import { applyUserSettings } from './applyUserSettings';
import { AvatarVoiceLoop } from './AvatarVoiceLoop';
import { bindShellEvents } from './bindShellEvents';
import { composeShell, type ShellHooks, type ShellParts } from './composeShell';
import type { FeedbackOverlay } from '../views/FeedbackOverlay';
import { getPerfSnapshotData } from './perfSnapshot';
import { IntentRouter } from './IntentRouter';
import { resetRun } from './resetRun';
import { StageSync } from './StageSync';

/**
 * The app shell (decision D2): mounts the DOM, composes the scenes (shell/composeShell.ts),
 * routes intents (shell/IntentRouter.ts) and keeps the stage in sync with the store
 * (shell/StageSync.ts). Story progression lives in the flow (src/engine/flow); scene behaviour
 * lives in src/ui/scenes and src/ui/controllers. Keep this file a thin coordinator.
 */
export class AppShell {
  /** Every scene, controller and view; read by the dev bridge and the integration tests. */
  readonly parts: ShellParts;
  /** Every player action goes through here: buttons, keyboard, dev console, Playwright. */
  readonly intents: IntentDispatcher;
  private readonly router: IntentRouter;
  private readonly stage: StageSync;
  private readonly avatarLoop: AvatarVoiceLoop;
  /** Input devices that produce intents (keyboard now, gamepad in Phase 6). */
  private readonly inputAdapters: InputAdapterSlot;
  private hud: Binding | null = null;
  private readonly onResizeBound = () => this.parts.sky.view.updateTrackHeight();

  constructor(
    root: HTMLElement,
    store: StateStore,
    audio: AudioEngine,
    voice: VoiceEngine,
    dialogue: DialogueRunner,
    scheduler: StoryletScheduler,
    minigames: MinigameRegistry,
    settingsStore?: SettingsStore
  ) {
    const hooks: ShellHooks = {
      clearTimers: () => this.clearTimers(),
      syncStateToUI: (state) => this.stage.sync(state),
      syncAudioMusic: (state) => this.stage.syncAudioMusic(state),
      syncModalPauseState: () => this.syncModalPauseState(),
      invalidateVisibility: () => this.stage.invalidateVisibility(),
      modeToSelector: (mode) => this.stage.modeToSelector(mode),
      getDevAnomalyOverride: () => this.stage.devAnomalyOverride,
      resetRun: () => this.resetRunState(),
      renderBearingIndex: () => this.renderBearingIndex(),
      focusTarget: (targetId) => this.router.focusTarget(targetId),
      isSkyOverlayOpen: () => this.isSkyOverlayOpen(),
      onReturnMidpoint: () => {
        this.renderBearingIndex();
        this.stage.markDecodedSynced();
      },
      onInstrumentReturned: (decoded) =>
        this.parts.flow.dispatch({ type: 'instrument.returned', targetId: decoded?.id ?? null }),
    };
    this.parts = composeShell({ root, store, audio, voice, dialogue, scheduler, minigames, settingsStore }, hooks);
    this.router = new IntentRouter(this.parts, () => this.resetRunState());
    this.intents = new IntentDispatcher((intent) => this.router.handle(intent));
    this.parts.intents = this.intents;
    this.inputAdapters = new InputAdapterSlot((intent) => this.intents.dispatch(intent));
    this.stage = new StageSync(this.parts, () => this.renderBearingIndex());
    this.avatarLoop = new AvatarVoiceLoop(root, voice);
  }

  attachRenderers(optics: OpticsScene, showcase: TargetShowcaseScene, dream: DreamCanvas): void {
    const p = this.parts;
    p.r.optics = optics;
    p.r.showcase = showcase;
    p.r.dream = dream;
    p.minigameHost.attachShowcase(showcase);
    p.sky.mount();
    this.renderBearingIndex();
    bindShellEvents(p, this.inputAdapters);
    document.addEventListener('visibilitychange', () => this.syncModalPauseState());
    window.addEventListener('resize', this.onResizeBound);
    p.sky.view.updateTrackHeight();
    // The feedback overlay (and screenshot capture) load on first use: Settings, ?feedback=1 or F8.
    let feedbackLoad: Promise<FeedbackOverlay> | null = null;
    p.ensureFeedbackOverlay = () =>
      (feedbackLoad ??= import('./feedbackContext').then((m) => {
        p.feedbackOverlay = m.createFeedbackOverlay(p, () => this.syncModalPauseState());
        applyUserSettings(p, p.settingsStore.getSettings());
        return p.feedbackOverlay;
      }));
    applyUserSettings(p, p.settingsStore.getSettings());
    p.settingsStore.subscribe((settings) => applyUserSettings(p, settings));
    this.hud = mountHud(p.store, p.shellRefs, {
      codexView: p.codexView,
      getAnomalySpecs: () => p.r.optics.getAnomalySpecs(),
      getUnlockedAnomalyIds: (state) => getUnlockedAnomalyIds(state),
    });
    p.store.subscribe((state) => this.stage.sync(state));
    p.store.subscribeStatusShift((ev) => {
      const locked = uiCopy.statusAlerts.targetLocked;
      if (ev.title.endsWith(` ${locked.titleSuffix}`) || ev.title === locked.fallbackTitle) return;
      if (p.store.getState().introStage !== 'complete' && ev.tone === 'discovery') return;
      if (ev.tone === 'discovery' && p.minigameHost.isActive()) return;
      p.statusShift.show(ev);
    });
    this.avatarLoop.bind();

    // Director Overlay + lazy Scene Tuner: always in `npm run dev`, opt-in via ?dev=1 (or ?tune=1 alias), stripped from release.
    const devParams = new URLSearchParams(window.location.search);
    if (
      import.meta.env.VITE_DEV_TOOLS !== '0' &&
      (import.meta.env.DEV || devParams.get('dev') === '1' || devParams.get('tune') === '1')
    ) {
      void import('../../dev/DevHarness').then(({ DevHarness, createDevBridge }) => {
        new DevHarness(p.store, p.audio, p.voice, p.minigames, createDevBridge(this.devHost()));
      });
      void import('../../dev/flagsPanel').then((m) => m.mountFlagsPanel());
    }

    this.initializeEntryPresentation();
  }

  getOpticsMount(): HTMLElement {
    return this.parts.root.querySelector<HTMLElement>('#optics-mount')!;
  }

  getShowcaseMount(): HTMLElement {
    return this.parts.root.querySelector<HTMLElement>('#showcase-mount')!;
  }

  getDreamMount(): HTMLElement {
    return this.parts.root.querySelector<HTMLElement>('#dream-mount')!;
  }

  getFeedbackServices() {
    const p = this.parts;
    return {
      store: p.feedbackStore,
      getContext: async () => (await import('./feedbackContext')).buildFeedbackContext(p),
      captureScreenshot: async () => (await import('./feedbackContext')).captureAppStageScreenshot(p),
      getTelemetrySummary: () => p.telemetry.exportSummary(p.store.getState()),
      openFeedbackOverlay: (tab?: 'capture' | 'log') => {
        void p.ensureFeedbackOverlay().then((ov) => ov.openCapture(tab));
      },
    };
  }

  onOpticsTelemetry(t: OpticsTelemetry): void {
    this.parts.sky.onTelemetry(t);
  }

  onScanComplete(spec: AnomalySpec): void {
    const p = this.parts;
    const newlyRecorded = p.store.recordAnomalyScan(spec.id, spec.anomalyGain, spec.label);
    if (!newlyRecorded) return;
    p.telemetry.record('anomaly_scan', p.store.getState(), { targetId: spec.id, gain: spec.anomalyGain });
    p.audio.playCue('scan_lock');
    this.renderBearingIndex();
    const stage = p.store.getState().introStage;
    if (stage === 'complete' || stage === 'mg_2_done') {
      p.comms.maybeTriggerProactiveComms(spec);
    }
  }

  // Kept for compatibility with src/main.ts callback signature
  onShowcaseTelemetry(_t: unknown): void {
    // Target inspect HUD removed; TargetShowcaseScene runs purely as selective minigame 3D backdrop.
  }

  /** What the Director Overlay (`?dev=1`) may drive; see src/ui/dev/devBridge.ts. */
  private devHost(): DevBridgeHost {
    const p = this.parts;
    return {
      ...p,
      optics: p.r.optics,
      showcase: p.r.showcase,
      dream: p.r.dream,
      intents: this.intents,
      clearTimers: () => this.clearTimers(),
      getPerfSnapshotData: () => getPerfSnapshotData(p),
      modeToSelector: (mode) => this.stage.modeToSelector(mode),
      resetRunState: () => this.resetRunState(),
      setDevAnomalyOverride: (override) => this.stage.setDevAnomalyOverride(override),
      showSkyGuidanceWhisper: (voiceId, text) => p.sky.whisper.show(voiceId, text, null),
    };
  }

  private initializeEntryPresentation(): void {
    const p = this.parts;
    const state = p.store.getState();
    if (p.store.hasSavedProgress() && state.introStage !== 'prologue') {
      p.prologue.resumeModeAfterTitle = state.mode === 'dream_2d' ? 'dream_2d' : 'waking_3d';
      if (state.mode !== 'boot') p.store.setMode('boot');
      p.prologue.enterTitleOverlay(true);
      return;
    }
    if (state.mode === 'dream_2d' && !p.dreamCtl.activeDreamSnapshot) {
      p.dreamCtl.startDreamDialogue('dream_shift1_audit');
      return;
    }
    if (state.mode === 'boot') {
      p.prologue.enterPrologueBreath();
    } else if (state.mode === 'waking_3d') {
      p.sky.applyIntroOpticsConstraints(state.introStage);
      if (state.introStage === 'scan_target_1') {
        p.sky.startIdleDragHintTimer();
      } else if (state.introStage === 'scan_target_calib2') {
        p.sky.whisper.show('psyche_clinical', uiCopy.flow.calib2Guidance, null);
      }
    }
  }

  private syncModalPauseState(): void {
    const p = this.parts;
    const paused = document.hidden || p.settingsView.isOpen() || p.codexView.isOpen() || Boolean(p.feedbackOverlay?.isOpen());
    if (paused && p.instrument.briefPhase === 'locked') p.instrument.hideBrief();
    p.minigameHost.setPaused(paused);
    p.timers.setPaused(paused);
  }

  private clearTimers(): void {
    const p = this.parts;
    p.dialogueFeed.clearReplyBeatTimer();
    p.prologue.clearTimers();
    p.sky.clearTimers();
    p.comms.cancelProactiveTimer();
    p.timers.cancel('shell:flow:secondCall');
    p.dreamCtl.clearTimers();
    p.instrument.hideBrief();
    p.instrument.isDiving = false;
    p.dreamCtl.isEnteringDream = false;
  }

  private isSkyOverlayOpen(): boolean {
    const p = this.parts;
    const commsOpen = !p.root.querySelector('#comms-panel')?.classList.contains('hidden');
    return (
      p.settingsView.isOpen() ||
      p.codexView.isOpen() ||
      p.signalComposerView.isOpen() ||
      p.endgameCinema.isOpen() ||
      p.endingView.isOpen() ||
      commsOpen
    );
  }

  private renderBearingIndex(): void {
    const p = this.parts;
    p.sky.renderBearingIndex((id, alreadyScanned) => {
      p.audio.playCue('slew');
      p.sky.suppressedBriefTargetId = null;
      const isDecoded = p.store.getState().decodedMinigameTargets.includes(id);
      if (alreadyScanned && !isDecoded) {
        p.instrument.enter(id);
      } else {
        p.r.optics.slewToAnomaly(id);
      }
    });
  }

  private resetRunState(): void {
    resetRun(
      this.parts,
      this.stage,
      { clearTimers: () => this.clearTimers(), renderBearingIndex: () => this.renderBearingIndex() },
      () => this.hud?.refresh()
    );
  }
}

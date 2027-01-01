import { uiCopy } from '../../content';
import type { AudioEngine } from '../../engine/AudioEngine';
import { CodexEngine } from '../../engine/CodexEngine';
import { DialogueRunner } from '../../engine/DialogueRunner';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import { ConsoleRingBuffer } from '../../engine/feedback/consoleCapture';
import { FeedbackStore } from '../../engine/feedback/FeedbackStore';
import type { FlowDirector } from '../../engine/flow/FlowDirector';
import type { GameMode, GameState, StateStore } from '../../engine/StateStore';
import type { MinigameRegistry } from '../../engine/minigames/MinigameRegistry';
import type { OpticsScene } from '../../engine/OpticsScene';
import type { AnomalySpec } from '../../engine/OpticsScene';
import { ReadLineLog } from '../../engine/ReadLineLog';
import { SettingsStore } from '../../engine/SettingsStore';
import type { StoryletScheduler } from '../../engine/StoryletScheduler';
import type { TargetShowcaseScene } from '../../engine/TargetShowcaseScene';
import { TelemetryLogger } from '../../engine/TelemetryLogger';
import { Sequencer } from '../../engine/time/Sequencer';
import type { VoiceEngine } from '../../engine/voice/VoiceEngine';
import { setMinigameServices } from '../../engine/minigames/core/minigameServices';
import { platform } from '../../platform/PlatformAdapter';
import { CommsController } from '../controllers/CommsController';
import { DreamController } from '../controllers/DreamController';
import { PrologueController } from '../controllers/PrologueController';
import { LazyDreamScenes, type DreamRitualHandle, type DreamWorldHandle } from '../dream/lazyDreamScenes';
import { LazyEndgameCinema } from '../endgame/LazyEndgameCinema';
import type { FeedbackOverlay } from '../views/FeedbackOverlay';
import { createFlow } from '../flow/createFlow';
import { HibernationInterludeView } from '../views/HibernationInterludeView';
import type { IntentDispatcher } from '../input';
import { InstrumentSession } from '../scenes/instrument/InstrumentSession';
import { SkyScene } from '../scenes/sky/SkyScene';
import { querySkyRefs, type SkyRefs } from '../scenes/shared/skyRefs';
import { renderShellHtml } from './shellTemplate';
import { StatusShiftOverlay } from '../views/StatusShiftOverlay';
import { TransitionDirector } from '../kit/TransitionDirector';
import { BootView } from '../views/BootView';
import { CodexView } from '../views/CodexView';
import { DialogueFeedView } from '../views/DialogueFeedView';
import { EndingView } from '../views/EndingView';
import { IntakeAuraOverlay } from '../views/IntakeAuraOverlay';
import { MinigameHostView } from '../views/MinigameHostView';
import { OpticalIrisStageView } from '../views/OpticalIrisStageView';
import { SettingsView } from '../views/SettingsView';
import { SignalComposerView } from '../views/SignalComposerView';
import { WakeupBriefingCanvas } from '../views/WakeupBriefingCanvas';
import { queryShellRefs, type ShellRefs } from './shellRefs';

/** The 3D/2D renderers main.ts creates after the shell mounts. */
export interface Renderers {
  optics: OpticsScene;
  showcase: TargetShowcaseScene;
  dream: DreamCanvas;
}

export interface ShellDeps {
  root: HTMLElement;
  store: StateStore;
  audio: AudioEngine;
  voice: VoiceEngine;
  dialogue: DialogueRunner;
  scheduler: StoryletScheduler;
  minigames: MinigameRegistry;
  settingsStore?: SettingsStore;
}

export type DevAnomalyOverride = { fractalStage: number; skyShellCoverage: number; dreamCrackBleed: number };

/** What the scenes ask of the shell; AppShell implements these. */
export interface ShellHooks {
  clearTimers(): void;
  syncStateToUI(state: GameState): void;
  syncAudioMusic(state: GameState): void;
  syncModalPauseState(): void;
  invalidateVisibility(): void;
  modeToSelector(mode: GameMode): string;
  getDevAnomalyOverride(): DevAnomalyOverride | null;
  resetRun(): void;
  renderBearingIndex(): void;
  focusTarget(targetId: string): void;
  isSkyOverlayOpen(): boolean;
  onReturnMidpoint(): void;
  onInstrumentReturned(decoded: AnomalySpec | null): void;
}

/** Every scene, controller and view of the running game, wired once (decision D2). */
export interface ShellParts {
  root: HTMLElement;
  store: StateStore;
  settingsStore: SettingsStore;
  audio: AudioEngine;
  voice: VoiceEngine;
  minigames: MinigameRegistry;
  consoleCapture: ConsoleRingBuffer;
  feedbackStore: FeedbackStore;
  feedbackUrlEnabled: boolean;
  /** Every timed beat in the UI: named, pausable, skippable (decision D5). */
  timers: Sequencer;
  /** Where the run is in its story; scenes report events, cues come out (decision D1). */
  flow: FlowDirector;
  /** Every player action goes through here: buttons, keyboard, dev console, Playwright (D4). */
  intents: IntentDispatcher;
  /** Filled by attachRenderers(). */
  r: Renderers;
  feedbackOverlay: FeedbackOverlay | null;
  /** Loads the feedback overlay chunk on first use (installed by AppShell). */
  ensureFeedbackOverlay: () => Promise<FeedbackOverlay>;
  shellRefs: ShellRefs;
  opticsRefs: SkyRefs;
  codexEngine: CodexEngine;
  telemetry: TelemetryLogger;
  transitions: TransitionDirector;
  statusShift: StatusShiftOverlay;
  hibernationInterlude: HibernationInterludeView;
  dreamScenes: LazyDreamScenes;
  dreamRitual: DreamRitualHandle;
  dreamWorld: DreamWorldHandle;
  bootView: BootView;
  wakeupCanvas: WakeupBriefingCanvas;
  entryIrisStage: OpticalIrisStageView;
  sky: SkyScene;
  dialogueFeed: DialogueFeedView;
  minigameHost: MinigameHostView;
  instrument: InstrumentSession;
  comms: CommsController;
  dreamCtl: DreamController;
  prologue: PrologueController;
  settingsView: SettingsView;
  codexView: CodexView;
  signalComposerView: SignalComposerView;
  endgameCinema: LazyEndgameCinema;
  endingView: EndingView;
}

/**
 * Builds the shell: mounts the DOM, then every scene with its host hooks. Scenes reach each other
 * through `p` lazily, so construction order only matters for constructor-time calls.
 */
export function composeShell(deps: ShellDeps, hooks: ShellHooks): ShellParts {
  const { root, store, audio, voice, dialogue, scheduler, minigames } = deps;
  setMinigameServices({ haptic: (pattern, strength) => platform.triggerHaptic(pattern, strength) });
  const p = {
    root,
    store,
    audio,
    voice,
    minigames,
    settingsStore: deps.settingsStore ?? new SettingsStore(),
    consoleCapture: new ConsoleRingBuffer(),
    feedbackStore: new FeedbackStore(),
    feedbackUrlEnabled:
      typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('feedback') === '1',
    timers: new Sequencer(),
    r: {} as Renderers,
    feedbackOverlay: null,
    ensureFeedbackOverlay: () => Promise.reject(new Error('feedback overlay not installed')),
  } as ShellParts;
  p.consoleCapture.install();
  const onEndingTriggered = (endingId: string) => {
    const normalized = p.store.evaluateEndingDetail().id;
    const st = p.store.getState();
    p.endingView.show(st, normalized || endingId);
  };
  const dreamDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue), undefined, {
    onEnding: onEndingTriggered,
  });
  const overseerDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue), undefined, {
    onEnding: onEndingTriggered,
  });
  const prologueDialogue = new DialogueRunner(store, () => {});
  p.codexEngine = new CodexEngine();
  p.telemetry = new TelemetryLogger(store.getState());

  root.innerHTML = renderShellHtml();
  p.shellRefs = queryShellRefs(root);
  p.opticsRefs = querySkyRefs(root);
  const stageEl = p.root.querySelector<HTMLElement>('.stage')!;
  p.transitions = new TransitionDirector(p.root);
  p.statusShift = new StatusShiftOverlay(stageEl, audio);
  p.hibernationInterlude = new HibernationInterludeView(stageEl, audio);
  p.dreamScenes = new LazyDreamScenes(
    stageEl,
    p.root.querySelector<HTMLElement>('#dream-cloud-mount')!,
    {
      onEnterPersona: (personaId, originNorm) => p.dreamCtl.enterPersonaFromCloud(personaId, originNorm),
      onMemoryFlash: (flash) => p.dreamCtl.showDreamCloudFlashToast(flash),
      onAudioCue: (cue) => p.audio.playCue(cue),
      onWakeThreshold: () => p.dreamCtl.handleDreamWakeThreshold(),
      onFirstExplore: () => {
        p.root.querySelector('#dream-cloud-explore-hint')?.classList.add('is-faded');
      },
    }
  );
  p.dreamRitual = p.dreamScenes.ritual;
  p.dreamWorld = p.dreamScenes.world;
  // The dream scene is a separate chunk: fetch it once the player reaches the sky in Shift 1,
  // so it is ready well before the first dream.
  const stopDreamPreloadWatch = store.subscribe((state) => {
    if (state.mode === 'boot') return;
    p.dreamScenes.preloadWhenIdle();
    queueMicrotask(() => stopDreamPreloadWatch());
  });
  p.bootView = new BootView(p.root);
  p.bootView.populate();
  p.wakeupCanvas = new WakeupBriefingCanvas(
    p.root.querySelector<HTMLElement>('#wakeup-canvas-mount')!,
    (scale) => {
      const opticsLayer = p.root.querySelector<HTMLElement>('#optics-layer');
      if (!opticsLayer) return;
      if (scale > 1.001) {
        opticsLayer.style.transformOrigin = '50% 50%';
        opticsLayer.style.transform = `scale(${scale.toFixed(4)})`;
      } else {
        opticsLayer.style.transform = '';
        opticsLayer.style.transformOrigin = '';
      }
    }
  );
  p.wakeupCanvas.setCaptions(uiCopy.wakeupAnim);
  p.entryIrisStage = new OpticalIrisStageView(
    p.root.querySelector<HTMLElement>('#reticle-brief')!,
    p.root.querySelector<HTMLElement>('#reticle-brief-canvas-mount')!
  );
  p.sky = new SkyScene({
    root: p.root,
    refs: p.opticsRefs,
    store,
    settingsStore: p.settingsStore,
    audio,
    minigames,
    entryIrisStage: p.entryIrisStage,
    timers: p.timers.scope('sky'),
    optics: () => p.r.optics,
    isSkyEngaged: () =>
      p.instrument.activeTargetId !== null || p.instrument.isDiving || p.dreamCtl.isEnteringDream,
    hasActiveInstrument: () => p.instrument.activeTargetId !== null,
    isOverlayOpen: () => hooks.isSkyOverlayOpen(),
    briefPhase: () => p.instrument.briefPhase,
    syncLockedBrief: (show, spec, minigameId, sig) =>
      p.instrument.syncLockedBrief(show, spec, minigameId, sig, () => p.sky.updateAutoDiveUi()),
    enterTargetMinigame: (targetId) => p.instrument.enter(targetId),
  });
  p.dialogueFeed = new DialogueFeedView(p.root, store, audio, voice, p.telemetry);
  p.dialogueFeed.setReadLog(new ReadLineLog(platform));
  p.dialogueFeed.setTargetLinkHandler((targetId) => hooks.focusTarget(targetId));
  p.minigameHost = new MinigameHostView(
    p.root,
    store,
    audio,
    minigames,
    p.telemetry,
    null,
    p.timers.scope('instrumentFinale')
  );
  p.instrument = new InstrumentSession({
    root: p.root,
    refs: p.opticsRefs,
    store,
    audio,
    voice,
    minigames,
    minigameHost: p.minigameHost,
    transitions: p.transitions,
    telemetry: p.telemetry,
    entryIrisStage: p.entryIrisStage,
    timers: p.timers.scope('instrument'),
    optics: () => p.r.optics,
    showcase: () => p.r.showcase,
    sky: {
      onDiveStart: () => p.sky.onDiveStart(),
      setInspectLabel: (text) => p.sky.setInspectLabel(text),
      setSuppressedBriefTarget: (targetId) => {
        p.sky.suppressedBriefTargetId = targetId;
      },
    },
    quietSurfacesForDive: () => {
      p.comms.closeSiblingComms();
      p.comms.hideCommsToast();
      p.comms.cancelProactiveTimer();
    },
    onReturnMidpoint: () => hooks.onReturnMidpoint(),
    onReturned: (decodedSpec) => hooks.onInstrumentReturned(decodedSpec),
  });
  p.comms = new CommsController(
    {
      root: p.root,
      store,
      audio,
      voice,
      scheduler,
      dialogueFeed: p.dialogueFeed,
      commsDialogue: dialogue,
      futureDialogue: new DialogueRunner(store, (cue) => audio.playCue(cue)),
      minigameHost: p.minigameHost,
      timers: p.timers.scope('comms'),
    },
    {
      hasActiveTarget: () => p.instrument.activeTargetId !== null,
      hideSkyPsycheWhisper: () => p.sky.whisper.hide(),
      hideInstrumentBrief: () => p.instrument.hideBrief(),
      enterDreamCloudSequence: () => p.dreamCtl.enterDreamCloudSequence(),
      dispatchFlow: (event) => p.flow.dispatch(event),
    }
  );
  p.dreamCtl = new DreamController(
    {
      root: p.root,
      timers: p.timers.scope('dream'),
      store,
      audio,
      voice,
      scheduler,
      dialogueFeed: p.dialogueFeed,
      dreamDialogue,
      overseerDialogue,
      dreamRitual: p.dreamRitual,
      dreamWorld: p.dreamWorld,
      transitions: p.transitions,
      wakeupCanvas: p.wakeupCanvas,
      comms: p.comms,
      late: () => ({
        dream: p.r.dream,
        optics: p.r.optics,
        feedbackOverlay: p.feedbackOverlay,
        shellRefs: p.shellRefs,
      }),
    },
    {
      clearTimers: () => hooks.clearTimers(),
      dispatchFlow: (event) => p.flow.dispatch(event),
      hideSkyPsycheWhisper: () => p.sky.whisper.hide(),
      hideInstrumentBrief: () => p.instrument.hideBrief(),
      tearDownInstrument: () => {
        p.instrument.destroyQuietly();
        p.instrument.isDiving = false;
        p.instrument.activeTargetId = null;
        p.root.querySelector('#minigame-layer')?.classList.add('hidden');
        p.r.showcase?.setMinigameBackdropMode(null);
        p.r.showcase?.setActive(false);
      },
      syncStateToUI: (state) => hooks.syncStateToUI(state),
      invalidateVisibility: () => hooks.invalidateVisibility(),
      modeToSelector: (mode) => hooks.modeToSelector(mode),
      getDevAnomalyOverride: () => hooks.getDevAnomalyOverride(),
    }
  );
  p.prologue = new PrologueController(
    {
      root: p.root,
      timers: p.timers.scope('prologue'),
      store,
      audio,
      voice,
      telemetry: p.telemetry,
      dialogueFeed: p.dialogueFeed,
      prologueDialogue,
      bootView: p.bootView,
      wakeupCanvas: p.wakeupCanvas,
      intakeAura: new IntakeAuraOverlay(p.root.querySelector<HTMLElement>('#dream-layer') ?? stageEl),
      transitions: p.transitions,
      late: () => ({ dream: p.r.dream, optics: p.r.optics }),
    },
    {
      clearTimers: () => hooks.clearTimers(),
      dispatchFlow: (event) => p.flow.dispatch(event),
      applyIntroOpticsConstraints: (stage) => p.sky.applyIntroOpticsConstraints(stage),
      startIdleDragHintTimer: () => p.sky.startIdleDragHintTimer(),
      syncAudioMusic: (state) => hooks.syncAudioMusic(state),
      closeEndOverlays: () => {
        p.signalComposerView.close();
        p.endgameCinema.hide();
        p.endingView.hide();
      },
      resetIntroSkyHints: () => p.sky.resetIntroSkyHints(),
      enterDreamVariant: (variant) => p.dreamCtl.enterDreamVariant(variant),
    }
  );
  p.settingsView = new SettingsView(p.root, p.settingsStore, audio, {
    onRestartRun: () => hooks.resetRun(),
    onExportTelemetry: () => p.telemetry.downloadSummary(p.store.getState()),
    onOpenChange: () => hooks.syncModalPauseState(),
  });
  p.codexView = new CodexView(p.root, store, audio, p.codexEngine, {
    onFocusTarget: (targetId) => {
      if (p.store.getState().scannedAnomalyIds.includes(targetId)) {
        p.instrument.enter(targetId);
      } else {
        p.r.optics?.slewToAnomaly(targetId);
      }
    },
    onLaunchCapstone: () => {
      // Fetch the finale chunk while the player composes the signal.
      void p.endgameCinema.preload();
      p.signalComposerView.open();
    },
    onOpenChange: () => hooks.syncModalPauseState(),
  });
  p.signalComposerView = new SignalComposerView(stageEl, store, audio, {
    onTransmit: () => {
      const detail = p.store.evaluateEndingDetail();
      p.store.recordEnding(detail.id, detail.variant);
      const latest = p.store.getState();
      const showDev =
        typeof window !== 'undefined' &&
        (window.location.search.includes('dev=1') || window.location.search.includes('tune=1'));
      p.endgameCinema.play({
        state: latest,
        endingId: detail.id,
        phase: 'both',
        showDevControls: showDev,
        onComplete: () => {
          p.endingView.show(p.store.getState(), detail.id);
        },
      });
    },
    onClose: () => {},
  });
  p.endgameCinema = new LazyEndgameCinema(stageEl, audio);
  p.endingView = new EndingView(stageEl, audio, {
    onReplayFinale: () => {
      const st = p.store.getState();
      const showDev =
        typeof window !== 'undefined' &&
        (window.location.search.includes('dev=1') || window.location.search.includes('tune=1'));
      p.endgameCinema.play({
        state: st,
        endingId: st.endingId ?? undefined,
        phase: 'reply',
        showDevControls: showDev,
        onComplete: () => {
          p.endingView.show(
            p.store.getState(),
            st.endingId ?? 'ending_sweet_spot'
          );
        },
      });
    },
    onReturnToTitle: () => {
      p.store.returnToTitle();
      p.prologue.enterTitleOverlay(true);
    },
    onStartNewRun: () => hooks.resetRun(),
    onExportPlaytestTelemetry: () => p.telemetry.downloadSummary(p.store.getState()),
  });
  p.minigameHost.setActiveChangeCallback((mgId) => {
    if (p.shellRefs?.stage) {
      p.shellRefs.stage.dataset.minigame = mgId !== null ? '1' : '0';
    }
    p.instrument.onActiveInstrumentChanged(mgId);
    hooks.syncAudioMusic(p.store.getState());
  });
  p.flow = createFlow(p);
  return p;
}

import { characters, pacing, shiftsData, uiCopy } from '../content';
import type { Binding } from './bind';
import { mountHud } from './hud';
import type { AudioEngine } from '../engine/AudioEngine';
import { CodexEngine } from '../engine/CodexEngine';
import { DialogueRunner, type DialogueSnapshot } from '../engine/DialogueRunner';
import type { DreamCanvas } from '../engine/DreamCanvas';
import { DreamRitualOverlay } from './dream/DreamRitualOverlay';
import { DreamWorldScene } from './dream/DreamWorldScene';
import { ConsoleRingBuffer } from '../engine/feedback/consoleCapture';
import { captureStageScreenshot } from '../engine/feedback/screenshotCapture';
import type { FeedbackContextSnapshot, FeedbackDialogueContext } from '../engine/feedback/types';
import type { MinigameRegistry } from '../engine/minigames/MinigameRegistry';
import type { CosmicPlateId } from '../engine/minigames/types';
import type { AnomalySpec, OpticsScene, OpticsTelemetry } from '../engine/OpticsScene';
import { SettingsStore, type UserSettings } from '../engine/SettingsStore';
import {
  INTRO_TARGET_1_ID,
  INTRO_TARGET_CALIB2_ID,
  INTRO_TARGET_2_ID,
  type GameMode,
  type GameState,
  type StateStore,
} from '../engine/StateStore';
import type { StoryletScheduler } from '../engine/StoryletScheduler';
import type { TargetShowcaseScene } from '../engine/TargetShowcaseScene';
import { TelemetryLogger } from '../engine/TelemetryLogger';
import type { VoiceEngine } from '../engine/voice/VoiceEngine';
import { platform } from '../platform/PlatformAdapter';
import { CommsController } from './controllers/CommsController';
import { DreamController } from './controllers/DreamController';
import { PrologueController } from './controllers/PrologueController';
import { DreamDirector } from './directors/DreamDirector';
import { ShiftDirector } from './directors/ShiftDirector';
import { FeedbackOverlay } from './FeedbackOverlay';
import { HibernationInterludeView } from './HibernationInterludeView';
import { getInstrumentSchematic } from './InstrumentSchematics';
import { renderShellHtml } from './shellTemplate';
import { updateAvatarVoiceAnimations } from './SpeakerAvatar';
import { StatusShiftOverlay } from './StatusShiftOverlay';
import { TransitionDirector } from './TransitionDirector';
import { BootView } from './views/BootView';
import { CodexView } from './views/CodexView';
import {
  DialogueFeedView,
  filterVisibleDialogueEntries,
  activateFocusedChoice,
  moveChoiceFocus,
  selectChoiceAt,
  stripInlineHighlights,
} from './views/DialogueFeedView';
import { EndingView } from './views/EndingView';
import { LazyEndgameCinema } from './endgame/LazyEndgameCinema';
import { MinigameHostView } from './views/MinigameHostView';
import { OpticalIrisStageView } from './views/OpticalIrisStageView';
import { SettingsView } from './views/SettingsView';
import { SignalComposerView } from './views/SignalComposerView';
import { WakeupBriefingCanvas } from './views/WakeupBriefingCanvas';
import { isColdBand } from '../engine/warmthBand';
import { type BriefPhase, SkyScene } from './scenes/sky/SkyScene';
import { getScaleLabel } from './scenes/sky/scaleGlyphs';
import { querySkyRefs, type SkyRefs } from './scenes/sky/skyRefs';
import { createKeyboardAdapter, InputAdapterSlot, IntentDispatcher, isFormField, type Intent } from './input';

const CHAR_MAP = characters;

interface CachedShellRefs {
  stage: HTMLElement | null;
  warmthPill: HTMLElement | null;
  warmthFill: HTMLElement | null;
  warmthQual: HTMLElement | null;
  horizonArcHud: HTMLElement | null;
  horizonArcFill: SVGCircleElement | null;
  surveyDots: HTMLElement | null;
  driftFlag: HTMLElement | null;
  codexUnreadDot: HTMLElement | null;
  archiveCodexHint: HTMLButtonElement | null;
  skyPsycheWhisper: HTMLElement | null;
  skyPsycheVoice: HTMLElement | null;
  skyPsycheLine: HTMLElement | null;
  vernierNeedle: HTMLElement | null;
  waveLabel: HTMLElement | null;
  vernierTrack: HTMLElement | null;
  dreamRibbon: HTMLElement | null;
  dreamCaption: HTMLElement | null;
  humanityReg: HTMLElement | null;
  regBandLabel: HTMLElement | null;
  regFill: HTMLElement | null;
  commsPanel: HTMLElement | null;
  overseerPanel: HTMLElement | null;
  overseerHeaderGlyph: HTMLElement | null;
  bootScreen: HTMLElement | null;
  opticsLayer: HTMLElement | null;
  minigameLayer: HTMLElement | null;
  dreamLayer: HTMLElement | null;
}

/**
 * Top-level scene coordinator orchestrating:
 * - Seamless Prologue -> Live-Cosmos Integrated Title -> Diegetic Star Map
 * - Progressive HUD reveal via stage.dataset.introStage
 * - Direct Sky -> Minigame -> Sky loop (no intermediate target_inspect screen)
 * - Subtle qualitative Warmth presentation & 2D Dreamscape / Overseer Audits
 */
export class UIController {
  private readonly root: HTMLElement;
  private readonly store: StateStore;
  private readonly settingsStore: SettingsStore;
  private readonly audio: AudioEngine;
  private readonly voice: VoiceEngine;
  private readonly minigames: MinigameRegistry;
  private readonly codexEngine: CodexEngine;
  private readonly telemetry: TelemetryLogger;
  private readonly transitions: TransitionDirector;
  private readonly statusShift: StatusShiftOverlay;
  private readonly bootView: BootView;
  private readonly wakeupCanvas: WakeupBriefingCanvas;
  private readonly entryIrisStage: OpticalIrisStageView;
  private readonly dialogueFeed: DialogueFeedView;
  private readonly minigameHost: MinigameHostView;
  private readonly settingsView: SettingsView;
  private readonly codexView: CodexView;
  private readonly shiftDirector: ShiftDirector;
  private readonly dreamDirector: DreamDirector;
  private readonly comms: CommsController;
  private readonly dreamCtl: DreamController;
  private readonly prologue: PrologueController;
  private readonly signalComposerView: SignalComposerView;
  private readonly endgameCinema: LazyEndgameCinema;
  private readonly endingView: EndingView;

  private optics!: OpticsScene;
  private showcase!: TargetShowcaseScene;
  private dream!: DreamCanvas;

  private shellRefs!: CachedShellRefs;
  private hud: Binding | null = null;
  /** Every player action goes through here: buttons, keyboard, dev console, Playwright. */
  readonly intents = new IntentDispatcher((intent) => this.handleIntent(intent));
  /** Input devices that produce intents (keyboard now, gamepad in Phase 6). */
  private readonly inputAdapters = new InputAdapterSlot((intent) => this.intents.dispatch(intent));
  private opticsRefs!: SkyRefs;
  private sky!: SkyScene;
  private readonly onResizeBound = () => this.sky.view.updateTrackHeight();

  private lastInspectHidden: boolean | null = null;



  private activeMinigameTargetId: string | null = null;
  private isDivingToMinigame = false;
  private lastMinigameDecodedSpec: AnomalySpec | null = null;
  private suppressMinigamePullback = false;

  private lastScannedSig = '';
  private lastDecodedSig = '';
  private lastIntroStageSig = '';
  private lastShiftGateSig = -1;
  private lastMode: GameMode = 'boot';
  private lastVisSig = '';
  private lastDreamRegSig = '';
  private lastOverseerBaySig = '';
  private lastMgProfileSig = '';
  private lastDreamCaptionSig = '';
  private lastOpticsParamSig = '';
  private lastOpticsDecodedSig = '';
  private lastOpticsFidelity = -1;
  private lastDreamStateSig = '';
  private lastDreamAnomalySig = '';
  private devAnomalyOverride: {
    fractalStage: number;
    skyShellCoverage: number;
    dreamCrackBleed: number;
  } | null = null;
  private lastReticleBriefSig = '';
  private lastAudioMoodSig = '';
  private lastMusicCtxSig = '';
  private avatarAnimRaf = 0;
  private unbindVoiceSub: (() => void) | null = null;

  private readonly hibernationInterlude: HibernationInterludeView;
  private readonly dreamRitual: DreamRitualOverlay;
  private readonly dreamWorld: DreamWorldScene;


  private postTarget2Timer: number | null = null;
  private briefPhase: BriefPhase = 'idle';
  private briefHandoverTimer: number | null = null;
  private briefFadeTimer: number | null = null;
  private readonly consoleCapture = new ConsoleRingBuffer();
  private readonly feedbackUrlEnabled: boolean;
  private feedbackOverlay: FeedbackOverlay | null = null;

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
    this.root = root;
    this.store = store;
    this.settingsStore = settingsStore ?? new SettingsStore();
    this.audio = audio;
    this.voice = voice;
    this.consoleCapture.install();
    this.feedbackUrlEnabled =
      typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('feedback') === '1';
    const onEndingTriggered = (endingId: string) => {
      const normalized = this.store.evaluateEndingDetail().id;
      const st = this.store.getState();
      this.endingView.show(st, normalized || endingId);
    };
    const dreamDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue), undefined, {
      onEnding: onEndingTriggered,
    });
    const overseerDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue), undefined, {
      onEnding: onEndingTriggered,
    });
    const prologueDialogue = new DialogueRunner(store, () => {});
    this.minigames = minigames;
    this.codexEngine = new CodexEngine();
    this.telemetry = new TelemetryLogger(store.getState());
    this.shiftDirector = new ShiftDirector();
    this.dreamDirector = new DreamDirector();

    this.renderShell();
    const stageEl = this.root.querySelector<HTMLElement>('.stage')!;
    this.transitions = new TransitionDirector(this.root);
    this.statusShift = new StatusShiftOverlay(stageEl, audio);
    this.hibernationInterlude = new HibernationInterludeView(stageEl, audio);
    this.dreamRitual = new DreamRitualOverlay(stageEl);
    this.dreamWorld = new DreamWorldScene(
      this.root.querySelector<HTMLElement>('#dream-cloud-mount')!,
      {
        onEnterPersona: (personaId, originNorm) => this.dreamCtl.enterPersonaFromCloud(personaId, originNorm),
        onMemoryFlash: (flash) => this.dreamCtl.showDreamCloudFlashToast(flash),
        onAudioCue: (cue) => this.audio.playCue(cue),
        onWakeThreshold: () => this.dreamCtl.handleDreamWakeThreshold(),
        onFirstExplore: () => {
          this.root.querySelector('#dream-cloud-explore-hint')?.classList.add('is-faded');
        },
      }
    );
    this.bootView = new BootView(this.root);
    this.bootView.populate();
    this.wakeupCanvas = new WakeupBriefingCanvas(this.root.querySelector<HTMLElement>('#wakeup-canvas-mount')!);
    this.wakeupCanvas.setCaptions(uiCopy.wakeupAnim);
    this.entryIrisStage = new OpticalIrisStageView(
      this.root.querySelector<HTMLElement>('#reticle-brief')!,
      this.root.querySelector<HTMLElement>('#reticle-brief-canvas-mount')!
    );
    this.sky = new SkyScene({
      root: this.root,
      refs: this.opticsRefs,
      store,
      settingsStore: this.settingsStore,
      audio,
      minigames,
      shiftDirector: this.shiftDirector,
      entryIrisStage: this.entryIrisStage,
      optics: () => this.optics,
      isSkyEngaged: () =>
        this.activeMinigameTargetId !== null || this.isDivingToMinigame || this.dreamCtl.isEnteringDream,
      hasActiveInstrument: () => this.activeMinigameTargetId !== null,
      isOverlayOpen: () => this.isSkyOverlayOpen(),
      briefPhase: () => this.briefPhase,
      syncLockedBrief: (show, spec, minigameId, sig) => this.syncLockedBrief(show, spec, minigameId, sig),
      enterTargetMinigame: (targetId) => this.enterTargetMinigame(targetId),
    });
    this.dialogueFeed = new DialogueFeedView(this.root, store, audio, voice, this.telemetry);
    this.dialogueFeed.setTargetLinkHandler((targetId) => this.focusTargetFromDialogue(targetId));
    this.minigameHost = new MinigameHostView(
      this.root,
      store,
      audio,
      minigames,
      this.telemetry
    );
    this.comms = new CommsController(
      {
        root: this.root,
        store,
        audio,
        voice,
        scheduler,
        dialogueFeed: this.dialogueFeed,
        commsDialogue: dialogue,
        futureDialogue: new DialogueRunner(store, (cue) => audio.playCue(cue)),
        shiftDirector: this.shiftDirector,
        minigameHost: this.minigameHost,
      },
      {
        hasActiveTarget: () => this.activeMinigameTargetId !== null,
        hideSkyPsycheWhisper: () => this.sky.whisper.hide(),
        hideInstrumentBrief: () => this.hideInstrumentBrief(),
        enterDreamCloudSequence: () => this.dreamCtl.enterDreamCloudSequence(),
        onFirstCallClosed: () => {
          this.sky.setVernierNudge(true);
        },
      }
    );
    this.dreamCtl = new DreamController(
      {
        root: this.root,
        store,
        audio,
        voice,
        scheduler,
        dialogueFeed: this.dialogueFeed,
        dreamDialogue,
        overseerDialogue,
        dreamRitual: this.dreamRitual,
        dreamWorld: this.dreamWorld,
        dreamDirector: this.dreamDirector,
        shiftDirector: this.shiftDirector,
        transitions: this.transitions,
        wakeupCanvas: this.wakeupCanvas,
        comms: this.comms,
        late: () => ({
          dream: this.dream,
          optics: this.optics,
          feedbackOverlay: this.feedbackOverlay,
          shellRefs: this.shellRefs,
        }),
      },
      {
        clearTimers: () => this.clearTimers(),
        hideSkyPsycheWhisper: () => this.sky.whisper.hide(),
        hideInstrumentBrief: () => this.hideInstrumentBrief(),
        tearDownInstrument: () => {
          this.suppressMinigamePullback = true;
          this.minigameHost.destroy();
          this.suppressMinigamePullback = false;
          this.isDivingToMinigame = false;
          this.activeMinigameTargetId = null;
          this.root.querySelector('#minigame-layer')?.classList.add('hidden');
          this.showcase?.setMinigameBackdropMode(null);
          this.showcase?.setActive(false);
        },
        syncStateToUI: (state) => this.syncStateToUI(state),
        invalidateVisibility: () => {
          this.lastVisSig = '';
        },
        modeToSelector: (mode) => this.modeToSelector(mode),
        getDevAnomalyOverride: () => this.devAnomalyOverride,
      }
    );
    this.prologue = new PrologueController(
      {
        root: this.root,
        store,
        audio,
        voice,
        telemetry: this.telemetry,
        dialogueFeed: this.dialogueFeed,
        prologueDialogue,
        bootView: this.bootView,
        wakeupCanvas: this.wakeupCanvas,
        transitions: this.transitions,
        late: () => ({ dream: this.dream, optics: this.optics }),
      },
      {
        clearTimers: () => this.clearTimers(),
        applyIntroOpticsConstraints: (stage) => this.sky.applyIntroOpticsConstraints(stage),
        startIdleDragHintTimer: () => this.sky.startIdleDragHintTimer(),
        syncAudioMusic: (state) => this.syncAudioMusic(state),
        closeEndOverlays: () => {
          this.signalComposerView.close();
          this.endgameCinema.hide();
          this.endingView.hide();
        },
        resetIntroSkyHints: () => this.sky.resetIntroSkyHints(),
        enterDreamVariant: (variant) => this.dreamCtl.enterDreamVariant(variant),
      }
    );
    this.settingsView = new SettingsView(this.root, this.settingsStore, audio, {
      onRestartRun: () => this.resetRunState(),
      onExportTelemetry: () => this.telemetry.downloadSummary(this.store.getState()),
      onOpenChange: () => this.syncModalPauseState(),
    });
    this.codexView = new CodexView(this.root, store, audio, this.codexEngine, {
      onFocusTarget: (targetId) => {
        if (this.store.getState().scannedAnomalyIds.includes(targetId)) {
          this.enterTargetMinigame(targetId);
        } else {
          this.optics?.slewToAnomaly(targetId);
        }
      },
      onLaunchCapstone: () => {
        // Fetch the finale chunk while the player composes the signal.
        void this.endgameCinema.preload();
        this.signalComposerView.open();
      },
      onOpenChange: () => this.syncModalPauseState(),
    });
    this.signalComposerView = new SignalComposerView(stageEl, store, audio, {
      onTransmit: () => {
        const detail = this.store.evaluateEndingDetail();
        this.store.recordEnding(detail.id, detail.variant);
        const latest = this.store.getState();
        const showDev =
          typeof window !== 'undefined' && window.location.search.includes('dev=1');
        this.endgameCinema.play({
          state: latest,
          endingId: detail.id,
          phase: 'both',
          showDevControls: showDev,
          onComplete: () => {
            this.endingView.show(this.store.getState(), detail.id);
          },
        });
      },
      onClose: () => {},
    });
    this.endgameCinema = new LazyEndgameCinema(stageEl, audio);
    this.endingView = new EndingView(stageEl, audio, {
      onReplayFinale: () => {
        const st = this.store.getState();
        const showDev =
          typeof window !== 'undefined' && window.location.search.includes('dev=1');
        this.endgameCinema.play({
          state: st,
          endingId: st.endingId ?? undefined,
          phase: 'reply',
          showDevControls: showDev,
          onComplete: () => {
            this.endingView.show(
              this.store.getState(),
              st.endingId ?? 'ending_sweet_spot'
            );
          },
        });
      },
      onReturnToTitle: () => {
        this.store.returnToTitle();
        this.prologue.enterTitleOverlay(true);
      },
      onStartNewRun: () => this.resetRunState(),
      onExportPlaytestTelemetry: () => this.telemetry.downloadSummary(this.store.getState()),
    });
    this.minigameHost.setExitRequestCallback((preserveDecoded, decodedSpec) => {
      if (this.activeMinigameTargetId !== null && !this.suppressMinigamePullback) {
        this.exitTargetMinigame(decodedSpec, preserveDecoded);
      } else {
        this.minigameHost.destroy(preserveDecoded);
      }
    });
    this.minigameHost.setActiveChangeCallback((mgId) => {
      if (this.shellRefs?.stage) {
        this.shellRefs.stage.dataset.minigame = mgId !== null ? '1' : '0';
      }
      this.syncAudioMusic(this.store.getState());
    });
  }

  attachRenderers(optics: OpticsScene, showcase: TargetShowcaseScene, dream: DreamCanvas): void {
    this.optics = optics;
    this.showcase = showcase;
    this.dream = dream;
    this.minigameHost.attachShowcase(showcase);
    this.sky.mount();
    this.renderBearingIndex();
    this.bindUIEvents();
    window.addEventListener('resize', this.onResizeBound);
    this.sky.view.updateTrackHeight();
    this.feedbackOverlay = new FeedbackOverlay({
      settingsStore: this.settingsStore,
      getContext: () => this.buildFeedbackContextSnapshot(),
      onBeforeOpen: () => {
        this.setFeedbackAudioSuppressed(true);
      },
      captureScreenshot: () => {
        const stageEl = this.shellRefs?.stage;
        if (!stageEl) return Promise.resolve(null);
        return captureStageScreenshot(stageEl, [
          () => this.optics?.renderForCapture?.() ?? null,
          () => this.dream?.renderForCapture?.() ?? null,
          () => this.dreamWorld?.renderForCapture?.() ?? null,
          () => this.showcase?.renderForCapture?.() ?? null,
        ]);
      },
      getTelemetrySummary: () => this.telemetry.exportSummary(this.store.getState()),
      onOpenChange: (open) => {
        this.setFeedbackAudioSuppressed(open);
        this.syncModalPauseState();
        if (!open && this.dreamCtl.pendingOverseerInterruptKnot) {
          const deferredKnot = this.dreamCtl.pendingOverseerInterruptKnot;
          this.dreamCtl.pendingOverseerInterruptKnot = null;
          this.dreamCtl.triggerOverseerInterrogation(deferredKnot);
        }
      },
    });
    this.applyUserSettings(this.settingsStore.getSettings());
    this.settingsStore.subscribe((settings) => this.applyUserSettings(settings));
    this.hud = mountHud(this.store, this.shellRefs, {
      codexView: this.codexView,
      getAnomalySpecs: () => this.optics.getAnomalySpecs(),
      getUnlockedAnomalyIds: (state) => this.getUnlockedAnomalyIds(state),
    });
    this.store.subscribe((state) => this.syncStateToUI(state));
    this.store.subscribeStatusShift((ev) => {
      if (
        ev.title.endsWith(` ${uiCopy.statusAlerts.targetLocked.titleSuffix}`) ||
        ev.title === uiCopy.statusAlerts.targetLocked.fallbackTitle
      ) {
        return;
      }
      if (this.store.getState().introStage !== 'complete' && ev.tone === 'discovery') return;
      if (ev.tone === 'discovery' && this.minigameHost.isActive()) return;
      this.statusShift.show(ev);
    });
    this.bindAvatarVoiceLoop();

    // Director Overlay: always in `npm run dev`, opt-in via ?dev=1 on playtest builds, stripped from release builds.
    if (
      import.meta.env.VITE_DEV_TOOLS !== '0' &&
      (import.meta.env.DEV || new URLSearchParams(window.location.search).get('dev') === '1')
    ) {
      void import('./DevHarness').then(({ DevHarness, createDevBridge }) => {
        new DevHarness(this.store, this.audio, this.voice, this.minigames, createDevBridge(this));
      });
    }

    this.initializeEntryPresentation();
  }

  private initializeEntryPresentation(): void {
    const state = this.store.getState();
    if (this.store.hasSavedProgress() && state.introStage !== 'prologue') {
      this.prologue.resumeModeAfterTitle = state.mode === 'dream_2d' ? 'dream_2d' : 'waking_3d';
      if (state.mode !== 'boot') {
        this.store.setMode('boot');
      }
      this.prologue.enterTitleOverlay(true);
      return;
    }

    if (state.mode === 'dream_2d' && !this.dreamCtl.activeDreamSnapshot) {
      this.dreamCtl.startDreamDialogue('dream_shift1_audit');
      return;
    }

    if (state.mode === 'boot') {
      this.prologue.enterPrologueBreath();
    } else if (state.mode === 'waking_3d') {
      this.sky.applyIntroOpticsConstraints(state.introStage);
      if (state.introStage === 'scan_target_1') {
        this.sky.startIdleDragHintTimer();
      } else if (state.introStage === 'scan_target_calib2') {
        this.showSkyGuidanceWhisper(
          'psyche_clinical',
          'Home bearing locked. Sweep to [[target:fraunhofer_prism_knot|M57 Spectral Shell]] to match its wavelength spectrum.'
        );
      }
    }
  }

  private applyUserSettings(s: UserSettings): void {
    this.audio.setMix({
      muted: !s.masterEnabled,
      master: s.masterVolume,
      ambience: s.musicVolume,
      sfx: s.sfxVolume,
      musicEnabled: s.musicEnabled,
      sfxEnabled: s.sfxEnabled,
      voiceDuckingEnabled: s.voiceDucking,
    });
    this.voice.setEnabled(s.masterEnabled && s.voiceEnabled);
    this.voice.setVolume?.(s.voiceVolume);
    platform.setHapticsEnabled(s.hapticsEnabled);
    this.dialogueFeed.setPacingMode(s.dialoguePacing);
    if (!s.autoEngageInstrument) {
      this.sky.cancelAutoDive(false);
    }

    const stage = this.root.querySelector<HTMLElement>('.stage');
    if (stage) {
      stage.dataset.textSize = s.textSize;
    }
    this.feedbackOverlay?.setFloatingPillVisible(s.feedbackMode || this.feedbackUrlEnabled);
  }

  private setFeedbackAudioSuppressed(suppressed: boolean): void {
    const voiceWithSuppression = this.voice as VoiceEngine & {
      setSuppressed?: (flag: boolean) => void;
    };
    if (typeof voiceWithSuppression.setSuppressed === 'function') {
      voiceWithSuppression.setSuppressed(suppressed);
    } else if (suppressed) {
      this.voice.stop();
    }
    const audioWithSuppression = this.audio as AudioEngine & {
      setModalAudioSuppression?: (mode: 'none' | 'muted') => void;
    };
    audioWithSuppression.setModalAudioSuppression?.(suppressed ? 'muted' : 'none');
  }

  private syncModalPauseState(): void {
    const paused =
      this.settingsView.isOpen() ||
      this.codexView.isOpen() ||
      Boolean(this.feedbackOverlay?.isOpen());
    if (paused && this.briefPhase === 'locked') {
      this.hideInstrumentBrief();
    }
    this.minigameHost.setPaused(paused);
  }

  getOpticsMount(): HTMLElement {
    return this.root.querySelector<HTMLElement>('#optics-mount')!;
  }

  getShowcaseMount(): HTMLElement {
    return this.root.querySelector<HTMLElement>('#showcase-mount')!;
  }

  getDreamMount(): HTMLElement {
    return this.root.querySelector<HTMLElement>('#dream-mount')!;
  }

  private renderShell(): void {
    this.root.innerHTML = renderShellHtml();
    this.cacheDomRefs();
  }

  private cacheDomRefs(): void {
    const q = <T extends Element = HTMLElement>(sel: string) => this.root.querySelector<T>(sel);
    this.shellRefs = {
      stage: q('.stage'),
      warmthPill: q('#hud-warmth-pill'),
      warmthFill: q('#hud-warmth-fill'),
      warmthQual: q('#hud-warmth-qual'),
      horizonArcHud: q('#hud-horizon-arc'),
      horizonArcFill: q<SVGCircleElement>('#hud-horizon-arc-fill'),
      surveyDots: q('#hud-survey-dots'),
      driftFlag: q('#hud-drift-flag'),
      codexUnreadDot: q('#codex-unread-dot'),
      archiveCodexHint: q<HTMLButtonElement>('#btn-archive-codex-hint'),
      skyPsycheWhisper: q('#sky-psyche-whisper'),
      skyPsycheVoice: q('#sky-psyche-voice'),
      skyPsycheLine: q('#sky-psyche-line'),
      vernierNeedle: q('#vernier-needle'),
      waveLabel: q('#wave-label'),
      vernierTrack: q('#vernier-track'),
      dreamRibbon: q('#dream-ribbon'),
      dreamCaption: q('#dream-caption'),
      humanityReg: q('#humanity-register'),
      regBandLabel: q('#register-band-label'),
      regFill: q('#register-fill'),
      commsPanel: q('#comms-panel'),
      overseerPanel: q('#overseer-panel'),
      overseerHeaderGlyph: q('#overseer-header-glyph'),
      bootScreen: q('#boot-screen'),
      opticsLayer: q('#optics-layer'),
      minigameLayer: q('#minigame-layer'),
      dreamLayer: q('#dream-layer'),
    };
    this.opticsRefs = querySkyRefs(this.root);
  }

  private startAvatarLoopIfNeeded(): void {
    if (this.avatarAnimRaf) return;
    const tick = () => {
      const speaker = this.voice.getActiveSpeaker();
      if (speaker === null) {
        this.avatarAnimRaf = 0;
        updateAvatarVoiceAnimations(this.root, null, 0);
        return;
      }
      updateAvatarVoiceAnimations(this.root, speaker, this.voice.getAmplitude());
      this.avatarAnimRaf = requestAnimationFrame(tick);
    };
    tick();
  }

  private bindAvatarVoiceLoop(): void {
    this.unbindVoiceSub?.();
    const sub = this.voice.subscribe?.((speaker) => {
      if (speaker !== null) {
        this.startAvatarLoopIfNeeded();
      } else {
        if (this.avatarAnimRaf) {
          cancelAnimationFrame(this.avatarAnimRaf);
          this.avatarAnimRaf = 0;
        }
        updateAvatarVoiceAnimations(this.root, null, 0);
      }
    });
    this.unbindVoiceSub = typeof sub === 'function' ? sub : null;
    if (this.voice.getActiveSpeaker() !== null) {
      this.startAvatarLoopIfNeeded();
    }
  }

  private clearTimers(): void {
    this.dialogueFeed.clearReplyBeatTimer();
    this.prologue.clearTimers();
    this.sky.clearTimers();
    this.comms.cancelProactiveTimer();
    if (this.postTarget2Timer !== null) {
      window.clearTimeout(this.postTarget2Timer);
      this.postTarget2Timer = null;
    }
    this.dreamCtl.clearTimers();
    this.hideInstrumentBrief();
    this.isDivingToMinigame = false;
    this.dreamCtl.isEnteringDream = false;
  }

  private clearBriefTransitionTimers(): void {
    if (this.briefHandoverTimer !== null) {
      window.clearTimeout(this.briefHandoverTimer);
      this.briefHandoverTimer = null;
    }
    if (this.briefFadeTimer !== null) {
      window.clearTimeout(this.briefFadeTimer);
      this.briefFadeTimer = null;
    }
  }

  private hideInstrumentBrief(): void {
    this.clearBriefTransitionTimers();
    this.briefPhase = 'idle';
    this.lastReticleBriefSig = '';
    this.lastInspectHidden = true;
    this.entryIrisStage.hide();
    const refs = this.opticsRefs;
    if (refs?.reticleBrief) {
      refs.reticleBrief.classList.add('hidden');
      delete refs.reticleBrief.dataset.briefPhase;
      delete refs.reticleBrief.dataset.minigameId;
    }
    if (refs?.inspectBtn) {
      refs.inspectBtn.classList.add('hidden');
    }
  }

  private populateInstrumentBrief(spec: AnomalySpec, chosenMgId: string): void {
    const refs = this.opticsRefs;
    if (!refs?.reticleBrief) return;
    const scaleLabel = getScaleLabel(spec.scaleClass);
    const distLabel = spec.distanceLabel ?? spec.bandName;
    const sch = getInstrumentSchematic(chosenMgId);
    const entry = this.minigames.getEntry(chosenMgId);
    const code = entry?.instrumentCode ?? chosenMgId.toUpperCase();
    const verb = spec.actionVerb ?? 'CALIBRATE';
    const ctaText = `${verb} · ${code} [SPACE] ▸`;
    if (refs.reticleBriefMeta) refs.reticleBriefMeta.textContent = `${scaleLabel} · ${distLabel} · ${code}`;
    if (refs.reticleBriefTitle) refs.reticleBriefTitle.textContent = spec.label;
    if (refs.reticleBriefWhy) refs.reticleBriefWhy.textContent = spec.preScanBrief?.whyNow ?? spec.subtitle;
    if (refs.reticleBriefGoal) refs.reticleBriefGoal.textContent = `GOAL · ${sch.goalWord}`;
    if (refs.reticleBriefHow) refs.reticleBriefHow.textContent = sch.howToPlay;
    this.sky.setInspectLabel(ctaText);
    refs.reticleBrief.dataset.minigameId = chosenMgId;
    this.entryIrisStage.show({
      mode: 'entry',
      minigameId: chosenMgId,
      phase: 'locked',
      accentTone: isColdBand(this.store.getState().humanity) ? 'cold' : 'warm',
      autoDiveProgress: 0,
    });
  }

  private isSkyOverlayOpen(): boolean {
    const commsOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
    return (
      this.settingsView.isOpen() ||
      this.codexView.isOpen() ||
      this.signalComposerView.isOpen() ||
      this.endgameCinema.isOpen() ||
      this.endingView.isOpen() ||
      commsOpen
    );
  }

  // ==================== INTERACTIVE PROLOGUE & LIVE-COSMOS TITLE ====================

  private getUnlockedAnomalyIds(state: GameState): string[] {
    return this.shiftDirector.getUnlockedAnomalyIds(state);
  }

  private renderBearingIndex(): void {
    this.sky.renderBearingIndex((id, alreadyScanned) => {
      this.audio.playCue('slew');
      this.sky.suppressedBriefTargetId = null;
      const isDecoded = this.store.getState().decodedMinigameTargets.includes(id);
      if (alreadyScanned && !isDecoded) {
        this.enterTargetMinigame(id);
      } else {
        this.optics.slewToAnomaly(id);
      }
    });
  }

  private bindUIEvents(): void {
    const unlock = () => this.audio.unlock();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    this.root.querySelectorAll<HTMLElement>('.etched-action, .title-primary-cta').forEach((el) => {
      el.addEventListener('mouseenter', () => this.audio.playHoverTick());
    });

    const send = (intent: Intent) => () => {
      this.intents.dispatch(intent);
    };
    this.bootView.bindActions({
      onAdvancePrologue: send({ type: 'prologue.advance' }),
      onChoosePrologue: (index) => this.intents.dispatch({ type: 'prologue.choose', index }),
      onPrimaryAction: send({ type: 'title.primary' }),
      onConfirmNewRun: send({ type: 'run.new' }),
      onOpenSettings: send({ type: 'settings.open' }),
      onSelectShift: (shift) => this.intents.dispatch({ type: 'run.startFromShift', shift }),
    });

    const clickIntents: Array<[string, Intent]> = [
      ['#btn-settings', { type: 'settings.toggle' }],
      ['#btn-zoom-in', { type: 'sky.zoom', direction: 'in' }],
      ['#btn-zoom-out', { type: 'sky.zoom', direction: 'out' }],
      ['#btn-enter-inspect', { type: 'sky.inspectFocused' }],
      ['#btn-hold-auto-dive', { type: 'sky.holdAutoDive' }],
      ['#btn-archive-codex-hint', { type: 'codex.openArchiveHint' }],
      ['#btn-codex', { type: 'codex.toggle' }],
      ['#btn-future-close', { type: 'future.close' }],
      ['#btn-open-comms', { type: 'comms.open' }],
      ['#btn-comms-close', { type: 'comms.close' }],
      ['#btn-toast-open', { type: 'toast.open' }],
      ['#btn-toast-dismiss', { type: 'toast.dismiss' }],
      ['#btn-enter-dream', { type: 'dream.enter' }],
      ['#mg-btn-guide', { type: 'instrument.closeGuide' }],
    ];
    for (const [selector, intent] of clickIntents) {
      this.root.querySelector(selector)?.addEventListener('click', send(intent));
    }

    this.root.querySelector('#minigame-mount')?.addEventListener('pointerdown', send({ type: 'instrument.dismissBrief' }));
    this.root.querySelector('#reticle-brief')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement | null)?.closest('#btn-hold-auto-dive')) return;
      this.intents.dispatch({ type: 'instrument.dismissBrief' });
    });

    this.root.querySelector('#sky-psyche-whisper')?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('.dialogue-target-link');
      if (!btn) return;
      e.stopPropagation();
      const targetId = btn.dataset.targetLink;
      if (targetId) this.intents.dispatch({ type: 'sky.focusTarget', targetId });
    });

    this.inputAdapters.add(
      createKeyboardAdapter({
        ignore: (e) => Boolean(this.feedbackOverlay?.isOpen()) || isFormField(e.target),
        capture: (e) =>
          this.endgameCinema.handleKeyDown(e) ||
          this.hibernationInterlude.handleKeyDown(e) ||
          this.dreamRitual.isActive(),
        onKeyUp: (e) => {
          this.endgameCinema.handleKeyUp(e);
        },
      })
    );
  }

  /** The game's response to every player intent (buttons, keyboard, dev console, Playwright). */
  private handleIntent(intent: Intent): boolean {
    switch (intent.type) {
      case 'prologue.advance':
        this.prologue.advancePrologue();
        return true;
      case 'prologue.choose':
        this.prologue.choosePrologueOption(intent.index);
        return true;
      case 'title.primary':
        this.prologue.handleTitlePrimaryAction();
        return true;
      case 'run.new':
        this.resetRunState();
        return true;
      case 'run.startFromShift':
        this.audio.playCue('boot_click');
        this.endingView.hide();
        this.endgameCinema.hide();
        this.signalComposerView.close();
        this.store.startFromShift(intent.shift);
        this.prologue.enterTitleOverlay(true);
        this.prologue.handleTitlePrimaryAction();
        return true;
      case 'settings.open':
        this.audio.playCue('choice');
        this.settingsView.open();
        return true;
      case 'settings.toggle':
        this.audio.playCue('choice');
        this.codexView.close();
        this.settingsView.toggle();
        return true;
      case 'sky.zoom':
        if (intent.direction === 'in') {
          this.audio.playCue('zoom_in');
          this.optics.zoomBy(0.72);
        } else {
          this.audio.playCue('zoom_out');
          this.optics.zoomBy(1.38);
        }
        return true;
      case 'sky.inspectFocused':
        if (!this.sky.focusedSpec) return false;
        this.enterTargetMinigame(this.sky.focusedSpec.id);
        return true;
      case 'sky.holdAutoDive':
        this.audio.playCue('tick');
        this.sky.cancelAutoDive(true);
        return true;
      case 'sky.focusTarget':
        this.focusTargetFromDialogue(intent.targetId);
        return true;
      case 'instrument.closeGuide':
        if (this.briefPhase !== 'handover' && this.briefPhase !== 'fading') return false;
        this.hideInstrumentBrief();
        this.minigameHost.setBriefingHold(false);
        return true;
      case 'instrument.dismissBrief':
        if (
          this.activeMinigameTargetId === null ||
          (this.briefPhase !== 'handover' && this.briefPhase !== 'fading' && this.briefPhase !== 'diving')
        ) {
          return false;
        }
        this.hideInstrumentBrief();
        this.minigameHost.setBriefingHold(false);
        return true;
      case 'codex.toggle':
        this.audio.playCue('choice');
        this.settingsView.close();
        this.comms.closeSiblingComms();
        this.codexView.toggle();
        return true;
      case 'codex.openArchiveHint':
        this.audio.playCue('choice');
        this.settingsView.close();
        this.comms.closeSiblingComms();
        this.codexView.open('world', 'inst_prior_copies');
        return true;
      case 'comms.open':
        this.audio.playCue('comms_ping');
        this.codexView.close();
        this.comms.openSiblingComms();
        return true;
      case 'comms.close':
        this.audio.playCue('tick');
        this.comms.closeSiblingComms();
        return true;
      case 'toast.open':
        this.audio.playCue('comms_ping');
        this.codexView.close();
        this.settingsView.close();
        if (this.store.getState().mode !== 'waking_3d') {
          this.optics.setAmbientDrift(false);
          this.store.setMode('waking_3d');
        }
        this.comms.openSiblingComms();
        return true;
      case 'toast.dismiss':
        this.audio.playCue('tick');
        this.comms.hideCommsToast();
        return true;
      case 'future.close':
        this.voice.stop();
        this.root.querySelector('#future-panel')?.classList.add('hidden');
        return true;
      case 'dream.enter':
        this.requestEnterDream();
        return true;
      case 'feedback.capture':
        if (!this.settingsStore.getSettings().feedbackMode) {
          this.settingsStore.patch({ feedbackMode: true });
        }
        void this.feedbackOverlay?.openCapture('capture');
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
      default: {
        const unhandled: never = intent;
        console.warn('[intents] unhandled intent', unhandled);
        return false;
      }
    }
  }

  private requestEnterDream(): void {
    const st = this.store.getState();
    const mandate = this.shiftDirector.getMandateStatus(this.store, st);
    if (mandate.canTransmitCapstone) {
      this.audio.playCue('choice');
      this.codexView.close();
      void this.endgameCinema.preload();
      this.signalComposerView.open();
      return;
    }
    if (!mandate.canEnterDream && (st.introStage === 'complete' || st.introStage === 'mg_2_done')) {
      this.audio.playCue('tick');
      this.statusShift.show({
        tone: 'discovery',
        title: `Shift ${st.shift} Mandate Pending`,
        detail: mandate.reason ?? 'Complete the required sky calibrations before entering hibernation.',
        prevValue: mandate.requiredDone,
        nextValue: mandate.requiredTotal,
      });
      return;
    }
    this.codexView.close();
    this.dreamCtl.enterDreamCloudSequence();
  }

  /** Esc / gamepad B: close the top-most panel; on the title screen, open Settings. */
  private handleBack(): boolean {
    if (this.signalComposerView.isOpen()) {
      this.audio.playCue('tick');
      this.signalComposerView.close();
      return true;
    }
    if (this.settingsView.isOpen()) {
      this.audio.playCue('tick');
      this.settingsView.close();
      return true;
    }
    if (this.codexView.isOpen()) {
      this.audio.playCue('tick');
      this.codexView.close();
      return true;
    }
    this.statusShift.dismiss();
    this.root.querySelector('#future-panel')?.classList.add('hidden');
    const commsPanel = this.root.querySelector('#comms-panel');
    if (commsPanel && !commsPanel.classList.contains('hidden')) {
      this.comms.closeSiblingComms();
      return true;
    }
    // Quiet Esc shortcut for Settings on Title screen
    const st = this.store.getState();
    if (st.mode === 'boot' && st.introStage === 'title') {
      this.audio.playCue('choice');
      this.settingsView.open();
    }
    return true;
  }

  private isPanelOpen(selector: string): boolean {
    return !this.root.querySelector(selector)?.classList.contains('hidden');
  }

  /** Space / Enter: finish a revealing dialogue line, else inspect the focused, scanned target. */
  private handleAdvance(): boolean {
    if (this.settingsView.isOpen() || this.codexView.isOpen()) return false;
    const overseerOpen = this.isPanelOpen('#overseer-panel');
    const commsOpen = this.isPanelOpen('#comms-panel');
    const stateNow = this.store.getState();
    const focused = this.sky.focusedSpec;
    if ((overseerOpen || commsOpen || stateNow.mode === 'dream_2d') && this.dialogueFeed.isRevealing()) {
      this.dialogueFeed.advanceReveal();
      return true;
    }
    if (
      stateNow.mode === 'waking_3d' &&
      this.activeMinigameTargetId === null &&
      !this.isDivingToMinigame &&
      !overseerOpen &&
      !commsOpen &&
      focused &&
      stateNow.scannedAnomalyIds.includes(focused.id) &&
      !stateNow.decodedMinigameTargets.includes(focused.id)
    ) {
      this.enterTargetMinigame(focused.id);
      return true;
    }
    return false;
  }

  /** The dialogue-choice list that keyboard / gamepad navigation drives right now, if any. */
  private activeChoicesEl(): HTMLElement | null {
    if (this.settingsView.isOpen() || this.codexView.isOpen()) return null;
    const overseerOpen = this.isPanelOpen('#overseer-panel');
    if (overseerOpen) return this.root.querySelector<HTMLElement>('#overseer-choices');
    if (this.isPanelOpen('#comms-panel')) return this.root.querySelector<HTMLElement>('#comms-choices');
    if (this.store.getState().mode === 'dream_2d') return this.root.querySelector<HTMLElement>('#dream-choices');
    return null;
  }

  onOpticsTelemetry(t: OpticsTelemetry): void {
    this.sky.onTelemetry(t);
  }

  /** Locked-brief half of the reticle (the instrument session takes this over next). */
  private syncLockedBrief(show: boolean, spec: AnomalySpec | null, minigameId: string, briefSig: string): void {
    const refs = this.opticsRefs;
    if (refs.reticleBrief && briefSig !== this.lastReticleBriefSig) {
      this.lastReticleBriefSig = briefSig;
      if (show && spec) {
        this.briefPhase = 'locked';
        this.populateInstrumentBrief(spec, minigameId);
        refs.reticleBrief.dataset.briefPhase = 'locked';
        refs.reticleBrief.classList.remove('hidden');
        this.sky.updateAutoDiveUi();
      } else {
        this.briefPhase = 'idle';
        this.entryIrisStage.hide();
        refs.reticleBrief.classList.add('hidden');
        delete refs.reticleBrief.dataset.briefPhase;
        delete refs.reticleBrief.dataset.minigameId;
      }
    }
    const nextInspectHidden = !show;
    if (refs.inspectBtn && nextInspectHidden !== this.lastInspectHidden) {
      this.lastInspectHidden = nextInspectHidden;
      refs.inspectBtn.classList.toggle('hidden', nextInspectHidden);
    }
  }

  onScanComplete(spec: AnomalySpec): void {
    const newlyRecorded = this.store.recordAnomalyScan(spec.id, spec.anomalyGain, spec.label);
    if (!newlyRecorded) return;

    this.telemetry.record('anomaly_scan', this.store.getState(), { targetId: spec.id, gain: spec.anomalyGain });
    this.audio.playCue('scan_lock');
    this.renderBearingIndex();

    const stage = this.store.getState().introStage;
    if (stage === 'complete' || stage === 'mg_2_done') {
      this.comms.maybeTriggerProactiveComms(spec);
    }
  }

  // Kept for compatibility with src/main.ts callback signature
  onShowcaseTelemetry(_t: unknown): void {
    // Target inspect HUD removed; TargetShowcaseScene runs purely as selective minigame 3D backdrop.
  }

  // ==================== DIRECT SKY -> MINIGAME -> SKY LOOP ====================

  private enterTargetMinigame(targetId: string, overrideMinigameId?: string, iterationIndex?: number): void {
    if (!overrideMinigameId && (this.isDivingToMinigame || this.activeMinigameTargetId !== null)) return;
    if (overrideMinigameId && this.isDivingToMinigame) return;
    const spec = this.optics.getAnomalySpecs().find((a) => a.id === targetId);
    if (!spec) return;
    const state = this.store.getState();
    if (!overrideMinigameId && state.decodedMinigameTargets.includes(spec.id)) return;

    this.isDivingToMinigame = true;
    this.comms.closeSiblingComms();
    this.comms.hideCommsToast();
    this.sky.onDiveStart();
    this.clearBriefTransitionTimers();
    this.comms.cancelProactiveTimer();
    this.audio.updateProbeSignal(0, 0, 0);
    this.voice.stop();

    this.suppressMinigamePullback = true;
    this.minigameHost.destroy();
    this.suppressMinigamePullback = false;

    const chosenId = overrideMinigameId ?? this.store.getMinigameIdForTarget(spec.id, spec.minigameId);
    const entry = this.minigames.getEntry(chosenId);
    const resolvedIter = iterationIndex ?? spec.preferredVariantIndex;
    const refs = this.opticsRefs;

    // Snap Zeiss iris shutter arcs cleanly inward (520ms) then fade (320ms) right before optical_dive midpoint (850ms)
    this.populateInstrumentBrief(spec, chosenId);
    if (refs?.reticleBrief) {
      this.briefPhase = 'diving';
      this.lastReticleBriefSig = '';
      refs.reticleBrief.classList.remove('hidden');
      delete refs.reticleBrief.dataset.briefPhase;
      void refs.reticleBrief.offsetWidth;
      refs.reticleBrief.dataset.briefPhase = 'diving';
    }
    this.entryIrisStage.triggerDive(chosenId);
    if (refs?.reticleBriefCountdown) {
      refs.reticleBriefCountdown.classList.add('hidden');
    }
    if (refs?.holdAutoDiveBtn) {
      refs.holdAutoDiveBtn.classList.add('hidden');
    }
    this.briefHandoverTimer = window.setTimeout(() => {
      this.briefHandoverTimer = null;
      if (this.briefPhase !== 'diving') return;
      this.briefPhase = 'fading';
      this.entryIrisStage.setPhase('fading');
      if (refs?.reticleBrief) {
        refs.reticleBrief.dataset.briefPhase = 'fading';
      }
      this.briefFadeTimer = window.setTimeout(() => {
        this.briefFadeTimer = null;
        if (this.briefPhase === 'fading') {
          this.hideInstrumentBrief();
        }
      }, 320);
    }, 520);

    // Preload dynamic JS chunk + plate image during optical_dive so frame 1 is live
    void this.minigameHost.preload(
      chosenId,
      resolvedIter,
      spec.plateId as CosmicPlateId | undefined
    );

    this.audio.playCue('iris_dive');
    this.optics.triggerTransitionDive?.(spec.id);

    this.transitions.play({
      kind: 'optical_dive',
      label: `${entry?.instrumentCode ?? chosenId.toUpperCase()} · ${entry?.title ?? spec.label}`,
      skippable: false,
      tone: isColdBand(state.humanity) ? 'cold' : 'warm',
      fromSelector: '#optics-layer',
      toSelector: '#minigame-layer',
      onMidpoint: () => {
        this.activeMinigameTargetId = spec.id;
        this.lastMinigameDecodedSpec = null;
        this.store.engageTarget(spec.id);

        this.showcase.enterTarget(spec, this.store.getState().opticalFidelity);
        this.suppressMinigamePullback = true;
        try {
          void this.minigameHost.launch(
            spec,
            chosenId,
            (decodedSpec) => {
              this.lastMinigameDecodedSpec = decodedSpec;
            },
            {
              iterationIndex: resolvedIter,
              briefingHoldMs: 900,
            }
          );
        } finally {
          this.suppressMinigamePullback = false;
        }
      },
      onComplete: () => {
        this.isDivingToMinigame = false;
        if (this.activeMinigameTargetId !== null) {
          this.optics.setActive(false);
        }
        this.minigameHost.setBriefingHold(false);
        this.hideInstrumentBrief();
      },
    });
  }

  private exitTargetMinigame(decodedSpec: AnomalySpec | null, preserveDecoded = true): void {
    const resolvedDecoded = decodedSpec ?? this.lastMinigameDecodedSpec;
    const exitedTargetId = resolvedDecoded?.id ?? this.activeMinigameTargetId;
    this.sky.suppressedBriefTargetId = exitedTargetId;
    this.isDivingToMinigame = false;
    this.activeMinigameTargetId = null;
    this.lastMinigameDecodedSpec = null;
    this.hideInstrumentBrief();

    const currState = this.store.getState();
    this.audio.playCue('iris_pullback');
    this.transitions.play({
      kind: 'optical_pullback',
      label: 'RETURNING TO SKY APERTURE…',
      tone: isColdBand(currState.humanity) ? 'cold' : 'warm',
      fromSelector: '#minigame-layer',
      toSelector: '#optics-layer',
      onMidpoint: () => {
        this.optics.setAmbientDrift(false);
        this.optics.triggerPullbackArrival?.();
        this.store.disengageTarget();
        this.renderBearingIndex();

        const updatedState = this.store.getState();
        this.lastOpticsDecodedSig = updatedState.decodedMinigameTargets.join('|');
        this.optics.setDecodedTargetIds?.(
          new Set(updatedState.decodedMinigameTargets),
          resolvedDecoded?.id
        );
      },
      onComplete: () => {
        this.minigameHost.destroy(preserveDecoded);
        this.showcase.setMinigameBackdropMode(null);
        this.showcase.setActive(false);

        const updatedState = this.store.getState();
        const stage = updatedState.introStage;
        const decodedTargets = updatedState.decodedMinigameTargets;
        const completedTarget1 =
          resolvedDecoded?.id === INTRO_TARGET_1_ID || decodedTargets.includes(INTRO_TARGET_1_ID);
        const completedCalib2 =
          resolvedDecoded?.id === INTRO_TARGET_CALIB2_ID || decodedTargets.includes(INTRO_TARGET_CALIB2_ID);
        const completedTarget2 =
          resolvedDecoded?.id === INTRO_TARGET_2_ID || decodedTargets.includes(INTRO_TARGET_2_ID);

        if (completedTarget1 && stage === 'scan_target_1') {
          this.store.setIntroStage('scan_target_calib2');
          this.optics.setMagneticDetentTarget(INTRO_TARGET_CALIB2_ID);
          this.sky.whisper.schedule(pacing.postScan.introTarget1GuidanceDelayMs, () => {
            if (
              this.store.getState().mode === 'waking_3d' &&
              this.store.getState().introStage === 'scan_target_calib2' &&
              !this.minigameHost.isActive()
            ) {
              this.showSkyGuidanceWhisper(
                'psyche_clinical',
                'Home bearing locked. Sweep to [[target:fraunhofer_prism_knot::M57 Spectral Shell]] to match its wavelength spectrum.'
              );
            }
          });
        } else if (completedCalib2 && stage === 'scan_target_calib2') {
          this.optics.setMagneticDetentTarget(null);
          this.store.setIntroStage('mg_1_done');
          this.comms.scheduleProactive(pacing.postScan.siblingToastDelayAfterPullbackMs, () => {
            if (
              this.store.getState().mode === 'waking_3d' &&
              this.store.getState().introStage === 'mg_1_done' &&
              !this.minigameHost.isActive()
            ) {
              this.comms.showProactiveCommsToast(uiCopy.commsToast.introTeaser);
            }
          });
        } else if (completedTarget2 && stage === 'scan_target_2') {
          this.store.setIntroStage('mg_2_done');
          if (this.postTarget2Timer !== null) window.clearTimeout(this.postTarget2Timer);
          this.postTarget2Timer = window.setTimeout(() => {
            this.postTarget2Timer = null;
            if (
              this.store.getState().mode === 'waking_3d' &&
              this.store.getState().introStage === 'mg_2_done' &&
              !this.minigameHost.isActive()
            ) {
              this.comms.pendingShift1SecondCall = true;
              const rawCopy = (uiCopy.commsToast as { postTarget2?: string }).postTarget2;
              const label =
                rawCopy && !/archive bleed/i.test(rawCopy)
                  ? rawCopy
                  : '"You saw the exact same straight edge behind J1419-A. Pick up before we turn in for sleep."';
              this.comms.showProactiveCommsToast(label);
            }
          }, pacing.postScan.postRequiredToastDelayAfterPullbackMs);
        } else if (resolvedDecoded && (stage === 'complete' || stage === 'mg_2_done')) {
          this.sky.whisper.schedule(pacing.postScan.psycheWhisperDelayAfterPullbackMs, () => {
            if (this.store.getState().mode === 'waking_3d' && !this.minigameHost.isActive()) {
              this.showSkyPsycheWhisper(resolvedDecoded);
            }
          });

          this.comms.scheduleProactive(pacing.postScan.siblingToastDelayAfterPullbackMs, () => {
            if (this.store.getState().mode === 'waking_3d' && !this.minigameHost.isActive()) {
              this.comms.maybeTriggerProactiveComms(resolvedDecoded);
            }
          });
        }
      },
    });
  }

  private showSkyPsycheWhisper(spec: AnomalySpec): void {
    const echo = spec.postScanEcho;
    if (!echo?.psycheLine) return;
    this.sky.whisper.show(echo.psycheVoice, echo.psycheLine, pacing.postScan.psycheWhisperDurationMs);
  }

  private showSkyGuidanceWhisper(voiceId: string, lineText: string): void {
    this.sky.whisper.show(voiceId, lineText, null);
  }

  private focusTargetFromDialogue(targetId: string): void {
    this.audio.playCue('slew');
    const commsOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
    if (commsOpen) {
      if (
        this.comms.activeCommsSnapshot?.knot === this.comms.getShift1SecondCallKnot() &&
        targetId === 'carina_rift_nebula' &&
        !this.store.getState().storyFlags?.shift1_sleep_explained
      ) {
        this.store.setStoryFlag('shift1_sleep_explained', true);
      }
      this.comms.closeSiblingComms();
    }
    if (this.activeMinigameTargetId !== null || this.minigameHost.isActive() || this.isDivingToMinigame) {
      return;
    }
    const state = this.store.getState();
    if (state.mode !== 'waking_3d') {
      this.optics.setAmbientDrift(false);
      this.store.setMode('waking_3d');
    }
    if (this.getUnlockedAnomalyIds(state).includes(targetId)) {
      this.optics.slewToAnomaly(targetId);
    }
  }

  private setDevAnomalyOverride(
    override: { fractalStage: number; skyShellCoverage: number; dreamCrackBleed: number } | null
  ): void {
    this.devAnomalyOverride = override;
    this.lastOpticsParamSig = '';
    this.lastDreamAnomalySig = '';
    this.syncStateToUI(this.store.getState());
  }

  private syncHumanityRegister(s: GameState): void {
    this.dreamDirector.syncDreamRegister(
      {
        humanityReg: this.shellRefs.humanityReg,
        regBandLabel: this.shellRefs.regBandLabel,
        regFill: this.shellRefs.regFill,
        dreamRibbon: this.shellRefs.dreamRibbon,
      },
      s,
      this.store,
      (nextPersonaId) => {
        this.audio.playCue('tick');
        const updated = this.store.getState();
        this.dream.setState(
          updated.humanity,
          updated.prunedPersonas.includes(nextPersonaId),
          updated.overseerAuditActive,
          nextPersonaId,
          'base'
        );
      }
    );
  }

  private modeToSelector(mode: GameMode): string {
    switch (mode) {
      case 'boot':
        return '#boot-screen';
      case 'waking_3d':
        return this.activeMinigameTargetId ? '#minigame-layer' : '#optics-layer';
      case 'dream_2d':
      case 'ending':
        return '#dream-layer';
    }
  }

  private syncLayerVisibility(el: HTMLElement | null, isCurrent: boolean): void {
    if (!el) return;
    if (isCurrent) {
      el.classList.remove('hidden', 'is-leaving');
      delete el.dataset.leaveKind;
      delete el.dataset.leaveTone;
    } else if (!el.classList.contains('is-leaving')) {
      el.classList.add('hidden');
    }
  }

  private syncStateToUI(state: GameState): void {
    this.telemetry.observeMode(state);
    const refs = this.shellRefs;

    const scannedSig = state.scannedAnomalyIds.join('|');
    const decodedSig = state.decodedMinigameTargets.join('|');

    // Sync background layers cleanly (keeping live DreamCanvas or OpticsScene alive behind boot overlay,
    // while keeping TargetShowcaseScene lazy until a 3D-backdrop minigame launches!)
    const bootVisual = this.bootView.getVisualMode();
    const isBoot = state.mode === 'boot';
    const isMinigame = state.mode === 'waking_3d' && this.activeMinigameTargetId !== null;
    const bootUsesDream = isBoot && (bootVisual === 'breath' || bootVisual === 'prologue_assistant');
    const bootUsesWakeup = isBoot && (bootVisual === 'prologue_wakeup' || bootVisual === 'prologue_handoff');
    const bootUsesOptics =
      isBoot && (bootVisual === 'title' || (bootUsesWakeup && this.wakeupCanvas.getPhase() === 'anim_aperture'));
    const activeDreamSubmode = state.mode === 'dream_2d' ? this.dreamCtl.dreamSubmode : 'dialogue';
    const visSig = `${state.mode}|${bootVisual}|${bootUsesWakeup ? this.wakeupCanvas.getPhase() : ''}|${isMinigame ? 1 : 0}|${activeDreamSubmode}`;
    const visChanged = visSig !== this.lastVisSig;

    if (visChanged) {
      this.lastVisSig = visSig;
      this.syncLayerVisibility(refs.bootScreen, isBoot);
      this.syncLayerVisibility(refs.opticsLayer, (state.mode === 'waking_3d' && !isMinigame) || bootUsesOptics);
      this.syncLayerVisibility(refs.minigameLayer, isMinigame);
      this.syncLayerVisibility(refs.dreamLayer, state.mode === 'dream_2d' || bootUsesDream);
      if (refs.dreamLayer) {
        refs.dreamLayer.dataset.dreamSubmode = activeDreamSubmode;
      }
      this.sky.view.updateTrackHeight();

      this.optics.setActive((state.mode === 'waking_3d' && !isMinigame) || bootUsesOptics);
      if (!isMinigame) {
        this.showcase.setActive(false);
      }
      const showDreamCloud = state.mode === 'dream_2d' && activeDreamSubmode === 'cloud';
      const showDreamCanvas = (state.mode === 'dream_2d' && activeDreamSubmode === 'dialogue') || bootUsesDream;
      if (bootUsesDream) {
        this.dream.setState(
          this.prologue.prologueCalibHumanity,
          false,
          false,
          'phantom_upload_witness',
          this.prologue.prologueTableau,
          false
        );
      }
      this.dream.setActive(showDreamCanvas);
      this.dreamWorld.setActive(showDreamCloud);
      this.wakeupCanvas.setActive(bootUsesWakeup);
      if (state.mode !== 'waking_3d') {
        this.hideInstrumentBrief();
      }
      if (!showDreamCloud) {
        this.dreamCtl.hideDreamCloudFlashToast();
      }
    }

    if (state.mode === 'dream_2d' && activeDreamSubmode === 'cloud') {
      this.dreamCtl.configureDreamWorldFromState(state);
    }

    if (state.introStage !== this.lastIntroStageSig || state.shift !== this.lastShiftGateSig) {
      this.lastIntroStageSig = state.introStage;
      this.lastShiftGateSig = state.shift;
      this.sky.applyIntroOpticsConstraints(state.introStage);
      this.renderBearingIndex();
    }

    if (state.mode === 'waking_3d' && this.lastMode !== 'waking_3d') {
      this.comms.scheduleProactiveComms();
    }
    this.lastMode = state.mode;

    const activePersona = state.activeDreamPersonaId || 'phantom_spouse';
    const personaPruned = state.prunedPersonas.includes(activePersona);

    if (state.mode === 'dream_2d') {
      const dreamRegSig = `${state.humanity}|${state.maxHumanity}|${activePersona}|${personaPruned ? 1 : 0}|${(state.dreamVisitedRoomsThisShift ?? []).join(',')}`;
      if (visChanged || dreamRegSig !== this.lastDreamRegSig) {
        this.lastDreamRegSig = dreamRegSig;
        this.syncHumanityRegister(state);
      }

      const dreamCaptionSig = `${state.overseerAuditActive ? 1 : 0}|${activePersona}`;
      if (visChanged || dreamCaptionSig !== this.lastDreamCaptionSig) {
        this.lastDreamCaptionSig = dreamCaptionSig;
        const personaMeta = CHAR_MAP[activePersona] ?? CHAR_MAP.phantom_spouse;
        refs.dreamRibbon?.classList.toggle('audit-active', state.overseerAuditActive);
        refs.dreamCaption?.classList.toggle('audit-mode', state.overseerAuditActive);
        if (refs.dreamCaption) {
          refs.dreamCaption.textContent = state.overseerAuditActive
            ? 'OVERSEER · AUDIT ACTIVE'
            : personaMeta.displayName;
        }
      }
    }

    if (refs.overseerPanel && !refs.overseerPanel.classList.contains('hidden')) {
      const ovSig = `${state.humanity}|${state.maxHumanity}|${state.overseerDesynced ? 1 : 0}|${state.crudeSmileyForced ? 1 : 0}`;
      if (ovSig !== this.lastOverseerBaySig) {
        this.lastOverseerBaySig = ovSig;
        this.dreamCtl.updateOverseerHeaderGlyph(state);
      }
    }

    const enterDreamBtn = this.root.querySelector<HTMLButtonElement>('#btn-enter-dream');
    if (enterDreamBtn && state.mode === 'waking_3d') {
      const mandate = this.shiftDirector.getMandateStatus(this.store, state);
      const nextLabel = mandate.canTransmitCapstone
        ? 'TRANSMIT CARRIER ▸'
        : state.introStage === 'complete' && !mandate.mandateMet
          ? `SLEEP (${mandate.requiredDone}/${mandate.requiredTotal} REQ)`
          : 'SLEEP · ENTER DREAM';
      if (enterDreamBtn.textContent !== nextLabel) {
        enterDreamBtn.textContent = nextLabel;
      }
      enterDreamBtn.classList.toggle(
        'is-gated',
        state.introStage === 'complete' && !mandate.mandateMet
      );
    }

    const mgProfileSig = `${state.humanity}|${state.opticalFidelity.toFixed(2)}|${state.chaosDrift}|${state.overseerSuspicion}`;
    if (mgProfileSig !== this.lastMgProfileSig) {
      this.lastMgProfileSig = mgProfileSig;
      this.suppressMinigamePullback = true;
      try {
        this.minigameHost.updateSignalProfile(state.humanity, state.opticalFidelity);
      } finally {
        this.suppressMinigamePullback = false;
      }
    }

    const shiftDef = shiftsData.shifts.find((sh) => sh.shift === state.shift) ?? shiftsData.shifts[0];
    const fractalStage =
      this.devAnomalyOverride?.fractalStage ??
      shiftDef?.anomalyPhase?.fractalStage ??
      shiftDef?.fractalStage ??
      state.shift;
    const anomalyBleed = shiftDef?.anomalyPhase?.skyShellOpacity ?? 0;
    const skyShellCoverage =
      this.devAnomalyOverride?.skyShellCoverage ?? shiftDef?.anomalyPhase?.skyShellCoverage ?? 0;
    const dreamCrackBleed =
      this.devAnomalyOverride?.dreamCrackBleed ?? shiftDef?.anomalyPhase?.dreamCrackBleed ?? 0;
    const guideAlpha = shiftDef?.skyRevealTier?.constellationGuideAlpha ?? 0.3;

    const opticsParamSig = `${state.wavelengthNm}|${state.opticalFidelity.toFixed(2)}|${state.anomalyProgress}|${state.shift}|${fractalStage}|${anomalyBleed.toFixed(2)}|${skyShellCoverage.toFixed(2)}|${state.humanity}`;
    if (opticsParamSig !== this.lastOpticsParamSig) {
      this.lastOpticsParamSig = opticsParamSig;
      this.optics.setParameters(
        state.wavelengthNm,
        state.opticalFidelity,
        state.anomalyProgress,
        state.shift,
        fractalStage,
        anomalyBleed,
        skyShellCoverage,
        guideAlpha,
        state.humanity
      );
    }

    if (decodedSig !== this.lastOpticsDecodedSig) {
      this.lastOpticsDecodedSig = decodedSig;
      this.optics.setDecodedTargetIds?.(new Set(state.decodedMinigameTargets));
    }

    if (state.opticalFidelity !== this.lastOpticsFidelity) {
      this.lastOpticsFidelity = state.opticalFidelity;
      this.showcase.setOpticalFidelity(state.opticalFidelity);
    }

    const dreamAnomalySig = `${state.anomalyProgress}|${fractalStage}|${dreamCrackBleed.toFixed(2)}`;
    if (dreamAnomalySig !== this.lastDreamAnomalySig) {
      this.lastDreamAnomalySig = dreamAnomalySig;
      this.dream.setAnomalyState?.(state.anomalyProgress, fractalStage, dreamCrackBleed);
    }

    const dreamStateSig = `${state.humanity}|${state.maxHumanity}|${personaPruned ? 1 : 0}|${state.overseerAuditActive ? 1 : 0}|${activePersona}`;
    if (!bootUsesDream && dreamStateSig !== this.lastDreamStateSig) {
      this.lastDreamStateSig = dreamStateSig;
      this.dream.setMaxHumanity?.(state.maxHumanity);
      this.dream.setState(
        state.humanity,
        personaPruned,
        state.overseerAuditActive,
        activePersona
      );
    }

    this.syncAudioMusic(state);

    if (scannedSig !== this.lastScannedSig || decodedSig !== this.lastDecodedSig) {
      this.lastScannedSig = scannedSig;
      this.lastDecodedSig = decodedSig;
      this.renderBearingIndex();
    }
  }

  private syncAudioMusic(state: GameState): void {
    const bootVisual = this.bootView.getVisualMode();
    const bootUsesDream =
      state.mode === 'boot' && (bootVisual === 'breath' || bootVisual === 'prologue_assistant');
    const effectiveMode: GameMode = bootUsesDream ? 'dream_2d' : state.mode;

    const moodSig = `${effectiveMode}|${state.humanity}|${state.overseerAuditActive ? 1 : 0}|${state.wavelengthNm}`;
    if (moodSig !== this.lastAudioMoodSig) {
      this.lastAudioMoodSig = moodSig;
      this.audio.updateMood(effectiveMode, state.humanity, state.overseerAuditActive, state.wavelengthNm);
    }
    const activeMgId = this.minigameHost.getActiveMinigameId();
    const activePersona = bootUsesDream
      ? 'phantom_upload_witness'
      : state.activeDreamPersonaId || 'phantom_spouse';
    const musicSig = `${effectiveMode}|${state.humanity}|${state.overseerAuditActive ? 1 : 0}|${state.overseerSuspicion}|${state.chaosDrift}|${state.shift}|${activeMgId ?? ''}|${activePersona}|${state.prunedPersonas.join('|')}|${state.endingId ?? ''}`;
    if (musicSig !== this.lastMusicCtxSig) {
      this.lastMusicCtxSig = musicSig;
      this.audio.syncMusicContext({
        mode: effectiveMode,
        humanity: state.humanity,
        overseerAuditActive: state.overseerAuditActive,
        overseerSuspicion: state.overseerSuspicion,
        chaosDrift: state.chaosDrift,
        shift: state.shift,
        activeMinigameId: activeMgId,
        activePersonaId: activePersona,
        prunedPersonas: state.prunedPersonas,
        endingId: state.endingId,
      });
    }
  }


  private getPerfSnapshotData() {
    const mode = this.store.getState().mode;
    const bootVisual = this.bootView.getVisualMode();
    const isMinigame = mode === 'waking_3d' && this.activeMinigameTargetId !== null;
    const info = isMinigame
      ? this.showcase.getPerfInfo?.()
      : mode === 'waking_3d'
        ? this.optics.getPerfInfo?.()
        : mode === 'dream_2d'
          ? this.dream.getPerfInfo?.()
          : mode === 'boot'
            ? bootVisual === 'breath' || bootVisual === 'prologue_assistant'
              ? this.dream.getPerfInfo?.()
              : this.optics.getPerfInfo?.()
            : undefined;
    return {
      mode,
      active: info?.active ?? false,
      calls: info?.calls ?? 0,
      triangles: info?.triangles ?? 0,
      geometries: info?.geometries ?? 0,
      textures: info?.textures ?? 0,
      dpr: info?.dpr ?? 1,
    };
  }

  private buildFeedbackContextSnapshot(): FeedbackContextSnapshot {
    const s = this.store.getState();
    const settings = this.settingsStore.getSettings();
    const overseerOpen = !this.root.querySelector('#overseer-panel')?.classList.contains('hidden');
    const commsOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
    const futureOpen = !this.root.querySelector('#future-panel')?.classList.contains('hidden');
    const minigameInfo = this.minigameHost.getFeedbackInfo();

    let dialogue: FeedbackDialogueContext | null = null;
    let activeSnap: DialogueSnapshot | null = null;
    let activeChannel: FeedbackDialogueContext['channel'] | null = null;

    if (overseerOpen && this.dreamCtl.activeOverseerSnapshot) {
      activeSnap = this.dreamCtl.activeOverseerSnapshot;
      activeChannel = 'overseer';
    } else if (commsOpen && this.comms.activeCommsSnapshot) {
      activeSnap = this.comms.activeCommsSnapshot;
      activeChannel = 'comms';
    } else if (s.mode === 'boot' && this.prologue.prologuePhase === 'assistant' && this.prologue.activePrologueSnap) {
      activeSnap = this.prologue.activePrologueSnap;
      activeChannel = 'prologue';
    } else if (s.mode === 'dream_2d' && this.dreamCtl.activeDreamSnapshot) {
      activeSnap = this.dreamCtl.activeDreamSnapshot;
      activeChannel = 'dream';
    }

    if (activeSnap && activeChannel) {
      const visible = filterVisibleDialogueEntries(activeSnap.entries);
      const recent = visible.slice(-6).map((e) => ({
        ...(e.lineId ? { lineId: e.lineId } : {}),
        speaker: e.speaker,
        ...(e.emotion ? { emotion: e.emotion } : {}),
        ...(e.tableauCue ? { tableauCue: e.tableauCue } : {}),
        text: stripInlineHighlights(e.text),
        ...(e.isPlayerChoice ? { isPlayerChoice: true } : {}),
      }));
      const lastTableau =
        activeChannel === 'prologue'
          ? this.prologue.prologueTableau
          : [...visible].reverse().find((e) => e.tableauCue)?.tableauCue;

      dialogue = {
        channel: activeChannel,
        knot: activeSnap.knot,
        ...(lastTableau ? { tableau: lastTableau } : {}),
        activeVoiceLineId: this.voice.getActiveLineId?.() ?? null,
        activeVoiceSpeaker: this.voice.getActiveSpeaker?.() ?? null,
        visibleEntryCount: visible.length,
        recentEntries: recent,
        currentChoices: activeSnap.choices.map((c) => ({
          index: c.index,
          ...(c.kind ? { kind: c.kind } : {}),
          ...(c.weight ? { weight: c.weight } : {}),
          text: stripInlineHighlights(c.text),
          ...(c.costHint ? { costHint: c.costHint } : {}),
        })),
      };
    } else if (futureOpen) {
      dialogue = {
        channel: 'future',
        knot: 'future_preview',
        activeVoiceLineId: this.voice.getActiveLineId?.() ?? null,
        activeVoiceSpeaker: this.voice.getActiveSpeaker?.() ?? null,
        visibleEntryCount: 0,
        recentEntries: [],
        currentChoices: [],
      };
    }

    let screenSummary = `Shift ${s.shift} · ${s.mode}`;
    if (s.mode === 'boot') {
      screenSummary =
        this.prologue.prologuePhase === 'title'
          ? `Shift ${s.shift} · Title Screen`
          : `Shift ${s.shift} · Prologue (${this.prologue.prologuePhase})`;
    } else if (overseerOpen) {
      screenSummary = `Shift ${s.shift} · Overseer Audit`;
    } else if (commsOpen) {
      screenSummary = `Shift ${s.shift} · Sibling Comms`;
    } else if (minigameInfo) {
      screenSummary = `Shift ${s.shift} · Minigame ${minigameInfo.instrumentCode || minigameInfo.id}`;
    } else if (s.mode === 'waking_3d') {
      screenSummary = `Shift ${s.shift} · 3D Sky`;
    } else if (s.mode === 'dream_2d') {
      screenSummary =
        this.dreamCtl.dreamSubmode === 'cloud'
          ? `Shift ${s.shift} · Dream Cloud`
          : `Shift ${s.shift} · Dream (${s.activeDreamPersonaId})`;
    } else if (s.mode === 'ending') {
      screenSummary = `Ending · ${s.endingId ?? 'epilogue'}`;
    }

    const opticsTelemetry = this.sky.lastTelemetry;

    return {
      capturedAtIso: new Date().toISOString(),
      url: typeof window !== 'undefined' ? window.location.href : '',
      viewport: {
        width: typeof window !== 'undefined' ? window.innerWidth : 1280,
        height: typeof window !== 'undefined' ? window.innerHeight : 720,
        dpr: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
      },
      screenSummary,
      gameState: { ...s },
      activeSurfaces: {
        settingsOpen: this.settingsView.isOpen(),
        codexOpen: this.codexView.isOpen(),
        signalComposerOpen: this.signalComposerView.isOpen(),
        commsOpen,
        overseerOpen,
        futureOpen,
        minigameActive: Boolean(minigameInfo),
      },
      dialogue,
      optics:
        s.mode === 'waking_3d' && !minigameInfo && opticsTelemetry
          ? {
              raDeg: Number(opticsTelemetry.raDeg.toFixed(2)),
              decDeg: Number(opticsTelemetry.decDeg.toFixed(2)),
              fovDeg: Number(opticsTelemetry.fovDeg.toFixed(2)),
              zoomStage: opticsTelemetry.zoomStage,
              alignmentScore: Number(opticsTelemetry.alignmentScore.toFixed(3)),
              wavelengthMatch: Number(opticsTelemetry.wavelengthMatch.toFixed(3)),
              lockProgress: Number(opticsTelemetry.lockProgress.toFixed(3)),
              focusedTargetId: opticsTelemetry.focusedAnomaly?.id ?? null,
              focusedTargetLabel: opticsTelemetry.focusedAnomaly?.label ?? null,
            }
          : null,
      minigame: minigameInfo,
      audio: {
        activeMusicCueLabel: this.audio.getMusicDirector().getActiveCueLabel(),
        muted: this.audio.isMuted(),
        voiceEnabled: settings.masterEnabled && settings.voiceEnabled,
        dialoguePacing: settings.dialoguePacing,
      },
      perf: this.getPerfSnapshotData(),
      recentConsole: this.consoleCapture.getRecent(25),
      recentTelemetryEvents: this.telemetry.getEvents().slice(-20),
    };
  }

  private resetRunState(): void {
    this.clearTimers();
    this.audio.updateProbeSignal(0, 0, 0);
    this.voice.stop();
    this.suppressMinigamePullback = true;
    this.minigameHost.destroy();
    this.suppressMinigamePullback = false;
    this.isDivingToMinigame = false;
    this.activeMinigameTargetId = null;
    this.lastMinigameDecodedSpec = null;
    this.codexView.close();
    this.comms.closeSiblingComms();
    this.comms.hideCommsToast();
    this.dreamCtl.hideOverseerPanel();
    this.dreamWorld.setActive(false);
    this.dreamCtl.setDreamSubmode('dialogue');
    this.dreamCtl.lastDreamCloudConfigSig = '';
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);
    this.signalComposerView.close();
    this.endgameCinema.hide();
    this.endingView.hide();
    this.root.querySelector('#future-panel')?.classList.add('hidden');
    this.root.querySelector('#minigame-layer')?.classList.add('hidden');
    this.sky.resetRun();
    this.comms.reset();
    this.dreamCtl.activeDreamSnapshot = null;
    this.dreamCtl.activeOverseerSnapshot = null;
    this.dreamCtl.pendingOverseerInterruptKnot = null;
    this.dreamCtl.isWakingFromDream = false;
    this.lastOpticsDecodedSig = '';
    this.lastDreamAnomalySig = '';
    this.lastReticleBriefSig = '';
    this.prologue.resumeModeAfterTitle = 'waking_3d';
    this.optics.setDecodedTargetIds?.(new Set());
    this.setDevAnomalyOverride(null);
    this.store.reset();
    this.hud?.refresh();
    this.renderBearingIndex();
    this.prologue.enterPrologueBreath();
  }
}

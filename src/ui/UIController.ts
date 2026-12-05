import charactersData from '../content/characters.json';
import dreamWorldData from '../content/dream_world.json';
import pacing from '../content/pacing.json';
import shiftsData from '../content/shifts.json';
import uiCopy from '../content/ui_copy.json';
import type { AudioEngine } from '../engine/AudioEngine';
import { CodexEngine } from '../engine/CodexEngine';
import { DialogueRunner, type DialogueSnapshot } from '../engine/DialogueRunner';
import type { DreamCanvas } from '../engine/DreamCanvas';
import { DreamRitualOverlay } from '../engine/DreamRitualOverlay';
import { DreamWorldScene, type DreamFlashEvent } from '../engine/DreamWorldScene';
import { ConsoleRingBuffer } from '../engine/feedback/consoleCapture';
import { captureStageScreenshot } from '../engine/feedback/screenshotCapture';
import type { FeedbackContextSnapshot, FeedbackDialogueContext } from '../engine/feedback/types';
import type { MinigameRegistry } from '../engine/minigames/MinigameRegistry';
import type { CosmicPlateId } from '../engine/minigames/types';
import type { AnomalySpec, OpticsScene, OpticsTelemetry, ScaleClass } from '../engine/OpticsScene';
import { SettingsStore, type UserSettings } from '../engine/SettingsStore';
import {
  INTRO_TARGET_1_ID,
  INTRO_TARGET_CALIB2_ID,
  INTRO_TARGET_2_ID,
  type GameMode,
  type GameState,
  type IntroStage,
  type StateStore,
} from '../engine/StateStore';
import type { StoryletScheduler, StoryletSpec } from '../engine/StoryletScheduler';
import type { TargetShowcaseScene } from '../engine/TargetShowcaseScene';
import { TelemetryLogger } from '../engine/TelemetryLogger';
import type { VoiceEngine } from '../engine/voice/VoiceEngine';
import { platform } from '../platform/PlatformAdapter';
import { CommsDirector } from './directors/CommsDirector';
import { DreamDirector } from './directors/DreamDirector';
import { ShiftDirector } from './directors/ShiftDirector';
import { FeedbackOverlay } from './FeedbackOverlay';
import { HibernationInterludeView } from './HibernationInterludeView';
import { getInstrumentSchematic } from './InstrumentSchematics';
import { renderShellHtml } from './shellTemplate';
import { renderSpeakerAvatar, updateAvatarVoiceAnimations } from './SpeakerAvatar';
import { StatusShiftOverlay } from './StatusShiftOverlay';
import { TransitionDirector } from './TransitionDirector';
import { BootView } from './views/BootView';
import { CodexView } from './views/CodexView';
import {
  DialogueFeedView,
  filterVisibleDialogueEntries,
  formatInlineHighlights,
  handleChoiceKeyboardNav,
  stripInlineHighlights,
} from './views/DialogueFeedView';
import { EndingView } from './views/EndingView';
import { EndgameCinematicView } from './endgame/EndgameCinematicView';
import { MinigameHostView } from './views/MinigameHostView';
import { OpticalIrisStageView } from './views/OpticalIrisStageView';
import { SettingsView } from './views/SettingsView';
import { SignalComposerView } from './views/SignalComposerView';
import { WakeupBriefingCanvas } from './views/WakeupBriefingCanvas';
import { isColdBand, isWarmBand, resolveWarmthBand } from '../engine/warmthBand';

interface CharacterInfo {
  displayName: string;
  role: string;
  accentColor: string;
  roomTitle?: string;
  blurredSubtitle?: string;
}

const CHAR_MAP = charactersData.characters as Record<string, CharacterInfo>;
const MIN_WAVE = 200;
const MAX_WAVE = 1800;

const SCALE_ETCH_PREFIX: Record<ScaleClass, string> = {
  planet: 'AU',
  star_system: 'LY',
  nebula: 'KLY',
  galaxy: 'MLY',
  galaxy_cluster: 'BLY',
  horizon_anomaly: '93 BLY',
};

function getScaleLabel(scaleClass: ScaleClass | undefined): string {
  const key = scaleClass ?? 'star_system';
  const labels = uiCopy.sky.scaleLabels as Record<string, string>;
  return labels[key] ?? 'STAR SYSTEM';
}

function getScaleMicroEtch(scaleClass: ScaleClass): string {
  return `${SCALE_ETCH_PREFIX[scaleClass]} · ${getScaleLabel(scaleClass)}`;
}

function snapshotRequestsDream(snap: DialogueSnapshot | null): boolean {
  if (!snap) return false;
  if (snap.enterDream) return true;
  return snap.entries.some((entry) => Boolean(entry.enterDream));
}

function renderScaleGlyphSvg(scaleClass: ScaleClass): string {
  let core = '';
  switch (scaleClass) {
    case 'planet':
      core =
        '<circle cx="10" cy="10" r="2.7" /><ellipse cx="10" cy="10" rx="6.2" ry="2.0" transform="rotate(-24 10 10)" />';
      break;
    case 'nebula':
      core =
        '<path d="M5.6 11.4 C4.8 8.4 7.0 6.0 9.8 6.4 C12.4 5.2 15.2 7.5 14.3 10.4 C15.2 12.8 12.4 14.6 9.5 13.8 C7.0 14.6 5.0 13.2 5.6 11.4 Z" /><circle cx="10" cy="10" r="1.2" />';
      break;
    case 'galaxy':
      core =
        '<path d="M10 10 C12.6 7.5 14.8 8.6 14.2 11.4 M10 10 C7.4 12.5 5.2 11.4 5.8 8.6" /><ellipse cx="10" cy="10" rx="5.5" ry="2.5" transform="rotate(-28 10 10)" stroke-dasharray="1.6 1.8" /><circle cx="10" cy="10" r="1.2" />';
      break;
    case 'galaxy_cluster':
      core =
        '<circle cx="7.4" cy="8.4" r="1.3" /><circle cx="12.6" cy="8.7" r="1.1" /><circle cx="10.2" cy="12.9" r="1.2" /><path d="M4.8 11.4 A 6.2 6.2 0 0 1 13.6 5.2" />';
      break;
    case 'horizon_anomaly':
      core =
        '<polygon points="10,4.2 15.6,10 10,15.8 4.4,10" /><polygon points="10,7.0 12.8,10 10,13.0 7.2,10" /><line x1="3.4" y1="10" x2="6.0" y2="10" /><line x1="14.0" y1="10" x2="16.6" y2="10" />';
      break;
    case 'star_system':
    default:
      core =
        '<path d="M10 3.8 L11.0 9.0 L16.2 10 L11.0 11.0 L10 16.2 L9.0 11.0 L3.8 10 L9.0 9.0 Z" /><circle cx="13.6" cy="6.4" r="1.0" />';
      break;
  }

  return `<svg class="sky-glyph" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
    <polygon class="glyph-bleed-hex" points="10,0.9 18.1,5.4 18.1,14.6 10,19.1 1.9,14.6 1.9,5.4" fill="none" />
    <circle class="glyph-ring" cx="10" cy="10" r="8.2" fill="none" />
    <g class="glyph-core" fill="none">${core}</g>
    <path class="glyph-decoded-arc" d="M 4.4 10.6 A 6.4 6.4 0 0 0 15.6 7.4" fill="none" />
    <path class="glyph-decoded-check" d="M 7.3 10.2 L 9.4 12.3 L 13.5 7.9" fill="none" />
  </svg>`;
}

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

interface CachedOpticsHudRefs {
  target: HTMLElement | null;
  reticleBrief: HTMLElement | null;
  reticleBriefMeta: HTMLElement | null;
  reticleBriefTitle: HTMLElement | null;
  reticleBriefWhy: HTMLElement | null;
  reticleBriefSchematic: HTMLElement | null;
  reticleBriefGoal: HTMLElement | null;
  reticleBriefHow: HTMLElement | null;
  reticleBriefCountdown: HTMLElement | null;
  reticleAutoLabel: HTMLElement | null;
  holdAutoDiveBtn: HTMLButtonElement | null;
  zoomLabel: HTMLElement | null;
  stageLabel: HTMLElement | null;
  zoomFill: HTMLElement | null;
  zoomNeedle: HTMLElement | null;
  zoomTrack: HTMLElement | null;
  reticleEl: HTMLElement | null;
  reticleScaleEtch: SVGTextElement | null;
  lockRing: SVGCircleElement | null;
  raTicks: HTMLElement | null;
  decTicks: HTMLElement | null;
  inspectBtn: HTMLButtonElement | null;
}

interface MarkerDomCache {
  lastTransform: string;
  lastOpacity: string;
  lastOffscreen: boolean;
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
  private readonly commsDialogue: DialogueRunner;
  private readonly dreamDialogue: DialogueRunner;
  private readonly overseerDialogue: DialogueRunner;
  private readonly futureDialogue: DialogueRunner;
  private readonly prologueDialogue: DialogueRunner;
  private readonly scheduler: StoryletScheduler;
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
  private readonly commsDirector: CommsDirector;
  private readonly signalComposerView: SignalComposerView;
  private readonly endgameCinema: EndgameCinematicView;
  private readonly endingView: EndingView;

  private optics!: OpticsScene;
  private showcase!: TargetShowcaseScene;
  private dream!: DreamCanvas;

  private shellRefs!: CachedShellRefs;
  private opticsRefs!: CachedOpticsHudRefs;
  private markerCache = new Map<string, MarkerDomCache>();
  private skyZoomTrackH = 92;
  private readonly onResizeBound = () => this.updateZoomTrackHeights();

  private lastOpticsZoomText = '';
  private lastOpticsStageText = '';
  private lastOpticsFillTransform = '';
  private lastOpticsNeedleTransform = '';
  private lastReticleScale = '';
  private lastRaTransform = '';
  private lastDecTransform = '';
  private lastLockOffset = -1;
  private lastInspectHidden: boolean | null = null;

  private activeCommsSnapshot: DialogueSnapshot | null = null;
  private activeDreamSnapshot: DialogueSnapshot | null = null;
  private activeOverseerSnapshot: DialogueSnapshot | null = null;
  private focusedSpec: AnomalySpec | null = null;

  private prologuePhase: 'breath' | 'assistant' | 'transitioning' | 'wakeup' | 'title' = 'breath';
  private prologueTableau = 'base';
  private prologueCalibHumanity = 100;
  private prologueSweepActive = false;
  private activePrologueSnap: DialogueSnapshot | null = null;
  private prologueRevealedCount = 0;
  private prologueStepTimer: number | null = null;
  private prologueTimers: number[] = [];
  private resumeModeAfterTitle: 'waking_3d' | 'dream_2d' = 'waking_3d';

  private activeMinigameTargetId: string | null = null;
  private isDivingToMinigame = false;
  private lastMinigameDecodedSpec: AnomalySpec | null = null;
  private suppressMinigamePullback = false;

  private markerEls = new Map<string, HTMLButtonElement>();
  private lastScannedSig = '';
  private lastDecodedSig = '';
  private lastIntroStageSig = '';
  private lastShiftGateSig = -1;
  private lastPromptKey = '';
  private lastSurveyDotsSig = '';
  private lastHumanityPct = -1;
  private lastDriftElevated: boolean | null = null;
  private lastCodexSig = '';
  private lastWavelengthNm = -1;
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
  private lastHorizonArcPct = -1;
  private lastReticleScaleClass = '';
  private lastReticleTargetState = '';
  private lastReticleBriefSig = '';
  private lastInspectLabel = '';
  private lastAudioMoodSig = '';
  private lastMusicCtxSig = '';
  private avatarAnimRaf = 0;
  private unbindVoiceSub: (() => void) | null = null;

  private pendingCommsStorylet: StoryletSpec | null = null;
  private pendingShift1SecondCall = false;
  private pendingOverseerInterruptKnot: string | null = null;
  private isWakingFromDream = false;
  private totalRealYearsElapsed = 0;
  private readonly hibernationInterlude: HibernationInterludeView;
  private readonly dreamRitual: DreamRitualOverlay;
  private readonly dreamWorld: DreamWorldScene;
  private dreamSubmode: 'cloud' | 'dialogue' = 'dialogue';
  private isMeltingToRoom = false;
  private dreamCloudFlashTimer: number | null = null;
  private lastDreamCloudConfigSig = '';

  private hasDraggedSkyInIntro = false;
  private skyDragAccumPx = 0;
  private skyPointerDown = false;
  private skyLastPx = 0;
  private skyLastPy = 0;
  private idleDragHintShown = false;
  private idleDragTimer: number | null = null;
  private zoomHintUnlocked = false;
  private vernierNudgeActive = false;

  private proactiveCommsSent = false;
  private proactiveCommsTimer: number | null = null;
  private postTarget2Timer: number | null = null;
  private skyPsycheTimer: number | null = null;
  private dreamSettleTimer: number | null = null;
  private overseerInterruptTimer: number | null = null;
  private overseerInterruptToken = 0;
  private overseerSliceTimer: number | null = null;
  private overseerRevealTimer: number | null = null;
  private overseerSpeakTimer: number | null = null;
  private autoDiveTargetId: string | null = null;
  private autoDiveDeadlineMs = 0;
  private autoDiveHeldTargetId: string | null = null;
  private autoDiveTickTimer: number | null = null;
  private briefPhase: 'idle' | 'locked' | 'diving' | 'handover' | 'fading' = 'idle';
  private briefHandoverTimer: number | null = null;
  private briefFadeTimer: number | null = null;
  private isEnteringDream = false;
  private suppressedBriefTargetId: string | null = null;
  private readonly consoleCapture = new ConsoleRingBuffer();
  private readonly feedbackUrlEnabled: boolean;
  private feedbackOverlay: FeedbackOverlay | null = null;
  private lastOpticsTelemetry: OpticsTelemetry | null = null;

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
    this.commsDialogue = dialogue;
    this.dreamDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue), undefined, {
      onEnding: onEndingTriggered,
    });
    this.overseerDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue), undefined, {
      onEnding: onEndingTriggered,
    });
    this.futureDialogue = new DialogueRunner(store, (cue) => audio.playCue(cue));
    this.prologueDialogue = new DialogueRunner(store, () => {});
    this.scheduler = scheduler;
    this.minigames = minigames;
    this.codexEngine = new CodexEngine();
    this.telemetry = new TelemetryLogger(store.getState());
    this.shiftDirector = new ShiftDirector();
    this.dreamDirector = new DreamDirector();
    this.commsDirector = new CommsDirector();

    this.renderShell();
    const stageEl = this.root.querySelector<HTMLElement>('.stage')!;
    this.transitions = new TransitionDirector(this.root);
    this.statusShift = new StatusShiftOverlay(stageEl, audio);
    this.hibernationInterlude = new HibernationInterludeView(stageEl, audio);
    this.dreamRitual = new DreamRitualOverlay(stageEl);
    this.dreamWorld = new DreamWorldScene(
      this.root.querySelector<HTMLElement>('#dream-cloud-mount')!,
      {
        onEnterPersona: (personaId, originNorm) => this.enterPersonaFromCloud(personaId, originNorm),
        onMemoryFlash: (flash) => this.showDreamCloudFlashToast(flash),
        onAudioCue: (cue) => this.audio.playCue(cue),
        onWakeThreshold: () => this.handleDreamWakeThreshold(),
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
    this.dialogueFeed = new DialogueFeedView(this.root, store, audio, voice, this.telemetry);
    this.dialogueFeed.setTargetLinkHandler((targetId) => this.focusTargetFromDialogue(targetId));
    this.minigameHost = new MinigameHostView(
      this.root,
      store,
      audio,
      minigames,
      this.telemetry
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
    this.endgameCinema = new EndgameCinematicView(stageEl, audio);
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
        this.store.patch({ mode: 'boot', introStage: 'title' });
        this.enterTitleOverlay(true);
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
    this.initSkyMarkers();
    this.renderBearingIndex();
    this.bindUIEvents();
    window.addEventListener('resize', this.onResizeBound);
    this.updateZoomTrackHeights();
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
        if (!open && this.pendingOverseerInterruptKnot) {
          const deferredKnot = this.pendingOverseerInterruptKnot;
          this.pendingOverseerInterruptKnot = null;
          this.triggerOverseerInterrogation(deferredKnot);
        }
      },
    });
    this.applyUserSettings(this.settingsStore.getSettings());
    this.settingsStore.subscribe((settings) => this.applyUserSettings(settings));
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
      this.resumeModeAfterTitle = state.mode === 'dream_2d' ? 'dream_2d' : 'waking_3d';
      if (state.mode !== 'boot') {
        this.store.patch({ mode: 'boot' });
      }
      this.enterTitleOverlay(true);
      return;
    }

    if (state.mode === 'dream_2d' && !this.activeDreamSnapshot) {
      this.startDreamDialogue('dream_shift1_audit');
      return;
    }

    if (state.mode === 'boot') {
      this.enterPrologueBreath();
    } else if (state.mode === 'waking_3d') {
      this.applyIntroOpticsConstraints(state.introStage);
      if (state.introStage === 'scan_target_1') {
        this.startIdleDragHintTimer();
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
      this.cancelAutoDive(false);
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
    const skyFill = q('#sky-zoom-fill');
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
    this.opticsRefs = {
      target: q('#reticle-target'),
      reticleBrief: q('#reticle-brief'),
      reticleBriefMeta: q('#reticle-brief-meta'),
      reticleBriefTitle: q('#reticle-brief-title'),
      reticleBriefWhy: q('#reticle-brief-why'),
      reticleBriefSchematic: q('#reticle-brief-schematic'),
      reticleBriefGoal: q('#reticle-brief-goal'),
      reticleBriefHow: q('#reticle-brief-how'),
      reticleBriefCountdown: q('#reticle-brief-countdown'),
      reticleAutoLabel: q('#reticle-auto-label'),
      holdAutoDiveBtn: q<HTMLButtonElement>('#btn-hold-auto-dive'),
      zoomLabel: q('#zoom-label'),
      stageLabel: q('#sky-zoom-stage-label'),
      zoomFill: skyFill,
      zoomNeedle: q('#sky-zoom-needle'),
      zoomTrack: skyFill?.parentElement ?? null,
      reticleEl: q('.reticle'),
      reticleScaleEtch: q<SVGTextElement>('#reticle-scale-etch'),
      lockRing: q<SVGCircleElement>('#reticle-lock-ring'),
      raTicks: q('#ra-ruler-ticks'),
      decTicks: q('#dec-ruler-ticks'),
      inspectBtn: q<HTMLButtonElement>('#btn-enter-inspect'),
    };
  }

  private updateZoomTrackHeights(): void {
    const skyH = this.opticsRefs?.zoomTrack?.clientHeight;
    if (skyH && skyH > 0) this.skyZoomTrackH = skyH;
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
    if (this.prologueStepTimer !== null) {
      window.clearTimeout(this.prologueStepTimer);
      this.prologueStepTimer = null;
    }
    for (const id of this.prologueTimers) {
      window.clearTimeout(id);
    }
    this.prologueTimers = [];
    if (this.idleDragTimer !== null) {
      window.clearTimeout(this.idleDragTimer);
      this.idleDragTimer = null;
    }
    if (this.proactiveCommsTimer !== null) {
      window.clearTimeout(this.proactiveCommsTimer);
      this.proactiveCommsTimer = null;
    }
    if (this.postTarget2Timer !== null) {
      window.clearTimeout(this.postTarget2Timer);
      this.postTarget2Timer = null;
    }
    if (this.skyPsycheTimer !== null) {
      window.clearTimeout(this.skyPsycheTimer);
      this.skyPsycheTimer = null;
    }
    this.hideSkyPsycheWhisper();
    if (this.dreamSettleTimer !== null) {
      window.clearTimeout(this.dreamSettleTimer);
      this.dreamSettleTimer = null;
    }
    if (this.dreamCloudFlashTimer !== null) {
      window.clearTimeout(this.dreamCloudFlashTimer);
      this.dreamCloudFlashTimer = null;
    }
    this.hideDreamCloudFlashToast();
    this.dreamRitual.cancel();
    this.root.querySelector('.stage')?.classList.remove('is-dream-ritual-active');
    this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
    this.isEnteringDream = false;
    this.isMeltingToRoom = false;
    if (this.overseerInterruptTimer !== null) {
      window.clearTimeout(this.overseerInterruptTimer);
      this.overseerInterruptTimer = null;
    }
    this.overseerInterruptToken++;
    this.pendingOverseerInterruptKnot = null;
    if (this.overseerSliceTimer !== null) {
      window.clearTimeout(this.overseerSliceTimer);
      this.overseerSliceTimer = null;
    }
    if (this.overseerRevealTimer !== null) {
      window.clearTimeout(this.overseerRevealTimer);
      this.overseerRevealTimer = null;
    }
    if (this.overseerSpeakTimer !== null) {
      window.clearTimeout(this.overseerSpeakTimer);
      this.overseerSpeakTimer = null;
    }
    this.cancelAutoDive(false);
    this.hideInstrumentBrief();
    this.isDivingToMinigame = false;
    this.isEnteringDream = false;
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
    if (refs.inspectBtn && ctaText !== this.lastInspectLabel) {
      this.lastInspectLabel = ctaText;
      refs.inspectBtn.textContent = ctaText;
    }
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

  private cancelAutoDive(markHeld = false): void {
    if (this.autoDiveTickTimer !== null) {
      window.clearInterval(this.autoDiveTickTimer);
      this.autoDiveTickTimer = null;
    }
    if (markHeld && this.autoDiveTargetId) {
      this.autoDiveHeldTargetId = this.autoDiveTargetId;
    }
    this.autoDiveTargetId = null;
    this.autoDiveDeadlineMs = 0;
    this.updateAutoDiveUi();
  }

  private startAutoDive(targetId: string): void {
    if (this.autoDiveTargetId === targetId && this.autoDiveTickTimer !== null) return;
    this.cancelAutoDive(false);
    const DURATION_MS = pacing.optics.autoDiveCountdownMs;
    this.autoDiveTargetId = targetId;
    this.autoDiveDeadlineMs = Date.now() + DURATION_MS;
    this.updateAutoDiveUi();
    this.autoDiveTickTimer = window.setInterval(() => {
      if (!this.autoDiveTargetId || this.activeMinigameTargetId !== null || this.isSkyOverlayOpen()) {
        this.cancelAutoDive(false);
        return;
      }
      const remaining = this.autoDiveDeadlineMs - Date.now();
      if (remaining <= 0) {
        const readyTarget = this.autoDiveTargetId;
        this.cancelAutoDive(false);
        this.enterTargetMinigame(readyTarget);
        return;
      }
      this.updateAutoDiveUi();
    }, 180);
  }

  private updateAutoDiveUi(): void {
    if (this.briefPhase !== 'locked' && this.briefPhase !== 'idle') return;
    const refs = this.opticsRefs;
    if (!refs?.reticleBriefCountdown) return;
    if (!this.autoDiveTargetId) {
      this.entryIrisStage.setAutoDiveProgress(0);
      if (this.autoDiveHeldTargetId && this.focusedSpec?.id === this.autoDiveHeldTargetId) {
        refs.reticleBriefCountdown.classList.remove('hidden');
        if (refs.reticleAutoLabel) refs.reticleAutoLabel.textContent = 'AUTO-DIVE HELD';
        if (refs.holdAutoDiveBtn) refs.holdAutoDiveBtn.classList.add('hidden');
      } else {
        refs.reticleBriefCountdown.classList.add('hidden');
      }
      return;
    }
    const DURATION_MS = pacing.optics.autoDiveCountdownMs;
    const rem = Math.max(0, this.autoDiveDeadlineMs - Date.now());
    const frac = Math.min(1, Math.max(0, 1 - rem / DURATION_MS));
    const secs = Math.max(1, Math.ceil(rem / 1000));
    this.entryIrisStage.setAutoDiveProgress(frac);
    refs.reticleBriefCountdown.classList.remove('hidden');
    if (refs.holdAutoDiveBtn) refs.holdAutoDiveBtn.classList.remove('hidden');
    if (refs.reticleAutoLabel) refs.reticleAutoLabel.textContent = uiCopy.sky.autoDiveCountdown.replace('{secs}', String(secs));
  }

  private startIdleDragHintTimer(): void {
    if (this.idleDragTimer !== null) window.clearTimeout(this.idleDragTimer);
    this.idleDragHintShown = false;
    this.idleDragTimer = window.setTimeout(() => {
      this.idleDragTimer = null;
      if (this.store.getState().introStage === 'scan_target_1' && !this.hasDraggedSkyInIntro) {
        this.idleDragHintShown = true;
      }
    }, pacing.optics.idleDragHintDelayMs);
  }

  // ==================== INTERACTIVE PROLOGUE & LIVE-COSMOS TITLE ====================

  private enterPrologueBreath(): void {
    this.clearTimers();
    this.voice.stop();
    this.prologuePhase = 'breath';
    this.prologueTableau = 'base';
    this.prologueCalibHumanity = 100;
    this.activePrologueSnap = null;
    this.prologueRevealedCount = 0;
    this.wakeupCanvas.setActive(false);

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

  private advancePrologue(): void {
    this.audio.unlock();
    if (this.prologuePhase === 'transitioning') return;

    if (this.prologuePhase === 'breath') {
      this.prologuePhase = 'transitioning';
      this.bootView.setInputLocked(true);
      this.bootView.dissolveBreathPanel();
      this.audio.playCue('wake_up');
      this.dream.triggerWakeSequence?.();
      this.prologueStepTimer = window.setTimeout(() => {
        this.prologueStepTimer = null;
        this.startPrologueAssistant();
      }, 1250);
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

  private startPrologueAssistant(): void {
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

    this.bootView.showPrologueConversation('prologue_assistant');

    // Sync warm Rhodes/cello dream music bed softly under intake calibration
    this.syncAudioMusic({ ...s, mode: 'dream_2d', humanity: 100, activeDreamPersonaId: 'phantom_upload_witness' });

    const snap = this.prologueDialogue.startKnot('intro_prologue_assistant');
    this.activePrologueSnap = snap;
    const allVisible = filterVisibleDialogueEntries(snap.entries);
    this.prologueRevealedCount = Math.min(1, allVisible.length);
    this.renderPrologueStep(true);
  }

  private transitionAssistantToWakeup(): void {
    this.prologuePhase = 'transitioning';
    this.bootView.setInputLocked(true);
    this.voice.stop();
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.triggerSleepClose?.();
    this.bootView.dissolvePrologueRibbon();
    this.audio.playCue('handoff_static');

    const prologuePacing = (pacing as unknown as {
      prologue?: { handoffStaticMs?: number; transferRampMs?: number };
    }).prologue;
    const handoffStaticMs = prologuePacing?.handoffStaticMs ?? 5200;
    const transferRampMs = prologuePacing?.transferRampMs ?? 15000;

    // Stage 1 (1.25s): Eyelids drift shut and intake room powers down into white-noise standby
    const tStandby = window.setTimeout(() => {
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
      this.syncAudioMusic({ ...s, mode: 'boot' });
    }, 1250);

    // Stage 2 (after full standby static readout completes): crisp Overseer slice enters 15s signal ramp
    const tWake = window.setTimeout(() => {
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
          this.syncAudioMusic({ ...s, mode: 'boot' });

          const ribbonDelayMs = Math.max(0, transferRampMs - 800);
          const tRibbon = window.setTimeout(() => {
            if (this.prologuePhase !== 'transitioning') return;
            this.bootView.showPrologueConversation('prologue_wakeup');
          }, ribbonDelayMs);
          this.prologueTimers.push(tRibbon);

          this.prologueStepTimer = window.setTimeout(() => {
            this.prologueStepTimer = null;
            if (this.prologuePhase !== 'transitioning') return;
            this.startPrologueWakeup();
          }, transferRampMs);
        },
        {
          midpointMs: 300,
          durationMs: 1200,
        }
      );
    }, 1250 + handoffStaticMs);

    this.prologueTimers.push(tStandby, tWake);
  }

  private startPrologueWakeup(): void {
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

  private transitionWakeupToTitle(): void {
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
    this.optics.setActive(true);

    this.prologueStepTimer = window.setTimeout(() => {
      this.prologueStepTimer = null;
      this.wakeupCanvas.setActive(false);
      this.store.setIntroStage('title');
      this.enterTitleOverlay(false);
    }, 1600);
  }

  private choosePrologueOption(choiceIndex: number): void {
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

    this.prologueStepTimer = window.setTimeout(() => {
      this.prologueStepTimer = null;
      this.bootView.setInputLocked(false);
      this.activePrologueSnap = nextSnap;
      const allVisible = filterVisibleDialogueEntries(nextSnap.entries);
      // Show player echo + first character response immediately, then step remaining lines smoothly
      const hasPlayerEcho = Boolean(allVisible[prevCount]?.isPlayerChoice);
      const stepDelta = hasPlayerEcho ? 2 : 1;
      this.prologueRevealedCount = Math.min(allVisible.length, prevCount + stepDelta);
      this.renderPrologueStep(true);
    }, 260);
  }

  private renderPrologueStep(speakLatest: boolean): void {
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

  private enterTitleOverlay(isReturningBoot: boolean): void {
    this.prologuePhase = 'title';
    this.activePrologueSnap = null;
    this.signalComposerView.close();
    this.endgameCinema.hide();
    this.endingView.hide();
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);
    this.dream.setActive(false);
    this.root.querySelector('#dream-layer')?.classList.add('hidden');
    this.root.querySelector('#optics-layer')?.classList.remove('hidden');

    const s = this.store.getState();
    this.applyIntroOpticsConstraints(s.introStage === 'prologue' ? 'scan_target_1' : s.introStage);
    this.optics.setAmbientDrift(true);
    this.optics.setActive(true);
    this.bootView.showTitle(
      s,
      this.store.hasSavedProgress(),
      isReturningBoot ? 250 : 1100,
      this.store.getMetaProfile().unlockedShiftSelect
    );
    this.syncAudioMusic({ ...s, mode: 'boot' });
  }

  private handleTitlePrimaryAction(): void {
    this.audio.unlock();
    this.audio.playCue('boot_click');
    this.audio.playCue('aperture_unseal');
    this.wakeupCanvas.setActive(false);

    const s = this.store.getState();
    const enteringFirstScan = s.introStage === 'prologue' || s.introStage === 'title';

    if (enteringFirstScan) {
      this.hasDraggedSkyInIntro = false;
      this.skyDragAccumPx = 0;
      this.zoomHintUnlocked = false;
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
          this.store.patch({ mode: 'waking_3d', introStage: 'scan_target_1' });
        },
        onComplete: () => {
          this.startIdleDragHintTimer();
        },
      });
    } else if (this.resumeModeAfterTitle === 'dream_2d') {
      this.resumeModeAfterTitle = 'waking_3d';
      this.enterDreamVariant('current');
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
          this.applyIntroOpticsConstraints(s.introStage);
          if (s.introStage === 'scan_target_1') {
            this.optics.pullInToTarget1();
            this.startIdleDragHintTimer();
          }
          this.store.patch({ mode: 'waking_3d' });
        },
      });
    }
  }

  private getUnlockedAnomalyIds(state: GameState): string[] {
    return this.shiftDirector.getUnlockedAnomalyIds(state);
  }

  private applyIntroOpticsConstraints(stage: IntroStage): void {
    if (!this.optics) return;
    if (stage === 'scan_target_1') {
      this.optics.setVisibleTargetIds([INTRO_TARGET_1_ID]);
      this.optics.setMagneticDetentTarget(INTRO_TARGET_1_ID);
    } else if (stage === 'scan_target_calib2') {
      this.optics.setVisibleTargetIds(
        this.shiftDirector.getIntroVisibleIds(stage, this.store.getState()) ?? [
          INTRO_TARGET_1_ID,
          INTRO_TARGET_CALIB2_ID,
        ]
      );
      this.optics.setMagneticDetentTarget(INTRO_TARGET_CALIB2_ID);
    } else {
      this.optics.setVisibleTargetIds(
        this.shiftDirector.getIntroVisibleIds(stage, this.store.getState()) ?? [INTRO_TARGET_1_ID]
      );
      this.optics.setMagneticDetentTarget(null);
    }
  }

  private morphPromptText(el: HTMLElement | null, text: string, stateKey: string): void {
    if (!el || el.textContent === text) return;
    el.textContent = text;
    if (stateKey !== this.lastPromptKey) {
      this.lastPromptKey = stateKey;
      el.classList.remove('is-prompt-morph');
      void el.offsetWidth;
      el.classList.add('is-prompt-morph');
    }
  }

  private initSkyMarkers(): void {
    const container = this.root.querySelector<HTMLElement>('#sky-markers')!;
    container.innerHTML = '';
    this.markerEls.clear();
    this.markerCache.clear();

    for (const spec of this.optics.getAnomalySpecs()) {
      const scaleClass: ScaleClass = spec.scaleClass ?? 'star_system';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sky-marker';
      btn.style.display = 'flex';
      btn.dataset.anomalyId = spec.id;
      btn.dataset.scaleClass = scaleClass;
      btn.innerHTML = `
        ${renderScaleGlyphSvg(scaleClass)}
        <span class="m-tag">${spec.label}<span class="m-nm">${spec.bandName}</span></span>
      `;
      btn.addEventListener('click', () => {
        this.audio.playCue('slew');
        this.optics.slewToAnomaly(spec.id);
      });
      container.appendChild(btn);
      this.markerEls.set(spec.id, btn);
      this.markerCache.set(spec.id, { lastTransform: '', lastOpacity: '', lastOffscreen: false });
    }
  }

  private renderBearingIndex(): void {
    const nav = this.root.querySelector<HTMLElement>('#bearing-index')!;
    const s = this.store.getState();
    this.shiftDirector.renderBearingIndex(nav, this.optics.getAnomalySpecs(), s, this.markerEls, {
      onHover: () => this.audio.playHoverTick(),
      onSelect: (id, alreadyScanned) => {
        this.audio.playCue('slew');
        this.suppressedBriefTargetId = null;
        const isDecoded = this.store.getState().decodedMinigameTargets.includes(id);
        if (alreadyScanned && !isDecoded) {
          this.enterTargetMinigame(id);
        } else {
          this.optics.slewToAnomaly(id);
        }
      },
    });
  }

  private bindVernierControl(): void {
    const track = this.root.querySelector<HTMLElement>('#vernier-track')!;
    let dragging = false;

    const updateFromClientX = (clientX: number) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      const nm = Math.round((MIN_WAVE + ratio * (MAX_WAVE - MIN_WAVE)) / 10) * 10;
      if (nm !== this.store.getState().wavelengthNm) {
        this.audio.playVernierDetent(nm);
        this.store.patch({ wavelengthNm: nm });
        if (this.vernierNudgeActive && nm >= 850) {
          this.vernierNudgeActive = false;
          this.root.querySelector('#vernier-dock')?.classList.remove('is-ir-nudge');
        }
      }
    };

    track.addEventListener('pointerdown', (e) => {
      dragging = true;
      track.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });
    const endDrag = () => {
      dragging = false;
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    track.addEventListener('keydown', (e) => {
      const curr = this.store.getState().wavelengthNm;
      if (e.key === 'ArrowRight') {
        const next = Math.min(MAX_WAVE, curr + 30);
        this.audio.playVernierDetent(next);
        this.store.patch({ wavelengthNm: next });
        if (this.vernierNudgeActive && next >= 850) {
          this.vernierNudgeActive = false;
          this.root.querySelector('#vernier-dock')?.classList.remove('is-ir-nudge');
        }
      }
      if (e.key === 'ArrowLeft') {
        const next = Math.max(MIN_WAVE, curr - 30);
        this.audio.playVernierDetent(next);
        this.store.patch({ wavelengthNm: next });
      }
    });
  }

  private bindUIEvents(): void {
    const unlock = () => this.audio.unlock();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    this.bindVernierControl();

    // Track first sky drag during scan_target_1 for natural whisper fade
    const opticsMount = this.getOpticsMount();
    opticsMount.addEventListener('pointerdown', (e) => {
      this.skyPointerDown = true;
      this.skyLastPx = e.clientX;
      this.skyLastPy = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.skyPointerDown) return;
      const dist = Math.hypot(e.clientX - this.skyLastPx, e.clientY - this.skyLastPy);
      this.skyLastPx = e.clientX;
      this.skyLastPy = e.clientY;
      this.skyDragAccumPx += dist;
      if (!this.hasDraggedSkyInIntro && this.skyDragAccumPx > 42) {
        this.hasDraggedSkyInIntro = true;
        this.idleDragHintShown = false;
      }
    });
    const endSkyDrag = () => {
      this.skyPointerDown = false;
    };
    window.addEventListener('pointerup', endSkyDrag);
    window.addEventListener('pointercancel', endSkyDrag);

    this.root.querySelectorAll<HTMLElement>('.etched-action, .title-primary-cta').forEach((el) => {
      el.addEventListener('mouseenter', () => this.audio.playHoverTick());
    });

    this.bootView.bindActions({
      onAdvancePrologue: () => this.advancePrologue(),
      onChoosePrologue: (idx) => this.choosePrologueOption(idx),
      onPrimaryAction: () => this.handleTitlePrimaryAction(),
      onConfirmNewRun: () => this.resetRunState(),
      onOpenSettings: () => {
        this.audio.playCue('choice');
        this.settingsView.open();
      },
      onSelectShift: (shiftNum) => {
        this.audio.playCue('boot_click');
        this.endingView.hide();
        this.endgameCinema.hide();
        this.signalComposerView.close();
        this.store.startFromShift(shiftNum);
        this.enterTitleOverlay(true);
        this.handleTitlePrimaryAction();
      },
    });

    this.root.querySelector('#btn-settings')?.addEventListener('click', () => {
      this.audio.playCue('choice');
      this.codexView.close();
      this.settingsView.toggle();
    });

    this.root.querySelector('#btn-zoom-in')?.addEventListener('click', () => {
      this.audio.playCue('zoom_in');
      this.optics.zoomBy(0.72);
    });
    this.root.querySelector('#btn-zoom-out')?.addEventListener('click', () => {
      this.audio.playCue('zoom_out');
      this.optics.zoomBy(1.38);
    });
    this.root.querySelector('#btn-enter-inspect')?.addEventListener('click', () => {
      if (this.focusedSpec) this.enterTargetMinigame(this.focusedSpec.id);
    });
    this.root.querySelector('#btn-hold-auto-dive')?.addEventListener('click', () => {
      this.audio.playCue('tick');
      this.cancelAutoDive(true);
    });

    this.root.querySelector('#btn-archive-codex-hint')?.addEventListener('click', () => {
      this.audio.playCue('choice');
      this.settingsView.close();
      this.closeSiblingComms();
      this.codexView.open('world', 'inst_prior_copies');
    });

    this.root.querySelector('#btn-codex')?.addEventListener('click', () => {
      this.audio.playCue('choice');
      this.settingsView.close();
      this.closeSiblingComms();
      this.codexView.toggle();
    });

    this.root.querySelector('#btn-future-close')?.addEventListener('click', () => {
      this.voice.stop();
      this.root.querySelector('#future-panel')?.classList.add('hidden');
    });

    this.root.querySelector('#btn-open-comms')?.addEventListener('click', () => {
      this.audio.playCue('comms_ping');
      this.codexView.close();
      this.openSiblingComms();
    });
    this.root.querySelector('#btn-comms-close')?.addEventListener('click', () => {
      this.audio.playCue('tick');
      this.closeSiblingComms();
    });
    this.root.querySelector('#btn-toast-open')?.addEventListener('click', () => {
      this.audio.playCue('comms_ping');
      this.codexView.close();
      this.settingsView.close();
      if (this.store.getState().mode !== 'waking_3d') {
        this.optics.setAmbientDrift(false);
        this.store.patch({ mode: 'waking_3d' });
      }
      this.openSiblingComms();
    });
    this.root.querySelector('#btn-toast-dismiss')?.addEventListener('click', () => {
      this.audio.playCue('tick');
      this.hideCommsToast();
    });
    this.root.querySelector('#btn-enter-dream')?.addEventListener('click', () => {
      const st = this.store.getState();
      const mandate = this.shiftDirector.getMandateStatus(this.store, st);
      if (mandate.canTransmitCapstone) {
        this.audio.playCue('choice');
        this.codexView.close();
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
      this.enterDreamCloudSequence();
    });
    this.root.querySelector('#mg-btn-guide')?.addEventListener('click', () => {
      if (this.briefPhase === 'handover' || this.briefPhase === 'fading') {
        this.hideInstrumentBrief();
        this.minigameHost.setBriefingHold(false);
      }
    });

    const dismissActiveBrief = () => {
      if (
        this.activeMinigameTargetId !== null &&
        (this.briefPhase === 'handover' || this.briefPhase === 'fading' || this.briefPhase === 'diving')
      ) {
        this.hideInstrumentBrief();
        this.minigameHost.setBriefingHold(false);
      }
    };
    this.root.querySelector('#minigame-mount')?.addEventListener('pointerdown', dismissActiveBrief);
    this.root.querySelector('#reticle-brief')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement | null)?.closest('#btn-hold-auto-dive')) return;
      dismissActiveBrief();
    });

    this.root.querySelector('#sky-psyche-whisper')?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('.dialogue-target-link');
      if (!btn) return;
      e.stopPropagation();
      const tid = btn.dataset.targetLink;
      if (tid) this.focusTargetFromDialogue(tid);
    });

    window.addEventListener('keydown', (e) => {
      if (this.feedbackOverlay?.isOpen()) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'F8' || (e.altKey && e.shiftKey && e.key.toLowerCase() === 'f')) {
        e.preventDefault();
        if (!this.settingsStore.getSettings().feedbackMode) {
          this.settingsStore.patch({ feedbackMode: true });
        }
        void this.feedbackOverlay?.openCapture('capture');
        return;
      }
      if (this.endgameCinema.handleKeyDown(e)) return;
      if (this.hibernationInterlude.handleKeyDown(e)) return;
      if (this.dreamRitual.isActive()) return;
      if (e.key === 'Escape') {
        if (this.signalComposerView.isOpen()) {
          this.audio.playCue('tick');
          this.signalComposerView.close();
          return;
        }
        if (this.settingsView.isOpen()) {
          this.audio.playCue('tick');
          this.settingsView.close();
          return;
        }
        if (this.codexView.isOpen()) {
          this.audio.playCue('tick');
          this.codexView.close();
          return;
        }
        this.statusShift.dismiss();
        this.root.querySelector('#future-panel')?.classList.add('hidden');
        const commsPanel = this.root.querySelector('#comms-panel');
        if (commsPanel && !commsPanel.classList.contains('hidden')) {
          this.closeSiblingComms();
          return;
        }
        // Quiet Esc shortcut for Settings on Title screen
        const st = this.store.getState();
        if (st.mode === 'boot' && st.introStage === 'title') {
          this.audio.playCue('choice');
          this.settingsView.open();
        }
        return;
      }
      if (this.settingsView.isOpen() || this.codexView.isOpen()) return;
      const overseerOpen = !this.root.querySelector('#overseer-panel')?.classList.contains('hidden');
      const commsOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
      const stateNow = this.store.getState();
      if (
        (e.key === ' ' || e.key === 'Enter') &&
        (overseerOpen || commsOpen || stateNow.mode === 'dream_2d') &&
        this.dialogueFeed.isRevealing()
      ) {
        e.preventDefault();
        this.dialogueFeed.advanceReveal();
        return;
      }
      if (
        (e.key === ' ' || e.key === 'Enter') &&
        stateNow.mode === 'waking_3d' &&
        this.activeMinigameTargetId === null &&
        !this.isDivingToMinigame &&
        !overseerOpen &&
        !commsOpen &&
        this.focusedSpec &&
        stateNow.scannedAnomalyIds.includes(this.focusedSpec.id) &&
        !stateNow.decodedMinigameTargets.includes(this.focusedSpec.id)
      ) {
        e.preventDefault();
        this.enterTargetMinigame(this.focusedSpec.id);
        return;
      }
      const dreamOpen = stateNow.mode === 'dream_2d' && !overseerOpen;
      const selector = overseerOpen
        ? '#overseer-choices'
        : commsOpen
          ? '#comms-choices'
          : dreamOpen
            ? '#dream-choices'
            : null;
      if (selector) {
        handleChoiceKeyboardNav(e, this.root.querySelector<HTMLElement>(selector));
      }
    });

    window.addEventListener('keyup', (e) => {
      this.endgameCinema.handleKeyUp(e);
    });
  }

  onOpticsTelemetry(t: OpticsTelemetry): void {
    const state = this.store.getState();
    if (
      state.mode !== 'waking_3d' ||
      this.activeMinigameTargetId !== null ||
      this.isDivingToMinigame ||
      this.isEnteringDream
    ) {
      this.audio.updateProbeSignal(0, 0, 0);
      return;
    }

    const refs = this.opticsRefs;
    this.lastOpticsTelemetry = t;
    const focusedId = t.focusedAnomaly?.id ?? null;
    const isFocusedDecoded = Boolean(focusedId && state.decodedMinigameTargets.includes(focusedId));
    const isFocusedScanned = Boolean(focusedId && state.scannedAnomalyIds.includes(focusedId));
    if (isFocusedDecoded || isFocusedScanned || this.isSkyOverlayOpen()) {
      this.audio.updateProbeSignal(0, 0, 0);
    } else {
      this.audio.updateProbeSignal(t.alignmentScore, t.wavelengthMatch, t.lockProgress);
    }
    this.focusedSpec = t.focusedAnomaly;

    if (refs.raTicks) {
      let raOff = (-t.raDeg * 6) % 140;
      if (raOff > 0) raOff -= 140;
      const raTr = `translate3d(${raOff.toFixed(1)}px,0,0)`;
      if (raTr !== this.lastRaTransform) {
        this.lastRaTransform = raTr;
        refs.raTicks.style.transform = raTr;
      }
    }
    if (refs.decTicks) {
      let decOff = (t.decDeg * 6) % 140;
      if (decOff > 0) decOff -= 140;
      const decTr = `translate3d(0,${decOff.toFixed(1)}px,0)`;
      if (decTr !== this.lastDecTransform) {
        this.lastDecTransform = decTr;
        refs.decTicks.style.transform = decTr;
      }
    }
    if (refs.reticleEl) {
      const sc = (1.08 - 0.22 * t.zoomNorm).toFixed(3);
      if (sc !== this.lastReticleScale) {
        this.lastReticleScale = sc;
        refs.reticleEl.style.transform = `translate(-50%, -50%) scale(${sc})`;
      }
    }

    // Progressive zoom ladder fade-in once Target #1 is centered during first scan
    if (
      state.introStage === 'scan_target_1' &&
      !this.zoomHintUnlocked &&
      t.focusedAnomaly?.id === INTRO_TARGET_1_ID &&
      t.alignmentScore > 0.65
    ) {
      this.zoomHintUnlocked = true;
      this.shellRefs.stage?.classList.add('is-zoom-hint-ready');
    }

    // Only display markers projected by OpticsScene (filtered by setVisibleTargetIds)
    const visibleIds = new Set(t.markers.map((m) => m.id));
    for (const [id, el] of this.markerEls.entries()) {
      if (!visibleIds.has(id)) {
        if (el.style.display !== 'none') el.style.display = 'none';
      } else if (el.style.display !== 'flex') {
        el.style.display = 'flex';
      }
    }

    const decodedSet = new Set(state.decodedMinigameTargets);
    const scannedSet = new Set(state.scannedAnomalyIds);
    const vp = this.optics.getViewportSize?.() ?? {
      width: window.innerWidth || 1280,
      height: window.innerHeight || 720,
    };
    for (let i = 0; i < t.markers.length; i++) {
      const m = t.markers[i];
      const el = this.markerEls.get(m.id);
      const cache = this.markerCache.get(m.id);
      if (!el || !cache) continue;

      const isDecoded = m.isDecoded || decodedSet.has(m.id);
      const isScanned = scannedSet.has(m.id);
      el.classList.toggle('scanned', isScanned);
      el.classList.toggle('decoded', isDecoded);
      el.classList.toggle('is-required', m.isRequired);
      el.classList.toggle('is-optional', !m.isRequired);
      el.classList.toggle('is-anomaly-bleed', m.anomalyBleed >= 0.3);

      const inSafeLens = m.inView && m.x > 0.14 && m.x < 0.86 && m.y > 0.14 && m.y < 0.76;
      let nx = m.x;
      let ny = m.y;
      let op = isDecoded ? '0.45' : '0.88';
      const isOffscreen = !inSafeLens;
      if (isOffscreen) {
        nx = Math.max(0.08, Math.min(0.92, 0.5 + Math.cos(m.edgeAngleRad) * 0.42));
        ny = Math.max(0.14, Math.min(0.8, 0.5 + Math.sin(m.edgeAngleRad) * 0.34));
        op = isDecoded ? '0.32' : '0.45';
      } else {
        const distCenter = Math.hypot(m.x - 0.5, m.y - 0.5);
        if (distCenter < 0.09) op = '0';
      }
      if (isOffscreen !== cache.lastOffscreen) {
        cache.lastOffscreen = isOffscreen;
        el.classList.toggle('offscreen', isOffscreen);
      }
      const tr = `translate3d(${(nx * vp.width).toFixed(1)}px,${(ny * vp.height).toFixed(1)}px,0) translate(-50%,-50%)`;
      if (tr !== cache.lastTransform) {
        cache.lastTransform = tr;
        el.style.transform = tr;
      }
      if (op !== cache.lastOpacity) {
        cache.lastOpacity = op;
        el.style.opacity = op;
      }
    }

    const zoomText = `${t.zoomX.toFixed(1)}×`;
    if (refs.zoomLabel && zoomText !== this.lastOpticsZoomText) {
      this.lastOpticsZoomText = zoomText;
      refs.zoomLabel.textContent = zoomText;
    }
    if (refs.stageLabel && t.zoomStage !== this.lastOpticsStageText) {
      this.lastOpticsStageText = t.zoomStage;
      refs.stageLabel.textContent = t.zoomStage;
    }
    const fillTr = `scaleY(${t.zoomNorm.toFixed(4)})`;
    if (refs.zoomFill && fillTr !== this.lastOpticsFillTransform) {
      this.lastOpticsFillTransform = fillTr;
      refs.zoomFill.style.transform = fillTr;
    }
    const needleTr = `translate3d(0,${(-t.zoomNorm * this.skyZoomTrackH).toFixed(1)}px,0)`;
    if (refs.zoomNeedle && needleTr !== this.lastOpticsNeedleTransform) {
      this.lastOpticsNeedleTransform = needleTr;
      refs.zoomNeedle.style.transform = needleTr;
    }

    const nextTargetState = isFocusedDecoded
      ? 'completed'
      : isFocusedScanned
        ? 'locked'
        : t.focusedAnomaly
          ? 'scanning'
          : '';
    if (nextTargetState !== this.lastReticleTargetState) {
      this.lastReticleTargetState = nextTargetState;
      if (refs.reticleEl) {
        if (nextTargetState) refs.reticleEl.dataset.targetState = nextTargetState;
        else delete refs.reticleEl.dataset.targetState;
      }
    }

    if (refs.lockRing) {
      const circ = 477.52;
      const effectiveLock = isFocusedDecoded ? 0 : t.lockProgress;
      const nextOffset = Math.round(circ * (1 - effectiveLock) * 10) / 10;
      if (nextOffset !== this.lastLockOffset) {
        this.lastLockOffset = nextOffset;
        refs.lockRing.setAttribute('stroke-dashoffset', String(nextOffset));
      }
    }

    const focusedScale: ScaleClass | '' = t.focusedAnomaly
      ? (t.focusedAnomaly.scaleClass ?? 'star_system')
      : '';
    if (focusedScale !== this.lastReticleScaleClass) {
      this.lastReticleScaleClass = focusedScale;
      if (refs.reticleEl) {
        if (focusedScale) refs.reticleEl.dataset.scaleClass = focusedScale;
        else delete refs.reticleEl.dataset.scaleClass;
      }
      if (refs.reticleScaleEtch) {
        refs.reticleScaleEtch.textContent = focusedScale ? getScaleMicroEtch(focusedScale) : '';
      }
    }

    if (refs.target) {
      let nextPrompt = '';
      let stateKey = 'idle';
      let hideInspect = true;
      let isCompletedTarget = false;
      let briefMeta = '';
      let briefMgId = '';
      const decodedSet = new Set(state.decodedMinigameTargets);

      if (this.suppressedBriefTargetId && (!t.focusedAnomaly || t.focusedAnomaly.id !== this.suppressedBriefTargetId)) {
        this.suppressedBriefTargetId = null;
      }

      if (this.autoDiveTargetId && (!t.focusedAnomaly || t.focusedAnomaly.id !== this.autoDiveTargetId || this.isSkyOverlayOpen())) {
        this.cancelAutoDive(false);
      }

      if (t.focusedAnomaly) {
        const spec = t.focusedAnomaly;
        const scanned = scannedSet.has(spec.id);
        const decoded = decodedSet.has(spec.id);
        isCompletedTarget = decoded;
        hideInspect = !scanned || decoded;
        const chosenMgId = this.store.getMinigameIdForTarget(spec.id, spec.minigameId);
        const entry = this.minigames.getEntry(chosenMgId);
        const verb = spec.actionVerb ?? 'CALIBRATE';
        const code = entry?.instrumentCode ?? 'OPT';

        if (refs.inspectBtn && scanned && !decoded) {
          const ctaText = `${verb} · ${code} [SPACE] ▸`;
          if (ctaText !== this.lastInspectLabel) {
            this.lastInspectLabel = ctaText;
            refs.inspectBtn.textContent = ctaText;
          }
        }
        if (decoded) {
          nextPrompt = `${spec.label} · COMPLETED`;
          stateKey = `decoded:${spec.id}`;
        } else if (scanned) {
          const scaleLabel = getScaleLabel(spec.scaleClass);
          const distLabel = spec.distanceLabel ?? spec.bandName;
          briefMeta = `${scaleLabel} · ${distLabel} · ${code}`;
          briefMgId = chosenMgId;
          const suppressed = spec.id === this.suppressedBriefTargetId;
          nextPrompt = suppressed ? `${spec.label} · LOCKED · [SPACE]` : `${spec.label} · LOCKED`;
          stateKey = suppressed ? `ready_suppressed:${spec.id}` : `ready:${spec.id}`;
          if (
            this.settingsStore.getSettings().autoEngageInstrument &&
            !suppressed &&
            this.autoDiveTargetId !== spec.id &&
            this.autoDiveHeldTargetId !== spec.id &&
            !this.isSkyOverlayOpen()
          ) {
            this.startAutoDive(spec.id);
          }
        } else if (t.fovDeg > spec.recommendedFovMax + 10) {
          nextPrompt =
            state.introStage === 'scan_target_1'
              ? `${spec.label} · ${uiCopy.sky.zoomCue.toUpperCase()}`
              : `${spec.label} · ZOOM CLOSER`;
          stateKey = `zoom:${spec.id}`;
        } else if (t.wavelengthMatch < 0.48) {
          nextPrompt = `${spec.label} · TUNE SPECTRUM TO ${spec.bandName}`;
          stateKey = `tune:${spec.id}`;
        } else {
          nextPrompt = `${spec.label} · LOCKING ${Math.round(t.lockProgress * 100)}%`;
          // Constant semantic key while locking -> fixes 1% tick CSS fade flicker!
          stateKey = `locking:${spec.id}`;
        }
      } else {
        this.autoDiveHeldTargetId = null;
        if (state.introStage === 'scan_target_1') {
          nextPrompt = this.idleDragHintShown ? uiCopy.sky.idleDragCue.toUpperCase() : '';
          stateKey = this.idleDragHintShown ? 'idle_drag_cue' : 'idle_quiet';
        } else if (state.introStage === 'scan_target_calib2') {
          nextPrompt = 'FOLLOW BEACON TO M57 SPECTRAL SHELL · CALIBRATE SPECTRUM';
          stateKey = 'idle_calib2';
        } else if (state.introStage === 'scan_target_2') {
          nextPrompt = `${uiCopy.sky.irCue.toUpperCase()} · CLUSTER J1419-A`;
          stateKey = 'idle_t2';
        } else if (state.introStage === 'mg_2_done') {
          if (!state.storyFlags?.shift1_sleep_explained) {
            nextPrompt = 'OTHER ME CALLING · OPEN RELAY';
            stateKey = 'idle_m2_call2';
          } else if (!state.decodedMinigameTargets.includes('carina_rift_nebula')) {
            nextPrompt = 'SWEEP CARINA RIFT NURSERY · OR SLEEP WHEN READY';
            stateKey = 'idle_m2_carina';
          } else {
            nextPrompt = 'READY FOR SLEEP · ENTER DREAM';
            stateKey = 'idle_m2_sleep';
          }
        } else if (state.introStage === 'complete') {
          nextPrompt = 'DRAG TO LOOK AROUND · SWEEP LIGHT SPECTRUM BELOW';
          stateKey = 'idle_open';
        } else {
          nextPrompt = '';
          stateKey = 'idle_quiet';
        }
      }

      if (this.briefPhase === 'idle' || this.briefPhase === 'locked') {
        const overlayOpen = this.isSkyOverlayOpen();
        const isSuppressed = Boolean(t.focusedAnomaly && t.focusedAnomaly.id === this.suppressedBriefTargetId);
        const showLockedBrief = !hideInspect && !isCompletedTarget && !isSuppressed && Boolean(briefMeta) && !overlayOpen;
        const briefSig = `${showLockedBrief ? '1' : '0'}|${briefMeta}|${briefMgId}`;
        if (refs.reticleBrief && briefSig !== this.lastReticleBriefSig) {
          this.lastReticleBriefSig = briefSig;
          if (showLockedBrief && t.focusedAnomaly) {
            this.briefPhase = 'locked';
            this.populateInstrumentBrief(t.focusedAnomaly, briefMgId);
            refs.reticleBrief.dataset.briefPhase = 'locked';
            refs.reticleBrief.classList.remove('hidden');
            this.updateAutoDiveUi();
          } else {
            this.briefPhase = 'idle';
            this.entryIrisStage.hide();
            refs.reticleBrief.classList.add('hidden');
            delete refs.reticleBrief.dataset.briefPhase;
            delete refs.reticleBrief.dataset.minigameId;
          }
        }

        const nextInspectHidden = !showLockedBrief;
        if (refs.inspectBtn && nextInspectHidden !== this.lastInspectHidden) {
          this.lastInspectHidden = nextInspectHidden;
          refs.inspectBtn.classList.toggle('hidden', nextInspectHidden);
        }
      }
      refs.target.classList.toggle('is-completed', isCompletedTarget);
      this.morphPromptText(refs.target, nextPrompt, stateKey);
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
      this.maybeTriggerProactiveComms(spec);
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
    this.suppressedBriefTargetId = null;
    this.closeSiblingComms();
    this.hideCommsToast();
    this.hideSkyPsycheWhisper();
    this.cancelAutoDive(false);
    this.autoDiveHeldTargetId = null;
    this.clearBriefTransitionTimers();
    if (this.proactiveCommsTimer !== null) {
      window.clearTimeout(this.proactiveCommsTimer);
      this.proactiveCommsTimer = null;
    }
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
        this.store.patch({ mode: 'waking_3d', activeTargetId: spec.id });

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
    this.suppressedBriefTargetId = exitedTargetId;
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
        this.store.patch({ mode: 'waking_3d', activeTargetId: null });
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
          if (this.skyPsycheTimer !== null) {
            window.clearTimeout(this.skyPsycheTimer);
            this.skyPsycheTimer = null;
          }
          this.skyPsycheTimer = window.setTimeout(() => {
            this.skyPsycheTimer = null;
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
          }, pacing.postScan.introTarget1GuidanceDelayMs);
        } else if (completedCalib2 && stage === 'scan_target_calib2') {
          this.optics.setMagneticDetentTarget(null);
          this.store.setIntroStage('mg_1_done');
          if (this.proactiveCommsTimer !== null) window.clearTimeout(this.proactiveCommsTimer);
          this.proactiveCommsTimer = window.setTimeout(() => {
            this.proactiveCommsTimer = null;
            if (
              this.store.getState().mode === 'waking_3d' &&
              this.store.getState().introStage === 'mg_1_done' &&
              !this.minigameHost.isActive()
            ) {
              this.showProactiveCommsToast(uiCopy.commsToast.introTeaser);
            }
          }, pacing.postScan.siblingToastDelayAfterPullbackMs);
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
              this.pendingShift1SecondCall = true;
              const rawCopy = (uiCopy.commsToast as { postTarget2?: string }).postTarget2;
              const label =
                rawCopy && !/archive bleed/i.test(rawCopy)
                  ? rawCopy
                  : '"You saw the exact same straight edge behind J1419-A. Pick up before we turn in for sleep."';
              this.showProactiveCommsToast(label);
            }
          }, pacing.postScan.postRequiredToastDelayAfterPullbackMs);
        } else if (resolvedDecoded && (stage === 'complete' || stage === 'mg_2_done')) {
          if (this.skyPsycheTimer !== null) window.clearTimeout(this.skyPsycheTimer);
          this.skyPsycheTimer = window.setTimeout(() => {
            this.skyPsycheTimer = null;
            if (this.store.getState().mode === 'waking_3d' && !this.minigameHost.isActive()) {
              this.showSkyPsycheWhisper(resolvedDecoded);
            }
          }, pacing.postScan.psycheWhisperDelayAfterPullbackMs);

          if (this.proactiveCommsTimer !== null) window.clearTimeout(this.proactiveCommsTimer);
          this.proactiveCommsTimer = window.setTimeout(() => {
            this.proactiveCommsTimer = null;
            if (this.store.getState().mode === 'waking_3d' && !this.minigameHost.isActive()) {
              this.maybeTriggerProactiveComms(resolvedDecoded);
            }
          }, pacing.postScan.siblingToastDelayAfterPullbackMs);
        }
      },
    });
  }

  private showSkyPsycheWhisper(spec: AnomalySpec): void {
    const echo = spec.postScanEcho;
    if (!echo?.psycheLine) return;
    this.renderSkyWhisper(echo.psycheVoice, echo.psycheLine, pacing.postScan.psycheWhisperDurationMs);
  }

  private showSkyGuidanceWhisper(voiceId: string, lineText: string): void {
    this.renderSkyWhisper(voiceId, lineText, null);
  }

  private renderSkyWhisper(voiceId: string, lineText: string, autoHideMs: number | null): void {
    const box = this.shellRefs?.skyPsycheWhisper;
    const voiceEl = this.shellRefs?.skyPsycheVoice;
    const lineEl = this.shellRefs?.skyPsycheLine;
    if (!box || !voiceEl || !lineEl) return;

    if (this.skyPsycheTimer !== null) {
      window.clearTimeout(this.skyPsycheTimer);
      this.skyPsycheTimer = null;
    }

    const charMeta = CHAR_MAP[voiceId];
    voiceEl.textContent =
      charMeta?.displayName ?? voiceId.replace(/^psyche_/, '').toUpperCase();
    box.dataset.psycheVoice = voiceId;
    lineEl.innerHTML = formatInlineHighlights(lineText);
    box.classList.remove('hidden');

    if (autoHideMs !== null && autoHideMs > 0) {
      this.skyPsycheTimer = window.setTimeout(() => {
        this.skyPsycheTimer = null;
        this.hideSkyPsycheWhisper();
      }, autoHideMs);
    }
  }

  private focusTargetFromDialogue(targetId: string): void {
    this.audio.playCue('slew');
    const commsOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
    if (commsOpen) {
      if (
        this.activeCommsSnapshot?.knot === this.getShift1SecondCallKnot() &&
        targetId === 'carina_rift_nebula' &&
        !this.store.getState().storyFlags?.shift1_sleep_explained
      ) {
        this.store.setStoryFlag('shift1_sleep_explained', true);
      }
      this.closeSiblingComms();
    }
    if (this.activeMinigameTargetId !== null || this.minigameHost.isActive() || this.isDivingToMinigame) {
      return;
    }
    const state = this.store.getState();
    if (state.mode !== 'waking_3d') {
      this.optics.setAmbientDrift(false);
      this.store.patch({ mode: 'waking_3d' });
    }
    if (this.getUnlockedAnomalyIds(state).includes(targetId)) {
      this.optics.slewToAnomaly(targetId);
    }
  }

  private hideSkyPsycheWhisper(): void {
    if (this.skyPsycheTimer !== null) {
      window.clearTimeout(this.skyPsycheTimer);
      this.skyPsycheTimer = null;
    }
    this.shellRefs?.skyPsycheWhisper?.classList.add('hidden');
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

  private scheduleProactiveComms(): void {
    // Suppress blind 6.2s comms timer during the scripted intro
    if (this.store.getState().introStage !== 'complete') return;
    if (this.proactiveCommsSent || this.proactiveCommsTimer !== null) return;
    this.proactiveCommsTimer = window.setTimeout(() => {
      this.proactiveCommsTimer = null;
      const st = this.store.getState();
      if (st.mode !== 'waking_3d' || st.introStage !== 'complete') return;
      if (this.activeMinigameTargetId !== null || this.minigameHost.isActive()) return;
      const panelOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
      const overseerOpen = !this.root.querySelector('#overseer-panel')?.classList.contains('hidden');
      if (!panelOpen && !overseerOpen && !this.proactiveCommsSent) {
        this.proactiveCommsSent = true;
        this.showProactiveCommsToast();
      }
    }, pacing.postScan.shiftWakeCommsDelayMs);
  }

  private maybeTriggerProactiveComms(spec?: AnomalySpec): boolean {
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

  private showProactiveCommsToast(customText?: string): void {
    const panelOpen = !this.root.querySelector('#comms-panel')?.classList.contains('hidden');
    if (panelOpen || this.minigameHost.isActive() || this.activeMinigameTargetId !== null) return;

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

  private hideCommsToast(): void {
    this.root.querySelector('#comms-toast')?.classList.add('hidden');
  }

  private getShift1SecondCallKnot(): string {
    const configured = this.shiftDirector.getShiftDef(1).narrativeHooks?.postRequiredKnot;
    if (configured && configured !== 'intro_post_target2_overseer') {
      return configured;
    }
    return 'intro_sibling_second_call';
  }

  private openSiblingComms(): void {
    this.hideCommsToast();
    this.hideSkyPsycheWhisper();
    this.hideInstrumentBrief();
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

  private closeSiblingComms(): void {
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

    if (wasOpen && this.store.getState().introStage === 'mg_1_done') {
      this.activeCommsSnapshot = null;
      this.store.markStoryletDone('sibling_first_contact');
      this.store.setIntroStage('scan_target_2');
      this.vernierNudgeActive = true;
      this.root.querySelector('#vernier-dock')?.classList.add('is-ir-nudge');
    }
  }

  private renderCommsDialogue(): void {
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
            this.enterDreamCloudSequence();
          }
        : undefined,
      enterDreamLabel: 'Close relay · Drift into sleep',
      onCloseComms: () => this.closeSiblingComms(),
      closeCommsLabel: 'Close relay',
    });
  }

  private updateCommsHeader(): void {
    const mode = this.commsDirector.resolveChannelMode(
      this.activeCommsSnapshot,
      this.pendingCommsStorylet
    );
    const headerTitle = this.root.querySelector<HTMLElement>('#comms-header-title');
    if (headerTitle) {
      headerTitle.textContent = this.commsDirector.getHeaderTitle(mode);
    }
  }

  private setDreamSubmode(submode: 'cloud' | 'dialogue'): void {
    this.dreamSubmode = submode;
    const layer = this.shellRefs?.dreamLayer ?? this.root.querySelector<HTMLElement>('#dream-layer');
    if (layer) {
      layer.dataset.dreamSubmode = submode;
    }
    this.lastVisSig = '';
  }

  private setDevAnomalyOverride(
    override: { fractalStage: number; skyShellCoverage: number; dreamCrackBleed: number } | null
  ): void {
    this.devAnomalyOverride = override;
    this.lastOpticsParamSig = '';
    this.lastDreamAnomalySig = '';
    this.syncStateToUI(this.store.getState());
  }

  private computeDreamAnomalyBleed(state: GameState): number {
    const shiftDef = shiftsData.shifts.find((sh) => sh.shift === state.shift) ?? shiftsData.shifts[0];
    const crackPct = Math.round(
      (this.devAnomalyOverride?.dreamCrackBleed ?? shiftDef?.anomalyPhase?.dreamCrackBleed ?? 0) * 100
    );
    return Math.max(0, Math.min(100, Math.max(state.anomalyProgress, crackPct)));
  }

  private syncWakeThresholdHudButton(
    state: GameState,
    requiredRoomsBeforeWake = state.shift <= 1 ? 2 : 1
  ): void {
    const hud = this.root.querySelector<HTMLElement>('#dream-cloud-hud');
    if (!hud) return;
    let btn = hud.querySelector<HTMLButtonElement>('#btn-dream-wake-threshold');
    const uiCopyMap = dreamWorldData.uiCopy as { wakeThresholdLabel?: string };
    const labelText = `${uiCopyMap.wakeThresholdLabel ?? 'WAKE THRESHOLD'} ▸`;
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'btn-dream-wake-threshold';
      btn.type = 'button';
      btn.className = 'etched-action dream-wake-threshold-btn hidden';
      btn.textContent = labelText;
      btn.addEventListener('click', () => this.handleDreamWakeThreshold());
      hud.appendChild(btn);
    } else if (btn.textContent !== labelText) {
      btn.textContent = labelText;
    }
    const visitedCount = (state.dreamVisitedRoomsThisShift ?? []).length;
    btn.classList.toggle('hidden', visitedCount < requiredRoomsBeforeWake);
  }

  private configureDreamWorldFromState(state: GameState): void {
    const activePersonaId = state.activeDreamPersonaId || 'phantom_spouse';
    const cachedPersonaIds =
      state.shift <= 1
        ? ['phantom_spouse', 'phantom_younger_self']
        : state.dreamPersonaCache && state.dreamPersonaCache.length > 0
          ? state.dreamPersonaCache
          : [activePersonaId, 'phantom_parent'];
    const requiredRoomsBeforeWake = state.shift <= 1 ? 2 : 1;
    const visitedRoomsThisShift = state.dreamVisitedRoomsThisShift ?? [];
    const anomalyBleed = this.computeDreamAnomalyBleed(state);
    const sig = `${state.shift}|${state.humanity}|${anomalyBleed}|${activePersonaId}|${cachedPersonaIds.join(',')}|${state.prunedPersonas.join(',')}|${visitedRoomsThisShift.join(',')}|${requiredRoomsBeforeWake}`;
    this.syncWakeThresholdHudButton(state, requiredRoomsBeforeWake);
    if (sig === this.lastDreamCloudConfigSig) return;
    this.lastDreamCloudConfigSig = sig;
    this.dreamWorld.configure({
      shift: state.shift,
      humanity: state.humanity,
      anomalyBleed,
      activePersonaId,
      cachedPersonaIds,
      prunedPersonas: state.prunedPersonas,
      visitedRoomsThisShift,
      requiredRoomsBeforeWake,
    });
  }

  private handleDreamWakeThreshold(): void {
    if (
      this.isEnteringDream ||
      this.isMeltingToRoom ||
      this.isWakingFromDream ||
      this.dreamRitual.isActive()
    ) {
      return;
    }
    this.audio.playCue('tick');
    this.hideDreamCloudFlashToast();
    this.dreamWorld.setActive(false);
    this.setDreamSubmode('dialogue');
    const st = this.store.getState();
    const pid = st.activeDreamPersonaId || 'phantom_spouse';
    this.dream.setWakeProgress?.(0.55);
    this.dream.setActive(true);
    this.dream.setState(st.humanity, st.prunedPersonas.includes(pid), true, pid, 'base');
    this.store.patch({ overseerAuditActive: true });
    this.activeDreamSnapshot = null;
    const dreamScroll = this.root.querySelector<HTMLElement>('#dream-scroll');
    const dreamChoices = this.root.querySelector<HTMLElement>('#dream-choices');
    if (dreamScroll) dreamScroll.innerHTML = '';
    if (dreamChoices) dreamChoices.innerHTML = '';
    this.triggerOverseerInterrogation('overseer_interrogation');
  }

  private returnToDreamCloud(): void {
    if (this.isMeltingToRoom || this.isWakingFromDream || this.dreamRitual.isActive()) return;
    this.isMeltingToRoom = true;
    this.voice.stop();
    this.hideOverseerPanel();
    this.hideDreamCloudFlashToast();

    const curr = this.store.getState();
    const resolvedPersonaId = curr.activeDreamPersonaId || 'phantom_spouse';
    const personaRooms = dreamWorldData.personaRooms as Record<
      string,
      { roomLabel: string; objectCue: string; imageKey: string; surfaceKind: string }
    >;
    const roomSpec = personaRooms[resolvedPersonaId] ?? personaRooms.phantom_spouse;
    const anomalyBleed = this.computeDreamAnomalyBleed(curr);

    this.audio.playCue('dream_melt');
    this.dreamRitual.playRoomMelt({
      direction: 'leave_room',
      durationSec: 6.5,
      blurSoftness: 1.15,
      humanity: curr.humanity,
      anomalyBleed,
      personaImageKey: roomSpec.imageKey,
      roomLabel: roomSpec.roomLabel,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onMidpoint: () => {
        this.setDreamSubmode('cloud');
        this.lastDreamCloudConfigSig = '';
        const latest = this.store.getState();
        this.configureDreamWorldFromState(latest);
        this.dreamWorld.setActive(true);
        this.dream.setActive(false);
        this.syncStateToUI(latest);
      },
      onComplete: () => {
        this.isMeltingToRoom = false;
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
      },
    });
  }

  private showDreamCloudFlashToast(flash: DreamFlashEvent): void {
    const toast = this.root.querySelector<HTMLElement>('#dream-cloud-flash-toast');
    if (!toast) return;
    const escHtml = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    toast.innerHTML = `
      <div class="dream-cloud-flash-tag">${escHtml(flash.sensoryTag)}</div>
      <div class="dream-cloud-flash-title">${escHtml(flash.title)}</div>
      <div class="dream-cloud-flash-whisper">“${escHtml(flash.whisper)}”</div>
    `;
    toast.classList.add('is-visible');
    if (this.dreamCloudFlashTimer !== null) {
      window.clearTimeout(this.dreamCloudFlashTimer);
    }
    this.dreamCloudFlashTimer = window.setTimeout(() => {
      this.dreamCloudFlashTimer = null;
      toast.classList.remove('is-visible');
    }, 4800);
  }

  private hideDreamCloudFlashToast(): void {
    const toast = this.root.querySelector<HTMLElement>('#dream-cloud-flash-toast');
    toast?.classList.remove('is-visible');
  }

  private enterDreamCloudSequence(): void {
    if (this.isEnteringDream || this.dreamRitual.isActive()) return;
    this.clearTimers();
    this.isWakingFromDream = false;
    this.isMeltingToRoom = false;
    this.audio.updateProbeSignal(0, 0, 0);
    this.voice.stop();
    this.closeSiblingComms();
    this.hideCommsToast();
    this.hideSkyPsycheWhisper();
    this.isEnteringDream = true;
    this.hideInstrumentBrief();
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);

    this.suppressMinigamePullback = true;
    this.minigameHost.destroy();
    this.suppressMinigamePullback = false;
    this.isDivingToMinigame = false;
    this.activeMinigameTargetId = null;
    this.root.querySelector('#minigame-layer')?.classList.add('hidden');
    this.showcase?.setMinigameBackdropMode(null);
    this.showcase?.setActive(false);

    const currState = this.store.getState();
    const targetPersona = currState.activeDreamPersonaId || 'phantom_spouse';
    const anomalyBleed = this.computeDreamAnomalyBleed(currState);
    this.dream.prewarm?.(targetPersona, 'base');

    this.lastDreamCloudConfigSig = '';
    this.configureDreamWorldFromState(currState);
    this.dreamWorld.resetCamera();
    this.root.querySelector('#dream-cloud-explore-hint')?.classList.remove('is-faded');
    this.hideDreamCloudFlashToast();
    this.root.querySelector('.stage')?.classList.add('is-dream-ritual-active');

    this.dreamRitual.playSleepEntry({
      durationSec: 24,
      humanity: currState.humanity,
      anomalyBleed,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onLidsClosed: () => {
        this.isEnteringDream = false;
        this.hideInstrumentBrief();
        this.hideOverseerPanel();
        this.optics?.setAmbientDrift(false);
        this.setDreamSubmode('cloud');
        this.store.patch({
          mode: 'dream_2d',
          overseerAuditActive: false,
          lastAuditOutcome: 'none',
        });
        this.lastDreamCloudConfigSig = '';
        this.configureDreamWorldFromState(this.store.getState());
        this.dreamWorld.setActive(true);
        this.dream.setActive(false);
      },
      onComplete: () => {
        this.isEnteringDream = false;
        this.root.querySelector('.stage')?.classList.remove('is-dream-ritual-active');
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
      },
    });
  }

  private enterPersonaFromCloud(
    personaId: string,
    originNorm?: { x: number; y: number }
  ): void {
    if (this.isMeltingToRoom || this.dreamRitual.isActive()) return;
    this.isMeltingToRoom = true;
    this.hideDreamCloudFlashToast();

    const curr = this.store.getState();
    const resolvedPersonaId = personaId || curr.activeDreamPersonaId || 'phantom_spouse';
    if (resolvedPersonaId !== curr.activeDreamPersonaId) {
      this.store.patch({ activeDreamPersonaId: resolvedPersonaId });
    }
    const personaRooms = dreamWorldData.personaRooms as Record<
      string,
      { roomLabel: string; objectCue: string; imageKey: string; surfaceKind: string }
    >;
    const roomSpec = personaRooms[resolvedPersonaId] ?? personaRooms.phantom_spouse;
    const anomalyBleed = this.computeDreamAnomalyBleed(curr);

    this.dream.prewarm?.(resolvedPersonaId, 'base');
    this.audio.playCue('dream_melt');

    this.dreamRitual.playRoomMelt({
      direction: 'enter_room',
      durationSec: 6.5,
      blurSoftness: 1.15,
      humanity: curr.humanity,
      anomalyBleed,
      personaImageKey: roomSpec.imageKey,
      roomLabel: roomSpec.roomLabel,
      originNorm,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onMidpoint: () => {
        this.dreamWorld.setActive(false);
        this.setDreamSubmode('dialogue');
        this.store.recordDreamRoomVisit(resolvedPersonaId);
        const st = this.store.getState();
        this.dream.setWakeProgress?.(1.0);
        this.dream.setActive(true);
        this.dream.setState(
          st.humanity,
          st.prunedPersonas.includes(resolvedPersonaId),
          false,
          resolvedPersonaId,
          'base'
        );
        this.hideOverseerPanel();
        const candidateKnot =
          st.shift <= 1
            ? this.shiftDirector.resolveDreamKnotForPersona(st.shift, resolvedPersonaId)
            : this.scheduler.pickAvailable(st, 'dream_2d')?.knot ??
              this.shiftDirector.resolveDreamKnotForPersona(st.shift, resolvedPersonaId);
        const knot = this.dreamDialogue.hasKnot(candidateKnot)
          ? candidateKnot
          : 'dream_shift1_audit';
        this.startDreamDialogue(knot);
        this.syncStateToUI(this.store.getState());
      },
      onComplete: () => {
        this.isMeltingToRoom = false;
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
      },
    });
  }

  private enterDreamVariant(variant: 'current' | 'high' | 'low', afterStart?: () => void): void {
    this.clearTimers();
    this.isWakingFromDream = false;
    this.dreamWorld.setActive(false);
    this.setDreamSubmode('dialogue');
    this.audio.updateProbeSignal(0, 0, 0);
    this.voice.stop();
    this.closeSiblingComms();
    this.hideCommsToast();
    this.hideSkyPsycheWhisper();
    this.isEnteringDream = true;
    this.hideInstrumentBrief();
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);

    this.suppressMinigamePullback = true;
    this.minigameHost.destroy();
    this.suppressMinigamePullback = false;
    this.isDivingToMinigame = false;
    this.activeMinigameTargetId = null;
    this.root.querySelector('#minigame-layer')?.classList.add('hidden');
    this.showcase?.setMinigameBackdropMode(null);
    this.showcase?.setActive(false);

    const label =
      variant === 'high'
        ? 'OPENING WARM MEMORY…'
        : variant === 'low'
          ? 'OPENING FADED MEMORY…'
          : 'DRIFTING INTO SLEEP…';
    const currState = this.store.getState();
    const targetH = variant === 'high' ? 84 : variant === 'low' ? 24 : currState.humanity;
    const targetPersona = currState.activeDreamPersonaId || 'phantom_spouse';
    // Pre-warm WebGL + portrait texture ahead of midpoint so the starlight-to-impasto melt paints frame 1 live
    this.dream.prewarm?.(targetPersona, 'base');

    this.transitions.play({
      kind: 'dream_submerge',
      label,
      tone: targetH >= 45 ? 'warm' : 'cold',
      fromSelector: this.modeToSelector(currState.mode),
      toSelector: '#dream-layer',
      onMidpoint: () => {
        this.isEnteringDream = false;
        this.hideInstrumentBrief();
        this.optics?.setAmbientDrift(false);
        if (variant === 'high') {
          this.store.patch({
            mode: 'dream_2d',
            maxHumanity: 90,
            humanity: 84,
            chaosDrift: 22,
            prunedPersonas: [],
            overseerAuditActive: false,
            lastAuditOutcome: 'none',
          });
        } else if (variant === 'low') {
          this.store.patch({
            mode: 'dream_2d',
            maxHumanity: 48,
            humanity: 24,
            chaosDrift: 12,
            opticalFidelity: 0.92,
            prunedPersonas: ['phantom_spouse'],
            overseerAuditActive: false,
            lastAuditOutcome: 'none',
          });
        } else {
          this.store.patch({
            mode: 'dream_2d',
            overseerAuditActive: false,
            lastAuditOutcome: 'none',
          });
        }

        this.dream.triggerEntranceReveal?.(2.45);
        this.hideOverseerPanel();
        if (this.dreamSettleTimer !== null) window.clearTimeout(this.dreamSettleTimer);
        this.dreamSettleTimer = window.setTimeout(() => {
          this.dreamSettleTimer = null;
          const st = this.store.getState();
          if (st.mode === 'dream_2d') {
            const candidateKnot =
              st.shift <= 1
                ? this.shiftDirector.resolveDreamKnotForPersona(
                    st.shift,
                    st.activeDreamPersonaId || 'phantom_spouse'
                  )
                : this.scheduler.pickAvailable(st, 'dream_2d')?.knot ??
                  this.shiftDirector.resolveDreamKnotForPersona(
                    st.shift,
                    st.activeDreamPersonaId || 'phantom_spouse'
                  );
            const knot = this.dreamDialogue.hasKnot(candidateKnot)
              ? candidateKnot
              : 'dream_shift1_audit';
            this.startDreamDialogue(knot);
            afterStart?.();
          }
        }, 2150);
      },
    });
  }

  private startDreamDialogue(knot: string, preserveActivePersona = false): void {
    this.activeDreamSnapshot = this.dreamDialogue.startKnot(knot);
    const inferredPersona = preserveActivePersona
      ? undefined
      : this.activeDreamSnapshot.entries
          .map((e) => e.speaker)
          .find((sp) => sp.startsWith('phantom_') && sp !== 'phantom_upload_witness');
    const st = this.store.getState();
    const targetPersona = inferredPersona ?? (st.activeDreamPersonaId || 'phantom_spouse');
    if (inferredPersona && st.activeDreamPersonaId !== inferredPersona) {
      this.store.patch({ activeDreamPersonaId: inferredPersona });
    }
    const latest = this.store.getState();
    const firstTableau =
      this.activeDreamSnapshot.entries.find((e) => e.tableauCue)?.tableauCue ?? 'base';
    this.dream.setState(
      latest.humanity,
      latest.prunedPersonas.includes(targetPersona),
      latest.overseerAuditActive,
      targetPersona,
      firstTableau,
      false
    );
    this.dialogueFeed.speakEntriesIfImmediate(this.activeDreamSnapshot.lastAddedEntries);
    this.renderDreamDialogue();
  }

  private wakeFromDreamToSky(): void {
    if (this.isWakingFromDream || this.dreamRitual.isActive()) return;
    this.isWakingFromDream = true;
    this.voice.stop();
    const prevSnapshot = this.store.getState();
    const shouldHibernate = prevSnapshot.shift < 6;
    const currShiftSpec = shiftsData.shifts.find((sh) => sh.shift === prevSnapshot.shift);
    const yearsSlept = shouldHibernate ? (currShiftSpec?.realHibernationYearsAfter ?? 5.0) : 0;
    const anomalyBleed = this.computeDreamAnomalyBleed(prevSnapshot);
    this.root.querySelector('.stage')?.classList.add('is-dream-ritual-active');

    this.dreamRitual.playSleepExit({
      durationSec: 24,
      yearsSlept,
      shiftFrom: prevSnapshot.shift,
      humanity: prevSnapshot.humanity,
      anomalyBleed,
      onAudioEnvelope: (warmth, tension, submersion) => {
        this.audio.setDreamRitualEnvelope?.(true, warmth, tension, submersion);
      },
      onLidsClosed: () => {
        this.hideOverseerPanel();
        this.root.querySelector('#dream-ribbon')?.classList.remove('receded');
        this.dreamWorld.setActive(false);
        this.dream.setActive(false);
        this.dream.setWakeProgress?.(1.0);
        this.setDreamSubmode('dialogue');
        const prev = this.store.getState();
        if (prev.introStage !== 'complete') {
          this.store.setIntroStage('complete');
        }
        if (prev.shift < 6) {
          this.store.advanceShift({ silent: true });
          this.totalRealYearsElapsed += yearsSlept;
        }
        this.optics.setAmbientDrift(false);
        this.optics.triggerPullbackArrival?.();
        this.store.patch({ mode: 'waking_3d', overseerAuditActive: false });
      },
      onComplete: () => {
        this.isWakingFromDream = false;
        this.root.querySelector('.stage')?.classList.remove('is-dream-ritual-active');
        this.audio.setDreamRitualEnvelope?.(false, 0, 0, 0);
        if (shouldHibernate) {
          this.proactiveCommsSent = false;
          this.scheduleProactiveComms();
        }
      },
    });
  }

  private renderDreamDialogue(): void {
    if (!this.activeDreamSnapshot) return;
    const applyDreamTableau = (tableauKey?: string) => {
      if (!tableauKey) return;
      const st = this.store.getState();
      const pid = st.activeDreamPersonaId || 'phantom_spouse';
      this.dream.setState(
        st.humanity,
        st.prunedPersonas.includes(pid),
        st.overseerAuditActive,
        pid,
        tableauKey
      );
    };

    const returnCloudCta = (dreamWorldData.uiCopy as { returnCloudCta?: string }).returnCloudCta;
    this.dialogueFeed.renderInto('#dream-scroll', '#dream-choices', this.activeDreamSnapshot, {
      onEntryRevealed: (entry) => {
        applyDreamTableau(entry.tableauCue);
      },
      onChoose: (idx) => {
        this.dialogueFeed.handleChoice('#dream-scroll', '#dream-choices', this.dreamDialogue, idx, (snap) => {
          this.activeDreamSnapshot = snap;
          this.renderDreamDialogue();
          if (snap.autoInterruptKnot) {
            this.scheduleOverseerInterrupt(snap.autoInterruptKnot);
          }
        });
      },
      returnCloudLabel: returnCloudCta,
      onReturnToCloud: () => this.returnToDreamCloud(),
      onWakeToSky: () => this.wakeFromDreamToSky(),
    });
  }

  private scheduleOverseerInterrupt(knot: string): void {
    if (this.overseerInterruptTimer !== null) {
      window.clearTimeout(this.overseerInterruptTimer);
      this.overseerInterruptTimer = null;
    }
    const token = ++this.overseerInterruptToken;

    const choicesEl = this.root.querySelector<HTMLElement>('#dream-choices');
    if (choicesEl) {
      choicesEl.innerHTML = `
        <button class="choice-line audit-incoming-btn is-tier-action" id="btn-audit-now" type="button">
          <span class="choice-num">!</span>
          <span class="choice-body">OVERSEER AUDIT APPROACHING…</span>
        </button>
      `;
      choicesEl.querySelector('#btn-audit-now')?.addEventListener('click', () => {
        this.triggerOverseerInterrogation(knot);
      });
      this.dialogueFeed.scrollToLatest(this.root.querySelector<HTMLElement>('#dream-scroll'));
    }

    void this.voice.waitForQueueNearEnd(0, 4800).then(() => {
      if (token !== this.overseerInterruptToken) return;
      this.overseerInterruptTimer = window.setTimeout(() => {
        this.overseerInterruptTimer = null;
        if (token === this.overseerInterruptToken) {
          if (this.feedbackOverlay?.isOpen()) {
            this.pendingOverseerInterruptKnot = knot;
            return;
          }
          this.triggerOverseerInterrogation(knot);
        }
      }, 1600);
    });
  }

  private triggerOverseerInterrogation(knot = 'overseer_interrogation'): void {
    this.overseerInterruptToken++;
    this.pendingOverseerInterruptKnot = null;
    if (this.overseerInterruptTimer !== null) {
      window.clearTimeout(this.overseerInterruptTimer);
      this.overseerInterruptTimer = null;
    }
    if (this.overseerRevealTimer !== null) {
      window.clearTimeout(this.overseerRevealTimer);
      this.overseerRevealTimer = null;
    }
    if (this.overseerSpeakTimer !== null) {
      window.clearTimeout(this.overseerSpeakTimer);
      this.overseerSpeakTimer = null;
    }
    const revealToken = ++this.overseerInterruptToken;

    this.hideInstrumentBrief();
    this.audio.playCue('overseer_slice');
    this.dream.triggerSlicePulse?.();
    const visualPane = this.root.querySelector<HTMLElement>('.dream-visual-pane');
    if (visualPane) {
      visualPane.classList.remove('is-slicing');
      void visualPane.offsetWidth;
      visualPane.classList.add('is-slicing');
      if (this.overseerSliceTimer !== null) window.clearTimeout(this.overseerSliceTimer);
      this.overseerSliceTimer = window.setTimeout(() => {
        visualPane.classList.remove('is-slicing');
        this.overseerSliceTimer = null;
      }, 950);
    }

    this.transitions.playOverlayPulse('overseer_slice', 'OVERSEER // AUDIT INTERCEPT', undefined, {
      midpointMs: 240,
      durationMs: 1350,
    });
    this.root.querySelector('#dream-ribbon')?.classList.add('receded');

    this.overseerRevealTimer = window.setTimeout(() => {
      this.overseerRevealTimer = null;
      if (revealToken !== this.overseerInterruptToken) return;
      this.root.querySelector('#overseer-panel')?.classList.remove('hidden');
      this.activeOverseerSnapshot = this.overseerDialogue.startKnot(knot);
      this.updateOverseerHeaderGlyph(this.store.getState());
      this.renderOverseerDialogue();
      const entriesToSpeak = this.activeOverseerSnapshot.lastAddedEntries;
      if (!this.dialogueFeed.isContemplative()) {
        this.overseerSpeakTimer = window.setTimeout(() => {
          this.overseerSpeakTimer = null;
          if (revealToken === this.overseerInterruptToken) {
            this.dialogueFeed.speakEntriesIfImmediate(entriesToSpeak);
          }
        }, 550);
      }
    }, 720);
  }

  private hideOverseerPanel(): void {
    this.overseerInterruptToken++;
    this.pendingOverseerInterruptKnot = null;
    if (this.overseerRevealTimer !== null) {
      window.clearTimeout(this.overseerRevealTimer);
      this.overseerRevealTimer = null;
    }
    if (this.overseerSpeakTimer !== null) {
      window.clearTimeout(this.overseerSpeakTimer);
      this.overseerSpeakTimer = null;
    }
    this.dialogueFeed.clearReplyBeatTimer();
    this.root.querySelector('#dream-ribbon')?.classList.remove('receded');
    this.root.querySelector('#overseer-panel')?.classList.add('hidden');
  }

  private renderOverseerDialogue(): void {
    if (!this.activeOverseerSnapshot) return;
    this.updateOverseerHeaderGlyph(this.store.getState());

    this.dialogueFeed.renderInto('#overseer-scroll', '#overseer-choices', this.activeOverseerSnapshot, {
      onChoose: (idx) => {
        this.dialogueFeed.handleChoice('#overseer-scroll', '#overseer-choices', this.overseerDialogue, idx, (snap) => {
          this.activeOverseerSnapshot = snap;
          this.renderOverseerDialogue();
        });
      },
      onResumeDream: (nextKnot) => this.resumeDreamAfterOverseer(nextKnot),
      onWakeToSky: () => this.wakeFromDreamToSky(),
    });
  }

  private updateOverseerHeaderGlyph(s: GameState): void {
    this.dreamDirector.renderOverseerHeaderGlyph(
      this.shellRefs?.overseerHeaderGlyph ?? this.root.querySelector<HTMLElement>('#overseer-header-glyph'),
      s
    );
  }

  private resumeDreamAfterOverseer(knot: string): void {
    this.hideOverseerPanel();
    this.dream.setWakeProgress?.(1.0);
    this.store.patch({ overseerAuditActive: false });
    this.activeDreamSnapshot = this.dreamDialogue.appendKnot(knot);
    this.dialogueFeed.speakEntriesIfImmediate(this.activeDreamSnapshot.lastAddedEntries);
    this.renderDreamDialogue();
  }

  private wavelengthBandName(nm: number): string {
    if (nm < 420) return 'UV / X-RAY';
    if (nm < 760) return 'VISIBLE';
    if (nm < 1360) return 'NEAR-IR';
    return 'MID-IR';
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

    if (refs.stage) {
      if (refs.stage.dataset.mode !== state.mode) refs.stage.dataset.mode = state.mode;
      if (refs.stage.dataset.introStage !== state.introStage) refs.stage.dataset.introStage = state.introStage;
      const sleepExplained =
        state.shift > 1 ||
        state.introStage === 'complete' ||
        Boolean(state.storyFlags?.shift1_sleep_explained);
      const nextSleepFlag = sleepExplained ? '1' : '0';
      if (refs.stage.dataset.sleepExplained !== nextSleepFlag) {
        refs.stage.dataset.sleepExplained = nextSleepFlag;
      }
    }

    // Subtle ambient warmth filament (zero numeric %)
    if (state.humanity !== this.lastHumanityPct) {
      this.lastHumanityPct = state.humanity;
      const warmthBand = resolveWarmthBand(state.humanity);
      const band = warmthBand === 'warm' ? 'high' : warmthBand === 'mid' ? 'mid' : 'low';
      if (refs.warmthPill) {
        refs.warmthPill.dataset.band = band;
        refs.warmthPill.title =
          band === 'high'
            ? uiCopy.warmth.tooltipWarm
            : band === 'mid'
              ? uiCopy.warmth.tooltipMid
              : uiCopy.warmth.tooltipCold;
      }
      if (refs.warmthFill) {
        refs.warmthFill.style.width = `${Math.max(6, Math.min(100, state.humanity))}%`;
        refs.warmthFill.style.background =
          band === 'high' ? '#ebb062' : band === 'mid' ? '#a8b7c6' : '#7ec8e8';
      }
      if (refs.warmthQual) {
        refs.warmthQual.textContent =
          band === 'high'
            ? uiCopy.warmth.qualifierWarm
            : band === 'mid'
              ? uiCopy.warmth.qualifierMid
              : uiCopy.warmth.qualifierCold;
      }
    }

    // Horizon arc ring + required/optional survey pips for current shift
    if (state.anomalyProgress !== this.lastHorizonArcPct) {
      this.lastHorizonArcPct = state.anomalyProgress;
      if (refs.horizonArcFill) {
        const arcCirc = 53.41;
        const dash = (arcCirc * (1 - Math.max(0, Math.min(100, state.anomalyProgress)) / 100)).toFixed(2);
        refs.horizonArcFill.setAttribute('stroke-dashoffset', dash);
      }
      if (refs.horizonArcHud) {
        refs.horizonArcHud.title = uiCopy.hud.horizonProofTitle.replace('{pct}', String(state.anomalyProgress));
      }
    }

    const scannedSig = state.scannedAnomalyIds.join('|');
    const decodedSig = state.decodedMinigameTargets.join('|');
    const surveyDotsSig = `${state.introStage}::${state.shift}::${scannedSig}::${decodedSig}`;
    if (surveyDotsSig !== this.lastSurveyDotsSig) {
      this.lastSurveyDotsSig = surveyDotsSig;
      if (refs.surveyDots) {
        const shiftDef = shiftsData.shifts.find((sh) => sh.shift === state.shift) ?? shiftsData.shifts[0];
        const reqSet = new Set(shiftDef?.requiredTargets ?? []);
        const optSet = new Set(shiftDef?.optionalTargets ?? []);
        const shiftTargetSet = new Set(shiftDef?.targetAnomalies ?? []);
        const unlockedSet = new Set(this.getUnlockedAnomalyIds(state));
        const filteredSpecs = this.optics
          .getAnomalySpecs()
          .filter((sp) => unlockedSet.has(sp.id) && (shiftTargetSet.size === 0 || shiftTargetSet.has(sp.id)));

        refs.surveyDots.innerHTML = filteredSpecs
          .map((sp) => {
            const dec = state.decodedMinigameTargets.includes(sp.id);
            const sc = state.scannedAnomalyIds.includes(sp.id);
            const roleCls = reqSet.has(sp.id) ? 'is-required' : optSet.has(sp.id) ? 'is-optional' : '';
            return `<i class="s-dot ${roleCls} ${dec ? 'decoded' : sc ? 'scanned' : ''}" title="${sp.label}"></i>`;
          })
          .join('');
      }
    }

    const driftElevated = state.chaosDrift >= 35;
    if (driftElevated !== this.lastDriftElevated) {
      this.lastDriftElevated = driftElevated;
      refs.driftFlag?.classList.toggle('hidden', !driftElevated);
    }

    const prunedSig = state.prunedPersonas.join('|');
    const codexSig = `${state.mode}|${state.shift}|${state.humanity}|${state.anomalyProgress}|${surveyDotsSig}|${state.proofDossier.length}|${prunedSig}|${state.completedStorylets.join('|')}|${state.codexUnlocks.join('|')}|${Object.entries(state.codexSeenStages).map(([k, v]) => `${k}:${v}`).join('|')}`;
    if (codexSig !== this.lastCodexSig) {
      this.lastCodexSig = codexSig;
      const codexSnap = this.codexView.syncState(state);
      if (refs.codexUnreadDot) {
        refs.codexUnreadDot.textContent = '';
        refs.codexUnreadDot.classList.toggle('hidden', codexSnap.totalUnread <= 0);
      }
      if (refs.archiveCodexHint) {
        const priorEntry = codexSnap.entries.find((e) => e.spec.id === 'inst_prior_copies');
        const hasArchiveUnlock = state.codexUnlocks.some((id) => /^archive_/i.test(id));
        const hasUnreadPriorArchive =
          state.shift >= 2 &&
          Boolean(priorEntry?.hasUnread) &&
          (hasArchiveUnlock ||
            Boolean(priorEntry?.unlockedStages.some((st) => st.isNew && st.id !== 'boot_baseline')));
        refs.archiveCodexHint.classList.toggle('hidden', !hasUnreadPriorArchive);
      }
    }

    if (state.wavelengthNm !== this.lastWavelengthNm) {
      this.lastWavelengthNm = state.wavelengthNm;
      const ratio = (state.wavelengthNm - MIN_WAVE) / (MAX_WAVE - MIN_WAVE);
      if (refs.vernierNeedle) refs.vernierNeedle.style.left = `${(ratio * 100).toFixed(2)}%`;
      if (refs.waveLabel) refs.waveLabel.textContent = `${this.wavelengthBandName(state.wavelengthNm)} · ${state.wavelengthNm} nm`;
      if (refs.vernierTrack) refs.vernierTrack.setAttribute('aria-valuenow', String(state.wavelengthNm));
    }

    // Sync background layers cleanly (keeping live DreamCanvas or OpticsScene alive behind boot overlay,
    // while keeping TargetShowcaseScene lazy until a 3D-backdrop minigame launches!)
    const bootVisual = this.bootView.getVisualMode();
    const isBoot = state.mode === 'boot';
    const isMinigame = state.mode === 'waking_3d' && this.activeMinigameTargetId !== null;
    const bootUsesDream = isBoot && (bootVisual === 'breath' || bootVisual === 'prologue_assistant');
    const bootUsesWakeup = isBoot && (bootVisual === 'prologue_wakeup' || bootVisual === 'prologue_handoff');
    const bootUsesOptics =
      isBoot && (bootVisual === 'title' || (bootUsesWakeup && this.wakeupCanvas.getPhase() === 'anim_aperture'));
    const activeDreamSubmode = state.mode === 'dream_2d' ? this.dreamSubmode : 'dialogue';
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
      this.updateZoomTrackHeights();

      this.optics.setActive((state.mode === 'waking_3d' && !isMinigame) || bootUsesOptics);
      if (!isMinigame) {
        this.showcase.setActive(false);
      }
      const showDreamCloud = state.mode === 'dream_2d' && activeDreamSubmode === 'cloud';
      const showDreamCanvas = (state.mode === 'dream_2d' && activeDreamSubmode === 'dialogue') || bootUsesDream;
      if (bootUsesDream) {
        this.dream.setState(
          this.prologueCalibHumanity,
          false,
          false,
          'phantom_upload_witness',
          this.prologueTableau,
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
        this.hideDreamCloudFlashToast();
      }
    }

    if (state.mode === 'dream_2d' && activeDreamSubmode === 'cloud') {
      this.configureDreamWorldFromState(state);
    }

    if (state.introStage !== this.lastIntroStageSig || state.shift !== this.lastShiftGateSig) {
      this.lastIntroStageSig = state.introStage;
      this.lastShiftGateSig = state.shift;
      this.applyIntroOpticsConstraints(state.introStage);
      this.renderBearingIndex();
    }

    if (state.mode === 'waking_3d' && this.lastMode !== 'waking_3d') {
      this.scheduleProactiveComms();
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
        this.updateOverseerHeaderGlyph(state);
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

    if (overseerOpen && this.activeOverseerSnapshot) {
      activeSnap = this.activeOverseerSnapshot;
      activeChannel = 'overseer';
    } else if (commsOpen && this.activeCommsSnapshot) {
      activeSnap = this.activeCommsSnapshot;
      activeChannel = 'comms';
    } else if (s.mode === 'boot' && this.prologuePhase === 'assistant' && this.activePrologueSnap) {
      activeSnap = this.activePrologueSnap;
      activeChannel = 'prologue';
    } else if (s.mode === 'dream_2d' && this.activeDreamSnapshot) {
      activeSnap = this.activeDreamSnapshot;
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
          ? this.prologueTableau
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
        this.prologuePhase === 'title'
          ? `Shift ${s.shift} · Title Screen`
          : `Shift ${s.shift} · Prologue (${this.prologuePhase})`;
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
        this.dreamSubmode === 'cloud'
          ? `Shift ${s.shift} · Dream Cloud`
          : `Shift ${s.shift} · Dream (${s.activeDreamPersonaId})`;
    } else if (s.mode === 'ending') {
      screenSummary = `Ending · ${s.endingId ?? 'epilogue'}`;
    }

    const opticsTelemetry = this.lastOpticsTelemetry;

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
    this.closeSiblingComms();
    this.hideCommsToast();
    this.hideOverseerPanel();
    this.dreamWorld.setActive(false);
    this.setDreamSubmode('dialogue');
    this.lastDreamCloudConfigSig = '';
    this.wakeupCanvas.setActive(false);
    this.dream.setHumanityOscillation?.(null);
    this.dream.setDrowsyPeek?.(false);
    this.dream.setWakeProgress?.(1.0);
    this.signalComposerView.close();
    this.endgameCinema.hide();
    this.endingView.hide();
    this.root.querySelector('#future-panel')?.classList.add('hidden');
    this.root.querySelector('#minigame-layer')?.classList.add('hidden');
    this.root.querySelector('#vernier-dock')?.classList.remove('is-ir-nudge');
    this.root.querySelector('.stage')?.classList.remove('is-zoom-hint-ready');
    this.activeCommsSnapshot = null;
    this.activeDreamSnapshot = null;
    this.activeOverseerSnapshot = null;
    this.pendingCommsStorylet = null;
    this.pendingShift1SecondCall = false;
    this.pendingOverseerInterruptKnot = null;
    this.isWakingFromDream = false;
    this.proactiveCommsSent = false;
    this.hasDraggedSkyInIntro = false;
    this.zoomHintUnlocked = false;
    this.vernierNudgeActive = false;
    this.lastPromptKey = '';
    this.lastOpticsDecodedSig = '';
    this.lastDreamAnomalySig = '';
    this.lastHorizonArcPct = -1;
    this.lastReticleScaleClass = '';
    this.lastReticleTargetState = '';
    if (this.opticsRefs?.reticleEl) {
      delete this.opticsRefs.reticleEl.dataset.targetState;
    }
    this.lastReticleBriefSig = '';
    this.lastInspectLabel = '';
    this.resumeModeAfterTitle = 'waking_3d';
    this.optics.setDecodedTargetIds?.(new Set());
    this.setDevAnomalyOverride(null);
    this.store.reset();
    this.renderBearingIndex();
    this.enterPrologueBreath();
  }
}

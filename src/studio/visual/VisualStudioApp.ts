import './visualStudio.css';
import { DreamCanvas } from '../../engine/DreamCanvas';
import { OpticsScene } from '../../engine/OpticsScene';
import { DreamWorldScene } from '../../ui/dream/DreamWorldScene';
import { WakeupBriefingCanvas } from '../../ui/views/WakeupBriefingCanvas';
import {
  CINEMA_TOUR_CHAPTERS,
  defaultVariantForStage,
  DREAM_ATMOSPHERE_FX,
  DREAM_LIGHT_MOODS,
  DREAM_PRISM_MODES,
  EERIE_FILTERS,
  exportStudioDirectionMarkdown,
  findStage,
  loadCustomRecipes,
  loadStudioStore,
  OPUS_CURATED_PRESETS,
  OVERSEER_PHASES,
  QUAD_MATRIX_SETS,
  saveCustomRecipes,
  saveStudioStore,
  STUDIO_STAGES,
  TRIPPY_LAB_RECIPES,
  type OpusCuratedPreset,
  type SavedCustomRecipe,
  type TrippyLabRecipe,
} from './catalog';
import type { DreamAtmosphereFxId } from './models/dreamAtmosphereFx';
import { StudioAmbienceAudio } from './StudioAmbienceAudio';
import { parseStudioUrlParams, serializeStudioUrlParams } from './studioUrl';
import type {
  DreamLandmarkId,
  DreamLightMoodId,
  DreamPrismFoldMode,
  EerieFilterId,
  OverseerPhaseId,
  StageId,
  StudioStoreData,
  VariantKey,
} from './types';
import { CosmicStageRenderer } from './renderers/CosmicStageRenderer';
import type { CosmicSpectralMode } from './models/cosmicModels';
import { DreamWalkEngine, type DreamCameraRigMode } from './renderers/DreamWalkEngine';
import type { DreamBiomeId, DreamLayoutMode } from './models/dreamWalkModels';
import { OverlayEffectsCanvas, type OverlayEffectKind } from './renderers/OverlayEffectsCanvas';
import { DreamGameplayPrototype, type DreamGameplayModeId } from './DreamGameplayPrototype';
import {
  VISUAL_THEME_PACKS,
  buildGuidedConceptDecks,
  findVisualThemePack,
  resolveThemePackStageVariant,
  type VisualThemePackId,
} from './VisualThemePacks';
import { countDirectorFeedback } from '../shared/DirectorFeedbackStore';
import { DirectorFeedbackDrawer } from '../shared/DirectorFeedbackUi';
import { GuidedConceptTourBar } from '../shared/GuidedConceptTourBar';
import { GameVariantsOverviewModal } from './GameVariantsOverviewModal';
import { StudioTransitionLab, type StudioTransitionId } from './StudioTransitionLab';
import { DialogueInteractiveLab, type DialogueDensityId } from './DialogueInteractiveLab';
import { SkyOpticsGameplayLab } from './SkyOpticsGameplayLab';
import { HybridVariantMixer } from './HybridVariantMixer';
import { ShiftWarmthArcModal } from './ShiftWarmthArcModal';
import { DreamSequenceDirector, type DreamSequenceId } from './DreamSequenceDirector';
import { StudioAudioLab } from './StudioAudioLab';
import { VariantCompareBar } from './VariantCompareBar';
import { CryoDriftLab } from './CryoDriftLab';
import { StudioQuickFinder } from './StudioQuickFinder';
import { renderStageOverlayHtml, type PreviewPersonaId } from './renderers/DialoguePreviewHtml';

const PERSONA_POSTURES: Record<PreviewPersonaId, string[]> = {
  phantom_spouse: ['base', 'lean', 'mug', 'window'],
  phantom_upload_witness: ['base', 'lean', 'cup', 'listen'],
  phantom_younger_self: ['base', 'wipe', 'sink', 'watch'],
};

/**
 * Interactive Visual Direction & Afterlight Integration Casting Studio (?visualstudio=1).
 * Keeps live game runtime completely untouched while letting the Creative Director compare,
 * walk through, filter, star, annotate, and export picks across all 10 high-impact screens.
 */
export class VisualStudioApp {
  private readonly host: HTMLElement;
  private readonly root: HTMLDivElement;

  private readonly mountOptics: HTMLDivElement;
  private readonly mountDreamCanvas: HTMLDivElement;
  private readonly mountDreamCloud: HTMLDivElement;
  private readonly mountWakeup2D: HTMLDivElement;
  private readonly mountCosmic: HTMLDivElement;
  private readonly mountWalk: HTMLDivElement;
  private readonly mountOverlayFx: HTMLDivElement;
  private readonly stageOverlay: HTMLDivElement;

  private readonly dockEl: HTMLDivElement;
  private readonly restoreHudBtn: HTMLButtonElement;
  private readonly infoCardEl: HTMLDivElement;
  private readonly controlsRailEl: HTMLDivElement;
  private readonly walkHintEl: HTMLDivElement;
  private readonly touchWalkBtn: HTMLButtonElement;
  private readonly splitHandleEl: HTMLDivElement;
  private readonly quadOverlayEl: HTMLDivElement;
  private readonly echoToastEl: HTMLDivElement;
  private readonly landmarkBadgeEl: HTMLDivElement;
  private readonly cinemaBarEl: HTMLDivElement;
  private readonly modalBackdropEl: HTMLDivElement;

  // Lazy-created live renderers (only active stage's renderer ticks!)
  private optics: OpticsScene | null = null;
  private dreamCanvas: DreamCanvas | null = null;
  private dreamCloud: DreamWorldScene | null = null;
  private wakeup2D: WakeupBriefingCanvas | null = null;
  private cosmic: CosmicStageRenderer | null = null;
  private walkEngine: DreamWalkEngine | null = null;
  private overlayFx: OverlayEffectsCanvas;
  private readonly ambience = new StudioAmbienceAudio();

  private storeData: StudioStoreData;
  private customRecipes: SavedCustomRecipe[];
  private stageId: StageId = 'title';
  private variant: VariantKey = 'b';
  private filterId: EerieFilterId = 'oneiric_mikoshi';
  private splitLeftFilter: 'raw' | EerieFilterId = 'raw';
  private filterIntensity = 0.82;
  private splitCompareOn = false;
  private splitX = 0.5;
  private blendModeOn = false;
  private quadMatrixOn = false;
  private quadSetIdx = 0;
  private loupeOn = false;
  private timeScale = 1.0;
  private atmosphereFx: DreamAtmosphereFxId = 'none';
  private lightMood: DreamLightMoodId = 'default';
  private moodCycleOn = false;
  private prismFold: DreamPrismFoldMode = 0;
  private camRigMode: DreamCameraRigMode = 'eye';
  private chromaDriftOn = false;
  private hueShiftDeg = 0;
  private cosmicSpectral: CosmicSpectralMode = 'default';
  private draggingSplit = false;
  private autoGlideOn = false;
  private dreamWarpOn = false;
  private filterTourOn = false;
  private filterTourTimer: number | null = null;
  private cinemaTourOn = false;
  private cinemaChapterIdx = 0;
  private cinemaTimer: number | null = null;
  private cinemaCueTimer: number | null = null;
  private autoTourPhases = false;
  private phaseTourTimer: number | null = null;
  private overseerPhase: OverseerPhaseId = 'point_bloom';
  private humanityPct = 90;
  private voicePulse = true;
  private mirrorPruned = false;
  private robedFiguresVisible = true;
  private personaId: PreviewPersonaId = 'phantom_spouse';
  private postureKey = 'base';
  private hudHidden = false;
  private modalKind: '' | 'board' | 'note' = '';

  private echoTimer: number | null = null;
  private warmthAnimRaf: number | null = null;
  private copyStatusText = '';
  private linkCopiedText = '';
  private linkCopiedTimer: number | null = null;
  private dreamGameplay!: DreamGameplayPrototype;
  private feedbackDrawer!: DirectorFeedbackDrawer;
  private guidedTour!: GuidedConceptTourBar;
  private variantsModal!: GameVariantsOverviewModal;
  private transitionLab!: StudioTransitionLab;
  private dialogueLab!: DialogueInteractiveLab;
  private skyGameplay!: SkyOpticsGameplayLab;
  private hybridMixer!: HybridVariantMixer;
  private shiftArcModal!: ShiftWarmthArcModal;
  private dreamSequences!: DreamSequenceDirector;
  private audioLab!: StudioAudioLab;
  private variantDuel!: VariantCompareBar;
  private cryoDrift!: CryoDriftLab;
  private quickFinder!: StudioQuickFinder;
  private guidedControlsOpen = false;
  private labsMenuOpen = false;
  private feedbackCount = 0;
  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
  private readonly onSplitMoveBound = (e: PointerEvent) => this.handleSplitMove(e);
  private readonly onSplitUpBound = () => {
    this.draggingSplit = false;
  };

  constructor(host: HTMLElement) {
    this.host = host;
    this.storeData = loadStudioStore();
    this.customRecipes = loadCustomRecipes();

    const rawParams = new URLSearchParams(window.location.search);
    const initialGuided = rawParams.get('guided') === '1';
    const initialVariants = rawParams.get('variants') === '1';
    const initialPack = rawParams.get('pack') as VisualThemePackId | null;
    const initialStep = Number(rawParams.get('step') ?? 0) || 0;

    // Support direct deep links via studioUrl helper
    const parsedUrl = parseStudioUrlParams(window.location.search);
    if (parsedUrl.stage) this.stageId = parsedUrl.stage;
    const stageSpec = findStage(this.stageId);
    if (parsedUrl.variant) {
      this.variant = parsedUrl.variant;
    } else {
      this.variant = defaultVariantForStage(stageSpec, this.storeData);
    }
    if (parsedUrl.filter) {
      this.filterId = parsedUrl.filter;
    } else if (this.storeData[this.stageId]?.preferredFilter) {
      this.filterId = this.storeData[this.stageId]!.preferredFilter!;
    } else if (stageSpec.defaultFilter) {
      this.filterId = stageSpec.defaultFilter;
    }
    if (typeof parsedUrl.intensity === 'number') {
      this.filterIntensity = parsedUrl.intensity;
    } else if (typeof this.storeData[this.stageId]?.preferredIntensity === 'number') {
      this.filterIntensity = this.storeData[this.stageId]!.preferredIntensity!;
    }
    if (typeof parsedUrl.split === 'number') {
      this.splitCompareOn = true;
      this.splitX = parsedUrl.split;
    }
    if (parsedUrl.leftFilter) {
      this.splitLeftFilter = parsedUrl.leftFilter;
    }
    if (parsedUrl.blend) {
      this.blendModeOn = true;
    }
    if (parsedUrl.quad) {
      this.quadMatrixOn = true;
    }
    if (typeof parsedUrl.quadSet === 'number') {
      this.quadSetIdx = parsedUrl.quadSet;
    }
    if (parsedUrl.loupe) {
      this.loupeOn = true;
    }
    if (typeof parsedUrl.timeScale === 'number') {
      this.timeScale = parsedUrl.timeScale;
    }
    if (parsedUrl.fx) {
      this.atmosphereFx = parsedUrl.fx;
    }
    if (parsedUrl.mood) {
      this.lightMood = parsedUrl.mood;
    }
    if (parsedUrl.moodCycle) {
      this.moodCycleOn = true;
    }
    if (parsedUrl.prism) {
      this.prismFold = parsedUrl.prism;
    }
    if (parsedUrl.cam) {
      this.camRigMode = parsedUrl.cam;
    }
    if (parsedUrl.drift) {
      this.chromaDriftOn = true;
    }
    if (typeof parsedUrl.hue === 'number') {
      this.hueShiftDeg = parsedUrl.hue;
    }
    if (parsedUrl.warp) {
      this.dreamWarpOn = true;
    }
    if (parsedUrl.robedFiguresOff) {
      this.robedFiguresVisible = false;
    }
    if (typeof parsedUrl.warmth === 'number') {
      this.humanityPct = parsedUrl.warmth;
    }
    if (parsedUrl.phase) {
      this.overseerPhase = parsedUrl.phase;
    }
    if (parsedUrl.hudHidden) {
      this.hudHidden = true;
    }

    this.root = document.createElement('div');
    this.root.className = 'vs-root';
    this.root.innerHTML = `
      <div class="vs-viewport">
        <div class="vs-mount vs-mount-optics is-hidden"></div>
        <div class="vs-mount vs-mount-dream-canvas is-hidden"></div>
        <div class="vs-mount vs-mount-dream-cloud is-hidden"></div>
        <div class="vs-mount vs-mount-wakeup-2d is-hidden"></div>
        <div class="vs-mount vs-mount-cosmic is-hidden"></div>
        <div class="vs-mount vs-mount-walk is-hidden"></div>
        <div class="vs-mount vs-mount-overlay-fx"></div>
        <div class="vs-stage-overlay"></div>
        <div class="vs-split-handle is-hidden" aria-label="Drag to compare Clean 3D vs Psychedelic Filter">
          <span class="vs-split-pill vs-split-left">CLEAN 3D</span>
          <span class="vs-split-knob">⇆</span>
          <span class="vs-split-pill vs-split-right">PSYCHEDELIC</span>
        </div>
        <div class="vs-quad-overlay is-hidden" aria-label="4-Up Live Filter Matrix"></div>
      </div>
      <nav class="vs-dock" aria-label="Visual Direction Studio"></nav>
      <button class="vs-dock-btn vs-restore-hud" type="button">SHOW STUDIO (H)</button>
      <div class="vs-info-card"></div>
      <div class="vs-controls-rail"></div>
      <div class="vs-walk-hint is-hidden">WASD · DRAG · 1–9 · X SPLIT · C GLIDE · M PULSE · B WARP</div>
      <button class="vs-touch-walk is-hidden" type="button" aria-label="Hold to walk forward">▲ WALK</button>
      <div class="vs-echo-toast" aria-live="polite"></div>
      <div class="vs-landmark-badge" aria-live="polite"></div>
      <div class="vs-cinema-bar is-hidden" aria-live="polite"></div>
      <div class="vs-modal-backdrop is-hidden" role="dialog" aria-modal="true"></div>
    `;
    this.host.innerHTML = '';
    this.host.appendChild(this.root);

    this.mountOptics = this.root.querySelector('.vs-mount-optics')!;
    this.mountDreamCanvas = this.root.querySelector('.vs-mount-dream-canvas')!;
    this.mountDreamCloud = this.root.querySelector('.vs-mount-dream-cloud')!;
    this.mountWakeup2D = this.root.querySelector('.vs-mount-wakeup-2d')!;
    this.mountCosmic = this.root.querySelector('.vs-mount-cosmic')!;
    this.mountWalk = this.root.querySelector('.vs-mount-walk')!;
    this.mountOverlayFx = this.root.querySelector('.vs-mount-overlay-fx')!;
    this.stageOverlay = this.root.querySelector('.vs-stage-overlay')!;

    this.dockEl = this.root.querySelector('.vs-dock')!;
    this.restoreHudBtn = this.root.querySelector('.vs-restore-hud')!;
    this.infoCardEl = this.root.querySelector('.vs-info-card')!;
    this.controlsRailEl = this.root.querySelector('.vs-controls-rail')!;
    this.walkHintEl = this.root.querySelector('.vs-walk-hint')!;
    this.touchWalkBtn = this.root.querySelector('.vs-touch-walk')!;
    this.splitHandleEl = this.root.querySelector('.vs-split-handle')!;
    this.quadOverlayEl = this.root.querySelector('.vs-quad-overlay')!;
    this.echoToastEl = this.root.querySelector('.vs-echo-toast')!;
    this.landmarkBadgeEl = this.root.querySelector('.vs-landmark-badge')!;
    this.cinemaBarEl = this.root.querySelector('.vs-cinema-bar')!;
    this.modalBackdropEl = this.root.querySelector('.vs-modal-backdrop')!;

    this.overlayFx = new OverlayEffectsCanvas(this.mountOverlayFx);
    this.dreamGameplay = new DreamGameplayPrototype(this.root, {
      triggerPulse: (cold) => this.triggerMemoryPulse(cold ?? this.humanityPct < 45),
      setWarmth: (pct) => {
        this.humanityPct = pct;
        this.walkEngine?.setWarmth(pct);
        this.dreamCanvas?.setState(pct, false, false, this.personaId, this.postureKey, false);
        this.overlayFx.setWarmth(pct);
        this.skyGameplay?.setWarmth(pct);
      },
      getWarmth: () => this.humanityPct,
      setTimeScale: (sc) => { this.timeScale = sc; this.walkEngine?.setTimeScale(sc); },
      setRobedFiguresVisible: (vis) => {
        this.robedFiguresVisible = vis;
        this.walkEngine?.setRobedFiguresVisible(vis);
      },
      setMirrorPruned: (pruned) => {
        this.mirrorPruned = pruned;
        this.walkEngine?.setMirrorPruned(pruned);
      },
      teleportTo: (id) => { this.walkEngine?.teleportTo(id); },
    });
    this.feedbackCount = countDirectorFeedback().total;
    this.feedbackDrawer = new DirectorFeedbackDrawer({
      getLiveSnapshot: () => {
        this.syncBrowserUrl();
        const spec = findStage(this.stageId);
        const cv = spec.variants.find((x) => x.key === this.variant) ?? spec.variants[0];
        const parts = [`Stage: ${spec.title}`, `Variant: ${cv.badge} (${cv.name})`];
        if (spec.supportsEerieFilter) parts.push(`Filter: ${this.filterId} (${Math.round(this.filterIntensity * 100)}%)`);
        if (spec.supportsWalk) parts.push(`Atmos: ${this.atmosphereFx}`, `Lens: ${this.prismFold}`, `Light: ${this.lightMood}`);
        if (spec.supportsWarmth) parts.push(`Warmth: ${this.humanityPct}%`);
        if (this.dreamGameplay.getMode() !== 'off') parts.push(`Gameplay: ${this.dreamGameplay.getMode()}`);
        if (this.skyGameplay?.isActive()) parts.push('Gameplay: sky_anomaly_hunt');
        if (this.stageId === 'overseer_wakeup' || this.stageId === 'sibling_comms' || this.stageId === 'dialogue_dream') {
          parts.push(`Dialogue: ${this.dialogueLab?.getDensity() ?? 'standard'}`);
        }
        return {
          studio: 'visual',
          title: `${spec.title} · ${cv.badge} ${cv.name}`,
          stateSummary: parts.join(' · '),
          deepLink: window.location.href,
        };
      },
      conceptOrder: VISUAL_THEME_PACKS.map((p) => ({ id: p.id, name: `${p.badge} · ${p.name}` })),
      onCountChanged: (n) => { this.feedbackCount = n; if (this.guidedTour) this.renderChrome(); },
    });
    this.guidedTour = new GuidedConceptTourBar(buildGuidedConceptDecks(), {
      onApplyStep: (conceptId, aspectId) => this.applyThemePackStep(conceptId as VisualThemePackId, aspectId),
      getCurrentDeepLink: () => { this.syncBrowserUrl(); return window.location.href; },
      getCurrentConfigLabel: () => this.getGuidedConfigLabel(),
      onFeedbackUpdated: () => this.feedbackDrawer.notifyCount(),
      onOpenExportDrawer: () => this.feedbackDrawer.show(),
      onOpenOverview: () => this.variantsModal.show(),
      onToggleControls: () => {
        this.guidedControlsOpen = !this.guidedControlsOpen;
        this.renderChrome();
        return this.guidedControlsOpen;
      },
      onClose: () => { this.guidedControlsOpen = false; this.renderChrome(); },
    });
    this.variantsModal = new GameVariantsOverviewModal({
      onStartGuided: (packId, stepIdx = 0) => {
        this.variantsModal.close();
        this.shiftArcModal?.hide();
        this.hybridMixer?.hide();
        this.variantDuel?.hide();
        this.guidedTour.start(packId, stepIdx);
        this.renderChrome();
      },
      onPreviewPack: (packId) => { this.applyThemePackStep(packId, 'dream_hub'); },
      onOpenFeedbackDrawer: () => this.feedbackDrawer.show(),
      onDuelPack: (packA, packB) => {
        this.shiftArcModal?.hide();
        this.hybridMixer?.hide();
        this.variantDuel?.show(packA, packB, 'dream_hub');
      },
    });
    this.transitionLab = new StudioTransitionLab(this.root, {
      switchStage: (stageId, opts) => {
        this.stageId = stageId;
        if (opts?.warmthPct !== undefined) this.humanityPct = opts.warmthPct;
        if (opts?.autoGlide !== undefined) this.autoGlideOn = opts.autoGlide;
        this.activateCurrentStage(false);
        if (opts?.triggerPulse) this.triggerMemoryPulse(this.humanityPct < 45);
      },
      onLogFeedback: () => this.feedbackDrawer.show(),
      onStateChange: () => this.renderChrome(),
    });
    this.audioLab = new StudioAudioLab({
      getWarmthPct: () => this.humanityPct,
      onStateChange: () => this.renderChrome(),
    });
    this.dialogueLab = new DialogueInteractiveLab(this.stageOverlay, {
      getStageId: () => this.stageId,
      onTriggerPrune: () => {
        const nextH = Math.max(18, this.humanityPct - 18);
        this.ambience.playPruneDissolve(nextH);
        this.animateWarmthTo(nextH, 1600);
        this.showEchoToast({
          tag: 'PERMANENT PRUNE',
          title: `Max Warmth → ${nextH}%`,
          whisper: 'The room thins. Warmth never climbs back.',
        });
      },
      onResetRequested: () => {
        this.animateWarmthTo(90, 550);
      },
    });
    this.skyGameplay = new SkyOpticsGameplayLab(this.root, {
      onLockComplete: (title, count, total) => {
        this.showEchoToast({
          tag: `ANOMALY LOCKED (${count}/${total})`,
          title,
          whisper:
            count >= total
              ? 'All three deep-sky anomalies logged. Optical survey sealed.'
              : 'Bearing logged. Follow the gold bearing chevron to the next anomaly.',
        });
      },
      onActiveChange: () => this.renderControlsRail(),
    });
    this.hybridMixer = new HybridVariantMixer({
      getCurrentMix: () => ({
        titleVariant: this.stageId === 'title' ? this.variant : 'c',
        dreamBiomeVariant: findStage(this.stageId).supportsWalk ? this.variant : 'ac',
        dreamFilter: this.filterId,
        dreamAtmosphere: this.atmosphereFx,
        lightMood: this.lightMood,
        prismFold: this.prismFold,
        warmthPct: this.humanityPct,
        robedFiguresOn: this.robedFiguresVisible,
      }),
      onPreviewLive: (mix) => {
        this.stageId = 'dream_hub';
        this.variant = mix.dreamBiomeVariant;
        this.filterId = mix.dreamFilter;
        this.atmosphereFx = mix.dreamAtmosphere;
        this.lightMood = mix.lightMood;
        this.prismFold = mix.prismFold;
        this.humanityPct = mix.warmthPct;
        this.robedFiguresVisible = mix.robedFiguresOn;
        this.quadMatrixOn = false;
        this.splitCompareOn = false;
        this.activateCurrentStage(false);
        this.showEchoToast({
          tag: 'CUSTOM HYBRID PREVIEW',
          title: mix.name || 'Custom 0×A Hybrid',
          whisper: `${mix.dreamFilter} · ${mix.dreamAtmosphere} · ${mix.warmthPct}% Warmth`,
        });
      },
      onSavedToFeedback: () => {
        this.feedbackDrawer.notifyCount();
      },
    });
    this.shiftArcModal = new ShiftWarmthArcModal({
      getWarmthPct: () => this.humanityPct,
      onSetWarmthPct: (pct, animateMs) => {
        if (animateMs && animateMs > 0) this.animateWarmthTo(pct, animateMs);
        else {
          this.humanityPct = pct;
          this.walkEngine?.setWarmth(pct);
          this.dreamCanvas?.setState(pct, false, false, this.personaId, this.postureKey, false);
          this.overlayFx.setWarmth(pct);
          this.skyGameplay?.setWarmth(pct);
        }
      },
      onApplyPack: (packId) => {
        this.applyThemePackStep(packId, this.stageId);
      },
      onTriggerColdPulse: () => {
        this.triggerMemoryPulse(true);
      },
      onSetMirrorPruned: (pruned) => {
        this.mirrorPruned = pruned;
        this.walkEngine?.setMirrorPruned(pruned);
      },
      onVisibilityChange: () => this.renderChrome(),
    });
    this.dreamSequences = new DreamSequenceDirector(this.root, {
      onSetupScene: (seq) => {
        this.variantsModal.close();
        this.shiftArcModal.hide();
        this.hybridMixer.hide();
        this.audioLab.hide();
        this.variantDuel.hide();
        this.echoToastEl.classList.remove('is-visible');
        this.landmarkBadgeEl.classList.remove('is-visible');
        this.stageId = seq.stageId;
        this.variant = seq.variant;
        this.filterId = seq.filter;
        this.filterIntensity = seq.intensity;
        this.atmosphereFx = seq.atmosphereFx;
        this.humanityPct = seq.startWarmth;
        this.camRigMode = seq.camRigMode ?? 'eye';
        this.robedFiguresVisible = true;
        this.mirrorPruned = false;
        this.quadMatrixOn = false;
        this.splitCompareOn = false;
        this.autoGlideOn = false;
        this.activateCurrentStage(false);
      },
      onSetPose: (x, z, yaw, pitch) => {
        this.walkEngine?.setPose(x, z, yaw, pitch, false);
      },
      onSetWarmth: (pct) => {
        this.humanityPct = pct;
        this.walkEngine?.setWarmth(pct);
        this.overlayFx.setWarmth(pct);
      },
      onSetMirrorPruned: (pruned) => {
        this.mirrorPruned = pruned;
        this.walkEngine?.setMirrorPruned(pruned);
      },
      onTriggerPulse: (cold) => this.triggerMemoryPulse(cold),
      onLogFeedback: () => this.feedbackDrawer.show(),
      onStateChange: () => this.renderChrome(),
    });
    this.variantDuel = new VariantCompareBar({
      onApplyPackAspect: (packId, aspectId) => {
        this.applyThemePackStep(packId, aspectId);
      },
      getCurrentDeepLink: () => {
        this.syncBrowserUrl();
        return window.location.href;
      },
      onFeedbackSaved: () => {
        this.feedbackDrawer.notifyCount();
      },
      onOpenHybridMixer: () => {
        this.variantDuel.hide();
        this.hybridMixer.show();
      },
      onVisibilityChange: () => this.renderChrome(),
    });
    this.cryoDrift = new CryoDriftLab(this.root, {
      onSetWarmthPct: (pct) => {
        this.humanityPct = pct;
        this.walkEngine?.setWarmth(pct);
        this.overlayFx.setWarmth(pct);
        this.audioLab?.setWarmthPct(pct);
        this.renderStageOverlay();
      },
      onActiveChange: () => this.renderControlsRail(),
    });
    this.quickFinder = new StudioQuickFinder({
      onJumpVariant: (stageId, variant) => {
        this.stageId = stageId;
        this.variant = variant;
        this.activateCurrentStage(false);
      },
      onApplyFilter: (filterId) => {
        if (!findStage(this.stageId).supportsEerieFilter) {
          this.stageId = 'dream_hub';
          this.activateCurrentStage(false);
        }
        this.filterId = filterId;
        this.walkEngine?.setFilter(filterId);
        this.ambience.setFilter(filterId);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      onApplyAtmosphere: (fxId) => {
        if (!findStage(this.stageId).supportsWalk) {
          this.stageId = 'dream_hub';
          this.activateCurrentStage(false);
        }
        this.atmosphereFx = fxId;
        this.walkEngine?.setAtmosphereFx(fxId);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      onApplyLens: (lens) => {
        if (!findStage(this.stageId).supportsWalk) {
          this.stageId = 'dream_hub';
          this.activateCurrentStage(false);
        }
        this.prismFold = lens;
        this.walkEngine?.setPrismFold(lens);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      onApplyThemePack: (packId) => this.applyThemePackStep(packId, 'dream_hub'),
      onPlaySequence: (seqId) => this.dreamSequences.play(seqId),
      onPlayTransition: (transId) => this.transitionLab.play(transId),
      onApplyRecipe: (rank) => {
        const r = TRIPPY_LAB_RECIPES.find((x) => x.rank === rank);
        if (r) this.applyTrippyRecipe(r);
      },
    });

    this.restoreHudBtn.addEventListener('click', () => this.toggleHud(false));
    const stopTouchWalk = () => this.walkEngine?.setTouchWalk(false);
    this.touchWalkBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.walkEngine?.setTouchWalk(true);
    });
    this.touchWalkBtn.addEventListener('pointerup', stopTouchWalk);
    this.touchWalkBtn.addEventListener('pointerleave', stopTouchWalk);
    this.touchWalkBtn.addEventListener('pointercancel', stopTouchWalk);
    this.splitHandleEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.draggingSplit = true;
    });
    window.addEventListener('pointermove', this.onSplitMoveBound);
    window.addEventListener('pointerup', this.onSplitUpBound);
    window.addEventListener('pointercancel', this.onSplitUpBound);
    this.modalBackdropEl.addEventListener('click', (e) => {
      if (e.target === this.modalBackdropEl) this.closeModal();
    });
    window.addEventListener('keydown', this.onKeyDownBound);

    this.activateCurrentStage(false);
    this.exposeStudioApi();
    if (initialGuided) {
      this.guidedTour.start(initialPack ?? undefined, initialStep);
    } else if (initialVariants) {
      this.variantsModal.show();
    } else if (initialPack && VISUAL_THEME_PACKS.some((p) => p.id === initialPack)) {
      this.applyThemePackStep(initialPack, 'title');
    } else if (parsedUrl.tour) {
      this.setCinemaTour(true);
    }
  }

  private exposeStudioApi(): void {
    const w = window as unknown as Record<string, unknown>;
    w.__i1419VisualStudio = {
      setStage: (id: StageId, variant?: VariantKey) => {
        this.stageId = id;
        const spec = findStage(id);
        this.variant =
          variant && spec.variants.some((x) => x.key === variant)
            ? variant
            : defaultVariantForStage(spec, this.storeData);
        if (spec.defaultFilter) this.filterId = spec.defaultFilter;
        this.activateCurrentStage(false);
      },
      setVariant: (v: VariantKey) => this.setVariant(v),
      setFilter: (f: EerieFilterId) => {
        if (!EERIE_FILTERS.some((x) => x.id === f)) return;
        this.filterId = f;
        this.walkEngine?.setFilter(f);
        this.ambience.setFilter(f);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setIntensity: (val: number) => {
        this.filterIntensity = Math.max(0, Math.min(1, val));
        this.walkEngine?.setIntensity(this.filterIntensity);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setSplit: (x: number, leftFilter?: 'raw' | EerieFilterId, blendMode?: boolean) => {
        const on = x > 0.01 && x < 0.99;
        this.splitCompareOn = on;
        if (on) this.splitX = x;
        if (leftFilter === 'raw' || (leftFilter && EERIE_FILTERS.some((f) => f.id === leftFilter))) {
          this.splitLeftFilter = leftFilter;
        }
        if (typeof blendMode === 'boolean') this.blendModeOn = blendMode;
        this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter);
        this.walkEngine?.setSplitCompare(on ? this.splitX : 0, on && this.blendModeOn && this.splitLeftFilter !== 'raw');
        const spec = findStage(this.stageId);
        const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
        this.updateSplitHandleUi(is3DWalk);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setWarmth: (pct: number) => {
        this.humanityPct = Math.max(18, Math.min(100, Math.round(pct)));
        this.walkEngine?.setWarmth(this.humanityPct);
        this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
        this.overlayFx.setWarmth(this.humanityPct);
        this.skyGameplay?.setWarmth(this.humanityPct);
        this.audioLab?.setWarmthPct(this.humanityPct);
        this.renderStageOverlay();
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setOverseerPhase: (phase: OverseerPhaseId, replay = false) => {
        if (!OVERSEER_PHASES.some((p) => p.id === phase)) return;
        this.overseerPhase = phase;
        this.activateCurrentStage(false);
        if (replay) this.cosmic?.replayColdStartBloom();
      },
      setMirrorPruned: (pruned: boolean) => {
        this.mirrorPruned = pruned;
        this.walkEngine?.setMirrorPruned(pruned);
        this.renderControlsRail();
      },
      setPersona: (persona: PreviewPersonaId, posture = 'base') => {
        this.personaId = persona;
        this.postureKey = posture;
        this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, true);
        this.renderStageOverlay();
        this.renderControlsRail();
      },
      setHudHidden: (hidden: boolean) => this.toggleHud(hidden),
      teleportWalk: (id: DreamLandmarkId) => this.walkEngine?.teleportTo(id),
      getWalkPose: () => this.walkEngine?.getPose() ?? null,
      setWalkPose: (x: number, z: number, yaw: number, pitch: number, resetFeedback = false) =>
        this.walkEngine?.setPose(x, z, yaw, pitch, resetFeedback),
      setCosmicOrbit: (turn: number, tilt: number) => this.cosmic?.setOrbit(turn, tilt),
      triggerMemoryPulse: (cold = false) => this.triggerMemoryPulse(cold),
      runPruneRitual: () => this.runPruneRitual(),
      setDreamWarp: (enabled: boolean) => {
        this.dreamWarpOn = enabled;
        this.walkEngine?.setDreamWarp(enabled);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setAtmosphereFx: (fx: DreamAtmosphereFxId) => {
        if (!DREAM_ATMOSPHERE_FX.some((a) => a.id === fx)) return;
        this.atmosphereFx = fx;
        this.walkEngine?.setAtmosphereFx(fx);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setLightMood: (mood: DreamLightMoodId) => {
        if (!DREAM_LIGHT_MOODS.some((m) => m.id === mood)) return;
        this.lightMood = mood;
        this.moodCycleOn = false;
        this.walkEngine?.setMoodCycle(false);
        this.walkEngine?.setLightMood(mood);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setMoodCycle: (enabled: boolean) => {
        this.moodCycleOn = enabled;
        this.walkEngine?.setMoodCycle(enabled);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setQuadSet: (idx: number) => {
        const clamped = ((Math.round(idx) % QUAD_MATRIX_SETS.length) + QUAD_MATRIX_SETS.length) % QUAD_MATRIX_SETS.length;
        this.quadSetIdx = clamped;
        if (this.quadMatrixOn) {
          this.walkEngine?.setQuadMatrix(true, this.resolveQuadFilters());
          this.updateQuadOverlayUi(true);
        }
        this.syncBrowserUrl();
      },
      setPrismFold: (mode: DreamPrismFoldMode) => {
        if (mode < 0 || mode > 15 || !Number.isInteger(mode)) return;
        this.prismFold = mode;
        this.walkEngine?.setPrismFold(mode);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setCameraRigMode: (mode: DreamCameraRigMode) => {
        if (mode !== 'eye' && mode !== 'levitate' && mode !== 'aerial') return;
        this.camRigMode = mode;
        this.walkEngine?.setCameraRigMode(mode);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setLoupeMode: (enabled: boolean, nx?: number, ny?: number) => {
        this.loupeOn = enabled;
        if (enabled) {
          this.splitCompareOn = false;
          this.quadMatrixOn = false;
        }
        this.walkEngine?.setQuadMatrix(false);
        this.walkEngine?.setLoupeMode(enabled);
        if (typeof nx === 'number' && typeof ny === 'number') {
          this.walkEngine?.setLoupeCenter(nx, ny);
        }
        this.updateSplitHandleUi(true);
        this.updateQuadOverlayUi(true);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setQuadMatrix: (
        enabled: boolean,
        filters?: [EerieFilterId, EerieFilterId, EerieFilterId, EerieFilterId]
      ) => {
        this.quadMatrixOn = enabled;
        if (enabled) {
          this.splitCompareOn = false;
          this.loupeOn = false;
          this.walkEngine?.setLoupeMode(false);
          this.walkEngine?.setSplitCompare(0, false);
        }
        const quadList = filters ?? this.resolveQuadFilters();
        this.walkEngine?.setQuadMatrix(enabled, quadList);
        const spec = findStage(this.stageId);
        const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
        this.updateSplitHandleUi(is3DWalk);
        this.updateQuadOverlayUi(is3DWalk);
        this.renderChrome();
        this.syncBrowserUrl();
      },
      setTimeScale: (scale: number) => {
        this.timeScale = Math.max(0, Math.min(3, scale));
        this.walkEngine?.setTimeScale(this.timeScale);
        this.cosmic?.setTimeScale(this.timeScale);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setChromaDrift: (enabled: boolean) => {
        this.chromaDriftOn = enabled;
        this.walkEngine?.setChromaDrift(enabled);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      setHueShift: (deg: number) => {
        this.hueShiftDeg = ((deg % 360) + 360) % 360;
        this.walkEngine?.setHueShift(this.hueShiftDeg);
        this.syncBrowserUrl();
      },
      setCosmicSpectral: (mode: CosmicSpectralMode) => {
        this.cosmicSpectral = mode;
        this.cosmic?.setSpectralMode(mode);
        this.renderControlsRail();
      },
      applyTrippyRecipe: (rank: number) => {
        const r = TRIPPY_LAB_RECIPES.find((x) => x.rank === rank);
        if (r) this.applyTrippyRecipe(r);
      },
      setCinemaTour: (enabled: boolean) => this.setCinemaTour(enabled),
      triggerRelativisticFlare: () => this.triggerRelativisticFlare(),
      saveCustomRecipe: (title?: string) => this.saveCurrentCustomRecipe(title),
      openGuidedReview: (packId?: VisualThemePackId, stepIdx = 0) => {
        this.variantsModal.close();
        this.shiftArcModal.hide();
        this.hybridMixer.hide();
        this.audioLab.hide();
        this.variantDuel.hide();
        this.guidedTour.start(packId, stepIdx);
        this.renderChrome();
      },
      openVariantsOverview: () => this.variantsModal.show(),
      playTransition: (id: StudioTransitionId) => this.transitionLab.play(id),
      openFeedbackDrawer: () => this.feedbackDrawer.show(),
      setDreamGameplayMode: (mode: DreamGameplayModeId) => { this.dreamGameplay.setMode(mode); this.renderControlsRail(); },
      setDialogueDensity: (density: DialogueDensityId) => { this.dialogueLab.setDensity(density); this.renderControlsRail(); },
      setSkyGameplayActive: (active: boolean) => { this.skyGameplay.setActive(active); this.renderControlsRail(); },
      setCryoDriftActive: (active: boolean) => { this.cryoDrift.setActive(active); this.renderControlsRail(); },
      openQuickFinder: () => this.quickFinder.show(),
      setRobedFiguresVisible: (visible: boolean) => {
        this.robedFiguresVisible = visible;
        this.walkEngine?.setRobedFiguresVisible(visible);
        this.renderControlsRail();
        this.syncBrowserUrl();
      },
      openHybridMixer: () => this.hybridMixer.show(),
      openShiftArc: () => this.shiftArcModal.show(),
      playDreamSequence: (id: DreamSequenceId) => this.dreamSequences.play(id),
      stopDreamSequence: () => this.dreamSequences.stop(),
      openAudioLab: () => this.audioLab.show(),
      openVariantDuel: (packA?: VisualThemePackId, packB?: VisualThemePackId, aspect?: StageId) => {
        this.variantsModal.close();
        this.shiftArcModal.hide();
        this.hybridMixer.hide();
        this.variantDuel.show(packA, packB, aspect);
      },
      applyThemePack: (packId: VisualThemePackId, aspectId = 'dream_hub') => this.applyThemePackStep(packId, aspectId),
    };
  }

  private applyThemePackStep(packId: VisualThemePackId, aspectId: string): void {
    const pack = findVisualThemePack(packId);
    const targetStage: StageId =
      aspectId === 'minigames' ? 'sky_optics' : (STUDIO_STAGES.some((s) => s.id === aspectId) ? (aspectId as StageId) : 'title');
    this.stageId = targetStage;
    this.variant = resolveThemePackStageVariant(pack, targetStage);
    this.humanityPct = pack.warmth;
    this.filterId = pack.dreamFilter as EerieFilterId;
    this.filterIntensity = 0.86;
    this.atmosphereFx = pack.dreamAtmosphere as DreamAtmosphereFxId;
    this.lightMood = pack.lightMood;
    this.prismFold = pack.lens;
    this.cosmicSpectral = pack.spectralMode;
    this.quadMatrixOn = false;
    this.splitCompareOn = false;
    this.activateCurrentStage(false);
  }

  private ensureOptics(): OpticsScene {
    if (!this.optics) {
      this.optics = new OpticsScene(
        this.mountOptics,
        () => {},
        () => {}
      );
    }
    return this.optics;
  }

  private ensureDreamCanvas(): DreamCanvas {
    if (!this.dreamCanvas) {
      this.dreamCanvas = new DreamCanvas(this.mountDreamCanvas);
    }
    return this.dreamCanvas;
  }

  private ensureDreamCloud(): DreamWorldScene {
    if (!this.dreamCloud) {
      this.dreamCloud = new DreamWorldScene(this.mountDreamCloud, {
        onEnterPersona: (pid) => {
          this.showEchoToast({
            tag: 'DREAM CLOUD ROOM',
            title: pid.replace('phantom_', '').replace(/_/g, ' '),
            whisper: 'Original 2D Cloud entry clicked — compare against the Open 3D Hub variants!',
          });
        },
        onMemoryFlash: (fl) => {
          this.showEchoToast({ tag: fl.sensoryTag, title: fl.title, whisper: fl.whisper });
        },
        onAudioCue: () => {},
        onWakeThreshold: () => {
          this.showEchoToast({
            tag: 'WAKE THRESHOLD',
            title: 'Return to Sky',
            whisper: 'Original 2D Dream Cloud wake threshold reached.',
          });
        },
      });
      this.dreamCloud.configure({
        shift: 1,
        humanity: this.humanityPct,
        anomalyBleed: 12,
        activePersonaId: 'phantom_spouse',
        cachedPersonaIds: ['phantom_spouse', 'phantom_younger_self', 'phantom_parent'],
        prunedPersonas: [],
        visitedRoomsThisShift: ['phantom_spouse'],
        requiredRoomsBeforeWake: 1,
      });
    }
    return this.dreamCloud;
  }

  private ensureWakeup2D(): WakeupBriefingCanvas {
    if (!this.wakeup2D) {
      this.wakeup2D = new WakeupBriefingCanvas(this.mountWakeup2D);
    }
    return this.wakeup2D;
  }

  private ensureCosmic(): CosmicStageRenderer {
    if (!this.cosmic) {
      this.cosmic = new CosmicStageRenderer(this.mountCosmic, () => this.ambience.getAudioEnergy());
    }
    return this.cosmic;
  }

  private ensureWalkEngine(): DreamWalkEngine {
    if (!this.walkEngine) {
      this.walkEngine = new DreamWalkEngine(this.mountWalk, {
        onEchoTriggered: (echo) => {
          if (!this.dreamSequences?.isPlaying()) {
            this.showEchoToast({ tag: echo.tag, title: echo.title, whisper: echo.whisper });
          }
          this.dreamGameplay.onEchoTriggered(echo);
        },
        onLandmarkProximity: (lm, dist) => {
          this.dreamGameplay.onLandmarkProximity(lm, dist);
          if (lm && !this.dreamSequences?.isPlaying()) {
            this.landmarkBadgeEl.textContent = `${lm.label}  ·  ${lm.cue}`;
            this.landmarkBadgeEl.classList.add('is-visible');
          } else {
            this.landmarkBadgeEl.classList.remove('is-visible');
          }
        },
        onWaterPulse: (cold) => {
          this.ambience.playMemoryPulse(cold ? 28 : this.humanityPct);
        },
        getAudioEnergy: () => this.ambience.getAudioEnergy(),
      });
    }
    return this.walkEngine;
  }

  private deactivateAllRenderers(): void {
    this.mountOptics.classList.add('is-hidden');
    this.mountDreamCanvas.classList.add('is-hidden');
    this.mountDreamCloud.classList.add('is-hidden');
    this.mountWakeup2D.classList.add('is-hidden');
    this.mountCosmic.classList.add('is-hidden');
    this.mountWalk.classList.add('is-hidden');

    this.optics?.setActive(false);
    this.dreamCanvas?.setActive(false);
    this.dreamCloud?.setActive(false);
    this.wakeup2D?.setActive(false);
    this.cosmic?.setActive(false);
    this.walkEngine?.setActive(false);
    if (this.stageId !== 'sky_optics') this.skyGameplay?.setActive(false);
    if (this.stageId !== 'hibernation_instruments') this.cryoDrift?.setActive(false);
    this.overlayFx.setKind('none');
    this.landmarkBadgeEl.classList.remove('is-visible');
  }

  private setStage(id: StageId): void {
    if (this.stageId === id) return;
    this.stageId = id;
    const spec = findStage(id);
    this.variant = defaultVariantForStage(spec, this.storeData);
    const savedFilter = this.storeData[id]?.preferredFilter;
    if (savedFilter && EERIE_FILTERS.some((f) => f.id === savedFilter)) {
      this.filterId = savedFilter;
    } else if (spec.defaultFilter) {
      this.filterId = spec.defaultFilter;
    }
    const savedIntensity = this.storeData[id]?.preferredIntensity;
    if (typeof savedIntensity === 'number') {
      this.filterIntensity = savedIntensity;
    }
    this.activateCurrentStage(false);
  }

  private setVariant(key: VariantKey): void {
    const spec = findStage(this.stageId);
    if (!spec.variants.some((v) => v.key === key)) return;
    const preserveWalkPos = spec.supportsWalk && this.variant !== '0' && key !== '0';
    this.variant = key;
    this.activateCurrentStage(preserveWalkPos);
  }

  private activateCurrentStage(preserveWalkPos: boolean): void {
    this.deactivateAllRenderers();

    if (this.stageId !== 'overseer_wakeup' && this.autoTourPhases) {
      this.setPhaseTour(false);
    }

    const spec = findStage(this.stageId);
    if (!spec.supportsWalk && this.filterTourOn) {
      this.setFilterTour(false);
    }
    const v = this.variant;
    let is3DWalkActive = false;

    if (this.stageId === 'title') {
      if (v !== 'a') {
        const opt = this.ensureOptics();
        this.mountOptics.classList.remove('is-hidden');
        opt.setAmbientDrift(true);
        opt.setActive(true);
      }
      if (v !== '0') {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject:
            v === 'd'
              ? 'bronze_probe'
              : v === 'f'
                ? 'celestial_astrolabe'
                : v === 'g'
                  ? 'quantum_monolith'
                  : v === 'h'
                    ? 'glass_nebula_eye'
                    : v === 'i'
                      ? 'trisol_droplet'
                      : v === 'j'
                        ? 'dune_citadel'
                        : v === 'k'
                          ? 'acoustic_monolith'
                          : v === 'l'
                            ? 'gargantua_tidal'
                            : v === 'm'
                              ? 'veiled_sovereign_eclipse'
                              : v === 'n'
                                ? 'chrono_jade_ring'
                                : v === 'o'
                                  ? 'tesseract_hypercube_core'
                                  : v === 'p'
                                    ? 'bismuth_crystal_crown'
                                    : 'first_signal',
          mode: 'title',
          transparentBg: v !== 'a',
          frameAlignment: 'right',
          zeissTint:
            v === 'c' ? 0.78 : v === 'i' ? 0.56 : v === 'j' ? 0.08 : v === 'k' ? 0.22 : v === 'l' ? 0.14 : v === 'm' ? 0.12 : v === 'n' ? 0.16 : v === 'o' ? 0.24 : v === 'p' ? 0.18 : v === 'f' ? 0.48 : v === 'g' ? 0.32 : v === 'h' ? 0.36 : v === 'e' ? 0.42 : v === 'b' ? 0.12 : v === 'd' ? 0.22 : 0,
        });
        cos.setSpectralMode(v === 'e' && this.cosmicSpectral === 'default' ? 'ultraviolet_x' : this.cosmicSpectral);
        cos.setTimeScale(this.timeScale);
        cos.setVoicePulseEnabled(this.voicePulse);
        cos.setActive(true);
      }
    } else if (this.stageId === 'overseer_wakeup') {
      const phaseMeta = OVERSEER_PHASES.find((p) => p.id === this.overseerPhase) ?? OVERSEER_PHASES[0];
      if (v === '0') {
        const w2d = this.ensureWakeup2D();
        this.mountWakeup2D.classList.remove('is-hidden');
        w2d.setPhase(phaseMeta.animCue);
        w2d.setActive(true);
      } else {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject: 'first_signal',
          mode: 'wake',
          phase: this.overseerPhase,
          frameAlignment: 'left',
          transparentBg: false,
          zeissTint: v === 'c' ? 0.85 : v === 'd' || v === 'e' || v === 'f' || v === 'g' || v === 'h' ? 0.48 : v === 'b' ? 0.28 : 0,
        });
        cos.setSpectralMode(this.cosmicSpectral);
        cos.setTimeScale(this.timeScale);
        cos.setVoicePulseEnabled(this.voicePulse);
        cos.setActive(true);

        if (v === 'b' || v === 'd' || v === 'e' || v === 'f' || v === 'g' || v === 'h') {
          this.overlayFx.setOverseerPhaseLabel(phaseMeta.label);
          this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
          this.overlayFx.setKind(
            v === 'h'
              ? 'overseer_robed_echo'
              : v === 'g'
                ? 'overseer_seam_interferometer'
                : v === 'f'
                  ? 'overseer_orrery_rings'
                  : v === 'e'
                    ? 'overseer_tesseract_halo'
                    : v === 'd'
                      ? 'overseer_harmonic_scope'
                      : 'overseer_zeiss_glass'
          );
        }
      }
    } else if (this.stageId === 'sibling_comms') {
      if (v === '0' || v === 'b' || v === 'c' || v === 'd' || v === 'e' || v === 'f') {
        const opt = this.ensureOptics();
        this.mountOptics.classList.remove('is-hidden');
        opt.setAmbientDrift(true);
        opt.setActive(true);
      }
      if (v === 'a' || v === 'b' || v === 'd' || v === 'e' || v === 'f') {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject: 'first_signal',
          mode: 'radio',
          frameAlignment: 'left',
          transparentBg: v === 'b' || v === 'd' || v === 'e' || v === 'f',
          zeissTint: v === 'b' || v === 'd' || v === 'e' || v === 'f' ? 0.22 : 0,
          relayMintTint: v === 'b' || v === 'd' || v === 'e' || v === 'f' ? 0.88 : 0,
        });
        cos.setSpectralMode(this.cosmicSpectral);
        cos.setTimeScale(this.timeScale);
        cos.setVoicePulseEnabled(this.voicePulse);
        cos.setActive(true);
      }
      if (v === 'd' || v === 'e' || v === 'f') {
        this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
        this.overlayFx.setKind(
          v === 'f'
            ? 'sibling_gravitational_echo'
            : v === 'e'
              ? 'sibling_light_cone'
              : 'sibling_quantum_ribbon'
        );
      }
    } else if (spec.supportsWalk) {
      if (this.stageId === 'dream_hub' && v === '0') {
        const cloud = this.ensureDreamCloud();
        this.mountDreamCloud.classList.remove('is-hidden');
        cloud.setActive(true);
      } else {
        is3DWalkActive = true;
        const walk = this.ensureWalkEngine();
        this.mountWalk.classList.remove('is-hidden');
        const { layout, biome } = this.resolveWalkScene(this.stageId, v);
        walk.loadScene(layout, biome, preserveWalkPos);
        walk.setFilter(this.filterId);
        walk.setIntensity(this.filterIntensity);
        walk.setSplitLeftFilter(this.splitLeftFilter);
        walk.setSplitCompare(
          this.splitCompareOn ? this.splitX : 0,
          this.splitCompareOn && this.blendModeOn && this.splitLeftFilter !== 'raw'
        );
        walk.setLoupeMode(this.loupeOn && !this.quadMatrixOn);
        walk.setQuadMatrix(this.quadMatrixOn, this.resolveQuadFilters());
        walk.setTimeScale(this.timeScale);
        walk.setAtmosphereFx(this.atmosphereFx);
        walk.setLightMood(this.lightMood, true);
        walk.setMoodCycle(this.moodCycleOn);
        walk.setPrismFold(this.prismFold);
        walk.setCameraRigMode(this.camRigMode);
        walk.setHueShift(this.hueShiftDeg);
        walk.setChromaDrift(this.chromaDriftOn);
        walk.setDreamWarp(this.dreamWarpOn);
        walk.setWarmth(this.humanityPct);
        walk.setMirrorPruned(this.mirrorPruned);
        walk.setRobedFiguresVisible(this.robedFiguresVisible);
        walk.setAutoGlide(this.autoGlideOn);
        walk.setActive(true);
      }
    } else if (this.stageId === 'dialogue_dream') {
      // All 4 dialogue_dream variants preserve our real DreamCanvas wiped-impasto portraits + Candidate K shader
      const dc = this.ensureDreamCanvas();
      this.mountDreamCanvas.classList.remove('is-hidden');
      dc.setWakeProgress(1.0);
      dc.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
      dc.setActive(true);
      if (v !== '0') {
        this.overlayFx.setWarmth(this.humanityPct);
        this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
        this.overlayFx.setKind(
          v === 'a'
            ? 'dream_motes_warm'
            : v === 'b'
              ? 'dream_motes_whisper'
              : v === 'c'
                ? 'dream_motes_halo'
                : v === 'e'
                  ? 'dream_motes_prism_veil'
                  : v === 'f'
                    ? 'dream_motes_rain_glass'
                    : v === 'g'
                      ? 'dream_motes_botanical_frame'
                      : v === 'h'
                        ? 'dream_motes_robed_veil'
                        : 'dream_motes_psychedelic'
        );
      }
    } else if (this.stageId === 'sky_optics') {
      const opt = this.ensureOptics();
      this.mountOptics.classList.remove('is-hidden');
      opt.setAmbientDrift(false);
      opt.setParameters(1420, 0.72, 24, 2, 2, 0.15, 0.25, 0.45, this.humanityPct);
      opt.setActive(true);
      const skyFxMap: Partial<Record<VariantKey, OverlayEffectKind>> = {
        '0': 'sky_zeiss',
        a: 'sky_solar_brass',
        b: 'sky_zeiss_brass_ticks',
        c: 'sky_zeiss_outer_ring',
        d: 'sky_microlens_jwst',
        e: 'sky_einstein_cross',
        f: 'sky_astrolabe_constellations',
        g: 'sky_spectral_prism_scanner',
        h: 'sky_three_body_ephemeris',
      };
      this.overlayFx.setKind(skyFxMap[v] ?? 'sky_zeiss');
      this.skyGameplay?.setWarmth(this.humanityPct);
    } else if (this.stageId === 'hibernation_instruments') {
      if (v === 'c' || v === 'g' || v === 'h' || v === 'i' || v === 'j' || v === 'k' || v === 'l' || v === 'm' || v === 'n' || v === 'o' || v === 'p' || v === 'q') {
        const cos = this.ensureCosmic();
        this.mountCosmic.classList.remove('is-hidden');
        cos.configure({
          subject:
            v === 'g'
              ? 'celestial_astrolabe'
              : v === 'h'
                ? 'quantum_monolith'
                : v === 'i'
                  ? 'glass_nebula_eye'
                  : v === 'j'
                    ? 'trisol_droplet'
                    : v === 'k'
                      ? 'dune_citadel'
                      : v === 'l'
                        ? 'acoustic_monolith'
                        : v === 'm'
                          ? 'gargantua_tidal'
                          : v === 'n'
                            ? 'veiled_sovereign_eclipse'
                            : v === 'o'
                              ? 'chrono_jade_ring'
                              : v === 'p'
                                ? 'tesseract_hypercube_core'
                                : v === 'q'
                                  ? 'bismuth_crystal_crown'
                                  : 'first_signal',
          mode: 'hibernation',
          frameAlignment: 'right',
          transparentBg: false,
          zeissTint: v === 'g' ? 0.72 : v === 'h' ? 0.68 : v === 'i' ? 0.74 : v === 'j' ? 0.76 : v === 'k' ? 0.32 : v === 'l' ? 0.72 : v === 'm' ? 0.68 : v === 'n' ? 0.78 : v === 'o' ? 0.72 : v === 'p' ? 0.74 : v === 'q' ? 0.68 : 0.62,
        });
        cos.setSpectralMode(this.cosmicSpectral);
        cos.setTimeScale(this.timeScale);
        cos.setVoicePulseEnabled(false);
        cos.setActive(true);
      } else {
        const fxMap: Partial<Record<VariantKey, OverlayEffectKind>> = {
          '0': 'instrument_zeiss',
          a: 'instrument_solar_brass',
          b: 'instrument_zeiss_brass_arc',
          d: 'instrument_cryo_frost',
          e: 'instrument_quantum_interferometer',
          f: 'instrument_pulsar_ripples',
        };
        this.overlayFx.setWarmth(this.humanityPct);
        this.overlayFx.setKind(fxMap[v] ?? 'instrument_zeiss_brass_arc');
      }
    }

    const hasRightRibbon =
      this.stageId === 'overseer_wakeup' ||
      this.stageId === 'sibling_comms' ||
      this.stageId === 'dialogue_dream';
    this.root.classList.toggle('has-right-ribbon', hasRightRibbon);
    this.ambience.setMood(spec.supportsWalk || this.stageId === 'dialogue_dream', this.humanityPct);

    const guidedOpen = Boolean(this.guidedTour?.isOpen());
    this.walkHintEl.classList.toggle('is-hidden', !is3DWalkActive || this.hudHidden || guidedOpen);
    this.touchWalkBtn.classList.toggle('is-hidden', !is3DWalkActive || this.hudHidden || guidedOpen);
    this.updateSplitHandleUi(is3DWalkActive);
    this.updateQuadOverlayUi(is3DWalkActive);
    this.syncBrowserUrl();
    this.renderStageOverlay();
    this.renderChrome();
  }

  private resolveWalkScene(stageId: StageId, v: VariantKey): { layout: DreamLayoutMode; biome: DreamBiomeId } {
    const sharedBiome = (): DreamBiomeId | null =>
      v === 'e'
        ? 'observatory_garden'
        : v === 'f'
          ? 'hourglass_vault'
          : v === 'g'
            ? 'prism_labyrinth'
            : v === 'h'
              ? 'archive_nebula'
              : v === 'i'
                ? 'solaris_mirror_atoll'
                : v === 'j'
                  ? 'origami_star_cathedral'
                  : v === 'k'
                    ? 'mycelium_star_forest'
                    : v === 'l'
                      ? 'sunken_aqueduct_escher'
                      : v === 'm'
                        ? 'stained_glass_abyss'
                        : v === 'n'
                          ? 'floating_cloud_temple'
                          : v === 'o'
                            ? 'coral_glass_reef'
                            : v === 'p'
                              ? 'sunlit_paper_lantern_sea'
                              : v === 'q'
                                ? 'amber_sakura_observatory'
                                : v === 'r'
                                  ? 'kaleido_mirror_sanctum'
                                  : v === 's'
                                    ? 'dune_monolith_sea'
                                    : v === 't'
                                      ? 'trisol_syzygy_plain'
                                      : v === 'u'
                                        ? 'sophon_sky_lattice'
                                        : v === 'v'
                                          ? 'solaris_memory_tesseract'
                                          : v === 'w'
                                            ? 'brutalist_desert_cathedral'
                                            : v === 'x'
                                              ? 'two_d_foil_horizon'
                                              : v === 'y'
                                                ? 'acoustic_monolith_fog'
                                                : v === 'z'
                                                  ? 'gargantua_tidal_pier'
                                                  : v === 'aa'
                                                    ? 'chrono_jade_obelisks'
                                                    : v === 'ab'
                                                      ? 'prismatic_shimmer_glade'
                                                      : v === 'ac'
                                                        ? 'robed_vigil_procession'
                                                        : v === 'ad'
                                                          ? 'veiled_choir_amphitheater'
                                                          : v === 'ae'
                                                            ? 'mirror_hall_robed_endless'
                                                            : v === 'af'
                                                              ? 'robed_dunes_monolith_pilgrimage'
                                                              : v === 'ag'
                                                                ? 'tesseract_gravity_cathedral'
                                                                : v === 'ah'
                                                                  ? 'bismuth_eclipse_sanctum'
                                                                  : null;
    const extra = sharedBiome();
    if (stageId === 'dream_hub') {
      const biome: DreamBiomeId =
        extra ??
        (v === 'b'
          ? 'twilight_mist'
          : v === 'c'
            ? 'astral_glass'
            : v === 'd'
              ? 'drowned_cathedral'
              : 'eclipse_ruins');
      return { layout: 'open_hub', biome };
    }
    if (stageId === 'dream_walk_kitchen') {
      const biome: DreamBiomeId =
        extra ??
        (v === 'b'
          ? 'twilight_mist'
          : v === 'c'
            ? 'astral_glass'
            : v === 'd'
              ? 'liminal_nocturne'
              : 'eclipse_ruins');
      return { layout: 'pilgrimage_kitchen', biome };
    }
    if (stageId === 'dream_walk_mirror') {
      const biome: DreamBiomeId =
        extra ??
        (v === 'b'
          ? 'twilight_mist'
          : v === 'c'
            ? 'astral_glass'
            : v === 'd'
              ? 'drowned_cathedral'
              : 'eclipse_ruins');
      return { layout: 'pilgrimage_mirror', biome };
    }
    const biome: DreamBiomeId =
      extra ??
      (v === 'b'
        ? 'twilight_mist'
        : v === 'c'
          ? 'astral_glass'
          : v === 'd'
            ? 'liminal_nocturne'
            : 'eclipse_ruins');
    return { layout: 'pilgrimage_threshold', biome };
  }

  private handleSplitMove(e: PointerEvent): void {
    if (!this.draggingSplit) return;
    const rect = this.root.getBoundingClientRect();
    if (rect.width <= 0) return;
    this.splitX = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
    this.walkEngine?.setSplitCompare(
      this.splitX,
      this.blendModeOn && this.splitLeftFilter !== 'raw'
    );
    this.updateSplitHandleUi(true);
  }

  private resolveQuadFilters(): [EerieFilterId, EerieFilterId, EerieFilterId, EerieFilterId] {
    const preset = QUAD_MATRIX_SETS[this.quadSetIdx % QUAD_MATRIX_SETS.length];
    return [...preset.filters];
  }

  private updateQuadOverlayUi(is3DWalkActive: boolean): void {
    const show = is3DWalkActive && this.quadMatrixOn;
    this.quadOverlayEl.classList.toggle('is-hidden', !show);
    if (!show) {
      this.quadOverlayEl.innerHTML = '';
      return;
    }
    const preset = QUAD_MATRIX_SETS[this.quadSetIdx % QUAD_MATRIX_SETS.length];
    const quads = this.walkEngine?.getQuadFilters() ?? this.resolveQuadFilters();
    const posClasses = ['is-tl', 'is-tr', 'is-bl', 'is-br'];
    const labelsHtml = quads
      .map((fid, idx) => {
        const label =
          fid === 'filmic_clean'
            ? 'CLEAN 3D'
            : (EERIE_FILTERS.find((f) => f.id === fid)?.label ?? fid);
        return `<button class="vs-quad-label ${posClasses[idx]}" data-qpick="${fid}" type="button" title="Click to exit 4-Up Matrix and view ${label} full-screen">${label}</button>`;
      })
      .join('');
    const cycleBarHtml = `<button class="vs-quad-cycle" data-act="cycle-quad-set" type="button" title="Cycle through ${QUAD_MATRIX_SETS.length} curated 4-Up filter quartets (Shift+Q)">⊞ ${preset.label} &nbsp;·&nbsp; ↻ Next Set &nbsp;·&nbsp; [Q] Exit</button>`;
    this.quadOverlayEl.innerHTML = `${labelsHtml}${cycleBarHtml}`;
    this.quadOverlayEl.querySelector('[data-act="cycle-quad-set"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.quadSetIdx = (this.quadSetIdx + 1) % QUAD_MATRIX_SETS.length;
      this.walkEngine?.setQuadMatrix(true, this.resolveQuadFilters());
      this.updateQuadOverlayUi(true);
      this.syncBrowserUrl();
    });
    this.quadOverlayEl.querySelectorAll<HTMLButtonElement>('[data-qpick]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const picked = btn.dataset.qpick as EerieFilterId;
        this.quadMatrixOn = false;
        this.filterId = picked;
        this.walkEngine?.setQuadMatrix(false);
        this.walkEngine?.setFilter(picked);
        this.ambience.setFilter(picked);
        this.updateQuadOverlayUi(true);
        this.renderControlsRail();
        this.syncBrowserUrl();
      });
    });
  }

  private updateSplitHandleUi(is3DWalkActive: boolean): void {
    const show =
      is3DWalkActive &&
      this.splitCompareOn &&
      !this.quadMatrixOn &&
      !(this.blendModeOn && this.splitLeftFilter !== 'raw');
    this.splitHandleEl.classList.toggle('is-hidden', !show);
    if (show) {
      this.splitHandleEl.style.left = `${(this.splitX * 100).toFixed(2)}%`;
      const leftPill = this.splitHandleEl.querySelector('.vs-split-left');
      const rightPill = this.splitHandleEl.querySelector('.vs-split-right');
      const leftLabel =
        this.splitLeftFilter === 'raw'
          ? 'CLEAN 3D'
          : (EERIE_FILTERS.find((f) => f.id === this.splitLeftFilter)?.label.toUpperCase() ?? 'LEFT');
      const rightLabel =
        EERIE_FILTERS.find((f) => f.id === this.filterId)?.label.toUpperCase() ?? 'PSYCHEDELIC';
      if (leftPill) leftPill.textContent = leftLabel;
      if (rightPill) rightPill.textContent = rightLabel;
    }
  }

  private renderStageOverlay(): void {
    this.stageOverlay.innerHTML = renderStageOverlayHtml({
      stageId: this.stageId,
      variant: this.variant,
      humanityPct: this.humanityPct,
      personaId: this.personaId,
      voicePulse: this.voicePulse,
    });
  }

  private renderChrome(): void {
    const spec = findStage(this.stageId);
    const rec = this.storeData[this.stageId];
    const currentVar = spec.variants.find((x) => x.key === this.variant) ?? spec.variants[0];
    const isPicked = rec?.pick === this.variant;
    const hasNote = Boolean(rec?.notes?.[this.variant]?.trim());

    const seqPlaying = Boolean(this.dreamSequences?.isPlaying());
    const guidedOpen = Boolean(this.guidedTour?.isOpen());
    const hideSideChrome =
      this.hudHidden ||
      seqPlaying ||
      this.quadMatrixOn ||
      Boolean(this.shiftArcModal?.isOpen()) ||
      Boolean(this.variantDuel?.isOpen()) ||
      (guidedOpen && !this.guidedControlsOpen);
    // In Guided Walkthrough, hide the competing top dock, info card & walk hints so ONLY the single Screening Bar is visible.
    this.root.classList.toggle('is-guided-mode', guidedOpen);
    this.root.classList.toggle('is-guided-configuring', guidedOpen && this.guidedControlsOpen);
    this.dockEl.classList.toggle('is-hidden', this.hudHidden || seqPlaying || guidedOpen);
    this.restoreHudBtn.classList.toggle('is-visible', this.hudHidden && !seqPlaying && !guidedOpen);
    this.infoCardEl.classList.toggle('is-hidden', hideSideChrome || guidedOpen);
    this.controlsRailEl.classList.toggle('is-hidden', hideSideChrome);
    const is3DWalkNow = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    this.walkHintEl.classList.toggle('is-hidden', !is3DWalkNow || this.hudHidden || guidedOpen);
    this.touchWalkBtn.classList.toggle('is-hidden', !is3DWalkNow || this.hudHidden || guidedOpen);
    this.guidedTour?.refresh();

    const anyLabActive =
      this.cinemaTourOn ||
      this.ambience.isEnabled() ||
      Boolean(this.audioLab?.isOpen() || this.audioLab?.isPlaying()) ||
      Boolean(this.variantDuel?.isOpen()) ||
      Boolean(this.shiftArcModal?.isOpen()) ||
      Boolean(this.dreamSequences?.isMenuOpen() || this.dreamSequences?.isPlaying()) ||
      Boolean(this.transitionLab?.isMenuOpen() || this.transitionLab?.isPlaying());

    this.dockEl.innerHTML = `
      <button class="vs-dock-btn" data-act="board" type="button" title="All stages & export (V)">STAGES (${String(spec.index).padStart(2, '0')}/${STUDIO_STAGES.length})</button>
      <button class="vs-dock-btn is-icon" data-act="prev-stage" type="button" title="Previous stage">‹</button>
      <span class="vs-dock-stage-title">${spec.title}</span>
      <button class="vs-dock-btn is-icon" data-act="next-stage" type="button" title="Next stage">›</button>
      <span class="vs-dock-sep"></span>
      <div class="vs-variant-pills">
        ${spec.variants.length > 8
          ? `<button class="vs-dock-btn is-icon" data-act="prev-variant" type="button" title="Previous variant">‹</button>
             <select class="vs-variant-select" data-variant-select aria-label="Select stage variant (${spec.variants.length} options)">
               ${spec.variants
                 .map((item) => {
                   const star = rec?.pick === item.key ? ' ★' : '';
                   return `<option value="${item.key}" ${item.key === this.variant ? 'selected' : ''}>${item.badge} · ${item.name}${star}</option>`;
                 })
                 .join('')}
             </select>
             <button class="vs-dock-btn is-icon" data-act="next-variant" type="button" title="Next variant">›</button>`
          : spec.variants
              .map((item) => {
                const star = rec?.pick === item.key ? '<span class="vs-star-dot">★</span>' : '';
                return `<button class="vs-variant-pill ${item.key === this.variant ? 'is-current' : ''}" data-variant="${item.key}" type="button" title="${item.name}">${item.badge}${star}</button>`;
              })
              .join('')}
      </div>
      <span class="vs-dock-sep"></span>
      <button class="vs-dock-btn ${isPicked ? 'is-picked is-active' : ''}" data-act="pick" type="button" title="Star / Bookmark this look (P)">${isPicked ? '★' : '☆'}</button>
      <button class="vs-dock-btn is-opus-btn" data-act="variants-overview" type="button" title="Compare all 12 Curated Full-Game Variants side-by-side">◈ VARIANTS</button>
      <button class="vs-dock-btn is-opus-btn ${guidedOpen ? 'is-active' : ''}" data-act="guided-review" type="button" title="Calm single-bar Guided Walkthrough across V1–V12">✦ GUIDED</button>
      <button class="vs-dock-btn" data-act="quick-finder" type="button" title="Instant Spotlight Search across all 359 visuals (⌘K / Ctrl+K)">🔍 FIND</button>
      <button class="vs-dock-btn ${this.labsMenuOpen || anyLabActive ? 'is-active' : ''}" data-act="toggle-labs" type="button" aria-expanded="${this.labsMenuOpen}" title="Open creative labs: Duel, Mixer, Sequences, Transitions, Warmth Arc, Audio &amp; Snapshots">⚗ LABS ▾</button>
      <button class="vs-dock-btn ${this.feedbackCount > 0 ? 'is-picked' : ''}" data-act="feedback-drawer" type="button" title="Give feedback on this exact screen &amp; export review (Shift+F)">📝 FEEDBACK (${this.feedbackCount})</button>
      <a class="vs-dock-btn is-opus-btn" href="?tune=1" style="text-decoration:none" title="Play the real game and tune each section live as you play!">▶ PLAY &amp; TUNE</a>
      <a class="vs-dock-btn" href="?minigamestudio=1" style="text-decoration:none" title="Open Minigame Views &amp; Layouts Studio">MINIGAMES ↗</a>
      <button class="vs-dock-btn is-icon" data-act="hide" type="button" title="Hide Studio UI (H)">HIDE</button>
    `;

    this.renderLabsPopover(hasNote);

    this.dockEl.querySelectorAll<HTMLButtonElement>('[data-variant]').forEach((btn) => {
      btn.addEventListener('click', () => this.setVariant(btn.dataset.variant as VariantKey));
    });
    this.dockEl.querySelector<HTMLSelectElement>('[data-variant-select]')?.addEventListener('change', (e) => {
      const val = (e.currentTarget as HTMLSelectElement).value as VariantKey;
      this.setVariant(val);
    });
    this.dockEl.querySelector('[data-act="prev-variant"]')?.addEventListener('click', () => {
      const idx = spec.variants.findIndex((x) => x.key === this.variant);
      const next = spec.variants[(idx - 1 + spec.variants.length) % spec.variants.length];
      if (next) this.setVariant(next.key);
    });
    this.dockEl.querySelector('[data-act="next-variant"]')?.addEventListener('click', () => {
      const idx = spec.variants.findIndex((x) => x.key === this.variant);
      const next = spec.variants[(idx + 1) % spec.variants.length];
      if (next) this.setVariant(next.key);
    });
    this.dockEl.querySelector('[data-act="board"]')?.addEventListener('click', () => this.openModal('board'));
    this.dockEl.querySelector('[data-act="prev-stage"]')?.addEventListener('click', () => this.stepStage(-1));
    this.dockEl.querySelector('[data-act="next-stage"]')?.addEventListener('click', () => this.stepStage(1));
    this.dockEl.querySelector('[data-act="pick"]')?.addEventListener('click', () => this.togglePick());
    this.dockEl.querySelector('[data-act="quick-finder"]')?.addEventListener('click', () => { this.labsMenuOpen = false; this.quickFinder.toggle(); this.renderLabsPopover(hasNote); });
    this.dockEl.querySelector('[data-act="variants-overview"]')?.addEventListener('click', () => { this.labsMenuOpen = false; this.variantsModal.toggle(); this.renderLabsPopover(hasNote); });
    this.dockEl.querySelector('[data-act="guided-review"]')?.addEventListener('click', () => { this.labsMenuOpen = false; this.guidedTour.toggle(); this.renderChrome(); });
    this.dockEl.querySelector('[data-act="toggle-labs"]')?.addEventListener('click', () => { this.labsMenuOpen = !this.labsMenuOpen; this.renderChrome(); });
    this.dockEl.querySelector('[data-act="feedback-drawer"]')?.addEventListener('click', () => { this.labsMenuOpen = false; this.feedbackDrawer.toggle(); this.renderLabsPopover(hasNote); });
    if (this.feedbackDrawer?.isOpen()) this.feedbackDrawer.refreshSnapshot();
    this.dockEl.querySelector('[data-act="hide"]')?.addEventListener('click', () => { this.labsMenuOpen = false; this.toggleHud(true); });

    this.infoCardEl.innerHTML = `
      <div class="vs-info-top">
        <span class="vs-info-badges">
          <span class="vs-origin-badge is-${currentVar.origin}">${currentVar.origin}</span>
          ${currentVar.blendTag ? `<span class="vs-blend-badge">${currentVar.blendTag}</span>` : ''}
        </span>
        <span class="vs-info-keys" style="font-family:ui-monospace,monospace;font-size:9px;color:rgba(216,214,210,0.56);">[ / ] · P · V</span>
      </div>
      <h3 class="vs-info-name">${currentVar.badge} · ${currentVar.name}</h3>
      <p class="vs-info-summary">${currentVar.summary}</p>
    `;

    this.renderControlsRail();
  }

  private getGuidedConfigLabel(): string {
    const spec = findStage(this.stageId);
    const cv = spec.variants.find((x) => x.key === this.variant) ?? spec.variants[0];
    const parts: string[] = [cv.name];
    if (spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0')) {
      const f = EERIE_FILTERS.find((x) => x.id === this.filterId)?.label ?? this.filterId;
      parts.push(f);
      if (this.atmosphereFx !== 'none') {
        const a = DREAM_ATMOSPHERE_FX.find((x) => x.id === this.atmosphereFx)?.label ?? this.atmosphereFx;
        parts.push(a);
      }
    }
    if (spec.supportsWarmth) parts.push(`Warmth ${this.humanityPct}%`);
    return parts.join(' · ');
  }

  private renderLabsPopover(hasNote: boolean): void {
    let pop = this.root.querySelector<HTMLDivElement>('.vs-labs-popover');
    if (!this.labsMenuOpen || this.hudHidden || Boolean(this.guidedTour?.isOpen())) {
      pop?.remove();
      return;
    }
    const spec = findStage(this.stageId);
    if (!pop) {
      pop = document.createElement('div');
      pop.className = 'vs-labs-popover';
      this.root.appendChild(pop);
    }
    pop.innerHTML = `
      <div class="vs-labs-head"><span>CREATIVE LABS &amp; UTILITIES</span><button type="button" class="vs-dock-btn is-icon" data-lab="close">✕</button></div>
      <div class="vs-labs-grid">
        <a class="vs-dock-btn is-opus-btn" href="?review=1" style="text-decoration:none;grid-column:1 / -1;justify-content:center">✓ Effects Review Studio (Approve / Tweak / Reject) ↗</a>
        <button type="button" class="vs-dock-btn is-opus-btn ${this.variantDuel?.isOpen() ? 'is-active' : ''}" data-lab="duel">⚔ A/B Variant Duel</button>
        <button type="button" class="vs-dock-btn is-opus-btn" data-lab="mixer">⚗ Hybrid Variant Mixer</button>
        <button type="button" class="vs-dock-btn is-opus-btn ${this.dreamSequences?.isMenuOpen() || this.dreamSequences?.isPlaying() ? 'is-active' : ''}" data-lab="sequences">🎞️ 10 Dream Sequences</button>
        <button type="button" class="vs-dock-btn ${this.transitionLab?.isMenuOpen() || this.transitionLab?.isPlaying() ? 'is-active' : ''}" data-lab="transitions">✦ 6 Screen Transitions</button>
        <button type="button" class="vs-dock-btn ${this.shiftArcModal?.isOpen() ? 'is-active' : ''}" data-lab="arc">⧖ Shift Warmth Arc</button>
        <button type="button" class="vs-dock-btn ${this.audioLab?.isOpen() || this.audioLab?.isPlaying() ? 'is-active' : ''}" data-lab="audio-lab">♫ Soundscapes &amp; Cues</button>
        <button type="button" class="vs-dock-btn is-opus-btn" data-lab="showcase">★ 84 Trippy Recipes</button>
        <button type="button" class="vs-dock-btn is-opus-btn ${this.cinemaTourOn ? 'is-active' : ''}" data-lab="tour">🎬 36-Chapter Cinema Tour</button>
        <button type="button" class="vs-dock-btn ${this.ambience.isEnabled() ? 'is-active' : ''}" data-lab="ambient">${this.ambience.isEnabled() ? '♪ Space Drone ON' : '♪ Space Drone'}</button>
        <button type="button" class="vs-dock-btn ${hasNote ? 'is-active' : ''}" data-lab="note">${hasNote ? '✎ Stage Note' : 'Stage Note (N)'}</button>
        <button type="button" class="vs-dock-btn" data-lab="link">${this.linkCopiedText || '🔗 Copy Deep Link'}</button>
        <button type="button" class="vs-dock-btn" data-lab="snap">📷 PNG Snapshot</button>
      </div>
    `;
    const close = () => { this.labsMenuOpen = false; pop?.remove(); this.renderChrome(); };
    pop.querySelector('[data-lab="close"]')?.addEventListener('click', close);
    pop.querySelector('[data-lab="duel"]')?.addEventListener('click', () => { close(); this.variantDuel.toggle(); });
    pop.querySelector('[data-lab="mixer"]')?.addEventListener('click', () => { close(); this.hybridMixer.toggle(); });
    pop.querySelector('[data-lab="sequences"]')?.addEventListener('click', () => { close(); this.dreamSequences.toggleMenu(); this.renderChrome(); });
    pop.querySelector('[data-lab="transitions"]')?.addEventListener('click', () => { close(); this.transitionLab.toggleMenu(); this.renderChrome(); });
    pop.querySelector('[data-lab="arc"]')?.addEventListener('click', () => { close(); this.shiftArcModal.toggle(); });
    pop.querySelector('[data-lab="audio-lab"]')?.addEventListener('click', () => { close(); this.audioLab.toggle(); });
    pop.querySelector('[data-lab="showcase"]')?.addEventListener('click', () => { close(); this.openModal('board'); });
    pop.querySelector('[data-lab="tour"]')?.addEventListener('click', () => { close(); this.setCinemaTour(!this.cinemaTourOn); });
    pop.querySelector('[data-lab="ambient"]')?.addEventListener('click', () => {
      this.ambience.toggle();
      this.ambience.setMood(spec.supportsWalk || this.stageId === 'dialogue_dream', this.humanityPct);
      this.renderChrome();
    });
    pop.querySelector('[data-lab="note"]')?.addEventListener('click', () => { close(); this.openModal('note'); });
    pop.querySelector('[data-lab="link"]')?.addEventListener('click', () => { this.copyDeepLink(); });
    pop.querySelector('[data-lab="snap"]')?.addEventListener('click', () => { close(); this.downloadSnapshot(); });
  }

  private renderControlsRail(): void {
    const spec = findStage(this.stageId);
    const rows: string[] = [];

    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');

    // 1. Clean + 9 Organic-Psychedelic Post-Processing Filters & Split Compare for 3D Dream Walks
    if (is3DWalk) {
      const cleanFilters = EERIE_FILTERS.filter((f) => f.category === 'clean');
      const psychFilters = EERIE_FILTERS.filter((f) => f.category === 'psychedelic');
      const corePsych = psychFilters.slice(0, 5);
      const trippyPsych = psychFilters.slice(5);
      const activeFilterSpec = EERIE_FILTERS.find((f) => f.id === this.filterId);

      const swatchDot = (f: typeof EERIE_FILTERS[number]) =>
        f.swatch
          ? `<span class="vs-filter-swatch" style="background:linear-gradient(135deg,${f.swatch[0]},${f.swatch[1]});"></span>`
          : '';

      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Psychedelic 1–5</span>
          ${corePsych
            .map(
              (f) =>
                `<button class="vs-chip is-psych ${f.id === this.filterId ? 'is-active' : ''}" data-filter="${f.id}" type="button" title="${f.shortDesc}">${swatchDot(f)}${f.label}</button>`
            )
            .join('')}
        </div>
        <div class="vs-control-row is-scroll-strip">
          <span class="vs-control-label">Trippy &amp; Sci-Fi Lab 6–${psychFilters.length}</span>
          ${trippyPsych
            .map(
              (f) =>
                `<button class="vs-chip is-psych ${f.id === this.filterId ? 'is-active' : ''}" data-filter="${f.id}" type="button" title="${f.shortDesc}">${swatchDot(f)}${f.label}</button>`
            )
            .join('')}
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Clean Ref</span>
          ${cleanFilters
            .map(
              (f) =>
                `<button class="vs-chip ${f.id === this.filterId ? 'is-active' : ''}" data-filter="${f.id}" type="button" title="${f.shortDesc}">${f.label}</button>`
            )
            .join('')}
          <span class="vs-control-sep"></span>
          <span class="vs-control-label">Intensity</span>
          <span class="vs-slider-wrap">
            <input id="vs-intensity-slider" type="range" min="0" max="100" step="1" value="${Math.round(this.filterIntensity * 100)}" />
            <span class="vs-slider-val" id="vs-intensity-val">${Math.round(this.filterIntensity * 100)}%</span>
          </span>
          <button class="vs-chip is-compare ${this.splitCompareOn ? 'is-active' : ''}" data-act="toggle-split" type="button" title="Compare Clean 3D or another filter (left) vs active filter (right) (X)">${this.splitCompareOn ? '⇆ Split ON' : '⇆ Split (X)'}</button>
          <button class="vs-chip is-psych ${this.quadMatrixOn ? 'is-active' : ''}" data-act="toggle-quad" type="button" title="Live 60 FPS 2×2 Quad Matrix comparing Clean 3D + 3 psychedelic filters simultaneously (Q)">${this.quadMatrixOn ? '⊞ 4-Up ON' : '⊞ 4-Up (Q)'}</button>
          <button class="vs-chip is-psych ${this.loupeOn ? 'is-active' : ''}" data-act="toggle-loupe" type="button" title="Move a circular Zeiss optical lens over Clean 3D to peer directly into the active psychedelic filter (O)">${this.loupeOn ? '◉ Loupe ON' : '◉ Loupe (O)'}</button>
          ${
            this.splitCompareOn
              ? `<select class="vs-select-chip" id="vs-left-filter" aria-label="Left split-compare filter" title="Pick what appears on the left side of the split compare">
                  <option value="raw" ${this.splitLeftFilter === 'raw' ? 'selected' : ''}>Left: Clean 3D</option>
                  ${EERIE_FILTERS.map(
                    (f) =>
                      `<option value="${f.id}" ${this.splitLeftFilter === f.id ? 'selected' : ''}>Left: ${f.label}</option>`
                  ).join('')}
                </select>${
                  this.splitLeftFilter !== 'raw'
                    ? `<button class="vs-chip is-compare" data-act="swap-split" type="button" title="Swap left and right split filters">⇄ Swap</button>
                       <button class="vs-chip is-psych ${this.blendModeOn ? 'is-active' : ''}" data-act="toggle-blend" type="button" title="Fuse both filters full-frame instead of split-screen wipe">${this.blendModeOn ? '⚗ Blend ON' : '⚗ Blend'}</button>${
                         this.blendModeOn
                           ? `<span class="vs-slider-wrap" title="Scrub full-frame Alchemy blend ratio between Left and Right filters">
                                <input id="vs-blend-slider" type="range" min="5" max="95" step="1" value="${Math.round(this.splitX * 100)}" />
                                <span class="vs-slider-val" id="vs-blend-val">${Math.round(this.splitX * 100)}%</span>
                              </span>`
                           : ''
                       }`
                    : ''
                }`
              : ''
          }
          <button class="vs-chip is-compare ${this.autoGlideOn ? 'is-active' : ''}" data-act="toggle-glide" type="button" title="Hands-free cinematic walk & look (C)">${this.autoGlideOn ? '❚❚ Glide ON' : '▶ Auto-Glide (C)'}</button>
          <button class="vs-chip is-psych ${this.filterTourOn ? 'is-active' : ''}" data-act="toggle-filter-tour" type="button" title="Auto-glide and cycle all 9 organic-psychedelic filters every 6s (T)">${this.filterTourOn ? '❚❚ Filter Tour' : '✦ Filter Tour (T)'}</button>
        </div>
        ${activeFilterSpec ? `<div class="vs-filter-caption">${activeFilterSpec.shortDesc}</div>` : ''}
      `);

      const landmarks = this.walkEngine?.getLandmarks() ?? [];
      if (landmarks.length > 0) {
        rows.push(`
          <div class="vs-control-row">
            <span class="vs-control-label">Jump To</span>
            ${landmarks
              .map(
                (lm) =>
                  `<button class="vs-chip" data-landmark="${lm.id}" type="button">${lm.label}</button>`
              )
              .join('')}
          </div>
          <div class="vs-control-row">
            <span class="vs-control-label">Dream FX</span>
            <select class="vs-select-chip" id="vs-atmos-fx" aria-label="3D Dream Atmosphere Phenomenon" title="Layer surreal 3D phenomena over any biome and filter">
              ${DREAM_ATMOSPHERE_FX.map(
                (fx) => `<option value="${fx.id}" ${this.atmosphereFx === fx.id ? 'selected' : ''}>${fx.label}</option>`
              ).join('')}
            </select>
            <select class="vs-select-chip" id="vs-light-mood" aria-label="3D Atmospheric Lighting Mood" title="Smoothly crossfade any of the 14 3D dream biomes across 6 atmospheric lighting moods (I)">
              ${DREAM_LIGHT_MOODS.map(
                (lm) => `<option value="${lm.id}" ${this.lightMood === lm.id ? 'selected' : ''}>${lm.label}</option>`
              ).join('')}
            </select>
            <button class="vs-chip is-psych ${this.moodCycleOn ? 'is-active' : ''}" data-act="toggle-mood-cycle" type="button" title="Continuously crossfade atmospheric lighting moods every 6.5s across Dawn, Golden Hour, Blood Eclipse, UV Midnight & Cryo">${this.moodCycleOn ? '☼ Mood Cycle ON' : '☼ Mood Cycle'}</button>
            <select class="vs-select-chip" id="vs-prism-fold" aria-label="Optical Lens Kaleidoscope Fold" title="Bend peripheral dream geometry into a 3-fold prism, 6-fold mandala, or Escher double horizon (G)">
              ${DREAM_PRISM_MODES.map(
                (pm) => `<option value="${pm.id}" ${this.prismFold === pm.id ? 'selected' : ''}>${pm.label}</option>`
              ).join('')}
            </select>
            <select class="vs-select-chip" id="vs-cam-rig" aria-label="3D Camera Levitation Height" title="Switch camera altitude between Grounded Walk, Lucid Levitation, and Aerial Cathedral Crane (L)">
              <option value="eye" ${this.camRigMode === 'eye' ? 'selected' : ''}>Cam: Eye</option>
              <option value="levitate" ${this.camRigMode === 'levitate' ? 'selected' : ''}>Cam: ☁ Levitate</option>
              <option value="aerial" ${this.camRigMode === 'aerial' ? 'selected' : ''}>Cam: ✦ Aerial</option>
            </select>
            <select class="vs-select-chip" id="vs-time-scale" aria-label="Dream Time Dilation" title="Dilate or completely freeze falling rain, koi, and aurora while still walking freely (Z toggles Freeze)">
              <option value="1" ${Math.abs(this.timeScale - 1) < 0.05 ? 'selected' : ''}>Time: 1.0×</option>
              <option value="0.25" ${Math.abs(this.timeScale - 0.25) < 0.05 ? 'selected' : ''}>Time: 0.25× Lucid</option>
              <option value="2.2" ${Math.abs(this.timeScale - 2.2) < 0.05 ? 'selected' : ''}>Time: 2.2× Hyper</option>
              <option value="0" ${this.timeScale === 0 ? 'selected' : ''}>Time: ⏸ Frozen</option>
            </select>
            <button class="vs-chip is-psych" data-act="memory-pulse" type="button" title="Send a 3D spherical memory resonance wave across the room (M or click water)">✦ Pulse (M)</button>
            <button class="vs-chip is-compare ${this.robedFiguresVisible ? 'is-active' : ''}" data-act="toggle-robed-figures" type="button" title="Toggle ambient faceless robed silhouettes inside every 3D dream scene">${this.robedFiguresVisible ? '👤 Figures ON' : '👤 Figures OFF'}</button>
            <button class="vs-chip is-compare ${this.dreamGameplay.getMode() !== 'off' ? 'is-active' : ''}" data-act="cycle-dream-gameplay" type="button" title="Playable Dream-Walk Gameplay Prototypes: cycle Off / Memory Attunement / Three-Sun Chaotic Era / Silent Vigil / Choir Bell">${this.dreamGameplay.getMode() === 'off' ? '🎮 Play Dream' : this.dreamGameplay.getMode() === 'attunement' ? '🎮 Attunement ON' : this.dreamGameplay.getMode() === 'chaotic_era' ? '🎮 Chaotic Era ON' : this.dreamGameplay.getMode() === 'robed_encounter' ? '🕯️ Vigil ON' : '🔔 Choir Bell ON'}</button>
            <button class="vs-chip is-psych ${this.chromaDriftOn ? 'is-active' : ''}" data-act="toggle-chroma-drift" type="button" title="Continuous luminance-preserving harmonic hue drift across the dreamworld (U)">${this.chromaDriftOn ? '🌈 Drift ON' : '🌈 Chroma Drift (U)'}</button>
            <button class="vs-chip is-psych ${this.dreamWarpOn ? 'is-active' : ''}" data-act="toggle-warp" type="button" title="Hypnotic Vertigo FOV breathing, liquid roll & organic horizon sway (B)">${this.dreamWarpOn ? '🌀 Warp ON' : '🌀 Dream Warp (B)'}</button>
            <button class="vs-chip is-psych" data-act="remix-trip" type="button" title="Generate a fresh harmonic combination of biome, blended filters, and 3D phenomenon (R)">🎲 Remix (R)</button>
            <button class="vs-chip is-compare" data-act="save-recipe" type="button" title="Save this exact biome, filter, lighting mood & FX recipe into your Showcase board (Y)">💾 Save (Y)</button>
            ${
              this.stageId === 'dream_hub' || this.stageId === 'dream_walk_threshold'
                ? `<button class="vs-chip is-danger ${this.mirrorPruned ? 'is-active' : ''}" data-act="toggle-prune" type="button" title="Dissolve the Mirror shrine and step permanent Warmth H% down by -18% (K)">${this.mirrorPruned ? '↺ Restore (90%)' : '✂ Prune (-18% H)'}</button>`
                : ''
            }
          </div>
        `);
      }
    }

    // 2. Overseer 3D Phase switcher
    if (spec.supportsOverseerPhase) {
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Briefing Phase</span>
          ${OVERSEER_PHASES.map(
            (p) =>
              `<button class="vs-chip ${p.id === this.overseerPhase ? 'is-active' : ''}" data-phase="${p.id}" type="button">${p.label}</button>`
          ).join('')}
          ${
            this.variant !== '0'
              ? `<button class="vs-chip" data-act="replay-bloom" type="button">↻ Replay Point → Black Hole</button>`
              : ''
          }
          <button class="vs-chip is-compare ${this.autoTourPhases ? 'is-active' : ''}" data-act="toggle-phase-tour" type="button">${this.autoTourPhases ? '❚❚ Tour ON' : '▶ Auto-Tour Phases'}</button>
        </div>
      `);
    }

    // 3. Dream Persona & Posture Switcher (driving our REAL DreamCanvas across all 4 variants!)
    if (spec.supportsPosture) {
      const postures = PERSONA_POSTURES[this.personaId];
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Portrait</span>
          <button class="vs-chip ${this.personaId === 'phantom_spouse' ? 'is-active' : ''}" data-persona="phantom_spouse" type="button">Spouse · Kitchen</button>
          <button class="vs-chip ${this.personaId === 'phantom_upload_witness' ? 'is-active' : ''}" data-persona="phantom_upload_witness" type="button">Intake · Clinic</button>
          <button class="vs-chip ${this.personaId === 'phantom_younger_self' ? 'is-active' : ''}" data-persona="phantom_younger_self" type="button">Younger Self · Mirror</button>
        </div>
        <div class="vs-control-row">
          <span class="vs-control-label">Posture Glaze</span>
          ${postures
            .map(
              (pose) =>
                `<button class="vs-chip ${pose === this.postureKey ? 'is-active' : ''}" data-posture="${pose}" type="button">${pose}</button>`
            )
            .join('')}
        </div>
      `);
    }

    if (this.stageId === 'sky_optics') {
      const huntOn = Boolean(this.skyGameplay?.isActive());
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Sky Gameplay</span>
          <button class="vs-chip is-compare ${huntOn ? 'is-active' : ''}" data-act="toggle-sky-hunt" type="button" title="Playable Deep-Sky Anomaly Hunt: pan Zeiss reticle, tune spectral band [1]/[2]/[3], hold Click or [Space] to lock 3 anomalies">${huntOn ? '🔭 Sky Hunt ON' : '🔭 Play Sky Hunt'}</button>
        </div>
      `);
    }

    if (this.stageId === 'hibernation_instruments') {
      const cryoOn = Boolean(this.cryoDrift?.isActive());
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Cryo Coda</span>
          <button class="vs-chip is-compare ${cryoOn ? 'is-active' : ''}" data-act="toggle-cryo-drift" type="button" title="Audition the 5-Year Cryo Hibernation &amp; Permanent Pruning Shift Cycle live (hold Space or click Engage)">${cryoOn ? '❄ 5-Year Cryo ON' : '❄ Audition 5-Year Sleep'}</button>
        </div>
      `);
    }

    const isDialogueStage =
      this.stageId === 'overseer_wakeup' ||
      this.stageId === 'sibling_comms' ||
      this.stageId === 'dialogue_dream';
    if (isDialogueStage) {
      const curDensity = this.dialogueLab?.getDensity() ?? 'standard';
      rows.push(`
        <div class="vs-control-row">
          <span class="vs-control-label">Type Density</span>
          <button class="vs-chip ${curDensity === 'compact' ? 'is-active' : ''}" data-dlg-density="compact" type="button">Compact</button>
          <button class="vs-chip ${curDensity === 'standard' ? 'is-active' : ''}" data-dlg-density="standard" type="button">Standard</button>
          <button class="vs-chip ${curDensity === 'editorial' ? 'is-active' : ''}" data-dlg-density="editorial" type="button">Editorial</button>
          <button class="vs-chip" data-act="reset-dialogue" type="button" title="Reset auditioned dialogue choices & restore warmth">↻ Reset Exchange</button>
        </div>
      `);
    }

    // 4. Shared Warmth H% Slider + Voice Pulse Toggle
    const miscControls: string[] = [];
    if (spec.supportsWarmth) {
      miscControls.push(`
        <span class="vs-control-label">Warmth H%</span>
        <span class="vs-slider-wrap">
          <input id="vs-warmth-slider" type="range" min="18" max="100" step="1" value="${this.humanityPct}" />
          <span class="vs-slider-val" id="vs-warmth-val">${this.humanityPct}%</span>
        </span>
      `);
    }
    const hasBlackHole3D =
      (this.stageId === 'title' && (this.variant === 'a' || this.variant === 'b' || this.variant === 'c' || this.variant === 'e')) ||
      (this.stageId === 'overseer_wakeup' && this.variant !== '0') ||
      (this.stageId === 'sibling_comms' && (this.variant === 'a' || this.variant === 'b' || this.variant === 'd' || this.variant === 'e')) ||
      (this.stageId === 'hibernation_instruments' && this.variant === 'c');
    if (hasBlackHole3D) {
      const effectiveSpectral: CosmicSpectralMode =
        this.stageId === 'title' && this.variant === 'e' && this.cosmicSpectral === 'default'
          ? 'ultraviolet_x'
          : this.cosmicSpectral;
      miscControls.push(`
        <button class="vs-chip is-psych" data-act="relativistic-flare" type="button" title="Launch an infalling plasma knot spiraling into the event horizon & photon ring (F)">✦ Relativistic Flare (F)</button>
        <select class="vs-select-chip" id="vs-cosmic-spectral" aria-label="Black Hole Spectral Band" title="Shift the Black Hole accretion & corona across scientific and trippy spectral bands">
          <option value="default" ${effectiveSpectral === 'default' ? 'selected' : ''}>Band: Default</option>
          <option value="infrared" ${effectiveSpectral === 'infrared' ? 'selected' : ''}>Band: JWST Infrared</option>
          <option value="cherenkov" ${effectiveSpectral === 'cherenkov' ? 'selected' : ''}>Band: Cherenkov Violet</option>
          <option value="solarized" ${effectiveSpectral === 'solarized' ? 'selected' : ''}>Band: Solarized Corona</option>
          <option value="biolum_abyss" ${effectiveSpectral === 'biolum_abyss' ? 'selected' : ''}>Band: Bioluminescent Abyss</option>
          <option value="ultraviolet_x" ${effectiveSpectral === 'ultraviolet_x' ? 'selected' : ''}>Band: Chandra X-Ray Jets</option>
          <option value="opal_prism" ${effectiveSpectral === 'opal_prism' ? 'selected' : ''}>Band: Opaline Prism</option>
          <option value="crimson_horizon" ${effectiveSpectral === 'crimson_horizon' ? 'selected' : ''}>Band: Blood Event Horizon</option>
        </select>
        <select class="vs-select-chip" id="vs-cosmic-time" aria-label="Cosmic Time Dilation" title="Dilate or freeze the Black Hole accretion & flare while still orbiting freely in 3D (Z toggles Freeze)">
          <option value="1" ${Math.abs(this.timeScale - 1) < 0.05 ? 'selected' : ''}>Time: 1.0×</option>
          <option value="0.25" ${Math.abs(this.timeScale - 0.25) < 0.05 ? 'selected' : ''}>Time: 0.25× Slow</option>
          <option value="2.2" ${Math.abs(this.timeScale - 2.2) < 0.05 ? 'selected' : ''}>Time: 2.2× Hyper</option>
          <option value="0" ${this.timeScale === 0 ? 'selected' : ''}>Time: ⏸ Frozen</option>
        </select>
      `);
    }
    if (spec.supportsVoicePulse) {
      miscControls.push(`
        <button class="vs-chip ${this.voicePulse ? 'is-active' : ''}" data-act="toggle-voice" type="button">${this.voicePulse ? '● Voice Pulse ON' : '○ Voice Pulse OFF'}</button>
      `);
    }
    if (miscControls.length > 0) {
      rows.push(`<div class="vs-control-row">${miscControls.join('')}</div>`);
    }

    if (rows.length === 0) {
      this.controlsRailEl.classList.add('is-hidden');
      this.controlsRailEl.innerHTML = '';
      return;
    }

    const hideRail =
      this.hudHidden ||
      Boolean(this.dreamSequences?.isPlaying()) ||
      this.quadMatrixOn ||
      Boolean(this.shiftArcModal?.isOpen()) ||
      Boolean(this.variantDuel?.isOpen()) ||
      (Boolean(this.guidedTour?.isOpen()) && !this.guidedControlsOpen);
    this.controlsRailEl.classList.toggle('is-hidden', hideRail);
    this.controlsRailEl.innerHTML = rows.join('');

    // Wire events
    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.dataset.filter as EerieFilterId;
        this.filterId = nextFilter;
        const rec = (this.storeData[this.stageId] ??= { notes: {} });
        rec.preferredFilter = nextFilter;
        rec.preferredIntensity = this.filterIntensity;
        saveStudioStore(this.storeData);
        this.walkEngine?.setFilter(nextFilter);
        if (this.quadMatrixOn) {
          this.walkEngine?.setQuadMatrix(true, this.resolveQuadFilters());
          this.updateQuadOverlayUi(true);
        }
        this.ambience.setFilter(nextFilter);
        this.updateSplitHandleUi(true);
        this.syncBrowserUrl();
        this.renderControlsRail();
      });
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-left-filter')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value as 'raw' | EerieFilterId;
      this.splitLeftFilter = val;
      if (val === 'raw') this.blendModeOn = false;
      this.walkEngine?.setSplitLeftFilter(val);
      this.walkEngine?.setSplitCompare(
        this.splitCompareOn ? this.splitX : 0,
        this.splitCompareOn && this.blendModeOn && val !== 'raw'
      );
      this.updateSplitHandleUi(true);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="swap-split"]')?.addEventListener('click', () => {
      if (this.splitLeftFilter === 'raw') return;
      const prevRight = this.filterId;
      this.filterId = this.splitLeftFilter;
      this.splitLeftFilter = prevRight;
      this.walkEngine?.setFilter(this.filterId);
      this.walkEngine?.setSplitLeftFilter(this.splitLeftFilter);
      this.ambience.setFilter(this.filterId);
      this.updateSplitHandleUi(true);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-blend"]')?.addEventListener('click', () => {
      if (this.splitLeftFilter === 'raw') return;
      this.blendModeOn = !this.blendModeOn;
      this.walkEngine?.setSplitCompare(this.splitX, this.blendModeOn);
      this.updateSplitHandleUi(true);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    const blendSlider = this.controlsRailEl.querySelector<HTMLInputElement>('#vs-blend-slider');
    const blendVal = this.controlsRailEl.querySelector<HTMLElement>('#vs-blend-val');
    blendSlider?.addEventListener('input', () => {
      const pct = Number(blendSlider.value);
      this.splitX = pct / 100;
      if (blendVal) blendVal.textContent = `${pct}%`;
      this.walkEngine?.setSplitCompare(this.splitX, true);
      this.syncBrowserUrl();
    });

    this.controlsRailEl.querySelector('[data-act="remix-trip"]')?.addEventListener('click', () => {
      this.remixTrippyScene();
    });

    this.controlsRailEl.querySelector('[data-act="save-recipe"]')?.addEventListener('click', () => {
      this.saveCurrentCustomRecipe();
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-atmos-fx')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value as DreamAtmosphereFxId;
      this.atmosphereFx = val;
      this.walkEngine?.setAtmosphereFx(val);
      this.syncBrowserUrl();
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-light-mood')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value as DreamLightMoodId;
      this.lightMood = val;
      this.moodCycleOn = false;
      this.walkEngine?.setMoodCycle(false);
      this.walkEngine?.setLightMood(val);
      this.renderControlsRail();
      this.syncBrowserUrl();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-mood-cycle"]')?.addEventListener('click', () => {
      this.moodCycleOn = !this.moodCycleOn;
      this.walkEngine?.setMoodCycle(this.moodCycleOn);
      this.renderControlsRail();
      this.syncBrowserUrl();
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-prism-fold')?.addEventListener('change', (e) => {
      const val = Number((e.target as HTMLSelectElement).value) as DreamPrismFoldMode;
      this.prismFold = val;
      this.walkEngine?.setPrismFold(val);
      this.syncBrowserUrl();
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-cam-rig')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value as DreamCameraRigMode;
      this.camRigMode = val;
      this.walkEngine?.setCameraRigMode(val);
      this.syncBrowserUrl();
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-time-scale')?.addEventListener('change', (e) => {
      const val = Number((e.target as HTMLSelectElement).value);
      this.timeScale = Number.isFinite(val) ? val : 1.0;
      this.walkEngine?.setTimeScale(this.timeScale);
      this.syncBrowserUrl();
    });

    const intensitySlider = this.controlsRailEl.querySelector<HTMLInputElement>('#vs-intensity-slider');
    const intensityVal = this.controlsRailEl.querySelector<HTMLElement>('#vs-intensity-val');
    intensitySlider?.addEventListener('input', () => {
      const pct = Number(intensitySlider.value);
      this.filterIntensity = pct / 100;
      if (intensityVal) intensityVal.textContent = `${pct}%`;
      this.walkEngine?.setIntensity(this.filterIntensity);
      const rec = (this.storeData[this.stageId] ??= { notes: {} });
      rec.preferredIntensity = this.filterIntensity;
      saveStudioStore(this.storeData);
    });

    this.controlsRailEl.querySelector('[data-act="toggle-split"]')?.addEventListener('click', () => {
      this.toggleSplitCompare();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-quad"]')?.addEventListener('click', () => {
      this.toggleQuadMatrix();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-loupe"]')?.addEventListener('click', () => {
      this.loupeOn = !this.loupeOn;
      if (this.loupeOn) {
        this.splitCompareOn = false;
        this.quadMatrixOn = false;
        this.walkEngine?.setQuadMatrix(false);
      }
      this.walkEngine?.setSplitCompare(this.splitCompareOn ? this.splitX : 0, false);
      this.walkEngine?.setLoupeMode(this.loupeOn);
      this.updateSplitHandleUi(true);
      this.updateQuadOverlayUi(true);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-glide"]')?.addEventListener('click', () => {
      this.toggleAutoGlide();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-filter-tour"]')?.addEventListener('click', () => {
      this.setFilterTour(!this.filterTourOn);
    });

    this.controlsRailEl.querySelector('[data-act="memory-pulse"]')?.addEventListener('click', () => {
      this.triggerMemoryPulse(false);
    });

    this.controlsRailEl.querySelector('[data-act="toggle-robed-figures"]')?.addEventListener('click', () => {
      this.robedFiguresVisible = !this.robedFiguresVisible;
      this.walkEngine?.setRobedFiguresVisible(this.robedFiguresVisible);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="cycle-dream-gameplay"]')?.addEventListener('click', () => {
      const order: readonly DreamGameplayModeId[] = ['off', 'attunement', 'chaotic_era', 'robed_encounter', 'choir_resonance'];
      const next = order[(order.indexOf(this.dreamGameplay.getMode()) + 1) % order.length];
      this.dreamGameplay.setMode(next);
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-warp"]')?.addEventListener('click', () => {
      this.dreamWarpOn = !this.dreamWarpOn;
      this.walkEngine?.setDreamWarp(this.dreamWarpOn);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-chroma-drift"]')?.addEventListener('click', () => {
      this.chromaDriftOn = !this.chromaDriftOn;
      this.walkEngine?.setChromaDrift(this.chromaDriftOn);
      this.syncBrowserUrl();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-landmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.walkEngine?.teleportTo(btn.dataset.landmark as DreamLandmarkId);
      });
    });

    this.controlsRailEl.querySelector('[data-act="toggle-prune"]')?.addEventListener('click', () => {
      this.runPruneRitual();
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.overseerPhase = btn.dataset.phase as OverseerPhaseId;
        if (this.overseerPhase === 'aperture_open') this.ambience.playOpticalAperture();
        this.activateCurrentStage(false);
      });
    });

    this.controlsRailEl.querySelector('[data-act="replay-bloom"]')?.addEventListener('click', () => {
      this.overseerPhase = 'point_bloom';
      this.cosmic?.replayColdStartBloom();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-phase-tour"]')?.addEventListener('click', () => {
      this.setPhaseTour(!this.autoTourPhases);
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-persona]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.personaId = btn.dataset.persona as PreviewPersonaId;
        this.postureKey = 'base';
        this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
        this.renderStageOverlay();
        this.renderControlsRail();
      });
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-posture]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.postureKey = btn.dataset.posture ?? 'base';
        this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, true);
        this.renderControlsRail();
      });
    });

    const slider = this.controlsRailEl.querySelector<HTMLInputElement>('#vs-warmth-slider');
    const sliderVal = this.controlsRailEl.querySelector<HTMLElement>('#vs-warmth-val');
    slider?.addEventListener('input', () => {
      this.cancelWarmthAnim();
      this.humanityPct = Number(slider.value);
      if (sliderVal) sliderVal.textContent = `${this.humanityPct}%`;
      this.walkEngine?.setWarmth(this.humanityPct);
      this.dreamCanvas?.setState(this.humanityPct, false, false, this.personaId, this.postureKey, false);
      this.overlayFx.setWarmth(this.humanityPct);
      this.skyGameplay?.setWarmth(this.humanityPct);
      this.audioLab?.setWarmthPct(this.humanityPct);
      this.ambience.setMood(spec.supportsWalk || this.stageId === 'dialogue_dream', this.humanityPct);
      this.renderStageOverlay();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-sky-hunt"]')?.addEventListener('click', () => {
      this.skyGameplay?.toggle();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelector('[data-act="toggle-cryo-drift"]')?.addEventListener('click', () => {
      this.cryoDrift?.setWarmthPct(this.humanityPct);
      this.cryoDrift?.toggle();
      this.renderControlsRail();
    });

    this.controlsRailEl.querySelectorAll<HTMLButtonElement>('[data-dlg-density]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = btn.dataset.dlgDensity as DialogueDensityId;
        this.dialogueLab?.setDensity(d);
        this.renderControlsRail();
      });
    });

    this.controlsRailEl.querySelector('[data-act="reset-dialogue"]')?.addEventListener('click', () => {
      this.dialogueLab?.resetExchange();
    });

    this.controlsRailEl.querySelector('[data-act="relativistic-flare"]')?.addEventListener('click', () => {
      this.triggerRelativisticFlare();
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-cosmic-spectral')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value as CosmicSpectralMode;
      this.cosmicSpectral = val;
      this.cosmic?.setSpectralMode(val);
    });

    this.controlsRailEl.querySelector<HTMLSelectElement>('#vs-cosmic-time')?.addEventListener('change', (e) => {
      const val = Number((e.target as HTMLSelectElement).value);
      this.timeScale = Number.isFinite(val) ? val : 1.0;
      this.cosmic?.setTimeScale(this.timeScale);
      this.walkEngine?.setTimeScale(this.timeScale);
    });

    this.controlsRailEl.querySelector('[data-act="toggle-voice"]')?.addEventListener('click', () => {
      this.voicePulse = !this.voicePulse;
      this.cosmic?.setVoicePulseEnabled(this.voicePulse);
      this.overlayFx.setVoiceLevel(this.voicePulse ? 0.65 : 0);
      this.renderStageOverlay();
      this.renderControlsRail();
    });
  }

  private togglePick(): void {
    const rec = (this.storeData[this.stageId] ??= { notes: {} });
    if (rec.pick === this.variant) {
      delete rec.pick;
    } else {
      rec.pick = this.variant;
      if (findStage(this.stageId).supportsEerieFilter) {
        rec.preferredFilter = this.filterId;
        rec.preferredIntensity = this.filterIntensity;
      }
    }
    saveStudioStore(this.storeData);
    this.renderChrome();
  }

  private stepStage(delta: number): void {
    const idx = STUDIO_STAGES.findIndex((s) => s.id === this.stageId);
    const next = STUDIO_STAGES[(idx + delta + STUDIO_STAGES.length) % STUDIO_STAGES.length];
    this.setStage(next.id);
  }

  private stepVariant(delta: number): void {
    const spec = findStage(this.stageId);
    const idx = spec.variants.findIndex((v) => v.key === this.variant);
    const next = spec.variants[(idx + delta + spec.variants.length) % spec.variants.length];
    this.setVariant(next.key);
  }

  private toggleHud(hidden: boolean): void {
    this.hudHidden = hidden;
    this.renderChrome();
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    this.walkHintEl.classList.toggle('is-hidden', !is3DWalk || this.hudHidden);
    this.touchWalkBtn.classList.toggle('is-hidden', !is3DWalk || this.hudHidden);
  }

  private syncBrowserUrl(): void {
    try {
      const spec = findStage(this.stageId);
      const q = serializeStudioUrlParams({
        stageId: this.stageId,
        variant: this.variant,
        supportsWalk: spec.supportsWalk,
        supportsOverseerPhase: spec.supportsOverseerPhase,
        supportsWarmth: spec.supportsWarmth,
        filterId: this.filterId,
        leftFilterId: this.splitLeftFilter,
        intensity: this.filterIntensity,
        splitCompareOn: this.splitCompareOn,
        splitX: this.splitX,
        blendModeOn: this.blendModeOn,
        quadMatrixOn: this.quadMatrixOn,
        quadSetIdx: this.quadSetIdx,
        loupeOn: this.loupeOn,
        timeScale: this.timeScale,
        atmosphereFx: this.atmosphereFx,
        lightMood: this.lightMood,
        moodCycleOn: this.moodCycleOn,
        prismFold: this.prismFold,
        camRigMode: this.camRigMode,
        chromaDriftOn: this.chromaDriftOn,
        hueShiftDeg: this.hueShiftDeg,
        dreamWarpOn: this.dreamWarpOn,
        robedFiguresVisible: this.robedFiguresVisible,
        humanityPct: this.humanityPct,
        overseerPhase: this.overseerPhase,
      });
      window.history.replaceState(null, '', `${window.location.pathname}${q}`);
    } catch {
      // Ignore sandboxed history errors
    }
  }

  private copyDeepLink(): void {
    this.syncBrowserUrl();
    const url = window.location.href;
    void navigator.clipboard?.writeText(url).catch(() => {});
    this.linkCopiedText = '✓ URL';
    if (this.linkCopiedTimer !== null) window.clearTimeout(this.linkCopiedTimer);
    this.linkCopiedTimer = window.setTimeout(() => {
      this.linkCopiedText = '';
      this.renderChrome();
    }, 1800);
    this.renderChrome();
  }

  private showEchoToast(echo: { tag: string; title: string; whisper: string }): void {
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    this.echoToastEl.innerHTML = `
      <div class="vs-echo-tag">${esc(echo.tag)}</div>
      <div class="vs-echo-title">${esc(echo.title)}</div>
      <div class="vs-echo-whisper">“${esc(echo.whisper)}”</div>
    `;
    this.echoToastEl.classList.add('is-visible');
    if (this.echoTimer !== null) window.clearTimeout(this.echoTimer);
    this.echoTimer = window.setTimeout(() => {
      this.echoToastEl.classList.remove('is-visible');
    }, 4600);
  }

  private openModal(kind: 'board' | 'note'): void {
    this.modalKind = kind;
    this.copyStatusText = '';
    this.modalBackdropEl.classList.remove('is-hidden');
    this.renderModal();
  }

  private closeModal(): void {
    this.modalKind = '';
    this.modalBackdropEl.classList.add('is-hidden');
    this.modalBackdropEl.innerHTML = '';
    this.renderChrome();
  }

  private renderModal(): void {
    if (this.modalKind === 'note') {
      const spec = findStage(this.stageId);
      const currentVar = spec.variants.find((v) => v.key === this.variant) ?? spec.variants[0];
      const rec = (this.storeData[this.stageId] ??= { notes: {} });
      const existing = rec.notes[this.variant] ?? '';
      this.modalBackdropEl.innerHTML = `
        <section class="vs-modal is-note">
          <div class="vs-modal-head">
            <h2>Direction Note · ${spec.title}</h2>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE (ESC)</button>
          </div>
          <div class="vs-modal-body">
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#f4b770;">
              VARIANT ${currentVar.badge} · ${currentVar.name}
            </div>
            <textarea class="vs-note-textarea" id="vs-note-input" placeholder="e.g., Keep this black hole corona, dial down grain slightly, pair with Submerged Glass filter…"></textarea>
          </div>
          <div class="vs-modal-foot">
            <span>Auto-saved in browser localStorage</span>
            <div style="display:flex;gap:8px;">
              <button class="vs-dock-btn" data-m="board" type="button">ALL STAGES</button>
              <button class="vs-dock-btn is-active" data-m="close" type="button">DONE</button>
            </div>
          </div>
        </section>
      `;
      const ta = this.modalBackdropEl.querySelector<HTMLTextAreaElement>('#vs-note-input');
      if (ta) {
        ta.value = existing;
        ta.focus();
        ta.addEventListener('input', () => {
          rec.notes[this.variant] = ta.value;
          saveStudioStore(this.storeData);
        });
      }
      this.modalBackdropEl.querySelectorAll('[data-m="close"]').forEach((b) =>
        b.addEventListener('click', () => this.closeModal())
      );
      this.modalBackdropEl.querySelector('[data-m="board"]')?.addEventListener('click', () => this.openModal('board'));
      return;
    }

    // Stage Board
    const groups = new Map<string, typeof STUDIO_STAGES[number][]>();
    for (const s of STUDIO_STAGES) {
      const list = groups.get(s.groupLabel) ?? [];
      list.push(s);
      groups.set(s.groupLabel, list);
    }
    const pickedTotal = STUDIO_STAGES.filter((s) => Boolean(this.storeData[s.id]?.pick)).length;

    const groupHtml = [...groups.entries()]
      .map(
        ([label, items]) => `
        <div>
          <div class="vs-board-group-title">${label}</div>
          <div class="vs-board-grid">
            ${items
              .map((s) => {
                const rec = this.storeData[s.id];
                const pickVar = rec?.pick ? s.variants.find((v) => v.key === rec.pick) : null;
                const hasNote = rec?.notes && Object.values(rec.notes).some((n) => Boolean(n?.trim()));
                return `
                  <button class="vs-board-item ${s.id === this.stageId ? 'is-current' : ''}" data-jump="${s.id}" type="button">
                    <div class="vs-board-item-top">
                      <span>${String(s.index).padStart(2, '0')} · ${s.variants.length} VARIANTS</span>
                      <span>${hasNote ? '✎ NOTE' : ''}</span>
                    </div>
                    <div class="vs-board-item-title">${s.title}</div>
                    <div class="vs-board-item-pick">${pickVar ? `★ ${pickVar.badge} · ${pickVar.name}` : '— Not picked yet'}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      )
      .join('');

    const opusHtml = `
      <div>
        <div class="vs-board-group-title">★ CLAUDE OPUS CURATED TRAILER PICKS (1-CLICK JUMP)</div>
        <div class="vs-board-grid">
          ${OPUS_CURATED_PRESETS.map(
            (p) => `
            <button class="vs-board-item is-opus" data-opus="${p.rank}" type="button">
              <div class="vs-board-item-top">
                <span>${p.chapterTag}</span>
                <span>${p.filter ? p.filter.replace(/_/g, ' ') : `VARIANT ${p.variant.toUpperCase()}`}</span>
              </div>
              <div class="vs-board-item-title">${p.title}</div>
              <div class="vs-board-item-quote">“${p.quote}”</div>
            </button>
          `
          ).join('')}
        </div>
      </div>
    `;

    const customHtml =
      this.customRecipes.length > 0
        ? `
      <div>
        <div class="vs-board-group-title">💾 YOUR SAVED DIRECTOR RECIPES (${this.customRecipes.length} · STORED LOCALLY)</div>
        <div class="vs-board-grid">
          ${this.customRecipes
            .map(
              (r) => `
            <div class="vs-custom-card-wrap">
              <button class="vs-board-item is-opus" data-custom-recipe="${r.id}" type="button" style="width:100%;">
                <div class="vs-board-item-top">
                  <span>${r.tag}</span>
                  <span>${r.leftFilter ? 'ALCHEMY BLEND' : r.filter.replace(/_/g, ' ')}</span>
                </div>
                <div class="vs-board-item-title">${r.title}</div>
                <div class="vs-board-item-quote">${r.note}</div>
              </button>
              <button class="vs-custom-del" data-del-recipe="${r.id}" type="button" title="Delete saved recipe">×</button>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `
        : '';

    const trippyHtml = `
      <div>
        <div class="vs-board-group-title">✦ TRIPPY LAB · ${TRIPPY_LAB_RECIPES.length} CURATED ALCHEMY RECIPES (${EERIE_FILTERS.length} FILTERS · 32 BIOMES · 14 LENSES)</div>
        <div class="vs-board-grid">
          ${TRIPPY_LAB_RECIPES.map(
            (r) => `
            <button class="vs-board-item is-opus" data-trippy="${r.rank}" type="button">
              <div class="vs-board-item-top">
                <span>${r.tag}</span>
                <span>${r.leftFilter ? 'ALCHEMY BLEND' : r.filter.replace(/_/g, ' ')}</span>
              </div>
              <div class="vs-board-item-title">${r.title}</div>
              <div class="vs-board-item-quote">${r.note}</div>
            </button>
          `
          ).join('')}
        </div>
      </div>
    `;

    this.modalBackdropEl.innerHTML = `
      <section class="vs-modal">
        <div class="vs-modal-head">
          <h2>Visual Direction Studio · Instance-1419 × Afterlight</h2>
          <div style="display:flex;gap:8px;">
            <button class="vs-dock-btn" data-m="copy" type="button">${this.copyStatusText || 'COPY MARKDOWN'}</button>
            <button class="vs-dock-btn is-active" data-m="export" type="button">DOWNLOAD .MD ↓</button>
            <button class="vs-dock-btn" data-m="close" type="button">CLOSE</button>
          </div>
        </div>
        <div class="vs-modal-body">${customHtml}${trippyHtml}${opusHtml}${groupHtml}</div>
        <div class="vs-modal-foot">
          <span>${pickedTotal} / ${STUDIO_STAGES.length} stages picked · ${this.customRecipes.length} custom recipes · Live game runtime untouched</span>
          <a class="vs-dock-btn" href="?" style="text-decoration:none;">EXIT TO LIVE GAME ↗</a>
        </div>
      </section>
    `;

    this.modalBackdropEl.querySelectorAll<HTMLButtonElement>('[data-custom-recipe]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.customRecipe;
        const recipe = this.customRecipes.find((r) => r.id === id);
        if (recipe) {
          this.closeModal();
          this.applyTrippyRecipe(recipe);
        }
      });
    });

    this.modalBackdropEl.querySelectorAll<HTMLButtonElement>('[data-del-recipe]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.delRecipe;
        this.customRecipes = this.customRecipes.filter((r) => r.id !== id);
        saveCustomRecipes(this.customRecipes);
        this.renderModal();
      });
    });

    this.modalBackdropEl.querySelectorAll<HTMLButtonElement>('[data-trippy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rank = Number(btn.dataset.trippy);
        const recipe = TRIPPY_LAB_RECIPES.find((r) => r.rank === rank);
        if (recipe) {
          this.closeModal();
          this.applyTrippyRecipe(recipe);
        }
      });
    });

    this.modalBackdropEl.querySelectorAll<HTMLButtonElement>('[data-opus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rank = Number(btn.dataset.opus);
        const preset = OPUS_CURATED_PRESETS.find((p) => p.rank === rank);
        if (preset) {
          this.closeModal();
          this.applyOpusPreset(preset);
        }
      });
    });
    this.modalBackdropEl.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.jump as StageId;
        this.closeModal();
        this.setStage(id);
      });
    });
    this.modalBackdropEl.querySelector('[data-m="close"]')?.addEventListener('click', () => this.closeModal());
    this.modalBackdropEl.querySelector('[data-m="export"]')?.addEventListener('click', () => this.downloadMarkdown());
    this.modalBackdropEl.querySelector('[data-m="copy"]')?.addEventListener('click', () => {
      const md = exportStudioDirectionMarkdown(this.storeData, this.customRecipes);
      void navigator.clipboard?.writeText(md).then(() => {
        this.copyStatusText = '✓ COPIED';
        this.renderModal();
      });
    });
  }

  private applyTrippyRecipe(recipe: TrippyLabRecipe): void {
    this.stageId = recipe.stageId;
    this.variant = recipe.variant;
    this.filterId = recipe.filter;
    this.filterIntensity = recipe.intensity;
    this.humanityPct = recipe.warmthPct;
    this.atmosphereFx = recipe.atmosphereFx ?? 'none';
    this.lightMood = recipe.lightMood ?? 'default';
    this.prismFold = recipe.prismFold ?? 0;
    this.camRigMode = recipe.camRigMode ?? 'eye';
    this.chromaDriftOn = Boolean(recipe.chromaDrift);
    this.hueShiftDeg = 0;
    this.dreamWarpOn = Boolean(recipe.dreamWarp);
    this.cosmicSpectral = recipe.cosmicSpectral ?? 'default';
    if (recipe.leftFilter) {
      this.splitCompareOn = true;
      this.splitLeftFilter = recipe.leftFilter;
      this.splitX = recipe.blendMix ?? 0.5;
      this.blendModeOn = true;
    } else {
      this.splitCompareOn = false;
      this.blendModeOn = false;
    }
    this.activateCurrentStage(false);
    if (recipe.cosmicSpectral) {
      this.cosmic?.setSpectralMode(recipe.cosmicSpectral);
    }
    this.showEchoToast({
      tag: `TRIPPY LAB · ${recipe.tag}`,
      title: recipe.title,
      whisper: recipe.note,
    });
  }

  private applyOpusPreset(preset: OpusCuratedPreset): void {
    this.stageId = preset.stageId;
    this.variant = preset.variant;
    this.splitCompareOn = false;
    this.blendModeOn = false;
    this.atmosphereFx = 'none';
    this.lightMood = 'default';
    this.prismFold = 0;
    this.camRigMode = 'eye';
    this.chromaDriftOn = false;
    this.hueShiftDeg = 0;
    this.dreamWarpOn = false;
    this.cosmicSpectral = 'default';
    if (typeof preset.warmthPct === 'number') {
      this.humanityPct = preset.warmthPct;
    }
    if (preset.filter) {
      this.filterId = preset.filter;
    }
    if (typeof preset.intensity === 'number') {
      this.filterIntensity = preset.intensity;
    }
    if (preset.stageId === 'dialogue_dream') {
      this.personaId = 'phantom_spouse';
      this.postureKey = 'base';
    }
    this.activateCurrentStage(false);
    if (preset.landmark) {
      this.walkEngine?.teleportTo(preset.landmark);
    }
  }

  private downloadMarkdown(): void {
    const md = exportStudioDirectionMarkdown(this.storeData, this.customRecipes);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'instance-1419-visual-direction.md';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  private toggleSplitCompare(): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk) return;
    this.splitCompareOn = !this.splitCompareOn;
    if (this.splitCompareOn) {
      this.quadMatrixOn = false;
      this.loupeOn = false;
      this.walkEngine?.setQuadMatrix(false);
      this.walkEngine?.setLoupeMode(false);
    }
    this.walkEngine?.setSplitCompare(this.splitCompareOn ? this.splitX : 0);
    this.updateSplitHandleUi(true);
    this.updateQuadOverlayUi(true);
    this.renderControlsRail();
  }

  private toggleQuadMatrix(): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk) return;
    this.quadMatrixOn = !this.quadMatrixOn;
    if (this.quadMatrixOn) {
      this.splitCompareOn = false;
      this.loupeOn = false;
      this.walkEngine?.setSplitCompare(0, false);
      this.walkEngine?.setLoupeMode(false);
    }
    this.walkEngine?.setQuadMatrix(this.quadMatrixOn, this.resolveQuadFilters());
    this.updateSplitHandleUi(true);
    this.updateQuadOverlayUi(true);
    this.renderChrome();
    this.syncBrowserUrl();
  }

  private setPhaseTour(enabled: boolean): void {
    this.autoTourPhases = enabled;
    if (this.phaseTourTimer !== null) {
      window.clearInterval(this.phaseTourTimer);
      this.phaseTourTimer = null;
    }
    if (enabled) {
      this.phaseTourTimer = window.setInterval(() => {
        if (this.stageId !== 'overseer_wakeup') {
          this.setPhaseTour(false);
          return;
        }
        const idx = OVERSEER_PHASES.findIndex((p) => p.id === this.overseerPhase);
        const next = OVERSEER_PHASES[(idx + 1) % OVERSEER_PHASES.length];
        this.overseerPhase = next.id;
        this.activateCurrentStage(false);
        if (next.id === 'point_bloom') this.cosmic?.replayColdStartBloom();
      }, 4500);
    }
    this.renderControlsRail();
  }

  private toggleAutoGlide(): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk) return;
    this.autoGlideOn = !this.autoGlideOn;
    this.walkEngine?.setAutoGlide(this.autoGlideOn);
    this.renderControlsRail();
  }

  private setFilterTour(enabled: boolean): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (enabled && !is3DWalk) return;
    this.filterTourOn = enabled;
    if (this.filterTourTimer !== null) {
      window.clearInterval(this.filterTourTimer);
      this.filterTourTimer = null;
    }
    if (enabled) {
      if (!this.autoGlideOn) {
        this.autoGlideOn = true;
        this.walkEngine?.setAutoGlide(true);
      }
      const psychIds = EERIE_FILTERS.filter((f) => f.category === 'psychedelic');
      this.filterTourTimer = window.setInterval(() => {
        const curSpec = findStage(this.stageId);
        if (!curSpec.supportsWalk || (this.stageId === 'dream_hub' && this.variant === '0')) {
          this.setFilterTour(false);
          return;
        }
        const idx = psychIds.findIndex((f) => f.id === this.filterId);
        const next = psychIds[(idx + 1) % psychIds.length];
        this.filterId = next.id;
        this.walkEngine?.setFilter(next.id);
        this.syncBrowserUrl();
        this.showEchoToast({
          tag: '5-FILTER TOUR',
          title: next.label,
          whisper: next.shortDesc,
        });
        this.renderControlsRail();
      }, 6000);
    }
    this.renderControlsRail();
  }

  private selectFilterByHotkey(key: string): boolean {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk) return false;
    const map: Record<string, EerieFilterId> = {
      '0': 'filmic_clean',
      '1': 'oneiric_mikoshi',
      '2': 'impasto_reverie',
      '3': 'opaline_mirage',
      '4': 'lucid_palimpsest',
      '5': 'velvet_phosphene',
      '6': 'shimmer_refraction',
      '7': 'kintsugi_cyanotype',
      '8': 'abyssal_stargate',
      '9': 'melting_solarium',
      '-': 'bioluminescent_sumie',
      '=': 'stained_glass_caustics',
    };
    const nextFilter = map[key];
    if (!nextFilter) return false;
    this.filterId = nextFilter;
    const rec = (this.storeData[this.stageId] ??= { notes: {} });
    rec.preferredFilter = nextFilter;
    rec.preferredIntensity = this.filterIntensity;
    saveStudioStore(this.storeData);
    this.walkEngine?.setFilter(nextFilter);
    this.ambience.setFilter(nextFilter);
    this.renderControlsRail();
    this.syncBrowserUrl();
    return true;
  }

  private cancelWarmthAnim(): void {
    if (this.warmthAnimRaf !== null) {
      cancelAnimationFrame(this.warmthAnimRaf);
      this.warmthAnimRaf = null;
    }
  }

  private animateWarmthTo(targetPct: number, durationMs: number): void {
    this.cancelWarmthAnim();
    const startPct = this.humanityPct;
    const clampedTarget = Math.max(18, Math.min(100, Math.round(targetPct)));
    const startMs = performance.now();
    const spec = findStage(this.stageId);
    const step = (now: number) => {
      const p = Math.min(1, (now - startMs) / Math.max(1, durationMs));
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.round(startPct + (clampedTarget - startPct) * eased);
      this.humanityPct = cur;
      this.walkEngine?.setWarmth(cur);
      this.dreamCanvas?.setState(cur, false, false, this.personaId, this.postureKey, false);
      this.overlayFx.setWarmth(cur);
      this.skyGameplay?.setWarmth(cur);
      this.audioLab?.setWarmthPct(cur);
      this.ambience.setMood(spec.supportsWalk || this.stageId === 'dialogue_dream', cur);
      const slider = this.controlsRailEl.querySelector<HTMLInputElement>('#vs-warmth-slider');
      const valEl = this.controlsRailEl.querySelector<HTMLElement>('#vs-warmth-val');
      if (slider) slider.value = String(cur);
      if (valEl) valEl.textContent = `${cur}%`;
      if (p < 1) {
        this.warmthAnimRaf = requestAnimationFrame(step);
      } else {
        this.warmthAnimRaf = null;
        this.syncBrowserUrl();
      }
    };
    this.warmthAnimRaf = requestAnimationFrame(step);
  }

  private triggerMemoryPulse(cold = false): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk || !this.walkEngine) return;
    this.walkEngine.triggerMemoryPulse(undefined, cold);
    this.ambience.playMemoryPulse(cold ? 28 : this.humanityPct);
  }

  private triggerRelativisticFlare(): void {
    if (!this.cosmic || this.mountCosmic.classList.contains('is-hidden')) return;
    this.cosmic.triggerRelativisticFlare();
    this.ambience.playRelativisticFlare();
  }

  private saveCurrentCustomRecipe(customTitle?: string): SavedCustomRecipe {
    const spec = findStage(this.stageId);
    const vSpec = spec.variants.find((v) => v.key === this.variant) ?? spec.variants[0];
    const fSpec = EERIE_FILTERS.find((f) => f.id === this.filterId);
    const leftSpec =
      this.splitCompareOn && this.blendModeOn && this.splitLeftFilter !== 'raw'
        ? EERIE_FILTERS.find((f) => f.id === this.splitLeftFilter)
        : undefined;
    const moodLabel =
      this.lightMood !== 'default'
        ? ` · ${DREAM_LIGHT_MOODS.find((m) => m.id === this.lightMood)?.label.replace('Light: ', '')}`
        : '';
    const fxLabel =
      this.atmosphereFx !== 'none'
        ? ` · ${DREAM_ATMOSPHERE_FX.find((a) => a.id === this.atmosphereFx)?.label.replace('Atmos: ', '')}`
        : '';
    const title =
      customTitle?.trim() ||
      `${vSpec.name.replace(/^0×A · /, '').replace(/ \(3D\)$/, '')} × ${
        fSpec?.label.replace(/^\d+ · /, '') ?? this.filterId
      }`;
    const recipe: SavedCustomRecipe = {
      id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      rank: 100 + this.customRecipes.length + 1,
      tag: `SAVED #${this.customRecipes.length + 1} · ${this.stageId.replace(/_/g, ' ').toUpperCase()}`,
      title,
      stageId: this.stageId,
      variant: this.variant,
      filter: this.filterId,
      leftFilter: leftSpec ? leftSpec.id : undefined,
      blendMix: leftSpec ? this.splitX : undefined,
      intensity: this.filterIntensity,
      warmthPct: this.humanityPct,
      atmosphereFx: this.atmosphereFx,
      lightMood: this.lightMood,
      prismFold: this.prismFold,
      camRigMode: this.camRigMode,
      chromaDrift: this.chromaDriftOn,
      dreamWarp: this.dreamWarpOn,
      cosmicSpectral: this.cosmicSpectral,
      note: `${spec.title} (${vSpec.badge})${moodLabel}${fxLabel} · ${this.humanityPct}% Warmth`,
    };
    this.customRecipes = [recipe, ...this.customRecipes].slice(0, 24);
    saveCustomRecipes(this.customRecipes);
    this.showEchoToast({
      tag: 'RECIPE SAVED (★ SHOWCASE)',
      title: recipe.title,
      whisper: `${recipe.note} — press V to open your saved gallery.`,
    });
    return recipe;
  }

  private remixTrippyScene(): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk) return;
    const psych = EERIE_FILTERS.filter((f) => f.category === 'psychedelic');
    const pickA = psych[Math.floor(Math.random() * psych.length)];
    const others = psych.filter((f) => f.id !== pickA.id);
    const pickB = others[Math.floor(Math.random() * others.length)];
    const doBlend = Math.random() < 0.65;
    const atmosList = DREAM_ATMOSPHERE_FX.map((a) => a.id);
    const nextAtmos = atmosList[Math.floor(Math.random() * atmosList.length)];
    const moodList = DREAM_LIGHT_MOODS.map((m) => m.id);
    const nextMood = Math.random() < 0.5 ? moodList[Math.floor(Math.random() * moodList.length)] : 'default';
    const nextWarp = Math.random() < 0.45;
    const nextPrism = (Math.random() < 0.4 ? (1 + Math.floor(Math.random() * 15)) : 0) as DreamPrismFoldMode;
    const nextDrift = Math.random() < 0.3;
    const walkVariants = spec.variants.filter((v) => !(this.stageId === 'dream_hub' && v.key === '0'));
    const nextVar = walkVariants[Math.floor(Math.random() * walkVariants.length)];

    this.variant = nextVar.key;
    this.filterId = pickA.id;
    this.filterIntensity = 0.84 + Math.round(Math.random() * 12) / 100;
    this.atmosphereFx = nextAtmos;
    this.lightMood = nextMood;
    this.prismFold = nextPrism;
    this.chromaDriftOn = nextDrift;
    this.dreamWarpOn = nextWarp;
    if (doBlend) {
      this.splitCompareOn = true;
      this.splitLeftFilter = pickB.id;
      this.splitX = 0.38 + Math.round(Math.random() * 24) / 100;
      this.blendModeOn = true;
    } else {
      this.splitCompareOn = false;
      this.blendModeOn = false;
    }
    this.activateCurrentStage(true);
    this.walkEngine?.triggerMemoryPulse(undefined, this.humanityPct < 45);
    this.ambience.setFilter(this.filterId);
    this.ambience.playMemoryPulse(this.humanityPct);
    const atmosLabel = DREAM_ATMOSPHERE_FX.find((a) => a.id === nextAtmos)?.label.replace('Atmos: ', '') ?? '';
    this.showEchoToast({
      tag: 'REMIX GENERATED',
      title: doBlend ? `${pickA.label.slice(4)} × ${pickB.label.slice(4)}` : pickA.label.slice(4),
      whisper: `${nextVar.name} · ${atmosLabel}${nextWarp ? ' · Dream Warp ON' : ''}`,
    });
  }

  private downloadSnapshot(): void {
    const dataUrl =
      this.walkEngine?.captureSnapshotDataUrl() ??
      this.cosmic?.captureSnapshotDataUrl() ??
      this.mountDreamCanvas.querySelector('canvas')?.toDataURL('image/png') ??
      this.mountOverlayFx.querySelector('canvas')?.toDataURL('image/png') ??
      null;
    if (!dataUrl) return;
    const filename = `instance-1419-${this.stageId}-${this.variant}-${this.filterId}.png`;
    const triggerDownload = (href: string) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = filename;
      a.click();
    };
    const spec = findStage(this.stageId);
    const varSpec = spec.variants.find((v) => v.key === this.variant);
    const filterLabel = EERIE_FILTERS.find((f) => f.id === this.filterId)?.label ?? this.filterId;
    const moodLabel = DREAM_LIGHT_MOODS.find((m) => m.id === this.lightMood)?.label.replace('Light: ', '') ?? 'Default';
    const img = new Image();
    img.onload = () => {
      try {
        const cvs = document.createElement('canvas');
        cvs.width = img.width;
        cvs.height = img.height;
        const ctx = cvs.getContext('2d');
        if (!ctx) {
          triggerDownload(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0);
        // Subtle Zeiss museum editorial postcard plate stamp at bottom-left
        const pad = Math.round(Math.max(18, img.width * 0.018));
        const plateH = Math.round(Math.max(46, img.height * 0.068));
        const plateW = Math.min(img.width - pad * 2, Math.round(Math.max(420, img.width * 0.42)));
        const px = pad;
        const py = img.height - pad - plateH;
        ctx.fillStyle = 'rgba(6, 9, 16, 0.78)';
        ctx.fillRect(px, py, plateW, plateH);
        ctx.fillStyle = '#f4b770';
        ctx.fillRect(px, py, 3, plateH);
        ctx.strokeStyle = 'rgba(244, 183, 112, 0.32)';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, py + 0.5, plateW - 1, plateH - 1);
        const f1 = Math.round(Math.max(11, plateH * 0.24));
        const f2 = Math.round(Math.max(13, plateH * 0.30));
        ctx.font = `600 ${f1}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = '#f4b770';
        ctx.fillText(
          `INSTANCE-1419 · ${spec.title.toUpperCase()} · VAR ${this.variant.toUpperCase()}`,
          px + 14,
          py + Math.round(plateH * 0.40)
        );
        ctx.font = `500 ${f2}px Georgia, serif`;
        ctx.fillStyle = '#fff4e0';
        const subLine = spec.supportsWalk
          ? `${varSpec?.name ?? this.variant}  ·  ${filterLabel}  ·  ${moodLabel}  ·  ${this.humanityPct}% Warmth`
          : `${varSpec?.name ?? this.variant}  ·  ${this.humanityPct}% Warmth`;
        ctx.fillText(subLine, px + 14, py + Math.round(plateH * 0.78), plateW - 24);
        triggerDownload(cvs.toDataURL('image/png'));
      } catch {
        triggerDownload(dataUrl);
      }
    };
    img.onerror = () => triggerDownload(dataUrl);
    img.src = dataUrl;
    this.showEchoToast({
      tag: 'POSTCARD EXPORTED',
      title: `${spec.title} · ${this.variant.toUpperCase()}`,
      whisper: 'Full-resolution editorial PNG stamped with active recipe metadata.',
    });
  }

  private runPruneRitual(): void {
    const spec = findStage(this.stageId);
    const is3DWalk = spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0');
    if (!is3DWalk || !this.walkEngine) return;
    if (this.mirrorPruned) {
      this.mirrorPruned = false;
      this.walkEngine.setMirrorPruned(false);
      this.animateWarmthTo(90, 900);
      this.showEchoToast({
        tag: 'STUDIO RESET',
        title: 'Room Restored',
        whisper: 'Steamed Mirror and 90% Warmth baseline restored for comparison.',
      });
    } else {
      this.mirrorPruned = true;
      this.walkEngine.setMirrorPruned(true);
      const nextH = Math.max(18, this.humanityPct - 18);
      const mirrorLm = this.walkEngine.getLandmarks().find((l) => l.id === 'mirror');
      this.walkEngine.triggerMemoryPulse(mirrorLm ? mirrorLm.lookAt : undefined, true);
      this.ambience.playPruneDissolve(nextH);
      this.animateWarmthTo(nextH, 2200);
      this.showEchoToast({
        tag: 'PERMANENT PRUNE',
        title: `Max Warmth → ${nextH}%`,
        whisper: 'The mirror dissolves into frost-ash. Warmth never climbs back.',
      });
    }
    this.renderControlsRail();
  }

  private setCinemaTour(enabled: boolean): void {
    this.cinemaTourOn = enabled;
    if (this.cinemaTimer !== null) {
      window.clearTimeout(this.cinemaTimer);
      this.cinemaTimer = null;
    }
    if (this.cinemaCueTimer !== null) {
      window.clearTimeout(this.cinemaCueTimer);
      this.cinemaCueTimer = null;
    }
    if (!enabled) {
      this.cinemaBarEl.classList.add('is-hidden');
      this.cinemaBarEl.innerHTML = '';
      this.toggleHud(false);
      return;
    }
    this.cinemaChapterIdx = 0;
    this.toggleHud(true);
    this.runCinemaChapter(0);
  }

  private runCinemaChapter(idx: number): void {
    if (!this.cinemaTourOn) return;
    const ch = CINEMA_TOUR_CHAPTERS[idx % CINEMA_TOUR_CHAPTERS.length];
    this.cinemaChapterIdx = idx % CINEMA_TOUR_CHAPTERS.length;
    this.stageId = ch.stageId;
    this.variant = ch.variant;
    if (ch.filter) this.filterId = ch.filter;
    this.filterIntensity = ch.intensity ?? 0.88;
    this.humanityPct = ch.warmthPct ?? 90;
    this.atmosphereFx = ch.atmosphereFx ?? 'none';
    this.lightMood = ch.lightMood ?? 'default';
    this.prismFold = ch.prismFold ?? 0;
    this.chromaDriftOn = Boolean(ch.chromaDrift);
    this.hueShiftDeg = 0;
    this.dreamWarpOn = Boolean(ch.dreamWarp);
    this.cosmicSpectral = ch.cosmicSpectral ?? 'default';
    if (ch.overseerPhase) this.overseerPhase = ch.overseerPhase;
    if (ch.leftFilter) {
      this.splitCompareOn = true;
      this.splitLeftFilter = ch.leftFilter;
      this.splitX = ch.blendMix ?? 0.5;
      this.blendModeOn = true;
    } else {
      this.splitCompareOn = false;
      this.blendModeOn = false;
    }
    this.autoGlideOn = true;
    this.activateCurrentStage(false);
    this.ambience.setFilter(this.filterId);

    this.cinemaBarEl.classList.remove('is-hidden');
    this.cinemaBarEl.innerHTML = `
      <div class="vs-cinema-meta">
        <span class="vs-cinema-tag">${ch.tag}</span>
        <strong class="vs-cinema-title">${ch.title}</strong>
        <span class="vs-cinema-sub">${ch.subtitle}</span>
      </div>
      <div class="vs-cinema-actions">
        <button class="vs-dock-btn" data-ct="next" type="button">NEXT ›</button>
        <button class="vs-dock-btn is-active" data-ct="exit" type="button">EXIT TOUR (ESC)</button>
      </div>
    `;
    this.cinemaBarEl.querySelector('[data-ct="next"]')?.addEventListener('click', () => {
      if (this.cinemaTimer !== null) window.clearTimeout(this.cinemaTimer);
      if (this.cinemaCueTimer !== null) window.clearTimeout(this.cinemaCueTimer);
      this.runCinemaChapter(this.cinemaChapterIdx + 1);
    });
    this.cinemaBarEl.querySelector('[data-ct="exit"]')?.addEventListener('click', () => {
      this.setCinemaTour(false);
    });

    if (ch.triggerFlareAtMs) {
      this.cinemaCueTimer = window.setTimeout(() => {
        if (this.cinemaTourOn) this.triggerRelativisticFlare();
      }, ch.triggerFlareAtMs);
    } else if (ch.triggerPulseAtMs) {
      this.cinemaCueTimer = window.setTimeout(() => {
        if (this.cinemaTourOn) this.triggerMemoryPulse(false);
      }, ch.triggerPulseAtMs);
    }

    this.cinemaTimer = window.setTimeout(() => {
      this.runCinemaChapter(this.cinemaChapterIdx + 1);
    }, ch.durationMs);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.closeModal();
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (this.modalKind) {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.closeModal();
      }
      return;
    }

    if (this.cinemaTourOn && e.key === 'Escape') {
      e.preventDefault();
      this.setCinemaTour(false);
      return;
    }

    if (e.key === '[') {
      e.preventDefault();
      this.stepVariant(-1);
    } else if (e.key === ']') {
      e.preventDefault();
      this.stepVariant(1);
    } else if (e.key.toLowerCase() === 'p') {
      e.preventDefault();
      this.togglePick();
    } else if (e.key.toLowerCase() === 'v') {
      e.preventDefault();
      this.openModal('board');
    } else if (e.key.toLowerCase() === 'n') {
      e.preventDefault();
      this.openModal('note');
    } else if (e.key.toLowerCase() === 'h') {
      e.preventDefault();
      this.toggleHud(!this.hudHidden);
    } else if (e.key.toLowerCase() === 'c') {
      e.preventDefault();
      this.toggleAutoGlide();
    } else if (e.key.toLowerCase() === 't') {
      e.preventDefault();
      this.setFilterTour(!this.filterTourOn);
    } else if (e.key.toLowerCase() === 'x') {
      e.preventDefault();
      this.toggleSplitCompare();
    } else if (e.key.toLowerCase() === 'q') {
      e.preventDefault();
      if (e.shiftKey && this.quadMatrixOn) {
        this.quadSetIdx = (this.quadSetIdx + 1) % QUAD_MATRIX_SETS.length;
        this.walkEngine?.setQuadMatrix(true, this.resolveQuadFilters());
        this.updateQuadOverlayUi(true);
        this.syncBrowserUrl();
      } else {
        this.toggleQuadMatrix();
      }
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      this.triggerMemoryPulse(false);
    } else if (e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.runPruneRitual();
    } else if (e.key.toLowerCase() === 'i') {
      const spec = findStage(this.stageId);
      if (spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0')) {
        e.preventDefault();
        const idx = DREAM_LIGHT_MOODS.findIndex((m) => m.id === this.lightMood);
        const next = DREAM_LIGHT_MOODS[(idx + 1) % DREAM_LIGHT_MOODS.length];
        this.lightMood = next.id;
        this.walkEngine?.setLightMood(this.lightMood);
        this.renderControlsRail();
        this.syncBrowserUrl();
      }
    } else if (e.key.toLowerCase() === 'g') {
      const spec = findStage(this.stageId);
      if (spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0')) {
        e.preventDefault();
        this.prismFold = ((this.prismFold + 1) % 16) as DreamPrismFoldMode;
        this.walkEngine?.setPrismFold(this.prismFold);
        this.renderControlsRail();
        this.syncBrowserUrl();
      }
    } else if (e.key.toLowerCase() === 'l') {
      const spec = findStage(this.stageId);
      if (spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0')) {
        e.preventDefault();
        const order: DreamCameraRigMode[] = ['eye', 'levitate', 'aerial'];
        this.camRigMode = order[(order.indexOf(this.camRigMode) + 1) % order.length];
        this.walkEngine?.setCameraRigMode(this.camRigMode);
        this.renderControlsRail();
        this.syncBrowserUrl();
      }
    } else if (e.key.toLowerCase() === 'o') {
      const spec = findStage(this.stageId);
      if (spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0')) {
        e.preventDefault();
        this.loupeOn = !this.loupeOn;
        if (this.loupeOn) this.splitCompareOn = false;
        this.walkEngine?.setSplitCompare(this.splitCompareOn ? this.splitX : 0, false);
        this.walkEngine?.setLoupeMode(this.loupeOn);
        this.updateSplitHandleUi(true);
        this.renderControlsRail();
        this.syncBrowserUrl();
      }
    } else if (e.key.toLowerCase() === 'z') {
      e.preventDefault();
      this.timeScale = this.timeScale === 0 ? 1.0 : 0.0;
      this.walkEngine?.setTimeScale(this.timeScale);
      this.cosmic?.setTimeScale(this.timeScale);
      this.renderControlsRail();
      this.syncBrowserUrl();
    } else if (e.key.toLowerCase() === 'u') {
      const spec = findStage(this.stageId);
      if (spec.supportsWalk && !(this.stageId === 'dream_hub' && this.variant === '0')) {
        e.preventDefault();
        this.chromaDriftOn = !this.chromaDriftOn;
        this.walkEngine?.setChromaDrift(this.chromaDriftOn);
        this.renderControlsRail();
        this.syncBrowserUrl();
      }
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      this.remixTrippyScene();
    } else if (e.key.toLowerCase() === 'y') {
      e.preventDefault();
      this.saveCurrentCustomRecipe();
    } else if (e.key.toLowerCase() === 'e') {
      e.preventDefault();
      this.setCinemaTour(!this.cinemaTourOn);
    } else if (e.key.toLowerCase() === 'f' && !e.shiftKey) {
      e.preventDefault();
      this.triggerRelativisticFlare();
    } else if (e.key.toLowerCase() === 'b') {
      e.preventDefault();
      this.dreamWarpOn = !this.dreamWarpOn;
      this.walkEngine?.setDreamWarp(this.dreamWarpOn);
      this.renderControlsRail();
    } else if (/^[0-9\-=]$/.test(e.key)) {
      if (this.selectFilterByHotkey(e.key)) e.preventDefault();
    }
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('pointermove', this.onSplitMoveBound);
    window.removeEventListener('pointerup', this.onSplitUpBound);
    window.removeEventListener('pointercancel', this.onSplitUpBound);
    if (this.echoTimer !== null) window.clearTimeout(this.echoTimer);
    this.cancelWarmthAnim();
    if (this.phaseTourTimer !== null) window.clearInterval(this.phaseTourTimer);
    if (this.filterTourTimer !== null) window.clearInterval(this.filterTourTimer);
    if (this.cinemaTimer !== null) window.clearTimeout(this.cinemaTimer);
    if (this.cinemaCueTimer !== null) window.clearTimeout(this.cinemaCueTimer);
    if (this.linkCopiedTimer !== null) window.clearTimeout(this.linkCopiedTimer);
    this.optics?.dispose();
    this.dreamCanvas?.dispose();
    this.dreamCloud?.dispose();
    this.wakeup2D?.setActive(false);
    this.cosmic?.dispose();
    this.walkEngine?.dispose();
    this.dreamGameplay.dispose();
    this.feedbackDrawer.dispose();
    this.guidedTour.dispose();
    this.variantsModal.dispose();
    this.transitionLab.dispose();
    this.dialogueLab.dispose();
    this.skyGameplay.dispose();
    this.hybridMixer.dispose();
    this.shiftArcModal.dispose();
    this.dreamSequences.dispose();
    this.audioLab.dispose();
    this.variantDuel.dispose();
    this.cryoDrift.dispose();
    this.quickFinder.dispose();
    this.overlayFx.dispose();
    this.ambience.dispose();
    const w = window as unknown as Record<string, unknown>;
    delete w.__i1419VisualStudio;
    this.root.remove();
  }
}

export function mountVisualStudio(container: HTMLElement): VisualStudioApp {
  return new VisualStudioApp(container);
}

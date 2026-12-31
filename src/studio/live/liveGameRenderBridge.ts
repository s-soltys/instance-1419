import '../minigames/views/minigameLayouts.css';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { OpticsScene } from '../../engine/OpticsScene';
import type { MinigameHostView } from '../../ui/views/MinigameHostView';
import type { WakeupBriefingCanvas } from '../../ui/views/WakeupBriefingCanvas';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import { StudioTransitionLab, type StudioTransitionId } from '../visual/StudioTransitionLab';
import {
  CosmicStageRenderer,
  type CosmicSubjectKind,
} from '../visual/renderers/CosmicStageRenderer';
import { DreamWalkEngine } from '../visual/renderers/DreamWalkEngine';
import { OverlayEffectsCanvas, type OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import { Minigame2DConceptCanvas } from '../minigames/views/Minigame2DConceptCanvas';
import { Minigame3DConceptStage } from '../minigames/views/Minigame3DConceptStage';
import { MinigameLayoutShell } from '../minigames/views/MinigameLayoutShell';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import type { LiveSectionContext, LiveSectionId } from './liveGameDetector';
import { LiveSceneMotion } from './LiveSceneMotion';
import type { LiveTuneConfig } from './liveGameLooks';
import { OverseerProposalRenderer } from './OverseerProposalRenderer';
import { SiblingCommsProposalRenderer } from './SiblingCommsProposalRenderer';
import {
  proposalHides2dCanvas,
  proposalUsesScreenBlend,
  type OverseerProposalId,
} from './overseerProposals';

/**
 * Safely mounts and pauses live WebGL2/2D visual preview layers directly inside the playable
 * Instance-1419 game DOM without interfering with game logic, Ink dialogue, or release builds.
 */
export class LiveGameRenderBridge {
  private cosmicHost: HTMLDivElement | null = null;
  private cosmic: CosmicStageRenderer | null = null;
  private proposalHost: HTMLDivElement | null = null;
  private proposals: OverseerProposalRenderer | null = null;
  private overlayHost: HTMLDivElement | null = null;
  private overlay: OverlayEffectsCanvas | null = null;
  private siblingHost: HTMLDivElement | null = null;
  private siblingRenderer: SiblingCommsProposalRenderer | null = null;
  private walkHost: HTMLDivElement | null = null;
  private walk: DreamWalkEngine | null = null;
  private mgShell: MinigameLayoutShell | null = null;
  private mg3dHost: HTMLDivElement | null = null;
  private mg3d: Minigame3DConceptStage | null = null;
  private mg2dHost: HTMLDivElement | null = null;
  private mg2d: Minigame2DConceptCanvas | null = null;
  private mgConceptPaused = false;
  private transitions: StudioTransitionLab | null = null;
  private lastBiome: DreamBiomeId | null = null;
  private lastCosmicMount: Element | null = null;
  private apertureTransitionActive = false;

  private readonly motion: LiveSceneMotion;

  constructor(
    private readonly appRoot: HTMLElement,
    dream: DreamCanvas,
    private readonly optics?: OpticsScene,
    private readonly minigameHost?: MinigameHostView,
    private readonly wakeupCanvas?: WakeupBriefingCanvas,
  ) {
    this.motion = new LiveSceneMotion(appRoot, dream);
  }

  private applyApertureZoom(scale: number): void {
    const opticsLayer = this.appRoot.querySelector<HTMLElement>('#optics-layer');
    if (!opticsLayer) return;
    if (scale > 1.001) {
      opticsLayer.style.transformOrigin = '50% 50%';
      opticsLayer.style.transform = `scale(${scale.toFixed(4)})`;
    } else {
      opticsLayer.style.transform = '';
      opticsLayer.style.transformOrigin = '';
    }
  }

  sync(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    this.syncTitleLiveControls(ctx, cfg);
    this.syncOverseerProposals(ctx, cfg);
    this.syncSiblingProposals(ctx, cfg);
    this.syncCosmic(ctx, cfg);
    this.syncOverlay(ctx, cfg);
    this.syncMinigame(ctx, cfg);
    this.syncDreamWalk(ctx, cfg);
    this.motion.sync(ctx.id, cfg, this.cosmic, this.cosmicHost);
    if (cfg.imageGrade !== 'original') {
      this.appRoot.dataset.ltImageGrade = cfg.imageGrade;
      this.appRoot.style.setProperty('--lt-grade-strength', String(cfg.gradeStrength / 100));
    } else {
      delete this.appRoot.dataset.ltImageGrade;
      this.appRoot.style.removeProperty('--lt-grade-strength');
    }
  }

  private syncTitleLiveControls(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    if (ctx.id !== 'title') {
      delete this.appRoot.dataset.ltTitleStyle;
      return;
    }

    this.optics?.updateTitleHorizonOptions({
      scale: cfg.titleHorizonScale,
      offsetYawDeg: cfg.titleHorizonOffset,
      zeissTint: cfg.cosmicZeissTint / 100,
      speed: cfg.cosmicSpeed,
    });

    this.appRoot.dataset.ltTitleStyle = cfg.titleStyle;
  }

  private ensureProposals(bootScreen: Element): OverseerProposalRenderer {
    if (!this.proposalHost) {
      this.proposalHost = document.createElement('div');
      this.proposalHost.className = 'lt-proposal-host';
    }
    if (this.proposalHost.parentElement !== bootScreen) {
      const mount = bootScreen.querySelector('#wakeup-canvas-mount');
      if (mount && mount.nextSibling) bootScreen.insertBefore(this.proposalHost, mount.nextSibling);
      else bootScreen.appendChild(this.proposalHost);
    }
    if (!this.proposals) {
      this.proposals = new OverseerProposalRenderer(
        this.proposalHost,
        (scale) => this.applyApertureZoom(scale),
      );
    }
    return this.proposals;
  }

  private setWakeupCanvasOpacity(hide: boolean): void {
    const mount = this.appRoot.querySelector<HTMLElement>('#wakeup-canvas-mount');
    if (mount) mount.style.opacity = hide ? '0' : '';
  }

  private syncOverseerProposals(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    if (this.apertureTransitionActive) return;
    const bootScreen = this.appRoot.querySelector('#boot-screen');
    const isOverseer = ctx.id === 'overseer_briefing';
    const propId: OverseerProposalId = isOverseer ? cfg.overseerProposal : 'original';

    if (!isOverseer || propId === 'original' || !bootScreen) {
      this.proposals?.setProposal('original');
      this.applyApertureZoom(1);
      if (this.proposalHost) {
        this.proposalHost.style.display = 'none';
        this.proposalHost.classList.remove('is-screen-blend', 'is-transition-top');
      }
      this.setWakeupCanvasOpacity(false);
      // Still keep aperture clean of black hole during Phase 5 original review
      if (isOverseer && ctx.briefingPhase === 'anim_aperture') {
        this.appRoot.querySelector('#optics-layer')?.classList.remove('hidden');
        this.optics?.setAmbientDrift(true);
        this.optics?.setTitleHorizonActive?.(false);
        this.optics?.setActive(true);
      }
      return;
    }

    const renderer = this.ensureProposals(bootScreen);
    const isAperture =
      propId === 'aperture_electronic_sweep' ||
      propId === 'aperture_sweep_magnifier' ||
      propId === 'aperture_sweep_luminous';
    const hides2d = proposalHides2dCanvas(propId);
    const screenBlend = proposalUsesScreenBlend(propId);

    this.setWakeupCanvasOpacity(hides2d);
    if (this.proposalHost) {
      this.proposalHost.style.display = 'block';
      this.proposalHost.style.opacity = String(cfg.cosmicOpacity / 100);
      this.proposalHost.classList.toggle('is-screen-blend', screenBlend);
      this.proposalHost.classList.remove('is-transition-top');
    }

    if (isAperture) {
      // Reveal pure drifting starfield behind the calm electronic sweep lens — zero black hole behind the aperture!
      this.appRoot.querySelector('#optics-layer')?.classList.remove('hidden');
      this.optics?.setAmbientDrift(true);
      this.optics?.setTitleHorizonActive?.(false);
      this.optics?.setActive(true);
    } else {
      this.applyApertureZoom(1);
    }

    renderer.setTimeScale(cfg.cosmicSpeed);
    renderer.setProposal(propId);
  }

  previewApertureToTitle(proposalId: OverseerProposalId, onArriveTitle: () => void): void {
    const bootScreen = this.appRoot.querySelector('#boot-screen');
    if (!bootScreen) {
      this.applyApertureZoom(1);
      onArriveTitle();
      return;
    }
    const activeProposal: OverseerProposalId =
      proposalId === 'aperture_sweep_magnifier' || proposalId === 'aperture_sweep_luminous'
        ? proposalId
        : 'aperture_electronic_sweep';
    const ribbon = this.appRoot.querySelector<HTMLElement>('#prologue-convo-ribbon');
    ribbon?.classList.add('is-dissolving');
    this.setWakeupCanvasOpacity(true);
    this.appRoot.querySelector('#optics-layer')?.classList.remove('hidden');
    this.optics?.setAmbientDrift(true);
    this.optics?.setTitleHorizonActive?.(false);
    this.optics?.setActive(true);

    const renderer = this.ensureProposals(bootScreen);
    if (this.proposalHost) {
      this.proposalHost.style.display = 'block';
      this.proposalHost.style.opacity = '1';
      this.proposalHost.classList.remove('is-screen-blend');
      this.proposalHost.classList.add('is-transition-top');
    }

    this.apertureTransitionActive = true;
    renderer.setProposal(activeProposal);
    renderer.playApertureTransition(() => {
      this.apertureTransitionActive = false;
      this.applyApertureZoom(1);
      this.proposals?.setProposal('original');
      if (this.proposalHost) {
        this.proposalHost.style.display = 'none';
        this.proposalHost.classList.remove('is-transition-top');
      }
      this.setWakeupCanvasOpacity(false);
      ribbon?.classList.remove('is-dissolving');
      onArriveTitle();
    });
  }

  private ensureCosmic(targetMount: Element): CosmicStageRenderer {
    if (!this.cosmicHost) {
      this.cosmicHost = document.createElement('div');
      this.cosmicHost.className = 'lt-live-cosmic-host';
    }
    if (this.lastCosmicMount !== targetMount) {
      targetMount.prepend(this.cosmicHost);
      this.lastCosmicMount = targetMount;
      this.cosmic?.resize(true);
    }
    if (!this.cosmic) {
      this.cosmic = new CosmicStageRenderer(this.cosmicHost);
    }
    return this.cosmic;
  }

  private syncCosmic(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    let subject: 'original' | CosmicSubjectKind = 'original';
    let mountEl: Element | null = null;

    if (ctx.id === 'hibernation') {
      subject = cfg.cryoSubject;
      mountEl = this.appRoot.querySelector('.hibernation-interlude');
    }

    if (subject === 'original' || !mountEl) {
      this.cosmic?.setActive(false);
      if (this.cosmicHost) this.cosmicHost.style.display = 'none';
      return;
    }
    const c = this.ensureCosmic(mountEl);
    if (this.cosmicHost) {
      this.cosmicHost.style.display = 'block';
      this.cosmicHost.style.opacity = String(cfg.cosmicOpacity / 100);
    }
    c.configure({
      subject,
      mode: 'hibernation',
      transparentBg: true,
      frameAlignment: 'center',
      zeissTint: 0.85,
    }, false);
    c.setSpectralMode('default');
    c.setTimeScale(cfg.cosmicSpeed);
    c.setActive(true);
  }

  private syncSiblingProposals(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const opticsLayer = this.appRoot.querySelector<HTMLElement>('#optics-layer');
    const isSibling = ctx.id === 'sibling_comms';
    const propId = isSibling ? cfg.siblingOverlay : 'none';
    if (!isSibling || propId === 'none' || !opticsLayer) {
      this.siblingRenderer?.setProposal('none');
      if (this.siblingHost) this.siblingHost.style.display = 'none';
      return;
    }
    if (!this.siblingHost) {
      this.siblingHost = document.createElement('div');
      this.siblingHost.className = 'lt-sibling-host';
    }
    if (this.siblingHost.parentElement !== opticsLayer) {
      opticsLayer.appendChild(this.siblingHost);
    }
    if (!this.siblingRenderer) {
      this.siblingRenderer = new SiblingCommsProposalRenderer(this.siblingHost, this.appRoot);
    }
    this.siblingHost.style.display = 'block';
    this.siblingRenderer.setWarmth(ctx.warmthPct);
    this.siblingRenderer.setSpeed(cfg.cosmicSpeed);
    this.siblingRenderer.setOpacity(cfg.overlayOpacity / 100);
    this.siblingRenderer.setProposal(propId);
  }

  private syncOverlay(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const kindMap: Partial<Record<LiveSectionId, OverlayEffectKind>> = {
      intake: cfg.dreamPortraitOverlay,
      overseer_audit: cfg.overseerOverlay,
      sky_optics: cfg.skyOverlay,
      dream_dialogue: cfg.dreamPortraitOverlay,
      hibernation: cfg.cryoOverlay,
    };
    const kind = kindMap[ctx.id] ?? 'none';
    if (kind === 'none') {
      this.overlay?.setKind('none');
      if (this.overlayHost) this.overlayHost.style.display = 'none';
      return;
    }
    if (!this.overlayHost) {
      this.overlayHost = document.createElement('div');
      this.overlayHost.className = 'lt-live-overlay-host';
      document.body.appendChild(this.overlayHost);
      this.overlay = new OverlayEffectsCanvas(this.overlayHost, false);
    }
    this.overlayHost.style.display = 'block';
    this.overlayHost.style.opacity = String(cfg.overlayOpacity / 100);
    this.overlayHost.dataset.section = ctx.id;
    this.overlay!.setWarmth(ctx.warmthPct);
    this.overlay!.setKind(kind);
  }

  private hideMinigameConcepts(): void {
    this.mg3d?.setActive(false);
    if (this.mg3dHost) this.mg3dHost.style.display = 'none';
    this.mg2d?.setActive(false);
    if (this.mg2dHost) this.mg2dHost.style.display = 'none';
    if (this.mgConceptPaused) {
      this.mgConceptPaused = false;
      this.minigameHost?.setPaused(false);
    }
  }

  private syncMinigame(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const mgLayer = this.appRoot.querySelector<HTMLElement>('#minigame-layer');
    if (!mgLayer || ctx.id !== 'minigame' || !ctx.activeMinigameId) {
      this.hideMinigameConcepts();
      this.clearMinigameShell();
      return;
    }

    const id = ctx.activeMinigameId;
    const entry = findMinigameViewEntry(id);
    const activeMg = this.minigameHost?.getActiveMinigame();
    if (cfg.minigameView === 'hybrid' && entry.hybrid) {
      this.hideMinigameConcepts();
      activeMg?.setVisualMode?.('3d_hybrid');
      if (cfg.minigameShell === 'fullbleed') {
        this.clearMinigameShell();
        return;
      }
      if (!this.mgShell) this.mgShell = new MinigameLayoutShell(mgLayer);
      mgLayer.style.setProperty('--lt-shell-opacity', String(cfg.minigameShellOpacity / 100));
      const diag = activeMg?.getSolvabilityHarness?.().getDiagnostics();
      this.mgShell.updateTelemetry({
        code: entry.code,
        title: entry.title,
        group: entry.group,
        warmth: ctx.warmthPct,
        stageIndex: diag?.stage ?? 1,
        stageCount: diag?.stageCount ?? 3,
        stageProgress: diag?.stageProgress ?? 0,
      });
      this.mgShell.setShell(cfg.minigameShell);
      return;
    }

    activeMg?.setVisualMode?.('classic');

    if (cfg.minigameView === 'b' || cfg.minigameView === 'c') {
      this.clearMinigameShell();
      this.mg2d?.setActive(false);
      if (this.mg2dHost) this.mg2dHost.style.display = 'none';
      if (!this.mgConceptPaused) {
        this.mgConceptPaused = true;
        this.minigameHost?.setPaused(true);
      }
      if (!this.mg3dHost) {
        this.mg3dHost = document.createElement('div');
        this.mg3dHost.className = 'lt-mg-concept-host';
        mgLayer.appendChild(this.mg3dHost);
      }
      this.mg3dHost.style.display = 'block';
      if (!this.mg3d) {
        this.mg3d = new Minigame3DConceptStage(this.mg3dHost);
      }
      if (this.mg3d.getActiveKey() !== `${id}:${cfg.minigameView}`) {
        this.mg3d.loadConcept(id, cfg.minigameView);
      }
      this.mg3d.setParams(0.42, 0.54, ctx.warmthPct / 100);
      this.mg3d.setOpticalGrade(cfg.minigameGrade);
      this.mg3d.setAutoOrbit(false);
      this.mg3d.setActive(true);
      this.mg3d.resize();
      return;
    }

    if (cfg.minigameView === 'd') {
      this.clearMinigameShell();
      this.mg3d?.setActive(false);
      if (this.mg3dHost) this.mg3dHost.style.display = 'none';
      if (!this.mgConceptPaused) {
        this.mgConceptPaused = true;
        this.minigameHost?.setPaused(true);
      }
      if (!this.mg2dHost) {
        this.mg2dHost = document.createElement('div');
        this.mg2dHost.className = 'lt-mg-concept-2d-host';
        mgLayer.appendChild(this.mg2dHost);
      }
      this.mg2dHost.style.display = 'block';
      if (!this.mg2d) {
        this.mg2d = new Minigame2DConceptCanvas(this.mg2dHost);
      }
      this.mg2d.setInstrument(id);
      this.mg2d.setParams(0.42, 0.54, ctx.warmthPct / 100);
      this.mg2d.setActive(true);
      return;
    }

    this.hideMinigameConcepts();
    if (cfg.minigameShell === 'fullbleed') {
      this.clearMinigameShell();
      return;
    }
    if (!this.mgShell) this.mgShell = new MinigameLayoutShell(mgLayer);
    mgLayer.style.setProperty('--lt-shell-opacity', String(cfg.minigameShellOpacity / 100));
    this.mgShell.updateTelemetry({
      code: entry.code,
      title: entry.title,
      group: entry.group,
      warmth: ctx.warmthPct,
    });
    this.mgShell.setShell(cfg.minigameShell);
  }

  private clearMinigameShell(): void {
    const mgLayer = this.appRoot.querySelector<HTMLElement>('#minigame-layer');
    mgLayer?.style.removeProperty('--lt-shell-opacity');
    if (!this.mgShell) return;
    this.mgShell.setShell('fullbleed');
    mgLayer?.removeAttribute('data-layout-shell');
    this.mgShell.dispose();
    this.mgShell = null;
  }

  private syncDreamWalk(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const dreamLayer = this.appRoot.querySelector<HTMLElement>('#dream-layer');
    if (ctx.id !== 'dream_hub' || cfg.dreamBiome === 'original_2d' || !dreamLayer) {
      this.appRoot.removeAttribute('data-lt-dream-3d');
      this.walk?.setActive(false);
      if (this.walkHost) this.walkHost.style.display = 'none';
      return;
    }
    this.appRoot.setAttribute('data-lt-dream-3d', '1');
    if (!this.walkHost) {
      this.walkHost = document.createElement('div');
      this.walkHost.className = 'lt-live-walk-host';
      dreamLayer.prepend(this.walkHost);
      this.walk = new DreamWalkEngine(this.walkHost);
    }
    this.walkHost.style.display = 'block';
    if (this.lastBiome !== cfg.dreamBiome) {
      this.lastBiome = cfg.dreamBiome;
      this.walk!.loadScene('open_hub', cfg.dreamBiome, false);
    }
    this.walk!.setFilter(cfg.dreamFilter);
    this.walk!.setIntensity(cfg.dreamFilterIntensity / 100);
    this.walk!.setSplitCompare(cfg.dreamSplitCompare ? 0.5 : 0);
    this.walk!.setAtmosphereFx(cfg.dreamAtmosphere);
    this.walk!.setPrismFold(cfg.dreamLens);
    this.walk!.setAutoGlide(cfg.dreamAutoGlide);
    this.walk!.setTimeScale(cfg.dreamSpeed);
    this.walk!.setWarmth(ctx.warmthPct);
    this.walk!.setActive(true);
  }

  playTransition(id: StudioTransitionId): void {
    if (!this.transitions) {
      this.transitions = new StudioTransitionLab(document.body, {
        switchStage: () => {},
      });
    }
    this.transitions.play(id);
  }

  replayAnimation(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    if (ctx.id === 'overseer_briefing' && ctx.briefingPhase === 'anim_epochs') {
      if (cfg.overseerProposal === 'original') this.wakeupCanvas?.replayCurrentPhase();
      else this.proposals?.replayEpochs();
      return;
    }
    if (ctx.id === 'overseer_briefing' && ctx.briefingPhase === 'anim_shell' && cfg.overseerProposal !== 'original') {
      this.proposals?.replaySurvey();
      return;
    }
    if (ctx.id === 'hibernation' && cfg.cryoTransition !== 'original') {
      this.playTransition(cfg.cryoTransition);
      return;
    }
    this.motion.sync(ctx.id, cfg, this.cosmic, this.cosmicHost, true);
  }

  dispose(): void {
    delete this.appRoot.dataset.ltImageGrade;
    delete this.appRoot.dataset.ltTitleStyle;
    this.appRoot.removeAttribute('data-lt-dream-3d');
    this.appRoot.style.removeProperty('--lt-grade-strength');
    this.applyApertureZoom(1);
    this.setWakeupCanvasOpacity(false);
    this.motion.dispose();
    this.transitions?.dispose();
    this.proposals?.dispose();
    this.siblingRenderer?.dispose();
    this.cosmic?.dispose();
    this.overlay?.dispose();
    this.walk?.dispose();
    this.minigameHost?.getActiveMinigame()?.setVisualMode?.('classic');
    this.hideMinigameConcepts();
    this.mg3d?.dispose();
    this.mg2d?.dispose();
    this.mg3d = null;
    this.mg2d = null;
    this.clearMinigameShell();
    this.mg3dHost?.remove();
    this.mg2dHost?.remove();
    this.proposalHost?.remove();
    this.siblingHost?.remove();
    this.cosmicHost?.remove();
    this.overlayHost?.remove();
    this.walkHost?.remove();
  }
}

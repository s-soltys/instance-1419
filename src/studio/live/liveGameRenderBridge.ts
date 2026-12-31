import '../minigames/views/minigameLayouts.css';
import type { DreamCanvas } from '../../engine/DreamCanvas';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { OverseerPhaseId } from '../visual/types';
import { StudioTransitionLab, type StudioTransitionId } from '../visual/StudioTransitionLab';
import { CosmicStageRenderer, type CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import { DreamWalkEngine } from '../visual/renderers/DreamWalkEngine';
import { OverlayEffectsCanvas, type OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import { MinigameLayoutShell } from '../minigames/views/MinigameLayoutShell';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import type { LiveSectionContext, LiveSectionId } from './liveGameDetector';

import { LiveSceneMotion } from './LiveSceneMotion';
import type { LiveTuneConfig } from './liveGameLooks';

/**
 * Safely mounts and pauses live WebGL2/2D visual preview layers directly inside the playable
 * Instance-1419 game DOM without interfering with game logic, Ink dialogue, or release builds.
 */
export class LiveGameRenderBridge {
  private cosmicHost: HTMLDivElement | null = null;
  private cosmic: CosmicStageRenderer | null = null;
  private overlayHost: HTMLDivElement | null = null;
  private overlay: OverlayEffectsCanvas | null = null;
  private walkHost: HTMLDivElement | null = null;
  private walk: DreamWalkEngine | null = null;
  private mgShell: MinigameLayoutShell | null = null;
  private transitions: StudioTransitionLab | null = null;
  private lastBiome: DreamBiomeId | null = null;
  private lastCosmicMount: Element | null = null;
  private lastOverseerPhaseKey = '';

  private readonly motion: LiveSceneMotion;

  constructor(private readonly appRoot: HTMLElement, dream: DreamCanvas) {
    this.motion = new LiveSceneMotion(appRoot, dream);
  }

  sync(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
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

  private setWakeupCanvasOpacity(hide: boolean): void {
    const mount = this.appRoot.querySelector<HTMLElement>('#wakeup-canvas-mount');
    if (mount) mount.style.opacity = hide ? '0' : '';
  }

  private syncCosmic(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    let subject: 'original' | CosmicSubjectKind = 'original';
    let mountEl: Element | null = null;
    let overseerPhase3d: OverseerPhaseId | undefined;

    if (ctx.id === 'title') {
      subject = cfg.titleSubject;
      mountEl = this.appRoot.querySelector('#boot-screen');
    } else if (ctx.id === 'hibernation') {
      subject = cfg.cryoSubject;
      mountEl = this.appRoot.querySelector('.hibernation-interlude');
    } else if (ctx.id === 'overseer_briefing' && cfg.overseerPhase3d !== 'original') {
      subject = 'first_signal';
      overseerPhase3d = cfg.overseerPhase3d;
      mountEl = this.appRoot.querySelector('#boot-screen');
    }

    this.setWakeupCanvasOpacity(overseerPhase3d !== undefined);

    if (subject === 'original' || !mountEl) {
      this.lastOverseerPhaseKey = '';
      this.cosmic?.setActive(false);
      if (this.cosmicHost) this.cosmicHost.style.display = 'none';
      return;
    }
    const c = this.ensureCosmic(mountEl);
    if (this.cosmicHost) {
      this.cosmicHost.style.display = 'block';
      this.cosmicHost.style.opacity = String(cfg.cosmicOpacity / 100);
    }
    const isOverseer = overseerPhase3d !== undefined;
    const replayBloom = isOverseer && overseerPhase3d === 'point_bloom' && this.lastOverseerPhaseKey !== overseerPhase3d;
    this.lastOverseerPhaseKey = isOverseer && overseerPhase3d ? overseerPhase3d : '';

    c.configure({
      subject,
      mode: isOverseer ? 'wake' : ctx.id === 'hibernation' ? 'hibernation' : 'title',
      transparentBg: true,
      phase: overseerPhase3d,
      frameAlignment: isOverseer || ctx.id === 'hibernation' ? 'center' : cfg.cosmicAlign,
      zeissTint: ctx.id === 'hibernation' ? 0.85 : cfg.cosmicZeissTint / 100,
    }, replayBloom);
    if (isOverseer && overseerPhase3d !== 'point_bloom') c.resetOpeningAnimation();
    c.setSpectralMode(ctx.id === 'title' ? cfg.titleSpectral : 'default');
    c.setTimeScale(cfg.cosmicSpeed);
    c.setActive(true);
  }

  private syncOverlay(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const kindMap: Partial<Record<LiveSectionId, OverlayEffectKind>> = {
      intake: cfg.dreamPortraitOverlay,
      overseer_briefing: cfg.overseerOverlay,
      overseer_audit: cfg.overseerOverlay,
      sky_optics: cfg.skyOverlay,
      sibling_comms: cfg.siblingOverlay,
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

  private syncMinigame(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const mgLayer = this.appRoot.querySelector<HTMLElement>('#minigame-layer');
    if (!mgLayer) return;
    if (ctx.id !== 'minigame' || cfg.minigameShell === 'fullbleed') {
      this.clearMinigameShell();
      return;
    }
    if (!this.mgShell) this.mgShell = new MinigameLayoutShell(mgLayer);
    mgLayer.style.setProperty('--lt-shell-opacity', String(cfg.minigameShellOpacity / 100));
    const entry = ctx.activeMinigameId ? findMinigameViewEntry(ctx.activeMinigameId) : null;
    this.mgShell.updateTelemetry({
      code: entry?.code ?? 'INST',
      title: entry?.title ?? ctx.label,
      group: entry?.group ?? 'deep_sky_optics',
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
    if (ctx.id === 'hibernation' && cfg.cryoTransition !== 'original') {
      this.playTransition(cfg.cryoTransition);
      return;
    }
    if (ctx.id === 'overseer_briefing' && cfg.overseerPhase3d === 'point_bloom') {
      this.cosmic?.replayColdStartBloom();
      return;
    }
    this.motion.sync(ctx.id, cfg, this.cosmic, this.cosmicHost, true);
  }

  dispose(): void {
    delete this.appRoot.dataset.ltImageGrade;
    this.appRoot.removeAttribute('data-lt-dream-3d');
    this.appRoot.style.removeProperty('--lt-grade-strength');
    this.setWakeupCanvasOpacity(false);
    this.motion.dispose();
    this.transitions?.dispose();
    this.cosmic?.dispose();
    this.overlay?.dispose();
    this.walk?.dispose();
    this.clearMinigameShell();
    this.cosmicHost?.remove();
    this.overlayHost?.remove();
    this.walkHost?.remove();
  }
}

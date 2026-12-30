import '../minigames/views/minigameLayouts.css';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import { CosmicStageRenderer, type CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import { DreamWalkEngine } from '../visual/renderers/DreamWalkEngine';
import { OverlayEffectsCanvas, type OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import { MinigameLayoutShell } from '../minigames/views/MinigameLayoutShell';
import { findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import type { LiveSectionContext, LiveSectionId, RibbonAccentId } from './liveGameDetector';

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
  private lastBiome: DreamBiomeId | null = null;
  private lastCosmicMount: Element | null = null;

  constructor(private readonly appRoot: HTMLElement) {}

  sync(ctx: LiveSectionContext, cfg: LiveTuneConfig, previewDream: boolean): void {
    this.syncCosmic(ctx, cfg);
    this.syncOverlay(ctx, cfg);
    this.syncMinigame(ctx, cfg);
    this.syncDreamWalk(ctx, cfg, previewDream);
    this.syncRibbonAccent(ctx, cfg);
    if (cfg.imageGrade !== 'original') {
      this.appRoot.dataset.ltImageGrade = cfg.imageGrade;
    } else {
      delete this.appRoot.dataset.ltImageGrade;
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
    }
    if (!this.cosmic) {
      this.cosmic = new CosmicStageRenderer(this.cosmicHost);
    }
    return this.cosmic;
  }

  private syncCosmic(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    let subject: 'original' | CosmicSubjectKind = 'original';
    let mountEl: Element | null = null;

    if (ctx.id === 'title') {
      subject = cfg.titleSubject;
      mountEl = this.appRoot.querySelector('#boot-screen');
    } else if (ctx.id === 'hibernation') {
      subject = cfg.cryoSubject;
      mountEl = this.appRoot.querySelector('.hibernation-interlude');
    }

    if (subject === 'original' || !mountEl) {
      this.cosmic?.setActive(false);
      if (this.cosmicHost) this.cosmicHost.style.display = 'none';
      return;
    }
    const c = this.ensureCosmic(mountEl);
    if (this.cosmicHost) this.cosmicHost.style.display = 'block';
    c.configure({
      subject,
      mode: ctx.id === 'hibernation' ? 'hibernation' : 'title',
      transparentBg: true,
      frameAlignment: 'right',
      zeissTint: ctx.id === 'hibernation' ? 0.85 : 0.42,
    });
    c.setSpectralMode(ctx.id === 'title' ? cfg.titleSpectral : 'default');
    c.setActive(true);
  }

  private syncOverlay(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const kindMap: Partial<Record<LiveSectionId, OverlayEffectKind>> = {
      overseer_briefing: cfg.overseerOverlay,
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
    if (!this.mgShell) return;
    this.mgShell.setShell('fullbleed');
    this.appRoot.querySelector('#minigame-layer')?.removeAttribute('data-layout-shell');
    this.mgShell.dispose();
    this.mgShell = null;
  }

  private syncDreamWalk(ctx: LiveSectionContext, cfg: LiveTuneConfig, preview: boolean): void {
    const dreamLayer = this.appRoot.querySelector<HTMLElement>('#dream-layer');
    if (!preview || ctx.id !== 'dream_hub' || cfg.dreamBiome === 'original_2d' || !dreamLayer) {
      this.walk?.setActive(false);
      if (this.walkHost) this.walkHost.style.display = 'none';
      return;
    }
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
    this.walk!.setAtmosphereFx(cfg.dreamAtmosphere);
    this.walk!.setPrismFold(cfg.dreamLens);
    this.walk!.setRobedFiguresVisible(cfg.dreamRobedFigures);
    this.walk!.setWarmth(ctx.warmthPct);
    this.walk!.setActive(true);
  }

  private syncRibbonAccent(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const targets: Partial<Record<LiveSectionId, [string, RibbonAccentId]>> = {
      intake: ['#prologue-convo-ribbon', cfg.overseerRibbon],
      overseer_briefing: ['#prologue-convo-ribbon', cfg.overseerRibbon],
      overseer_audit: ['#overseer-panel', cfg.dreamRibbon],
      sibling_comms: ['#comms-panel', cfg.siblingRibbon],
      dream_dialogue: ['#dream-ribbon', cfg.dreamRibbon],
      ending: ['.ending-card', cfg.endingRibbon],
    };
    this.appRoot.querySelector('[data-lt-ribbon]')?.removeAttribute('data-lt-ribbon');
    const target = targets[ctx.id];
    if (target && target[1] !== 'original') {
      this.appRoot.querySelector(target[0])?.setAttribute('data-lt-ribbon', target[1]);
    }
  }

  dispose(): void {
    delete this.appRoot.dataset.ltImageGrade;
    this.appRoot.querySelector('[data-lt-ribbon]')?.removeAttribute('data-lt-ribbon');
    this.cosmic?.dispose();
    this.overlay?.dispose();
    this.walk?.dispose();
    this.clearMinigameShell();
    this.cosmicHost?.remove();
    this.overlayHost?.remove();
    this.walkHost?.remove();
  }
}

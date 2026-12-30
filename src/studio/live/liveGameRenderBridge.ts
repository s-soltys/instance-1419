import '../minigames/views/minigameLayouts.css';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import { CosmicStageRenderer, type CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import { DreamWalkEngine } from '../visual/renderers/DreamWalkEngine';
import { OverlayEffectsCanvas, type OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId } from '../visual/types';
import { findVisualThemePack, type VisualThemePackId } from '../visual/VisualThemePacks';
import { MinigameLayoutShell } from '../minigames/views/MinigameLayoutShell';
import { MinigameFeelMutatorController, type LiveFeelMutatorId } from '../minigames/views/MinigameFeelMutator';
import { findMinigameViewEntry, type MinigameLayoutShellId } from '../minigames/views/minigameViewCatalog';
import type { LiveSectionContext, LiveSectionId, RibbonAccentId } from './liveGameDetector';

const STORAGE_KEY = 'i1419_live_tune_v1';

export interface LiveTuneConfig {
  presetPackId: 'original' | VisualThemePackId;
  titleSubject: 'original' | CosmicSubjectKind;
  titleSpectral: CosmicSpectralMode;
  overseerSubject: 'original' | CosmicSubjectKind;
  overseerOverlay: OverlayEffectKind;
  overseerRibbon: RibbonAccentId;
  skyOverlay: OverlayEffectKind;
  siblingSubject: 'original' | CosmicSubjectKind;
  siblingOverlay: OverlayEffectKind;
  siblingRibbon: RibbonAccentId;
  minigameShell: MinigameLayoutShellId;
  minigameFeel: LiveFeelMutatorId;
  dreamBiome: 'original_2d' | DreamBiomeId;
  dreamFilter: EerieFilterId;
  dreamAtmosphere: DreamAtmosphereFxId;
  dreamLens: DreamPrismFoldMode;
  dreamRobedFigures: boolean;
  dreamPortraitOverlay: OverlayEffectKind;
  dreamRibbon: RibbonAccentId;
  cryoSubject: 'original' | CosmicSubjectKind;
  cryoOverlay: OverlayEffectKind;
}

export function createOriginalTuneConfig(): LiveTuneConfig {
  return {
    presetPackId: 'original',
    titleSubject: 'original',
    titleSpectral: 'default',
    overseerSubject: 'original',
    overseerOverlay: 'none',
    overseerRibbon: 'original',
    skyOverlay: 'none',
    siblingSubject: 'original',
    siblingOverlay: 'none',
    siblingRibbon: 'original',
    minigameShell: 'fullbleed',
    minigameFeel: 'canonical',
    dreamBiome: 'original_2d',
    dreamFilter: 'oneiric_mikoshi',
    dreamAtmosphere: 'none',
    dreamLens: 0,
    dreamRobedFigures: true,
    dreamPortraitOverlay: 'none',
    dreamRibbon: 'original',
    cryoSubject: 'original',
    cryoOverlay: 'none',
  };
}

export function loadLiveTuneConfig(): LiveTuneConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createOriginalTuneConfig();
    return { ...createOriginalTuneConfig(), ...(JSON.parse(raw) as Partial<LiveTuneConfig>) };
  } catch {
    return createOriginalTuneConfig();
  }
}

export function saveLiveTuneConfig(cfg: LiveTuneConfig): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch { /* ignore */ }
}

const RIBBON_FOR_PACK: Record<VisualThemePackId, RibbonAccentId> = {
  hybrid_0xa: 'original',
  dune_monumental: 'dune',
  three_sun_syzygy: 'mercury',
  dimensional_foil: 'foil',
  solaris_tesseract: 'nacre',
  palomar_nocturne: 'palomar',
  arrival_ink_monolith: 'mercury',
  relativistic_horizon: 'dune',
  veiled_vigil_robed: 'dune',
  hyperion_chrono_jade: 'nacre',
  tesseract_gravity_strings: 'foil',
  bismuth_ophanim_crown: 'mercury',
};

export function configFromVariantPack(packId: 'original' | VisualThemePackId): LiveTuneConfig {
  if (packId === 'original') return createOriginalTuneConfig();
  const p = findVisualThemePack(packId);
  const rib = RIBBON_FOR_PACK[packId] ?? 'original';
  return {
    presetPackId: packId,
    titleSubject: p.cosmicSubject as CosmicSubjectKind,
    titleSpectral: p.spectralMode,
    overseerSubject: p.cosmicSubject as CosmicSubjectKind,
    overseerOverlay: packId === 'veiled_vigil_robed' ? 'overseer_robed_echo' : packId === 'tesseract_gravity_strings' ? 'overseer_tesseract_halo' : 'overseer_zeiss_glass',
    overseerRibbon: rib,
    skyOverlay: p.overlay.startsWith('sky_') ? p.overlay : 'sky_zeiss_brass_ticks',
    siblingSubject: 'first_signal',
    siblingOverlay: packId === 'three_sun_syzygy' || packId === 'dimensional_foil' ? 'sibling_light_cone' : 'sibling_quantum_ribbon',
    siblingRibbon: rib,
    minigameShell: p.minigamePack.shell,
    minigameFeel: packId === 'veiled_vigil_robed' ? 'dream_bleed_s5' : packId === 'three_sun_syzygy' ? 'syzygy_hyper' : 'zeiss_precision',
    dreamBiome: p.dreamBiome as DreamBiomeId,
    dreamFilter: p.dreamFilter as EerieFilterId,
    dreamAtmosphere: p.dreamAtmosphere as DreamAtmosphereFxId,
    dreamLens: p.lens,
    dreamRobedFigures: true,
    dreamPortraitOverlay: packId === 'veiled_vigil_robed' ? 'dream_motes_robed_veil' : packId === 'solaris_tesseract' ? 'dream_motes_prism_veil' : 'dream_motes_whisper',
    dreamRibbon: rib,
    cryoSubject: p.cosmicSubject as CosmicSubjectKind,
    cryoOverlay: 'instrument_cryo_frost',
  };
}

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
  private mgFeel: MinigameFeelMutatorController | null = null;
  private lastBiome: DreamBiomeId | null = null;
  private lastCosmicMount: Element | null = null;

  constructor(private readonly appRoot: HTMLElement) {}

  sync(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    this.syncCosmic(ctx, cfg);
    this.syncOverlay(ctx, cfg);
    this.syncMinigame(ctx, cfg);
    this.syncDreamWalk(ctx, cfg);
    this.syncRibbonAccents(cfg);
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
    let align: 'left' | 'right' | 'center' = 'right';
    let relayMint = 0;

    if (ctx.id === 'title') {
      subject = cfg.titleSubject;
      mountEl = this.appRoot.querySelector('#boot-screen');
      align = 'right';
    } else if (ctx.id === 'overseer_briefing') {
      subject = cfg.overseerSubject;
      mountEl = this.appRoot.querySelector('#boot-screen') ?? this.appRoot.querySelector('#dream-layer');
      align = 'left';
    } else if (ctx.id === 'sibling_comms') {
      subject = cfg.siblingSubject;
      mountEl = this.appRoot.querySelector('#optics-layer');
      align = 'left';
      relayMint = 0.85;
    } else if (ctx.id === 'hibernation') {
      subject = cfg.cryoSubject;
      mountEl = this.appRoot.querySelector('.hibernation-interlude');
      align = 'right';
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
      mode: ctx.id === 'hibernation' ? 'hibernation' : ctx.id === 'sibling_comms' ? 'radio' : ctx.id === 'overseer_briefing' ? 'wake' : 'title',
      transparentBg: true,
      frameAlignment: align,
      zeissTint: ctx.id === 'hibernation' ? 0.85 : 0.42,
      relayMintTint: relayMint,
    });
    c.setSpectralMode(cfg.titleSpectral);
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
      this.overlay = new OverlayEffectsCanvas(this.overlayHost);
    }
    this.overlayHost.style.display = 'block';
    this.overlay!.setWarmth(ctx.warmthPct);
    this.overlay!.setKind(kind);
  }

  private syncMinigame(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const mgLayer = this.appRoot.querySelector<HTMLElement>('#minigame-layer');
    if (!mgLayer) return;
    if (ctx.id !== 'minigame') {
      this.mgShell?.setShell('fullbleed');
      this.mgFeel?.setMode('canonical');
      return;
    }
    if (!this.mgShell) this.mgShell = new MinigameLayoutShell(mgLayer);
    if (!this.mgFeel) this.mgFeel = new MinigameFeelMutatorController(mgLayer, () => {});
    const entry = ctx.activeMinigameId ? findMinigameViewEntry(ctx.activeMinigameId) : null;
    this.mgShell.updateTelemetry({
      code: entry?.code ?? 'INST',
      title: entry?.title ?? ctx.label,
      group: entry?.group ?? 'deep_sky_optics',
      warmth: ctx.warmthPct,
    });
    this.mgShell.setShell(cfg.minigameShell);
    this.mgFeel.setMode(cfg.minigameFeel);
  }

  private syncDreamWalk(ctx: LiveSectionContext, cfg: LiveTuneConfig): void {
    const dreamLayer = this.appRoot.querySelector<HTMLElement>('#dream-layer');
    if (ctx.id !== 'dream_hub' || cfg.dreamBiome === 'original_2d' || !dreamLayer) {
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

  private syncRibbonAccents(cfg: LiveTuneConfig): void {
    const pairs: Array<[string, RibbonAccentId]> = [
      ['#prologue-convo-ribbon', cfg.overseerRibbon],
      ['#overseer-panel', cfg.overseerRibbon],
      ['#comms-panel', cfg.siblingRibbon],
      ['#dream-ribbon', cfg.dreamRibbon],
    ];
    for (const [sel, accent] of pairs) {
      const el = this.appRoot.querySelector<HTMLElement>(sel);
      if (!el) continue;
      if (accent === 'original') el.removeAttribute('data-lt-ribbon');
      else el.dataset.ltRibbon = accent;
    }
  }

  dispose(): void {
    this.cosmic?.dispose();
    this.overlay?.dispose();
    this.walk?.dispose();
    this.mgShell?.dispose();
    this.cosmicHost?.remove();
    this.overlayHost?.remove();
    this.walkHost?.remove();
  }
}

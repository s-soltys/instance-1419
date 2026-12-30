import '../minigames/views/minigameLayouts.css';
import { DreamCanvas } from '../../engine/DreamCanvas';
import { OpticsScene } from '../../engine/OpticsScene';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import { CosmicStageRenderer } from '../visual/renderers/CosmicStageRenderer';
import { DreamWalkEngine } from '../visual/renderers/DreamWalkEngine';
import { OverlayEffectsCanvas } from '../visual/renderers/OverlayEffectsCanvas';
import { StudioTransitionLab } from '../visual/StudioTransitionLab';
import { Minigame2DConceptCanvas } from '../minigames/views/Minigame2DConceptCanvas';
import { Minigame3DConceptStage } from '../minigames/views/Minigame3DConceptStage';
import { MinigameLayoutShell } from '../minigames/views/MinigameLayoutShell';
import { MINIGAME_LAYOUT_SHELLS, findMinigameViewEntry } from '../minigames/views/minigameViewCatalog';
import type { EffectReviewItem } from './effectsCatalog';

export interface StageHostOptions {
  warmthPct: number;
  filterIntensity: number;
  splitCompare: boolean;
  refBiome: DreamBiomeId;
  robedFigures: boolean;
  autoGlide: boolean;
  mgSampleId: string;
}

/**
 * Full-bleed preview stage for the Effects Review Studio (?review=1).
 * Lazily creates each underlying renderer on demand and pauses all inactive ones
 * so WebGL context count stays small and frame rates stay responsive.
 */
export class EffectsStageHost {
  private readonly root: HTMLDivElement;
  private readonly mountOptics: HTMLDivElement;
  private readonly mountCosmic: HTMLDivElement;
  private readonly mountDream2D: HTMLDivElement;
  private readonly mountWalk: HTMLDivElement;
  private readonly mountOverlay: HTMLDivElement;
  private readonly mountMg3D: HTMLDivElement;
  private readonly mountMgShell: HTMLDivElement;
  private readonly mountMg2D: HTMLDivElement;

  private optics: OpticsScene | null = null;
  private cosmic: CosmicStageRenderer | null = null;
  private dream2D: DreamCanvas | null = null;
  private walk: DreamWalkEngine | null = null;
  private overlay: OverlayEffectsCanvas | null = null;
  private mg3D: Minigame3DConceptStage | null = null;
  private mg2D: Minigame2DConceptCanvas | null = null;
  private mgShell: MinigameLayoutShell | null = null;
  private transitions: StudioTransitionLab | null = null;

  private activeItem: EffectReviewItem | null = null;
  private loadedBiome: DreamBiomeId | null = null;
  private loadedMg3DKey = '';
  private opts: StageHostOptions;
  private readonly resizeObserver: ResizeObserver | null;
  private disposed = false;

  constructor(container: HTMLElement, initialOpts: StageHostOptions) {
    this.opts = { ...initialOpts };
    this.root = document.createElement('div');
    this.root.className = 'er-stage-mounts';
    this.root.innerHTML = `
      <div class="er-mount er-mount-optics is-hidden"></div>
      <div class="er-mount er-mount-dream-2d is-hidden"></div>
      <div class="er-mount er-mount-walk is-hidden"></div>
      <div class="er-mount er-mount-cosmic is-hidden"></div>
      <div class="er-mount er-mount-mg-3d is-hidden"></div>
      <div class="er-mount er-mount-mg-shell mgs-stage-frame is-hidden">
        <div class="er-mg-2d-inner"></div>
      </div>
      <div class="er-mount er-mount-overlay-fx is-hidden"></div>
    `;
    container.appendChild(this.root);

    this.mountOptics = this.root.querySelector('.er-mount-optics')!;
    this.mountDream2D = this.root.querySelector('.er-mount-dream-2d')!;
    this.mountWalk = this.root.querySelector('.er-mount-walk')!;
    this.mountCosmic = this.root.querySelector('.er-mount-cosmic')!;
    this.mountMg3D = this.root.querySelector('.er-mount-mg-3d')!;
    this.mountMgShell = this.root.querySelector('.er-mount-mg-shell')!;
    this.mountMg2D = this.root.querySelector('.er-mg-2d-inner')!;
    this.mountOverlay = this.root.querySelector('.er-mount-overlay-fx')!;
    this.resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => this.resizeActive())
      : null;
    this.resizeObserver?.observe(this.root);
  }

  private ensureOptics(): OpticsScene {
    if (!this.optics) {
      this.optics = new OpticsScene(this.mountOptics, () => {}, () => {});
    }
    return this.optics;
  }

  private ensureCosmic(): CosmicStageRenderer {
    if (!this.cosmic) {
      this.cosmic = new CosmicStageRenderer(this.mountCosmic);
    }
    return this.cosmic;
  }

  private ensureDream2D(): DreamCanvas {
    if (!this.dream2D) {
      this.dream2D = new DreamCanvas(this.mountDream2D);
    }
    return this.dream2D;
  }

  private ensureWalk(): DreamWalkEngine {
    if (!this.walk) {
      this.walk = new DreamWalkEngine(this.mountWalk);
    }
    return this.walk;
  }

  private ensureOverlay(): OverlayEffectsCanvas {
    if (!this.overlay) {
      this.overlay = new OverlayEffectsCanvas(this.mountOverlay);
      this.overlay.setCenteredLayout(true);
    }
    return this.overlay;
  }

  private ensureMg3D(): Minigame3DConceptStage {
    if (!this.mg3D) {
      this.mg3D = new Minigame3DConceptStage(this.mountMg3D);
      this.mg3D.setAutoOrbit(true);
    }
    return this.mg3D;
  }

  private ensureMgShell(): { canvas2D: Minigame2DConceptCanvas; shell: MinigameLayoutShell } {
    if (!this.mg2D) {
      this.mg2D = new Minigame2DConceptCanvas(this.mountMg2D);
    }
    if (!this.mgShell) {
      this.mgShell = new MinigameLayoutShell(this.mountMgShell);
    }
    return { canvas2D: this.mg2D, shell: this.mgShell };
  }

  private ensureTransitions(): StudioTransitionLab {
    if (!this.transitions) {
      this.transitions = new StudioTransitionLab(this.root, {
        switchStage: (stageId, opts) => {
          if (this.disposed) return;
          if (stageId === 'sky_optics') {
            this.activateWalk(false);
            this.activateOptics(true);
          } else {
            this.activateOptics(false);
            const w = this.ensureWalk();
            const biome = this.opts.refBiome;
            if (this.loadedBiome !== biome) {
              this.loadedBiome = biome;
              w.loadScene(stageId === 'dream_walk_mirror' ? 'pilgrimage_mirror' : 'open_hub', biome, false);
            }
            w.setWarmth(opts?.warmthPct ?? this.opts.warmthPct);
            w.setFilter('oneiric_mikoshi');
            w.setAtmosphereFx('none');
            w.setPrismFold(0);
            w.setRobedFiguresVisible(this.opts.robedFigures);
            w.setAutoGlide(opts?.autoGlide ?? true);
            this.activateWalk(true);
            if (opts?.triggerPulse) w.triggerMemoryPulse(undefined, (opts.warmthPct ?? this.opts.warmthPct) < 45);
          }
        },
      });
    }
    return this.transitions;
  }

  private resizeActive(): void {
    if (this.disposed) return;
    if (!this.mountOptics.classList.contains('is-hidden')) this.optics?.resize();
    if (!this.mountCosmic.classList.contains('is-hidden')) this.cosmic?.resize(true);
    if (!this.mountDream2D.classList.contains('is-hidden')) this.dream2D?.resize();
    if (!this.mountWalk.classList.contains('is-hidden')) this.walk?.resize(true);
    if (!this.mountOverlay.classList.contains('is-hidden')) this.overlay?.resize();
    if (!this.mountMg3D.classList.contains('is-hidden')) this.mg3D?.resize();
    if (!this.mountMgShell.classList.contains('is-hidden')) {
      this.mg2D?.resize();
      this.mgShell?.resize();
    }
    this.transitions?.resize();
  }

  private activateOptics(on: boolean): void {
    this.mountOptics.classList.toggle('is-hidden', !on);
    if (on) {
      const o = this.ensureOptics();
      o.setActive(true);
      o.resize();
    } else {
      this.optics?.setActive(false);
    }
  }

  private activateCosmic(on: boolean): void {
    this.mountCosmic.classList.toggle('is-hidden', !on);
    if (on) {
      const c = this.ensureCosmic();
      c.setActive(true);
      c.resize(true);
    } else {
      this.cosmic?.setActive(false);
    }
  }

  private activateDream2D(on: boolean): void {
    this.mountDream2D.classList.toggle('is-hidden', !on);
    if (on) {
      const d = this.ensureDream2D();
      d.setActive(true);
      d.resize();
    } else {
      this.dream2D?.setActive(false);
    }
  }

  private activateWalk(on: boolean): void {
    this.mountWalk.classList.toggle('is-hidden', !on);
    if (on) {
      const w = this.ensureWalk();
      w.setActive(true);
      w.resize(true);
    } else {
      this.walk?.setActive(false);
    }
  }

  private activateOverlay(on: boolean): void {
    this.mountOverlay.classList.toggle('is-hidden', !on);
    if (on) {
      this.ensureOverlay().resize();
    } else {
      this.overlay?.setKind('none');
      this.overlay?.setActive(false);
    }
  }

  private activateMg3D(on: boolean): void {
    this.mountMg3D.classList.toggle('is-hidden', !on);
    if (on) {
      const s = this.ensureMg3D();
      s.setActive(true);
      s.resize();
    } else {
      this.mg3D?.setActive(false);
    }
  }

  private activateMgShell(on: boolean): void {
    this.mountMgShell.classList.toggle('is-hidden', !on);
    if (on) {
      const { canvas2D, shell } = this.ensureMgShell();
      canvas2D.setActive(true);
      canvas2D.resize();
      shell.setActive(true);
      shell.resize();
    } else {
      this.mg2D?.setActive(false);
      this.mgShell?.setActive(false);
    }
  }

  private hideAll(stopTransitions = true): void {
    if (stopTransitions) this.transitions?.stop();
    this.activateOptics(false);
    this.activateCosmic(false);
    this.activateDream2D(false);
    this.activateWalk(false);
    this.activateOverlay(false);
    this.activateMg3D(false);
    this.activateMgShell(false);
  }

  showItem(item: EffectReviewItem): void {
    if (this.disposed) return;
    this.activeItem = item;
    const p = item.preview;
    this.hideAll(p.kind !== 'transition');

    switch (p.kind) {
      case 'cosmic': {
        this.activateOptics(true);
        this.mountCosmic.classList.remove('is-hidden');
        const c = this.ensureCosmic();
        c.configure(
          {
            subject: p.subject,
            mode: p.mode ?? 'title',
            transparentBg: true,
            frameAlignment: 'center',
            zeissTint: p.relayMint ? 0.35 : 0.42,
            relayMintTint: p.relayMint ?? 0,
          },
          false
        );
        c.resetOpeningAnimation();
        c.setSpectralMode(p.spectral);
        c.setActive(true);
        c.resize(true);
        break;
      }
      case 'overseer_phase': {
        this.activateOptics(true);
        this.mountCosmic.classList.remove('is-hidden');
        const c = this.ensureCosmic();
        c.configure(
          {
            subject: 'first_signal',
            mode: 'wake',
            transparentBg: true,
            phase: p.phase,
            frameAlignment: 'center',
            zeissTint: 0.45,
          },
          p.phase === 'point_bloom'
        );
        if (p.phase !== 'point_bloom') c.resetOpeningAnimation();
        c.setSpectralMode('default');
        c.setActive(true);
        c.resize(true);
        break;
      }
      case 'overseer_overlay':
      case 'sibling_overlay':
      case 'sky_overlay':
      case 'cryo_overlay': {
        this.activateOptics(true);
        this.mountOverlay.classList.remove('is-hidden');
        const ov = this.ensureOverlay();
        ov.resize();
        ov.setWarmth(this.opts.warmthPct);
        ov.setKind(p.overlay);
        break;
      }
      case 'portrait_overlay': {
        this.mountDream2D.classList.remove('is-hidden');
        const d = this.ensureDream2D();
        d.setState(this.opts.warmthPct, false, false, 'phantom_spouse', 'base', true);
        d.setActive(true);
        d.resize();
        this.mountOverlay.classList.remove('is-hidden');
        const ov = this.ensureOverlay();
        ov.resize();
        ov.setWarmth(this.opts.warmthPct);
        ov.setKind(p.overlay);
        break;
      }
      case 'dream_world': {
        this.applyWalkScene(p.biome, 'filmic_clean', 'none', 0, false);
        break;
      }
      case 'dream_shader': {
        this.applyWalkScene(this.opts.refBiome, p.filter, 'none', 0, this.opts.splitCompare);
        break;
      }
      case 'dream_phenomenon': {
        this.applyWalkScene(this.opts.refBiome, 'filmic_clean', p.fx, 0, false);
        break;
      }
      case 'dream_lens': {
        this.applyWalkScene(this.opts.refBiome, 'filmic_clean', 'none', p.lens, false);
        break;
      }
      case 'transition': {
        const lab = this.ensureTransitions();
        lab.play(p.transitionId);
        break;
      }
      case 'mg_lens': {
        this.applyMg3D(p.grade, 'space');
        break;
      }
      case 'mg_backdrop': {
        this.applyMg3D('zeiss', p.backdrop);
        break;
      }
      case 'mg_shell': {
        this.applyMgShell(this.opts.mgSampleId, p.shell);
        break;
      }
      case 'mg_plate_2d': {
        this.applyMgShell(p.minigameId, 'fullbleed');
        break;
      }
    }
  }

  private applyWalkScene(
    biome: DreamBiomeId,
    filter: EffectReviewItem['preview'] extends infer _ ? Parameters<DreamWalkEngine['setFilter']>[0] : never,
    fx: Parameters<DreamWalkEngine['setAtmosphereFx']>[0],
    lens: Parameters<DreamWalkEngine['setPrismFold']>[0],
    splitOn: boolean
  ): void {
    this.mountWalk.classList.remove('is-hidden');
    const w = this.ensureWalk();
    if (this.loadedBiome !== biome) {
      this.loadedBiome = biome;
      w.loadScene('open_hub', biome, false);
    }
    w.setFilter(filter);
    w.setIntensity(this.opts.filterIntensity);
    w.setSplitLeftFilter('raw');
    w.setSplitCompare(splitOn ? 0.5 : 0, false);
    w.setAtmosphereFx(fx);
    w.setPrismFold(lens);
    w.setRobedFiguresVisible(this.opts.robedFigures);
    w.setWarmth(this.opts.warmthPct);
    w.setAutoGlide(this.opts.autoGlide);
    w.setActive(true);
    w.resize(true);
  }

  private applyMg3D(
    grade: Parameters<Minigame3DConceptStage['setOpticalGrade']>[0],
    backdrop: Parameters<Minigame3DConceptStage['setBackdrop']>[0]
  ): void {
    this.mountMg3D.classList.remove('is-hidden');
    const s = this.ensureMg3D();
    const key = `${this.opts.mgSampleId}:b`;
    if (this.loadedMg3DKey !== key) {
      this.loadedMg3DKey = key;
      s.loadConcept(this.opts.mgSampleId, 'b');
    }
    s.setParams(0.45, 0.52, this.opts.warmthPct / 100);
    s.setOpticalAlchemy('zeiss', 0);
    s.setOpticalGrade(grade);
    s.setBackdrop(backdrop);
    s.setAutoOrbit(true);
    s.setActive(true);
    s.resize();
  }

  private applyMgShell(
    minigameId: string,
    shellId: Parameters<MinigameLayoutShell['setShell']>[0]
  ): void {
    this.mountMgShell.classList.remove('is-hidden');
    const { canvas2D, shell } = this.ensureMgShell();
    const entry = findMinigameViewEntry(minigameId);
    const spec = MINIGAME_LAYOUT_SHELLS.find((x) => x.id === shellId);
    canvas2D.setInstrument(minigameId);
    canvas2D.setParams(0.48, 0.54, this.opts.warmthPct / 100);
    shell.updateTelemetry({
      code: entry.code,
      title: entry.title,
      subtitle: spec?.label ?? 'Optical Plate',
      principle: spec?.shortDesc ?? entry.choices[4].summary,
      group: entry.group,
      warmth: this.opts.warmthPct,
      clarity: 0.78,
      stageIndex: 1,
      stageCount: 3,
      stageProgress: 0.52,
    });
    shell.setShell(shellId);
    canvas2D.setActive(true);
    canvas2D.resize();
    shell.setActive(true);
    shell.resize();
  }

  setWarmth(pct: number): void {
    this.opts.warmthPct = Math.max(18, Math.min(100, Math.round(pct)));
    this.walk?.setWarmth(this.opts.warmthPct);
    this.overlay?.setWarmth(this.opts.warmthPct);
    this.dream2D?.setState(this.opts.warmthPct, false, false, 'phantom_spouse', 'base', false);
    this.mg3D?.setParams(0.45, 0.52, this.opts.warmthPct / 100);
    this.mg2D?.setParams(0.48, 0.54, this.opts.warmthPct / 100);
    if (this.activeItem?.preview.kind === 'mg_shell') {
      this.applyMgShell(this.opts.mgSampleId, this.activeItem.preview.shell);
    }
  }

  setFilterIntensity(v: number): void {
    this.opts.filterIntensity = Math.max(0, Math.min(1, v));
    this.walk?.setIntensity(this.opts.filterIntensity);
  }

  setSplitCompare(on: boolean): void {
    this.opts.splitCompare = on;
    if (this.activeItem?.preview.kind === 'dream_shader') {
      this.walk?.setSplitLeftFilter('raw');
      this.walk?.setSplitCompare(on ? 0.5 : 0, false);
    }
  }

  setReferenceBiome(biome: DreamBiomeId): void {
    this.opts.refBiome = biome;
    if (this.activeItem) {
      const k = this.activeItem.preview.kind;
      if (k === 'dream_shader' || k === 'dream_phenomenon' || k === 'dream_lens' || k === 'transition') {
        this.showItem(this.activeItem);
      }
    }
  }

  setRobedFigures(on: boolean): void {
    this.opts.robedFigures = on;
    this.walk?.setRobedFiguresVisible(on);
  }

  setAutoGlide(on: boolean): void {
    this.opts.autoGlide = on;
    this.walk?.setAutoGlide(on);
  }

  setMinigameSample(mgId: string): void {
    this.opts.mgSampleId = mgId;
    if (this.activeItem) {
      const k = this.activeItem.preview.kind;
      if (k === 'mg_lens' || k === 'mg_backdrop' || k === 'mg_shell') {
        this.showItem(this.activeItem);
      }
    }
  }

  replay(): void {
    const p = this.activeItem?.preview;
    if (!p) return;
    if (p.kind === 'transition') {
      this.ensureTransitions().play(p.transitionId);
    } else if (p.kind === 'overseer_phase') {
      this.cosmic?.replayColdStartBloom();
    } else if (p.kind === 'cosmic') {
      this.cosmic?.triggerRelativisticFlare();
      this.cosmic?.replayColdStartBloom();
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.resizeObserver?.disconnect();
    this.transitions?.dispose();
    this.optics?.dispose();
    this.cosmic?.dispose();
    this.dream2D?.dispose();
    this.walk?.dispose();
    this.overlay?.dispose();
    this.mg3D?.dispose();
    this.mg2D?.dispose();
    this.mgShell?.dispose();
    this.root.remove();
  }
}

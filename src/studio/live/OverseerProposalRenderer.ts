import * as THREE from 'three';
import type { OverseerProposalId } from './overseerProposals';
import {
  buildEpochDotBuffers,
  computeApertureBlurPx,
  drawEpochsMatrix,
  drawModernAperture,
  drawTransferHarmonics,
  type EpochDotBuffers,
  type ModernApertureVariant,
} from './overseerCanvasProposals';
import {
  createBoundaryProposalsRig,
  createGlowSpriteTexture,
  createHybridSurveyRig,
  type BoundaryCutawayRig,
  type HybridSurveyRig,
} from './overseerProposalModels';

export class OverseerProposalRenderer {
  private readonly host: HTMLElement;
  private readonly blurVeil: HTMLDivElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly c2dCanvas: HTMLCanvasElement;
  private readonly c2d: CanvasRenderingContext2D;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.2, 120);
  private readonly glowMap: THREE.CanvasTexture;
  private readonly epochDots: EpochDotBuffers;

  private readonly surveyRig: HybridSurveyRig;
  private readonly boundaryRig: BoundaryCutawayRig;

  private proposal: OverseerProposalId = 'original';
  private active = false;
  private disposed = false;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private epochRunStartMs = 0;
  private timeScale = 1;
  private apertureStartMs = 0;
  private apertureTransitionCallback: (() => void) | null = null;
  private apertureTransitioning = false;
  private apertureTransitionFired = false;

  private dragging = false;
  private dragX = 0;
  private dragY = 0;
  private az = 0;
  private el = 0;
  private targetAz = 0;
  private targetEl = 0;

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private readonly _proj = new THREE.Vector3();
  private readonly onResizeBound = () => this.resize();
  private readonly onDownBound = (e: PointerEvent) => {
    if (!this.active || (!this.isSurvey() && !this.isBoundary())) return;
    this.dragging = true;
    this.dragX = e.clientX;
    this.dragY = e.clientY;
  };
  private readonly onMoveBound = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.targetAz += (e.clientX - this.dragX) * 0.0065;
    this.targetEl = THREE.MathUtils.clamp(this.targetEl + (e.clientY - this.dragY) * 0.0055, -0.8, 0.8);
    this.dragX = e.clientX;
    this.dragY = e.clientY;
  };
  private readonly onUpBound = () => { this.dragging = false; };

  constructor(host: HTMLElement) {
    this.host = host;

    this.blurVeil = document.createElement('div');
    this.blurVeil.className = 'lt-aperture-blur-veil';
    this.blurVeil.style.display = 'none';

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.setClearColor(0x000000, 0);
    Object.assign(this.renderer.domElement.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
    });

    this.c2dCanvas = document.createElement('canvas');
    Object.assign(this.c2dCanvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
    });
    this.c2d = this.c2dCanvas.getContext('2d')!;
    this.host.append(this.blurVeil, this.renderer.domElement, this.c2dCanvas);

    this.scene.add(new THREE.HemisphereLight(0xffeed9, 0x5c6882, 1.35));
    const key = new THREE.DirectionalLight(0xffebc9, 3.8);
    key.position.set(4, 6, 4.5);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x88ccf0, 2.2);
    rim.position.set(-5, 2, 3);
    this.scene.add(rim);

    this.glowMap = createGlowSpriteTexture();
    this.epochDots = buildEpochDotBuffers();
    this.surveyRig = createHybridSurveyRig(this.glowMap);
    this.boundaryRig = createBoundaryProposalsRig(this.glowMap);

    this.scene.add(this.surveyRig.root, this.boundaryRig.root);

    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('pointerdown', this.onDownBound);
    window.addEventListener('pointermove', this.onMoveBound);
    window.addEventListener('pointerup', this.onUpBound);
    this.resize();
  }

  setProposal(id: OverseerProposalId): void {
    const changed = this.proposal !== id;
    this.proposal = id;
    if (changed) {
      this.epochRunStartMs = performance.now();
      this.apertureTransitioning = false;
      this.apertureTransitionFired = false;
      this.apertureTransitionCallback = null;
      this.targetAz = 0;
      this.targetEl = 0;
      this.az = 0;
      this.el = 0;
    }
    this.setActive(id !== 'original');
  }

  setTimeScale(scale: number): void {
    this.timeScale = Number.isFinite(scale) ? THREE.MathUtils.clamp(scale, 0.1, 2.5) : 1;
  }

  replayEpochs(): void {
    this.epochRunStartMs = performance.now();
  }

  playApertureTransition(onComplete: () => void): void {
    this.apertureStartMs = performance.now();
    this.apertureTransitioning = true;
    this.apertureTransitionFired = false;
    this.apertureTransitionCallback = onComplete;
    if (!this.active) this.setActive(true);
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastMs = performance.now();
      if (this.epochRunStartMs === 0) this.epochRunStartMs = this.lastMs;
      this.rafId = requestAnimationFrame(this.loop);
    } else {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.blurVeil.style.display = 'none';
      this.blurVeil.style.backdropFilter = '';
      this.blurVeil.style.setProperty('-webkit-backdrop-filter', '');
      this.host.style.background = '';
      this.c2d.clearRect(0, 0, this.width, this.height);
      this.renderer.clear();
    }
  }

  resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.host.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.host.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.renderer.setDrawingBufferSize(w, h, dpr);
    this.c2dCanvas.width = Math.round(w * dpr);
    this.c2dCanvas.height = Math.round(h * dpr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private isSurvey(): boolean {
    return this.proposal === 'shell_hybrid_net' || this.proposal === 'shell_rim_constellation';
  }

  private isBoundary(): boolean {
    return (
      this.proposal === 'boundary_baffle_wall' ||
      this.proposal === 'boundary_oneway_prism' ||
      this.proposal === 'boundary_eclipsed_cage'
    );
  }

  private apertureVariant(): ModernApertureVariant | null {
    if (this.proposal === 'aperture_focus_pull') return 'focus_pull';
    if (this.proposal === 'aperture_electronic_sweep') return 'electronic_sweep';
    if (this.proposal === 'aperture_horizon_unfold') return 'horizon_unfold';
    return null;
  }

  private updateBlurVeil(blurPx: number, dimAlpha: number): void {
    if (blurPx <= 0.15 && dimAlpha <= 0.005) {
      this.blurVeil.style.display = 'none';
      return;
    }
    this.blurVeil.style.display = 'block';
    const filterVal = `blur(${blurPx.toFixed(1)}px)`;
    this.blurVeil.style.backdropFilter = filterVal;
    this.blurVeil.style.setProperty('-webkit-backdrop-filter', filterVal);
    this.blurVeil.style.background = `rgba(3, 6, 14, ${dimAlpha.toFixed(3)})`;
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt * this.timeScale;

    const damp = 1 - Math.exp(-6 * dt);
    this.az += (this.targetAz - this.az) * damp;
    this.el += (this.targetEl - this.el) * damp;

    const compact = this.width < 720 || this.height < 460;
    const isSurvey = this.isSurvey();
    const isBoundary = this.isBoundary();
    const apertureVar = this.apertureVariant();
    const cxRatio = apertureVar ? 0.5 : isSurvey ? (compact ? 0.36 : 0.34) : compact ? 0.36 : 0.33;

    this.camera.position.set(0, 0, isSurvey ? 16.5 : 14.4);
    this.camera.aspect = this.width / Math.max(1, this.height);
    this.camera.updateProjectionMatrix();
    this.camera.projectionMatrix.elements[8] = 1 - 2 * cxRatio;

    this.surveyRig.root.visible = isSurvey;
    this.boundaryRig.root.visible = isBoundary;

    const ctx = this.c2d;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    if (this.proposal === 'transfer_sine_ribbon' || this.proposal === 'transfer_harmonic_echo') {
      this.host.style.background = '';
      this.updateBlurVeil(0, 0);
      drawTransferHarmonics(
        ctx,
        this.width,
        this.height,
        this.elapsed,
        this.proposal === 'transfer_sine_ribbon' ? 'ribbon' : 'echo',
      );
    } else if (this.proposal === 'epochs_matrix_dots' || this.proposal === 'epochs_radial_matrix') {
      this.host.style.background = '';
      this.updateBlurVeil(0, 0);
      const runAgeSec = Math.max(0, ((nowMs - this.epochRunStartMs) / 1000) * this.timeScale);
      drawEpochsMatrix(
        ctx,
        this.width,
        this.height,
        this.elapsed,
        runAgeSec,
        this.epochDots,
        this.proposal === 'epochs_matrix_dots' ? 'grid' : 'radial',
      );
    } else if (isSurvey) {
      // Background scrim lives on host behind WebGL canvas so 3D Survey Net shines at full brightness!
      this.host.style.background = 'rgba(3, 6, 12, 0.88)';
      this.updateBlurVeil(0, 0);
      this.surveyRig.update(this.elapsed, this.proposal === 'shell_rim_constellation', this.az, this.el);
      this.drawSurveyAnnotations(ctx);
    } else if (isBoundary) {
      this.host.style.background = 'rgba(3, 6, 12, 0.90)';
      this.updateBlurVeil(0, 0);
      const mode =
        this.proposal === 'boundary_baffle_wall'
          ? 'baffle'
          : this.proposal === 'boundary_oneway_prism'
            ? 'prism'
            : 'cage';
      this.boundaryRig.update(this.elapsed, mode, this.az, this.el);
      this.drawBoundaryAnnotations(ctx, mode);
    } else if (apertureVar) {
      this.host.style.background = '';
      if (this.apertureTransitioning) {
        const wallAge = Math.max(0, (nowMs - this.apertureStartMs) / 1000);
        const dur = 2.25;
        const p = Math.min(1, wallAge / dur);
        this.updateBlurVeil(computeApertureBlurPx(p, apertureVar), 0.22 * (1 - p));
        drawModernAperture(ctx, this.width, this.height, p, this.elapsed, apertureVar);
        if (!this.apertureTransitionFired && wallAge >= dur) {
          this.apertureTransitionFired = true;
          const cb = this.apertureTransitionCallback;
          this.apertureTransitionCallback = null;
          cb?.();
        }
      } else {
        // Static review mode: gentle breathing focus state so bokeh-blurred stars + 2D overlay read clearly
        const previewP = 0.48 + Math.sin(this.elapsed * 0.65) * 0.16;
        this.updateBlurVeil(computeApertureBlurPx(previewP, apertureVar), 0.10);
        drawModernAperture(ctx, this.width, this.height, previewP, this.elapsed, apertureVar);
      }
    } else {
      this.host.style.background = '';
      this.updateBlurVeil(0, 0);
    }

    this.renderer.render(this.scene, this.camera);
  };

  private project(worldPos: THREE.Vector3): { x: number; y: number } {
    this._proj.copy(worldPos).project(this.camera);
    return {
      x: (this._proj.x + 1) * 0.5 * this.width,
      y: (1 - this._proj.y) * 0.5 * this.height,
    };
  }

  private drawTag(
    ctx: CanvasRenderingContext2D,
    anchor: THREE.Vector3,
    label: string,
    color: string,
    dx: number,
    dy: number,
    align: CanvasTextAlign = 'left',
  ): void {
    const maxRight = this.width * 0.64;
    const pt = this.project(anchor);
    const tx = Math.min(maxRight - (align === 'left' ? 112 : 10), Math.max(24, pt.x + dx));
    const ty = Math.min(this.height - 48, Math.max(36, pt.y + dy));
    ctx.strokeStyle = color.replace('1)', '0.45)');
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(tx + (align === 'right' ? 4 : -4), ty - 3);
    ctx.stroke();

    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = align;
    ctx.fillStyle = 'rgba(2, 6, 12, 0.88)';
    ctx.fillText(label, tx + 1, ty + 1);
    ctx.fillStyle = color;
    ctx.fillText(label, tx, ty);
  }

  private drawCaption(ctx: CanvasRenderingContext2D, code: string, label: string): void {
    const leftPad = Math.max(24, this.width * 0.035);
    const bottomY = this.height - Math.max(26, this.height * 0.05);
    ctx.textAlign = 'left';
    ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(126, 200, 232, 0.82)';
    ctx.fillText(code, leftPad, bottomY - 15);
    ctx.fillStyle = 'rgba(226, 236, 246, 0.92)';
    ctx.fillText(label, leftPad, bottomY);
  }

  private drawSurveyAnnotations(ctx: CanvasRenderingContext2D): void {
    const { anchors } = this.surveyRig;
    this.drawTag(ctx, anchors.sol, 'SOL · α CENTAURI', 'rgba(255, 224, 162, 1)', 0, 28, 'center');
    this.drawTag(ctx, anchors.chordMid, '10.0 LY', 'rgba(235, 198, 138, 1)', -16, -24, 'right');
    this.drawTag(ctx, anchors.probe1419, 'PROBE 1419 (YOU)', 'rgba(255, 232, 180, 1)', 18, -16, 'left');
    this.drawTag(ctx, anchors.arcMid, '14 LIGHT-MIN BASELINE', 'rgba(136, 238, 204, 1)', 18, 0, 'left');
    this.drawTag(ctx, anchors.probe1420, 'PROBE 1420 (NEIGHBOR)', 'rgba(156, 244, 214, 1)', 18, 18, 'left');
    this.drawTag(ctx, anchors.otherCopy, 'OTHER SHELL COPIES', 'rgba(174, 216, 244, 1)', -16, -20, 'right');
    this.drawCaption(ctx, '03 // SURVEY BASELINE', '10.0 LY SURVEY NET · NEAREST NEIGHBOR 1420');
  }

  private drawBoundaryAnnotations(ctx: CanvasRenderingContext2D, mode: 'baffle' | 'prism' | 'cage'): void {
    const { anchors } = this.boundaryRig;
    if (mode === 'baffle') {
      this.drawTag(ctx, anchors.left, 'OUTSIDE SKY · BLOCKED', 'rgba(148, 214, 248, 1)', -12, 18, 'center');
      this.drawTag(ctx, anchors.barrier, 'SEALED BULKHEAD', 'rgba(235, 198, 138, 1)', 0, -14, 'center');
      this.drawTag(ctx, anchors.core, 'INWARD ONLY', 'rgba(255, 224, 162, 1)', 10, 14, 'center');
    } else if (mode === 'prism') {
      this.drawTag(ctx, anchors.left, 'NO SKY FEED', 'rgba(148, 214, 248, 1)', -12, 18, 'center');
      this.drawTag(ctx, anchors.barrier, 'ONE-WAY GLASS', 'rgba(136, 226, 248, 1)', 0, -14, 'center');
      this.drawTag(ctx, anchors.core, 'INNER CORE', 'rgba(255, 224, 162, 1)', 10, 14, 'center');
    } else {
      this.drawTag(ctx, anchors.left, 'OUTSIDE SKY · CUT OFF', 'rgba(148, 214, 248, 1)', -16, -12, 'center');
      this.drawTag(ctx, anchors.barrier, 'SEALED BARRIER', 'rgba(235, 198, 138, 1)', 0, -14, 'center');
      this.drawTag(ctx, anchors.core, 'INNER CORE', 'rgba(255, 224, 162, 1)', 0, 18, 'center');
    }
    this.drawCaption(ctx, '04 // CARETAKER BOUNDARY', 'OVERSEER BLIND OUTSIDE HULL');
  }

  dispose(): void {
    if (this.disposed) return;
    this.setActive(false);
    this.disposed = true;
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('pointerdown', this.onDownBound);
    window.removeEventListener('pointermove', this.onMoveBound);
    window.removeEventListener('pointerup', this.onUpBound);

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m?.dispose());
      }
    });
    this.glowMap.dispose();
    this.blurVeil.remove();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
    this.c2dCanvas.remove();
  }
}

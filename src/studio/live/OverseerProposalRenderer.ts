import * as THREE from 'three';
import { createHull } from '../visual/models/overseerExtraShots';
import type { OverseerProposalId } from './overseerProposals';
import {
  createAstrolabeRig,
  createBoundaryExtrasRig,
  createCalmApertureRig,
  createGlowSpriteTexture,
  createHybridSurveyRig,
  createSineTransferRig,
  diagramOptics,
  type AstrolabeRig,
  type BoundaryExtrasRig,
  type CalmApertureRig,
  type HybridSurveyRig,
  type SineRibbonRig,
} from './overseerProposalModels';

export class OverseerProposalRenderer {
  private readonly host: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly c2dCanvas: HTMLCanvasElement;
  private readonly c2d: CanvasRenderingContext2D;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.2, 120);
  private readonly glowMap: THREE.CanvasTexture;

  private readonly sineRig: SineRibbonRig;
  private readonly astrolabeRig: AstrolabeRig;
  private readonly surveyRig: HybridSurveyRig;
  private readonly hullRig: ReturnType<typeof createHull>;
  private readonly boundaryExtras: BoundaryExtrasRig;
  private readonly apertureRig: CalmApertureRig;

  private proposal: OverseerProposalId = 'original';
  private active = false;
  private disposed = false;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private timeScale = 1;
  private apertureAge = 0;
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
    if (!this.active || (this.proposal !== 'shell_hybrid_net' && this.proposal !== 'shell_expanded_net')) return;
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
    this.host.append(this.renderer.domElement, this.c2dCanvas);

    this.scene.add(new THREE.HemisphereLight(0xffeed9, 0x565c78, 0.9));
    const key = new THREE.DirectionalLight(0xffebc9, 3.2);
    key.position.set(4, 6, 4.5);
    this.scene.add(key);

    this.glowMap = createGlowSpriteTexture();
    this.sineRig = createSineTransferRig(this.glowMap);
    this.astrolabeRig = createAstrolabeRig(this.glowMap);
    this.surveyRig = createHybridSurveyRig(this.glowMap);
    this.hullRig = createHull(new THREE.Group(), diagramOptics);
    this.hullRig.root.scale.setScalar(0.6);
    this.boundaryExtras = createBoundaryExtrasRig(this.glowMap);
    this.apertureRig = createCalmApertureRig();

    this.scene.add(
      this.sineRig.root,
      this.astrolabeRig.root,
      this.surveyRig.root,
      this.hullRig.root,
      this.boundaryExtras.root,
      this.apertureRig.root,
    );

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
      this.apertureAge = 0;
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

  playApertureTransition(onComplete: () => void): void {
    this.apertureAge = 0;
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
      this.rafId = requestAnimationFrame(this.loop);
    } else {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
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
    return this.proposal === 'shell_hybrid_net' || this.proposal === 'shell_expanded_net';
  }

  private isAperture(): boolean {
    return this.proposal === 'aperture_calm_iris' || this.proposal === 'aperture_soft_veil';
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    const scaledDt = dt * this.timeScale;
    this.elapsed += scaledDt;

    const damp = 1 - Math.exp(-6 * dt);
    this.az += (this.targetAz - this.az) * damp;
    this.el += (this.targetEl - this.el) * damp;

    const compact = this.width < 720 || this.height < 460;
    const isSurvey = this.isSurvey();
    const isAperture = this.isAperture();
    const cxRatio = isAperture ? 0.5 : isSurvey ? (compact ? 0.36 : 0.34) : compact ? 0.36 : 0.33;

    this.camera.position.set(0, 0, isAperture ? 11.2 : isSurvey ? 16.5 : 13.8);
    this.camera.aspect = this.width / Math.max(1, this.height);
    this.camera.updateProjectionMatrix();
    this.camera.projectionMatrix.elements[8] = 1 - 2 * cxRatio;

    // Toggle active rig visibility
    this.sineRig.root.visible = this.proposal === 'transfer_sine_ribbon' || this.proposal === 'transfer_wave_field';
    this.astrolabeRig.root.visible = this.proposal === 'epochs_3d_astrolabe';
    this.surveyRig.root.visible = isSurvey;
    this.hullRig.root.visible = this.proposal === 'boundary_3d_hull';
    this.boundaryExtras.root.visible = this.proposal === 'boundary_3d_chrono' || this.proposal === 'boundary_3d_acoustic';
    this.apertureRig.root.visible = isAperture;

    const ctx = this.c2d;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    if (this.sineRig.root.visible) {
      this.sineRig.update(this.elapsed, this.proposal === 'transfer_sine_ribbon' ? 'ribbon' : 'lattice');
    } else if (this.astrolabeRig.root.visible) {
      this.astrolabeRig.update(this.elapsed);
    } else if (isSurvey) {
      this.surveyRig.update(this.elapsed, this.proposal === 'shell_expanded_net', this.az, this.el);
      this.drawSurveyAnnotations(ctx);
    } else if (this.proposal === 'epochs_strata_glow') {
      this.drawEpochsStrataOverlay(ctx, cxRatio);
    } else if (this.hullRig.root.visible) {
      this.hullRig.update({
        shot: 'hull',
        t: this.elapsed,
        age: 2.5,
        az: this.az * 0.2,
        el: this.el * 0.2,
        voiceLevel: 0.14,
        zeissTint: 0.35,
      }, 0.35);
    } else if (this.boundaryExtras.root.visible) {
      this.boundaryExtras.update(this.elapsed, this.proposal === 'boundary_3d_chrono' ? 'chrono' : 'acoustic');
    } else if (isAperture) {
      const softVeil = this.proposal === 'aperture_soft_veil';
      if (this.apertureTransitioning) {
        this.apertureAge = Math.max(0, (performance.now() - this.apertureStartMs) / 1000);
        const open = this.apertureRig.update(this.apertureAge, softVeil);
        if (softVeil) this.drawSoftVeilOverlay(ctx, open);
        const targetDur = softVeil ? 2.45 : 2.15;
        if (!this.apertureTransitionFired && this.apertureAge >= targetDur) {
          this.apertureTransitionFired = true;
          const cb = this.apertureTransitionCallback;
          this.apertureTransitionCallback = null;
          cb?.();
        }
      } else {
        // Static review mode: gently hold mid-open around ~0.50 so blades & pure starfield are both clearly visible
        const previewAge = (softVeil ? 1.6 : 1.4) + Math.sin(this.elapsed * 0.7) * 0.22;
        const open = this.apertureRig.update(previewAge, softVeil);
        if (softVeil) this.drawSoftVeilOverlay(ctx, open);
      }
    }

    this.renderer.render(this.scene, this.camera);
  };

  private drawSoftVeilOverlay(ctx: CanvasRenderingContext2D, open: number): void {
    const a = 0.28 * (1 - THREE.MathUtils.smootherstep(open, 0.35, 1.0));
    if (a < 0.01) return;
    const cx = this.width * 0.5;
    const cy = this.height * 0.5;
    const r = Math.hypot(cx, cy);
    const g = ctx.createRadialGradient(cx, cy, r * 0.14, cx, cy, r * 0.9);
    g.addColorStop(0, `rgba(235, 206, 162, ${(a * 0.35).toFixed(3)})`);
    g.addColorStop(1, `rgba(2, 6, 14, ${a.toFixed(3)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  private drawEpochsStrataOverlay(ctx: CanvasRenderingContext2D, cxRatio: number): void {
    const w = this.width;
    const h = this.height;
    const compact = w < 720 || h < 460;
    const cx = w * cxRatio;
    const cy = h * 0.5;
    const r = Math.min(w * (compact ? 0.27 : 0.24), h * 0.34);

    // Subtle twilight glow halo around the 41,802-year ring
    const halo = ctx.createRadialGradient(cx, cy, r * 0.28, cx, cy, r * 1.48);
    halo.addColorStop(0, 'rgba(235, 186, 118, 0.06)');
    halo.addColorStop(0.55, 'rgba(116, 198, 236, 0.10)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - r * 1.6, cy - r * 1.6, r * 3.2, r * 3.2);

    // Expanding luminous epoch pulse ripples
    for (let k = 0; k < 2; k++) {
      const p = ((this.elapsed * 0.18 + k * 0.5) % 1);
      const rr = r * (0.55 + p * 0.85);
      const alpha = Math.sin(p * Math.PI) * 0.26;
      ctx.strokeStyle = k === 0
        ? `rgba(126, 200, 232, ${alpha.toFixed(3)})`
        : `rgba(244, 194, 118, ${(alpha * 0.82).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sweeping luminous comet arc chasing the rim
    const head = -Math.PI * 0.5 + this.elapsed * 0.48;
    for (let i = 0; i < 24; i++) {
      const frac = i / 24;
      const a0 = head - frac * 1.05;
      const a1 = a0 - 0.055;
      ctx.strokeStyle = `rgba(255, 214, 146, ${((1 - frac) * 0.48).toFixed(3)})`;
      ctx.lineWidth = 2.6 * (1 - frac * 0.65);
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.005, a1, a0);
      ctx.stroke();
    }

    // Differential orbiting starlight motes
    for (let i = 0; i < 36; i++) {
      const speed = 0.08 + (i % 5) * 0.04;
      const rr = r * (0.72 + ((i * 37) % 100) / 145);
      const ang = (i * 2.39996) + this.elapsed * speed * (i % 2 === 0 ? 1 : -0.7);
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      const a = 0.22 + 0.32 * Math.sin(this.elapsed * 1.5 + i);
      ctx.fillStyle = i % 3 === 0
        ? `rgba(255, 216, 152, ${a.toFixed(3)})`
        : `rgba(156, 218, 248, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.3 + (i % 3) * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private project(worldPos: THREE.Vector3): { x: number; y: number } {
    this._proj.copy(worldPos).project(this.camera);
    return {
      x: (this._proj.x + 1) * 0.5 * this.width,
      y: (1 - this._proj.y) * 0.5 * this.height,
    };
  }

  private drawSurveyAnnotations(ctx: CanvasRenderingContext2D): void {
    const w = this.width;
    const h = this.height;
    const maxRight = w * 0.64;
    const { anchors } = this.surveyRig;

    const drawTag = (
      anchor: THREE.Vector3,
      label: string,
      color: string,
      dx: number,
      dy: number,
      align: CanvasTextAlign = 'left',
    ) => {
      const pt = this.project(anchor);
      const tx = Math.min(maxRight - (align === 'left' ? 115 : 10), Math.max(24, pt.x + dx));
      const ty = Math.min(h - 48, Math.max(36, pt.y + dy));
      ctx.strokeStyle = color.replace('1)', '0.45)');
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(tx + (align === 'right' ? 4 : -4), ty - 3);
      ctx.stroke();

      ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = align;
      ctx.fillStyle = 'rgba(2, 6, 12, 0.84)';
      ctx.fillText(label, tx + 1, ty + 1);
      ctx.fillStyle = color;
      ctx.fillText(label, tx, ty);
    };

    drawTag(anchors.sol, 'SOL · α CENTAURI', 'rgba(255, 224, 162, 1)', 0, 32, 'center');
    drawTag(anchors.chordMid, '10.0 LY', 'rgba(235, 198, 138, 1)', -44, -8, 'right');
    drawTag(anchors.probe1419, 'PROBE 1419 (YOU)', 'rgba(255, 232, 180, 1)', 24, -18, 'left');
    drawTag(anchors.arcMid, '14 LIGHT-MIN BASELINE', 'rgba(136, 238, 204, 1)', 22, 0, 'left');
    drawTag(anchors.probe1420, 'PROBE 1420 (NEIGHBOR)', 'rgba(156, 244, 214, 1)', 22, 18, 'left');
    drawTag(anchors.otherCopy, 'OTHER SHELL COPIES', 'rgba(174, 216, 244, 1)', -20, -22, 'right');

    // Match WakeupBriefingCanvas lower-left etched phase caption
    const leftPad = Math.max(24, w * 0.035);
    const bottomY = h - Math.max(26, h * 0.05);
    ctx.textAlign = 'left';
    ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = 'rgba(126, 200, 232, 0.8)';
    ctx.fillText('03 // SURVEY BASELINE', leftPad, bottomY - 15);
    ctx.fillStyle = 'rgba(226, 236, 246, 0.9)';
    ctx.fillText('10.0 LY SURVEY NET · NEAREST NEIGHBOR 1420', leftPad, bottomY);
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
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
    this.c2dCanvas.remove();
  }
}

import smacsUrl from '../../../../assets/astro/jwst_smacs0723.webp';

export type OverlayEffectKind =
  | 'none'
  | 'dream_motes_warm'
  | 'dream_motes_whisper'
  | 'dream_motes_halo'
  | 'overseer_zeiss_glass'
  | 'overseer_orrery_rings'
  | 'sibling_quantum_ribbon'
  | 'sibling_light_cone'
  | 'sibling_gravitational_echo'
  | 'sky_zeiss'
  | 'instrument_quantum_interferometer';

interface DustMote {
  x: number;
  phase: number;
  speed: number;
  size: number;
}

const TAU = Math.PI * 2;
const ICE = '#95e3ff';
const GOLD = '#ffd397';

function strokeArc(c: CanvasRenderingContext2D, radius: number, start = 0, end = TAU): void {
  c.beginPath();
  c.arc(0, 0, radius, start, end);
  c.stroke();
}

/**
 * Lightweight DPR-capped 2D canvas overlay for:
 * - Subtle golden dust motes & rising mug steam over our real DreamCanvas wiped portraits
 * - Overseer & Sibling 1420 optical telemetry rings & wave relays
 * - Observatory Zeiss minimal ring reticle over the real OpticsScene 3D starfield
 * - Michelson Cryo-Interferometer eyepiece over the real JWST SMACS 0723 deep-field plate
 */
export class OverlayEffectsCanvas {
  private readonly container: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly motes: DustMote[];
  private readonly smacsImg = new Image();

  private kind: OverlayEffectKind = 'none';
  private warmth01 = 0.9;
  private voiceLevel = 0;
  private overseerPhaseLabel = '01 · COLD START';
  private centeredLayout = false;

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private active = false;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();

  constructor(container: HTMLElement, private readonly showReadouts = true) {
    this.container = container;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'vs-canvas vs-overlay-canvas';
    Object.assign(this.canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
    });
    this.container.appendChild(this.canvas);
    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('OverlayEffectsCanvas failed to acquire 2D context');
    }
    this.ctx = ctx;

    this.smacsImg.src = smacsUrl;

    let seed = 14197;
    const rand = () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    this.motes = Array.from({ length: 84 }, () => ({
      x: rand(),
      phase: rand(),
      speed: 0.45 + rand() * 0.65,
      size: 0.7 + Math.pow(rand(), 3) * 1.9,
    }));

    window.addEventListener('resize', this.onResizeBound);
    this.resize();
  }

  private fillText(c: CanvasRenderingContext2D, label: string, x: number, y: number): void {
    if (this.showReadouts) c.fillText(label, x, y);
  }

  private readout(c: CanvasRenderingContext2D, label: string, x: number, y: number, width: number): void {
    if (!this.showReadouts) return;
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1;
    c.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.textAlign = 'center';
    c.fillStyle = '#bceaff';
    c.shadowColor = '#020912';
    c.shadowBlur = 4;
    c.fillText(label, x, y, width);
  }

  setKind(kind: OverlayEffectKind): void {
    this.kind = kind;
    this.canvas.style.display = kind === 'none' ? 'none' : 'block';
    this.setActive(kind !== 'none');
  }

  setWarmth(humanityPct: number): void {
    this.warmth01 = Math.max(0, Math.min(1, humanityPct / 100));
  }

  setVoiceLevel(level: number): void {
    this.voiceLevel = Math.max(0, Math.min(1, level));
  }

  setLockProgress(_p: number): void {
    // Retained as no-op for API compatibility after eyepiece pruning
  }

  setOverseerPhaseLabel(label: string): void {
    this.overseerPhaseLabel = label.toUpperCase();
  }

  setCenteredLayout(centered: boolean): void {
    this.centeredLayout = centered;
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastMs = performance.now();
      this.loop(this.lastMs);
    } else {
      cancelAnimationFrame(this.rafId);
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    const c = this.ctx;
    const w = this.width;
    const h = this.height;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    switch (this.kind) {
      case 'dream_motes_warm':
        this.drawDreamMotes(c, w, h, false, 1.0);
        break;
      case 'dream_motes_whisper':
        this.drawDreamMotes(c, w, h, false, 0.45);
        break;
      case 'dream_motes_halo':
        this.drawDreamMotes(c, w, h, true, 0.62);
        break;
      case 'overseer_zeiss_glass':
        this.drawOverseerZeissGlass(c, w, h);
        break;
      case 'overseer_orrery_rings':
        this.drawOverseerOrrery(c, w, h);
        break;
      case 'sibling_quantum_ribbon':
        this.drawSiblingQuantumRibbon(c, w, h);
        break;
      case 'sibling_light_cone':
        this.drawSiblingLightCone(c, w, h);
        break;
      case 'sibling_gravitational_echo':
        this.drawSiblingGravitationalEcho(c, w, h);
        break;
      case 'sky_zeiss':
        this.drawSkyZeissReticle(c, w, h);
        break;
      case 'instrument_quantum_interferometer':
        this.drawInstrumentPlate(c, w, h);
        break;
      default:
        break;
    }
  };

  private drawDreamMotes(
    c: CanvasRenderingContext2D,
    w: number,
    h: number,
    withHalo: boolean,
    densityScale: number
  ): void {
    const t = this.elapsed;
    const warmFactor = this.warmth01;

    if (withHalo) {
      const glowA = (0.065 + this.voiceLevel * 0.095) * (0.7 + 0.3 * densityScale);
      const gx = w * 0.34;
      const gy = h * 0.48;
      const grad = c.createRadialGradient(gx, gy, h * 0.08, gx, gy, h * 0.56);
      grad.addColorStop(
        0,
        warmFactor > 0.45
          ? `rgba(244, 186, 112, ${glowA.toFixed(3)})`
          : `rgba(136, 198, 232, ${glowA.toFixed(3)})`
      );
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      c.save();
      c.globalCompositeOperation = 'screen';
      c.fillStyle = grad;
      c.fillRect(0, 0, w * 0.72, h);
      c.restore();
    }

    c.save();
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = warmFactor > 0.45 ? '#ffd089' : '#a8d6f0';
    const moteLimit = Math.max(24, Math.floor(this.motes.length * (0.45 + 0.55 * densityScale)));
    for (let idx = 0; idx < moteLimit; idx++) {
      const m = this.motes[idx];
      const p = (m.phase + t * m.speed * 0.052) % 1;
      const x = m.x * w * 0.64 + Math.sin(p * 7 + m.phase * 18) * 14;
      const y = (1 - p) * h * 0.96;
      const edgeFade = 1 - Math.max(0, (x / w - 0.50) / 0.16);
      c.globalAlpha = Math.sin(p * Math.PI) * 0.32 * densityScale * Math.max(0, edgeFade);
      c.fillRect(x, y, m.size, m.size);
    }

    c.strokeStyle = warmFactor > 0.45 ? '#ffe3b8' : '#b8d8eb';
    c.lineWidth = 5.5;
    for (const [sx, sy] of [
      [w * 0.25, h * 0.63],
      [w * 0.40, h * 0.66],
    ]) {
      for (let i = 0; i < 14; i++) {
        const p = (t * 0.19 + i / 14) % 1;
        const cx = sx - p * 28 + Math.sin(p * 9 + t * 1.05 + sx) * p * 18;
        const cy = sy - p * 115;
        c.globalAlpha = 0.03 * densityScale * Math.sin(p * Math.PI) * (0.4 + 0.6 * warmFactor);
        c.beginPath();
        c.ellipse(cx, cy, 4 + p * 12, 16, 0.35 * Math.sin(t + p * 8), 0, TAU);
        c.stroke();
      }
    }
    c.restore();
  }

  private drawSiblingQuantumRibbon(c: CanvasRenderingContext2D, w: number, h: number): void {
    const t = this.elapsed;
    const x1 = this.centeredLayout ? w * 0.4335 : w * 0.305;
    const y1 = this.centeredLayout ? h * 0.54 : h * 0.445;
    const x2 = this.centeredLayout ? w * 0.5665 : w * 0.438;
    const y2 = this.centeredLayout ? h * 0.46 : h * 0.365;
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.15);

    c.save();
    c.globalCompositeOperation = 'screen';

    for (let i = 0; i < 2; i++) {
      const r = Math.min(w, h) * (0.085 + i * 0.036 + 0.008 * pulse);
      c.strokeStyle = i === 0 ? 'rgba(116, 226, 192, 0.38)' : 'rgba(244, 188, 118, 0.22)';
      c.lineWidth = 1.1;
      c.setLineDash(i === 0 ? [6, 8] : [2, 6]);
      c.save();
      c.translate(x2, y2);
      c.rotate(t * (i === 0 ? 0.18 : -0.12));
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.stroke();
      c.restore();
    }
    c.setLineDash([]);

    for (let strand = -1; strand <= 1; strand++) {
      c.beginPath();
      for (let i = 0; i <= 64; i++) {
        const u = i / 64;
        const bx = x1 + (x2 - x1) * u;
        const by = y1 + (y2 - y1) * u - Math.sin(u * Math.PI) * h * 0.09;
        const env = Math.sin(u * Math.PI);
        const wave = Math.sin(u * 18 - t * 3.2 + strand * 1.4) * (10 + 14 * this.voiceLevel) * env;
        const px = bx - wave * 0.42;
        const py = by + wave * 0.9;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      const grad = c.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, 'rgba(255, 190, 112, 0.65)');
      grad.addColorStop(0.5, 'rgba(156, 232, 214, 0.48)');
      grad.addColorStop(1, 'rgba(110, 224, 188, 0.72)');
      c.strokeStyle = grad;
      c.lineWidth = strand === 0 ? 1.8 : 0.9;
      c.stroke();
    }

    const p = (t * 0.28) % 1;
    const sx = x1 + (x2 - x1) * p;
    const sy = y1 + (y2 - y1) * p - Math.sin(p * Math.PI) * h * 0.09;
    const sg = c.createRadialGradient(sx, sy, 0, sx, sy, 22);
    sg.addColorStop(0, 'rgba(220, 255, 242, 0.92)');
    sg.addColorStop(0.45, 'rgba(118, 226, 192, 0.34)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = sg;
    c.beginPath();
    c.arc(sx, sy, 22, 0, TAU);
    c.fill();

    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(146, 230, 206, 0.78)';
    c.textAlign = 'center';
    this.fillText(c, '14.0 LIGHT-MIN · PHASE LOCK · 1419 ⇄ 1420', (x1 + x2) * 0.5, Math.min(y1, y2) - h * 0.10);
    c.restore();
  }

  private drawSiblingLightCone(c: CanvasRenderingContext2D, w: number, h: number): void {
    const t = this.elapsed;
    const x1 = this.centeredLayout ? w * 0.419 : w * 0.276;
    const y1 = this.centeredLayout ? h * 0.575 : h * 0.528;
    const x2 = this.centeredLayout ? w * 0.581 : w * 0.438;
    const y2 = this.centeredLayout ? h * 0.425 : h * 0.378;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const voiceAmp = 1 + this.voiceLevel * 0.4;

    c.save();
    c.globalCompositeOperation = 'screen';

    for (let ring = 0; ring < 5; ring++) {
      const pA = (t * 0.17 + ring / 5) % 1;
      const rA = Math.max(8, pA * dist * 1.38);
      const aA = Math.sin(pA * Math.PI) * 0.34 * voiceAmp;
      c.strokeStyle = `rgba(255, 198, 122, ${aA.toFixed(3)})`;
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(x1, y1, rA, 0, TAU);
      c.stroke();

      const pB = (t * 0.17 + ring / 5 + 0.5) % 1;
      const rB = Math.max(8, pB * dist * 1.38);
      const aB = Math.sin(pB * Math.PI) * 0.36 * voiceAmp;
      c.strokeStyle = `rgba(116, 232, 200, ${aB.toFixed(3)})`;
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(x2, y2, rB, 0, TAU);
      c.stroke();
    }

    const midX = (x1 + x2) * 0.5;
    const midY = (y1 + y2) * 0.5;
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang);
    const coneH = dist * 0.56;
    const apexTopX = midX + nx * coneH;
    const apexTopY = midY + ny * coneH;
    const apexBotX = midX - nx * coneH;
    const apexBotY = midY - ny * coneH;

    c.strokeStyle = 'rgba(154, 218, 240, 0.28)';
    c.lineWidth = 1.0;
    c.setLineDash([4, 6]);
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(apexTopX, apexTopY);
    c.lineTo(x2, y2);
    c.lineTo(apexBotX, apexBotY);
    c.closePath();
    c.stroke();
    c.setLineDash([]);

    c.strokeStyle = 'rgba(220, 240, 248, 0.42)';
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();

    for (let m = 0; m <= 14; m++) {
      const f = m / 14;
      const bx = x1 + (x2 - x1) * f;
      const by = y1 + (y2 - y1) * f;
      const tickLen = m === 0 || m === 7 || m === 14 ? 8 : 3.5;
      c.strokeStyle = m <= 7 ? 'rgba(255, 206, 134, 0.62)' : 'rgba(122, 232, 202, 0.62)';
      c.beginPath();
      c.moveTo(bx - nx * tickLen, by - ny * tickLen);
      c.lineTo(bx + nx * tickLen, by + ny * tickLen);
      c.stroke();
    }

    for (const dir of [1, -1] as const) {
      const prog = (t * 0.21 + (dir < 0 ? 0.5 : 0)) % 1;
      const frac = dir > 0 ? prog : 1 - prog;
      const px = x1 + (x2 - x1) * frac;
      const py = y1 + (y2 - y1) * frac;
      const g = c.createRadialGradient(px, py, 0, px, py, 16);
      g.addColorStop(0, dir > 0 ? 'rgba(255, 232, 182, 0.92)' : 'rgba(196, 255, 236, 0.92)');
      g.addColorStop(0.5, dir > 0 ? 'rgba(244, 174, 96, 0.32)' : 'rgba(98, 224, 192, 0.34)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(px, py, 16, 0, TAU);
      c.fill();
    }

    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.textAlign = 'center';
    c.shadowColor = '#02060d';
    c.shadowBlur = 6;
    c.fillStyle = 'rgba(255, 212, 148, 0.86)';
    this.fillText(c, 'PROBE 1419 · t₀', x1, y1 + h * 0.175);
    c.fillStyle = 'rgba(132, 234, 206, 0.88)';
    this.fillText(c, 'PROBE 1420 · t₀ − 14.0m', x2, y2 - h * 0.088);
    c.fillStyle = 'rgba(182, 224, 246, 0.78)';
    this.fillText(c, 'MINKOWSKI CAUSAL CONE · Δs² = 0 · 2.52 × 10⁸ km', midX, Math.max(y1 + h * 0.225, apexBotY + 20));
    c.restore();
  }

  private drawOverseerZeissGlass(c: CanvasRenderingContext2D, w: number, h: number): void {
    const cx = this.centeredLayout ? w * 0.5 : w * 0.315;
    const cy = this.centeredLayout ? h * 0.5 : h * 0.475;
    const r = Math.min(w * 0.24, h * 0.335);
    const t = this.elapsed;

    c.save();
    c.translate(cx, cy);

    c.strokeStyle = 'rgba(154, 214, 242, 0.26)';
    c.lineWidth = 1;
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();

    c.save();
    c.rotate(t * 0.035);
    c.strokeStyle = 'rgba(154, 214, 242, 0.34)';
    c.setLineDash([4, 10]);
    c.beginPath();
    c.arc(0, 0, r * 0.84, 0, TAU);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    for (let i = 0; i < 4; i++) {
      c.save();
      c.rotate((i * TAU) / 4);
      c.strokeStyle = 'rgba(154, 214, 242, 0.44)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(0, -r * 0.94);
      c.lineTo(0, -r * 1.07);
      c.stroke();
      c.strokeStyle = 'rgba(244, 183, 112, 0.52)';
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(0, 0, r * 1.03, -0.09, 0.09);
      c.stroke();
      c.restore();
    }

    c.strokeStyle = 'rgba(168, 222, 246, 0.22)';
    c.lineWidth = 1;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU;
      const major = i % 6 === 0;
      c.save();
      c.rotate(a);
      c.beginPath();
      c.moveTo(0, -r * 0.99);
      c.lineTo(0, -r * (major ? 0.94 : 0.965));
      c.stroke();
      c.restore();
    }

    const pulseSpan = 0.28 + this.voiceLevel * 0.42;
    c.strokeStyle = 'rgba(130, 214, 244, 0.62)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(0, 0, r * 1.06, Math.PI * 0.5 - pulseSpan, Math.PI * 0.5 + pulseSpan);
    c.stroke();

    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(170, 222, 244, 0.76)';
    c.textAlign = 'center';
    this.fillText(c, `ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`, 0, r * 0.76);
    c.fillStyle = 'rgba(244, 183, 112, 0.64)';
    this.fillText(c, 'R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419', 0, r * 0.83);

    c.restore();
  }

  private drawOverseerOrrery(c: CanvasRenderingContext2D, w: number, h: number): void {
    const cx = this.centeredLayout ? w * 0.5 : w * 0.315;
    const cy = this.centeredLayout ? h * 0.5 : h * 0.475;
    const r = Math.min(w * 0.25, h * 0.36);
    const t = this.elapsed;
    const vBoost = 1 + this.voiceLevel * 0.35;

    c.save();
    c.translate(cx, cy);
    c.globalCompositeOperation = 'screen';

    const tracks: Array<{ rad: number; tilt: number; speed: number; color: string; label: string; dash?: number[] }> = [
      { rad: r * 0.54, tilt: -0.22, speed: 0.38, color: GOLD, label: 'SOL' },
      { rad: r * 0.72, tilt: 0.18, speed: -0.24, color: ICE, label: 'α CENTAURI', dash: [6, 8] },
      { rad: r * 0.88, tilt: -0.08, speed: 0.15, color: GOLD, label: '10.0 LY SHELL' },
      { rad: r * 1.04, tilt: 0.28, speed: -0.11, color: '#9cf0d4', label: '1419 ⇄ 1420', dash: [3, 6] },
    ];

    for (let i = 0; i < tracks.length; i++) {
      const tr = tracks[i];
      c.save();
      c.rotate(tr.tilt);
      c.strokeStyle = tr.color;
      c.globalAlpha = 0.24 + (i === 2 ? 0.14 : 0);
      c.lineWidth = i === 2 ? 1.3 : 0.9;
      if (tr.dash) c.setLineDash(tr.dash);
      c.beginPath();
      c.ellipse(0, 0, tr.rad, tr.rad * (0.48 + i * 0.13), 0, 0, TAU);
      c.stroke();
      c.setLineDash([]);

      const ang = t * tr.speed + i * 1.7;
      const bx = Math.cos(ang) * tr.rad;
      const by = Math.sin(ang) * tr.rad * (0.48 + i * 0.13);
      const bg = c.createRadialGradient(bx, by, 0, bx, by, 9 * vBoost);
      bg.addColorStop(0, '#fff9ee');
      bg.addColorStop(0.45, tr.color);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalAlpha = 0.82;
      c.fillStyle = bg;
      c.beginPath();
      c.arc(bx, by, 9 * vBoost, 0, TAU);
      c.fill();

      c.globalAlpha = 0.62;
      c.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.fillStyle = tr.color;
      c.textAlign = 'left';
      this.fillText(c, tr.label, bx + 9, by + 3);
      c.restore();
    }

    c.strokeStyle = 'rgba(154, 214, 242, 0.34)';
    c.lineWidth = 0.9;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * TAU;
      c.save();
      c.rotate(a);
      c.beginPath();
      c.moveTo(0, -r * 1.07);
      c.lineTo(0, -r * (k % 6 === 0 ? 1.13 : 1.095));
      c.stroke();
      c.restore();
    }

    this.readout(c, `EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`, 0, r * 0.96, w * 0.56);
    c.restore();
  }

  private drawSiblingGravitationalEcho(c: CanvasRenderingContext2D, w: number, h: number): void {
    const t = this.elapsed;
    const x1 = this.centeredLayout ? w * 0.419 : w * 0.276;
    const y1 = this.centeredLayout ? h * 0.515 : h * 0.528;
    const x2 = this.centeredLayout ? w * 0.581 : w * 0.438;
    const y2 = this.centeredLayout ? h * 0.365 : h * 0.378;
    const midX = (x1 + x2) * 0.5;
    const midY = (y1 + y2) * 0.5;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const voice = 1 + this.voiceLevel * 0.48;

    c.save();
    c.globalCompositeOperation = 'screen';

    c.save();
    c.translate(midX, midY);
    c.rotate(ang);
    for (let k = 0; k < 6; k++) {
      const prog = (t * 0.14 + k / 6) % 1;
      const rx = dist * (0.28 + prog * 1.15);
      const ry = rx * (0.48 + 0.16 * Math.sin(t * 0.7 + k));
      const alpha = Math.sin(prog * Math.PI) * 0.28 * voice;
      c.strokeStyle = k % 2 === 0
        ? `rgba(255, 206, 134, ${alpha.toFixed(3)})`
        : `rgba(118, 232, 206, ${alpha.toFixed(3)})`;
      c.lineWidth = 1.05;
      c.beginPath();
      c.ellipse(0, 0, rx, ry, 0, 0, TAU);
      c.stroke();
    }

    for (let strand = 0; strand < 3; strand++) {
      const freq = 2.0 + strand * 1.0;
      const amp = (14 + strand * 9) * (0.75 + 0.25 * voice);
      c.strokeStyle = strand === 0
        ? 'rgba(255, 214, 146, 0.52)'
        : strand === 1
          ? 'rgba(116, 236, 204, 0.54)'
          : 'rgba(176, 218, 255, 0.34)';
      c.lineWidth = strand === 2 ? 0.9 : 1.3;
      c.beginPath();
      for (let i = 0; i <= 64; i++) {
        const u = i / 64;
        const env = Math.sin(u * Math.PI);
        const px = (u - 0.5) * dist;
        const py = Math.sin(u * TAU * freq - t * (1.8 + strand * 0.45) + strand * 1.2) * amp * env;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    }
    c.restore();

    const scopeW = Math.min(340, w * 0.34);
    const scopeX = this.centeredLayout ? (w - scopeW) * 0.5 : w * 0.06;
    const scopeY = h * 0.80;
    c.strokeStyle = 'rgba(164, 214, 234, 0.26)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(scopeX, scopeY);
    c.lineTo(scopeX + scopeW, scopeY);
    c.stroke();

    for (let ch = 0; ch < 2; ch++) {
      c.strokeStyle = ch === 0 ? 'rgba(255, 208, 136, 0.72)' : 'rgba(116, 234, 204, 0.76)';
      c.lineWidth = 1.25;
      c.beginPath();
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        const env = Math.sin(u * Math.PI);
        const phase = u * 16 - t * (ch === 0 ? 3.2 : -2.8);
        const beat = Math.sin(phase) * Math.cos(phase * 0.37 + ch * 1.4);
        const yOff = beat * 16 * env * voice;
        const px = scopeX + u * scopeW;
        const py = scopeY + yOff;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    }

    c.globalCompositeOperation = 'source-over';
    c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(176, 224, 240, 0.78)';
    c.textAlign = 'left';
    this.fillText(c, '1419 ↔ 1420 · GRAVITATIONAL PHASE ECHO · Δt = 14m 00s', scopeX, scopeY + 26);
    c.restore();
  }

  private drawSkyZeissReticle(c: CanvasRenderingContext2D, w: number, h: number): void {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.38;

    const vig = c.createRadialGradient(cx, cy, r * 0.65, cx, cy, Math.hypot(w, h) * 0.56);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(2,6,14,0.58)');
    c.fillStyle = vig;
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);
    c.strokeStyle = 'rgba(186, 218, 242, 0.28)';
    c.lineWidth = 1;
    c.beginPath();
    c.arc(0, 0, r * 0.55, 0, TAU);
    c.stroke();
    c.setLineDash([2, 8]);
    c.beginPath();
    c.arc(0, 0, r * 0.78, 0, TAU);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#ebb062';
    c.beginPath();
    c.arc(0, 0, 2.2, 0, TAU);
    c.fill();
    c.restore();
  }

  private drawInterferometer(c: CanvasRenderingContext2D, r: number): void {
    const t = this.elapsed;
    const chill = 1 - this.warmth01;
    const phase = t * 0.065 + 0.04 * Math.sin(t * 0.86);
    c.globalCompositeOperation = 'screen';
    const glass = c.createRadialGradient(0, 0, r * 0.74, 0, 0, r * 1.12);
    glass.addColorStop(0, '#78caff00');
    glass.addColorStop(0.7, '#73beff26');
    glass.addColorStop(0.79, '#bfdeff40');
    glass.addColorStop(1, '#8799ff00');
    c.fillStyle = glass;
    c.fillRect(-r * 1.12, -r * 1.12, r * 2.24, r * 2.24);

    for (let i = 0; i < 16; i++) {
      const u = (i / 16 + phase) % 1;
      const envelope = Math.sin(u * Math.PI) ** 2;
      const radius = r * Math.sqrt(0.48 + 0.57 * u);
      c.strokeStyle = i % 2 ? GOLD : ICE;
      c.globalAlpha = envelope * (i % 2 ? 0.29 : 0.48);
      c.lineWidth = i % 2 ? 0.85 : 1.15;
      strokeArc(c, radius);
      c.lineWidth = r * 0.016;
      c.globalAlpha *= 0.24;
      c.stroke();
    }
    c.globalAlpha = 0.72;
    c.strokeStyle = ICE;
    c.lineWidth = 1.25;
    strokeArc(c, r * 1.03);
    c.globalAlpha = 0.32;
    c.lineWidth = 0.8;
    strokeArc(c, r * 1.075);

    for (let axis = 0; axis < 2; axis++) {
      c.save();
      c.rotate(axis * TAU / 4);
      const color = axis ? GOLD : ICE;
      c.fillStyle = color;
      c.globalAlpha = 0.34;
      c.fillRect(-r * 1.05, -0.5, 2.1 * r, 1);
      c.strokeStyle = color;
      for (let side = 0; side < 2; side++) {
        c.rotate(Math.PI);
        c.lineWidth = 2.2;
        c.globalAlpha = 0.9;
        strokeArc(c, r * 1.05, -0.055, 0.055);
        const beam = (t * 0.24 + axis * 0.25) % 1;
        c.globalAlpha = Math.sin(beam * Math.PI) * 0.84;
        c.fillRect(r * beam, -1, r * 0.05, 2);
      }
      c.restore();
    }

    c.fillStyle = '#e0f9ff';
    for (let i = 0; i < 60; i++) {
      const m = this.motes[i];
      const flash = (0.5 + 0.5 * Math.sin(t * m.speed * 1.8 + TAU * m.phase)) ** 4;
      const length = r * (0.005 + 0.014 * chill) * m.size * (0.6 + flash);
      c.save();
      c.rotate((i + m.x) * TAU / 60);
      c.translate(0, r * (1.025 + 0.05 * m.phase));
      c.globalAlpha = (0.24 + 0.74 * chill) * (0.28 + 0.72 * flash);
      c.beginPath();
      for (let j = 0; j < 12; j++) {
        const len = length * (j % 2 ? 0.13 : j % 6 ? 0.58 : 1);
        c.lineTo(Math.cos(j * TAU / 12) * len, Math.sin(j * TAU / 12) * len);
      }
      c.fill();
      c.restore();
    }
    this.readout(c, 'MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723', 0, r * 1.17, this.width * 0.7);
  }

  private drawInstrumentPlate(c: CanvasRenderingContext2D, w: number, h: number): void {
    const cx = this.centeredLayout ? w * 0.5 : w * 0.62;
    const cy = h * 0.50;
    const r = Math.min(w * 0.32, h * 0.40);

    c.fillStyle = '#04070d';
    c.fillRect(0, 0, w, h);

    c.save();
    c.translate(cx, cy);

    c.save();
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.clip();

    if (this.smacsImg.complete && this.smacsImg.naturalWidth > 0) {
      c.drawImage(this.smacsImg, -r * 1.08, -r * 1.08, r * 2.16, r * 2.16);
    }

    const innerShade = c.createRadialGradient(0, 0, r * 0.62, 0, 0, r * 1.02);
    innerShade.addColorStop(0, 'rgba(0,0,0,0)');
    innerShade.addColorStop(1, 'rgba(2,6,12,0.78)');
    c.fillStyle = innerShade;
    c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();

    this.drawInterferometer(c, r);
    c.restore();
  }

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas.remove();
  }
}

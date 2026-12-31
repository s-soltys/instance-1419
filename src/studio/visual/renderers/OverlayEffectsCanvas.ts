import smacsUrl from '../../../../assets/astro/jwst_smacs0723.webp';

export type OverlayEffectKind =
  | 'none'
  | 'dream_motes_warm'
  | 'dream_motes_whisper'
  | 'dream_motes_halo'
  | 'overseer_zeiss_glass'
  | 'overseer_orrery_rings'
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

import type { MinigameLayoutShellId } from './minigameViewCatalog';

export interface LayoutShellTelemetry {
  code: string;
  title: string;
  subtitle: string;
  principle: string;
  group?: 'wave_spectrum' | 'gravity_orbits' | 'deep_sky_optics' | 'horizon_survey';
  warmth: number;
  clarity: number;
  stageIndex: number;
  stageCount: number;
  stageProgress: number;
}

const TAU = Math.PI * 2;

/**
 * Wraps any live playable Instance-1419 minigame in one of 5 selectable visual & layout shells:
 * L0 Full-Bleed Zeiss · L1 Split Optical Bench · L2 Brass Ocular · L3 Darkroom Blueprint · L4 3D Gimbal Bay.
 */
export class MinigameLayoutShell {
  private shell: MinigameLayoutShellId = 'fullbleed';
  private readonly drawerEl: HTMLElement;
  private readonly overlayEl: HTMLElement;
  private readonly overlayCanvas: HTMLCanvasElement;
  private readonly overlayCtx: CanvasRenderingContext2D;
  private readonly sparkCanvas: HTMLCanvasElement;
  private readonly sparkCtx: CanvasRenderingContext2D;
  private readonly onPointerMoveBound: (e: PointerEvent) => void;
  private readonly onResizeBound: () => void;

  private telemetry: LayoutShellTelemetry = {
    code: 'WAV-01',
    title: 'Carina Wave Tuner',
    subtitle: 'Harmonic Waveform Shaping',
    principle: '',
    warmth: 85,
    clarity: 0.72,
    stageIndex: 1,
    stageCount: 3,
    stageProgress: 0.25,
  };
  private rafId = 0;
  private elapsed = 0;
  private lastMs = 0;
  private active = true;
  private disposed = false;

  constructor(private readonly stageFrame: HTMLElement) {
    this.drawerEl = document.createElement('aside');
    this.drawerEl.className = 'mgs-shell-drawer';
    this.drawerEl.innerHTML = `
      <div class="mgs-drawer-tag" data-d-code>WAV-01 · OPTICAL BENCH</div>
      <div class="mgs-drawer-title" data-d-title>Carina Wave Tuner</div>
      <div class="mgs-drawer-card">
        <h3>Live Convergence</h3>
        <div style="display:flex;justify-content:space-between;font:11px var(--font-mono);color:#efbd7c">
          <span data-d-pass>PASS 1 / 3</span><span data-d-pct>25%</span>
        </div>
        <div class="mgs-drawer-meter"><i data-d-bar style="width:25%"></i></div>
        <canvas class="mgs-drawer-spark" width="264" height="54"></canvas>
      </div>
      <div class="mgs-drawer-card">
        <h3>Physical Principle</h3>
        <p data-d-principle></p>
      </div>
      <div class="mgs-drawer-card">
        <h3>Sensor Calibration</h3>
        <p data-d-sensor>Warmth 85% · Clarity 72%</p>
      </div>
    `;
    this.sparkCanvas = this.drawerEl.querySelector<HTMLCanvasElement>('.mgs-drawer-spark')!;
    this.sparkCtx = this.sparkCanvas.getContext('2d')!;

    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'mgs-shell-overlay';
    this.overlayCanvas = document.createElement('canvas');
    this.overlayEl.appendChild(this.overlayCanvas);
    this.overlayCtx = this.overlayCanvas.getContext('2d')!;

    this.stageFrame.appendChild(this.drawerEl);
    this.stageFrame.appendChild(this.overlayEl);

    this.onPointerMoveBound = (e: PointerEvent) => {
      if (this.shell !== 'gimbal_3d') return;
      const rect = this.stageFrame.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      this.stageFrame.style.setProperty('--mgs-tilt-y', `${(nx * 5.2).toFixed(2)}deg`);
      this.stageFrame.style.setProperty('--mgs-tilt-x', `${(-ny * 4.2).toFixed(2)}deg`);
    };
    this.onResizeBound = () => this.resize();
    this.stageFrame.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('resize', this.onResizeBound);

    this.resize();
    this.lastMs = performance.now();
    this.loop(this.lastMs);
  }

  setShell(shell: MinigameLayoutShellId): void {
    this.shell = shell;
    this.stageFrame.dataset.layoutShell = shell;
    if (shell !== 'gimbal_3d') {
      this.stageFrame.style.removeProperty('--mgs-tilt-x');
      this.stageFrame.style.removeProperty('--mgs-tilt-y');
    }
    this.resize();
    // Notify active ResizeObserver / live minigame canvas of new width when entering/leaving split console
    window.dispatchEvent(new Event('resize'));
  }

  getShell(): MinigameLayoutShellId {
    return this.shell;
  }

  setActive(active: boolean): void {
    this.active = active;
  }

  updateTelemetry(next: Partial<LayoutShellTelemetry>): void {
    this.telemetry = { ...this.telemetry, ...next };
    const t = this.telemetry;
    const codeEl = this.drawerEl.querySelector('[data-d-code]');
    const titleEl = this.drawerEl.querySelector('[data-d-title]');
    const passEl = this.drawerEl.querySelector('[data-d-pass]');
    const pctEl = this.drawerEl.querySelector('[data-d-pct]');
    const barEl = this.drawerEl.querySelector<HTMLElement>('[data-d-bar]');
    const prinEl = this.drawerEl.querySelector('[data-d-principle]');
    const sensEl = this.drawerEl.querySelector('[data-d-sensor]');
    const pct = Math.round(Math.max(0, Math.min(1, t.stageProgress)) * 100);
    if (codeEl) codeEl.textContent = `${t.code} · OPTICAL BENCH`;
    if (titleEl) titleEl.textContent = t.title;
    if (passEl) passEl.textContent = `PASS ${t.stageIndex} / ${t.stageCount}`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (prinEl) prinEl.textContent = t.principle || t.subtitle;
    if (sensEl) {
      sensEl.textContent = `Warmth H ${Math.round(t.warmth)}% · Clarity ${Math.round(t.clarity * 100)}%`;
    }
  }

  resize(): void {
    const w = Math.max(1, this.stageFrame.clientWidth || 1280);
    const h = Math.max(1, this.stageFrame.clientHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.overlayCanvas.width = Math.round(w * dpr);
    this.overlayCanvas.height = Math.round(h * dpr);
  }

  private loop = (nowMs: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.06, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    if (!this.active) return;
    this.elapsed += dt;

    if (this.shell === 'split_console') {
      this.drawSparkline();
    } else if (
      this.shell === 'brass_ocular' ||
      this.shell === 'blueprint_plate' ||
      this.shell === 'gimbal_3d' ||
      this.shell === 'telemetry_arc' ||
      this.shell === 'museum_plinth' ||
      this.shell === 'dream_bleed'
    ) {
      this.drawFrameOverlay();
    }
  };

  private drawSparkline(): void {
    const c = this.sparkCtx;
    const w = this.sparkCanvas.width;
    const h = this.sparkCanvas.height;
    const warm = (this.telemetry.warmth - 18) / 72;
    const prog = Math.max(0, Math.min(1, this.telemetry.stageProgress));
    const accent = warm > 0.38 ? '#f4bd78' : '#8ee2ff';
    c.clearRect(0, 0, w, h);

    const grp = this.telemetry.group ?? 'wave_spectrum';
    if (grp === 'gravity_orbits') {
      // Gravitational potential funnel + live orbital periapsis sweep
      c.strokeStyle = 'rgba(154, 214, 248, 0.25)';
      c.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const u = (x / w) * 2 - 1;
        const well = h * 0.18 + Math.exp(-u * u * 7.5) * h * 0.66;
        if (x === 0) c.moveTo(x, well); else c.lineTo(x, well);
      }
      c.stroke();
      const px = w * (0.5 + 0.38 * Math.sin(this.elapsed * 1.8));
      const pu = (px / w) * 2 - 1;
      const py = h * 0.18 + Math.exp(-pu * pu * 7.5) * h * 0.66;
      c.fillStyle = accent;
      c.beginPath(); c.arc(px, py, 4.2, 0, TAU); c.fill();
      return;
    }
    if (grp === 'deep_sky_optics') {
      // Live Photon SNR integration histogram bars
      const bars = 24;
      const bw = w / bars;
      for (let i = 0; i < bars; i++) {
        const u = i / bars;
        const sig = Math.exp(-Math.pow((u - 0.5) * 4.2, 2)) * (0.4 + 0.55 * prog);
        const noise = (1 - prog) * 0.25 * (0.5 + 0.5 * Math.sin(i * 7.3 + this.elapsed * 4.2));
        const bh = Math.min(h - 4, (sig + noise) * h * 0.92);
        c.fillStyle = Math.abs(u - 0.5) < 0.14 ? accent : 'rgba(142, 212, 250, 0.42)';
        c.fillRect(i * bw + 1.5, h - bh, bw - 3, bh);
      }
      return;
    }
    if (grp === 'horizon_survey') {
      // 93-BLY Horizon Antipodal Parity & Distance Rung meter
      c.strokeStyle = 'rgba(154, 214, 248, 0.22)';
      c.strokeRect(2, 6, w - 4, h - 12);
      const mid = w * 0.5;
      const gap = (1 - prog) * w * 0.22;
      c.fillStyle = 'rgba(90, 214, 255, 0.55)';
      c.fillRect(mid - gap - 42, 14, 42, h - 28);
      c.fillStyle = warm > 0.38 ? 'rgba(244, 189, 120, 0.65)' : 'rgba(139, 233, 192, 0.65)';
      c.fillRect(mid + gap, 14, 42, h - 28);
      c.strokeStyle = '#ffffff';
      c.beginPath(); c.moveTo(mid, 6); c.lineTo(mid, h - 6); c.stroke();
      return;
    }

    c.strokeStyle = 'rgba(154, 214, 248, 0.14)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(0, h * 0.5);
    c.lineTo(w, h * 0.5);
    c.stroke();

    c.setLineDash([4, 4]);
    c.strokeStyle = 'rgba(154, 220, 255, 0.42)';
    c.beginPath();
    for (let x = 0; x <= w; x += 3) {
      const u = x / w;
      const y = h * 0.5 + Math.sin(u * TAU * 2.5 - this.elapsed * 1.4) * (h * 0.30);
      if (x === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
    c.setLineDash([]);

    const jitter = (1 - prog) * 0.52;
    c.strokeStyle = accent;
    c.lineWidth = 1.6;
    c.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const u = x / w;
      const targetY = Math.sin(u * TAU * 2.5 - this.elapsed * 1.4);
      const err = Math.sin(u * TAU * 5.8 + this.elapsed * 3.1) * jitter;
      const y = h * 0.5 + (targetY + err) * (h * 0.28);
      if (x === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
  }

  private drawFrameOverlay(): void {
    const c = this.overlayCtx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.overlayCanvas.width / dpr;
    const h = this.overlayCanvas.height / dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    const warm = Math.max(0, Math.min(1, (this.telemetry.warmth - 18) / 72));
    const accent = warm > 0.38 ? '#f4bd78' : '#94e4ff';
    const subtle = warm > 0.38 ? 'rgba(244, 189, 120, 0.34)' : 'rgba(148, 228, 255, 0.34)';
    const prog = Math.max(0.05, Math.min(1, this.telemetry.stageProgress));

    if (this.shell === 'brass_ocular') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = Math.min(w, h) * 0.42;

      // Vignetted dark telescope housing outside circular ocular
      c.save();
      c.fillStyle = 'rgba(2, 4, 9, 0.72)';
      c.beginPath();
      c.rect(0, 0, w, h);
      c.arc(cx, cy, r * 1.03, 0, TAU, true);
      c.fill('evenodd');

      c.translate(cx, cy);
      c.strokeStyle = subtle;
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(0, 0, r, 0, TAU);
      c.stroke();
      c.beginPath();
      c.arc(0, 0, r * 1.075, 0, TAU);
      c.stroke();

      // 180 precision vernier ocular ticks
      for (let i = 0; i < 180; i++) {
        const a = (i / 180) * TAU;
        const major = i % 15 === 0;
        const mid = i % 5 === 0;
        const len = major ? 13 : mid ? 7.5 : 3.5;
        c.strokeStyle = major ? accent : subtle;
        c.lineWidth = major ? 1.4 : 0.8;
        c.beginPath();
        c.moveTo(Math.cos(a) * (r * 1.005), Math.sin(a) * (r * 1.005));
        c.lineTo(Math.cos(a) * (r * 1.005 + len), Math.sin(a) * (r * 1.005 + len));
        c.stroke();
      }

      // Illuminated golden perimeter pass-lock arc
      c.strokeStyle = accent;
      c.lineWidth = 3.2;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0, 0, r * 1.075, -Math.PI / 2, -Math.PI / 2 + TAU * prog);
      c.stroke();
      c.restore();
    } else if (this.shell === 'blueprint_plate') {
      const pad = 26;
      c.save();
      c.strokeStyle = subtle;
      c.lineWidth = 1;
      c.strokeRect(pad, pad + 38, w - pad * 2, h - pad * 2 - 58);

      // Fine Palomar astrometric coordinate ticks along all 4 edges
      const top = pad + 38;
      const bot = h - pad - 20;
      const left = pad;
      const right = w - pad;
      for (let i = 0; i <= 32; i++) {
        const x = left + ((right - left) * i) / 32;
        const tick = i % 4 === 0 ? 9 : 4;
        c.strokeStyle = i % 4 === 0 ? accent : subtle;
        c.beginPath();
        c.moveTo(x, top);
        c.lineTo(x, top + tick);
        c.moveTo(x, bot);
        c.lineTo(x, bot - tick);
        c.stroke();
      }
      for (let j = 0; j <= 16; j++) {
        const y = top + ((bot - top) * j) / 16;
        const tick = j % 4 === 0 ? 9 : 4;
        c.strokeStyle = j % 4 === 0 ? accent : subtle;
        c.beginPath();
        c.moveTo(left, y);
        c.lineTo(left + tick, y);
        c.moveTo(right, y);
        c.lineTo(right - tick, y);
        c.stroke();
      }
      c.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      c.fillStyle = accent;
      c.fillText(`PLATE ${this.telemetry.code} · PALOMAR ASTROMETRIC GRID · EPOCH +41,802 YR`, left + 10, bot - 8);
      c.restore();
    } else if (this.shell === 'gimbal_3d') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rx = w * 0.46;
      const ry = h * 0.44;
      c.save();
      c.translate(cx, cy);
      c.strokeStyle = subtle;
      c.lineWidth = 1.1;
      c.beginPath();
      c.ellipse(0, 0, rx, ry, Math.sin(this.elapsed * 0.25) * 0.03, 0, TAU);
      c.stroke();
      c.strokeStyle = accent;
      c.lineWidth = 1.8;
      c.beginPath();
      c.ellipse(0, 0, rx * 1.02, ry * 1.02, 0, -0.35, 0.35);
      c.stroke();
      c.beginPath();
      c.ellipse(0, 0, rx * 1.02, ry * 1.02, 0, Math.PI - 0.35, Math.PI + 0.35);
      c.stroke();
      c.restore();
    } else if (this.shell === 'telemetry_arc') {
      // L5 · Twin curved Zeiss cockpit telemetry arcs flanking left & right edges
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = Math.min(w * 0.45, h * 0.56);
      c.save();
      c.translate(cx, cy);
      // Left arc: Warmth & Clarity
      c.strokeStyle = subtle;
      c.lineWidth = 2;
      c.beginPath(); c.arc(0, 0, r, Math.PI * 0.68, Math.PI * 1.32); c.stroke();
      c.strokeStyle = accent;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(0, 0, r, Math.PI * 1.32 - Math.PI * 0.64 * warm, Math.PI * 1.32);
      c.stroke();
      // Right arc: Live Pass Convergence Lock
      c.strokeStyle = subtle;
      c.lineWidth = 2;
      c.beginPath(); c.arc(0, 0, r, -Math.PI * 0.32, Math.PI * 0.32); c.stroke();
      c.strokeStyle = '#8be9c0';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(0, 0, r, -Math.PI * 0.32, -Math.PI * 0.32 + Math.PI * 0.64 * prog);
      c.stroke();
      for (let i = 0; i <= 16; i++) {
        const aL = Math.PI * 0.68 + (i / 16) * Math.PI * 0.64;
        const aR = -Math.PI * 0.32 + (i / 16) * Math.PI * 0.64;
        const len = i % 4 === 0 ? 10 : 5;
        c.strokeStyle = i % 4 === 0 ? accent : subtle;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(Math.cos(aL) * (r + 5), Math.sin(aL) * (r + 5));
        c.lineTo(Math.cos(aL) * (r + 5 + len), Math.sin(aL) * (r + 5 + len));
        c.moveTo(Math.cos(aR) * (r + 5), Math.sin(aR) * (r + 5));
        c.lineTo(Math.cos(aR) * (r + 5 + len), Math.sin(aR) * (r + 5 + len));
        c.stroke();
      }
      c.font = '500 9.5px ui-monospace, monospace';
      c.fillStyle = accent;
      c.fillText(`H ${Math.round(this.telemetry.warmth)}%`, -r - 36, -6);
      c.fillStyle = '#8be9c0';
      c.fillText(`LOCK ${Math.round(prog * 100)}%`, r + 14, -6);
      c.restore();
    } else if (this.shell === 'museum_plinth') {
      // L6 · Recessed Archival Gallery Mat + Double Brass Rule + Bottom-Left Museum Plaque
      const m = 30;
      c.save();
      c.fillStyle = 'rgba(3, 5, 10, 0.78)';
      c.beginPath();
      c.rect(0, 0, w, h);
      c.rect(m, m + 36, w - m * 2, h - m * 2 - 58);
      c.fill('evenodd');
      c.strokeStyle = accent;
      c.lineWidth = 1.2;
      c.strokeRect(m, m + 36, w - m * 2, h - m * 2 - 58);
      c.strokeStyle = subtle;
      c.lineWidth = 0.8;
      c.strokeRect(m + 5, m + 41, w - m * 2 - 10, h - m * 2 - 68);
      // Museum plate plaque
      const py = h - m - 14;
      c.font = '600 10px ui-monospace, monospace';
      c.fillStyle = accent;
      c.fillText(`${this.telemetry.code} · ${this.telemetry.title.toUpperCase()} · PASS ${this.telemetry.stageIndex}/${this.telemetry.stageCount}`, m + 4, py);
      c.restore();
    } else if (this.shell === 'dream_bleed') {
      // L7 · Shifts 4-6 Anomaly Dream-Bleed Aperture: breathing golden-violet ink tendrils & opalescent edge motes
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = Math.min(w, h) * 0.44;
      c.save();
      const grad = c.createRadialGradient(cx, cy, rad * 0.65, cx, cy, Math.max(w, h) * 0.62);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.68, warm > 0.38 ? 'rgba(138, 64, 196, 0.14)' : 'rgba(54, 146, 224, 0.16)');
      grad.addColorStop(1, warm > 0.38 ? 'rgba(244, 148, 84, 0.28)' : 'rgba(128, 226, 255, 0.26)');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);

      // Breathing peripheral silk filament waves around the aperture
      for (let k = 0; k < 3; k++) {
        c.strokeStyle = k === 0
          ? (warm > 0.38 ? 'rgba(244, 189, 120, 0.42)' : 'rgba(142, 226, 255, 0.45)')
          : k === 1
            ? 'rgba(176, 114, 255, 0.34)'
            : 'rgba(139, 233, 192, 0.28)';
        c.lineWidth = 1.6 - k * 0.35;
        c.beginPath();
        for (let i = 0; i <= 96; i++) {
          const a = (i / 96) * TAU;
          const wave = Math.sin(a * (5 + k * 2) + this.elapsed * (0.7 + k * 0.35)) * (14 + k * 8)
            + Math.cos(a * 3 - this.elapsed * 0.5) * 9;
          const rx = w * 0.45 + wave;
          const ry = h * 0.43 + wave * 0.72;
          const px = cx + Math.cos(a) * rx;
          const py = cy + Math.sin(a) * ry;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.closePath();
        c.stroke();
      }
      c.restore();
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.stageFrame.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('resize', this.onResizeBound);
    this.drawerEl.remove();
    this.overlayEl.remove();
  }
}

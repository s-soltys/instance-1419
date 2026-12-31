export type SiblingProposalId =
  | 'none'
  | 'sibling_ribbon_anchored'
  | 'sibling_ribbon_twin_orbit'
  | 'sibling_ribbon_carrier';

export interface SiblingProposalMeta {
  id: SiblingProposalId;
  label: string;
  desc: string;
}

export const SIBLING_PROPOSALS: readonly SiblingProposalMeta[] = [
  { id: 'none', label: '0 · Original (No Extra Overlay)', desc: 'Unmodified Sibling Comms view.' },
  {
    id: 'sibling_ribbon_anchored',
    label: 'Proposal A · Anchored Orbital Relay Ribbon',
    desc: 'Gently zooms the open sky into a rotating 3D Probe 1420 gimbal, flexing a 3-strand 14-min quantum ribbon dynamically into the live comms header rim.',
  },
  {
    id: 'sibling_ribbon_twin_orbit',
    label: 'Proposal B · Deep-Zoom Twin Probe Tether',
    desc: 'Deeper sky zoom framing both rotating Probe 1420 and Probe 1419 linked by an adaptive braided tether plus a fine bus into the live relay panel.',
  },
  {
    id: 'sibling_ribbon_carrier',
    label: 'Proposal C · Precision Optical Carrier Lock',
    desc: 'Minimalist Zeiss-etched rotating 1420 reticle with a razor-fine single-core phase-locked carrier wave and 14-minute tick beads docked to comms.',
  },
];

const TAU = Math.PI * 2;
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotY(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
}

function rotX(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
}

function rotZ(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
}

function project(p: Vec3, cx: number, cy: number, dist = 240): { x: number; y: number; scale: number } {
  const s = dist / Math.max(40, dist - p.z);
  return { x: cx + p.x * s, y: cy + p.y * s, scale: s };
}

function mixCol(a: readonly [number, number, number], b: readonly [number, number, number], t: number): readonly [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function rgba(c: readonly [number, number, number], alpha: number): string {
  return `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${alpha.toFixed(3)})`;
}

/**
 * Dev-only renderer for refined app-connected Sibling Comms quantum ribbon proposals.
 * Dynamically tracks live #comms-panel & #live-tune-panel geometry, gently zooms only
 * #optics-mount (keeping dialogue text razor-sharp), and renders rotating 3D-projected probes.
 */
export class SiblingCommsProposalRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private proposal: SiblingProposalId = 'none';
  private warmth01 = 0.84;
  private speed = 1.0;
  private opacity = 1.0;
  private elapsed = 0;
  private lastMs = 0;
  private rafId = 0;
  private disposed = false;
  private lastEntryCount = -1;
  private pulseStart = -10;
  private currentZoom = 1;
  private width = 0;
  private height = 0;
  private readonly onResizeBound = () => this.resize();

  constructor(
    private readonly host: HTMLElement,
    private readonly appRoot: HTMLElement,
  ) {
    this.canvas = document.createElement('canvas');
    Object.assign(this.canvas.style, {
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
    });
    this.host.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;
    this.resize();
    window.addEventListener('resize', this.onResizeBound);
  }

  private resize(): void {
    const r = this.host.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width || window.innerWidth));
    const h = Math.max(1, Math.round(r.height || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setProposal(id: SiblingProposalId): void {
    if (this.proposal === id) return;
    this.proposal = id;
    if (id === 'none') {
      this.stopLoop();
      this.resetOpticsZoom();
      this.ctx.clearRect(0, 0, this.width, this.height);
      return;
    }
    this.resize();
    this.lastEntryCount = this.countCommsEntries();
    this.startLoop();
  }

  setWarmth(pct: number): void {
    this.warmth01 = Math.max(0, Math.min(1, pct / 100));
  }

  setSpeed(speed: number): void {
    this.speed = Math.max(0.2, Math.min(2.0, speed));
  }

  setOpacity(opacity01: number): void {
    this.opacity = Math.max(0, Math.min(1, opacity01));
  }

  private countCommsEntries(): number {
    return this.appRoot.querySelectorAll('#comms-scroll .dialogue-entry').length;
  }

  private targetZoom(): number {
    if (this.proposal === 'sibling_ribbon_twin_orbit') return 1.24;
    if (this.proposal === 'sibling_ribbon_anchored') return 1.18;
    if (this.proposal === 'sibling_ribbon_carrier') return 1.15;
    return 1.0;
  }

  private applyOpticsZoom(originX: number, originY: number): void {
    const mount = this.appRoot.querySelector<HTMLElement>('#optics-mount');
    if (!mount) return;
    const goal = this.targetZoom();
    this.currentZoom += (goal - this.currentZoom) * 0.08;
    if (this.currentZoom > 1.002) {
      mount.dataset.ltSiblingZoom = '1';
      mount.style.transformOrigin = `${originX.toFixed(1)}px ${originY.toFixed(1)}px`;
      mount.style.transform = `scale(${this.currentZoom.toFixed(4)})`;
    }
  }

  private resetOpticsZoom(): void {
    this.currentZoom = 1;
    const mount = this.appRoot.querySelector<HTMLElement>('#optics-mount');
    if (!mount) return;
    delete mount.dataset.ltSiblingZoom;
    mount.style.transform = '';
    mount.style.transformOrigin = '';
  }

  private startLoop(): void {
    if (this.rafId) return;
    this.lastMs = performance.now();
    const tick = (now: number) => {
      if (this.disposed || this.proposal === 'none') {
        this.rafId = 0;
        return;
      }
      const dt = Math.min(0.25, Math.max(0.001, (now - this.lastMs) / 1000));
      this.lastMs = now;
      this.elapsed += dt * this.speed;
      this.renderFrame();
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private drawRing3D(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    rx: number,
    ry: number,
    rz: number,
    stroke: string,
    lineWidth: number,
    dash?: number[],
  ): void {
    c.save();
    c.strokeStyle = stroke;
    c.lineWidth = lineWidth;
    if (dash) c.setLineDash(dash);
    c.beginPath();
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * TAU;
      let p: Vec3 = { x: Math.cos(a) * radius, y: Math.sin(a) * radius, z: 0 };
      p = rotX(p, rx);
      p = rotY(p, ry);
      p = rotZ(p, rz);
      const q = project(p, cx, cy, 280);
      if (i === 0) c.moveTo(q.x, q.y);
      else c.lineTo(q.x, q.y);
    }
    c.stroke();
    c.restore();
  }

  private drawRotatingProbe(
    c: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    t: number,
    primaryRgb: readonly [number, number, number],
    secondaryRgb: readonly [number, number, number],
    minimal: boolean,
  ): { portX: number; portY: number } {
    // Soft atmospheric halo
    const halo = c.createRadialGradient(cx, cy, 0, cx, cy, radius * 2.15);
    halo.addColorStop(0, rgba(primaryRgb, 0.34));
    halo.addColorStop(0.45, rgba(secondaryRgb, 0.14));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = halo;
    c.beginPath();
    c.arc(cx, cy, radius * 2.15, 0, TAU);
    c.fill();

    // Tilted rotating gyroscopic gimbal rings
    this.drawRing3D(c, cx, cy, radius * 1.16, 0.92 + Math.sin(t * 0.35) * 0.2, t * 0.52, 0.24, rgba(primaryRgb, minimal ? 0.45 : 0.66), minimal ? 1 : 1.35);
    this.drawRing3D(c, cx, cy, radius * 0.86, 0.48 + Math.cos(t * 0.41) * 0.24, -t * 0.72, t * 0.16, rgba(secondaryRgb, minimal ? 0.38 : 0.54), 1, [6, 7]);
    if (!minimal) {
      this.drawRing3D(c, cx, cy, radius * 0.58, 1.18, t * 0.92, -0.5, rgba(primaryRgb, 0.5), 1);
    }

    // 3D-projected degree ticks along the outer rotating gimbal so rotation reads clearly
    c.fillStyle = rgba(primaryRgb, 0.8);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      let tp: Vec3 = { x: Math.cos(a) * radius * 1.16, y: Math.sin(a) * radius * 1.16, z: 0 };
      tp = rotZ(rotY(rotX(tp, 0.92 + Math.sin(t * 0.35) * 0.2), t * 0.52), 0.24);
      const tq = project(tp, cx, cy, 280);
      c.beginPath();
      c.arc(tq.x, tq.y, i % 2 === 0 ? 2.1 : 1.3, 0, TAU);
      c.fill();
    }

    // 3D-projected rotating transmitter arm / dish node
    const localTip = rotZ(rotY(rotX({ x: radius * 1.05, y: 0, z: 0 }, 0.35 + Math.sin(t * 0.48) * 0.22), t * 0.68), 0.15);
    const tip = project(localTip, cx, cy, 280);
    c.strokeStyle = rgba(primaryRgb, 0.56);
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(cx, cy);
    c.lineTo(tip.x, tip.y);
    c.stroke();

    // Central luminous core
    const core = c.createRadialGradient(cx, cy, 0, cx, cy, 12);
    core.addColorStop(0, 'rgba(244, 255, 250, 0.96)');
    core.addColorStop(0.5, rgba(primaryRgb, 0.6));
    core.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = core;
    c.beginPath();
    c.arc(cx, cy, 12, 0, TAU);
    c.fill();

    // Rotating port beacon
    c.fillStyle = 'rgba(240, 255, 248, 0.92)';
    c.beginPath();
    c.arc(tip.x, tip.y, minimal ? 2.4 : 3.2, 0, TAU);
    c.fill();

    return { portX: tip.x, portY: tip.y };
  }

  private drawAdaptiveRibbon(
    c: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    t: number,
    startRgb: readonly [number, number, number],
    endRgb: readonly [number, number, number],
    strands: number,
    arcLift: number,
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.max(20, Math.hypot(dx, dy));
    const nx = -dy / len;
    const ny = dx / len;
    const steps = 72;

    const sampleAt = (u: number, offset: number) => {
      const arch = Math.sin(u * Math.PI) * arcLift;
      return {
        x: x1 + dx * u + nx * (arch + offset),
        y: y1 + dy * u + ny * (arch + offset),
      };
    };

    const grad = c.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, rgba(startRgb, 0.8));
    grad.addColorStop(0.5, rgba(mixCol(startRgb, endRgb, 0.5), 0.58));
    grad.addColorStop(1, rgba(endRgb, 0.86));

    c.save();
    c.globalCompositeOperation = 'screen';

    for (let s = 0; s < strands; s++) {
      const phaseShift = s * 1.65;
      const isCore = strands === 1 || s === 1;
      c.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const env = Math.sin(u * Math.PI);
        const wave = Math.sin(u * 15 - t * 2.8 + phaseShift) * (isCore ? 5.5 : 12.5) * env;
        const p = sampleAt(u, wave);
        if (i === 0) c.moveTo(p.x, p.y);
        else c.lineTo(p.x, p.y);
      }
      c.strokeStyle = grad;
      c.lineWidth = isCore ? 1.85 : 0.95;
      c.stroke();
    }

    // 14-minute tick graduations along ribbon spine
    for (let m = 2; m <= 12; m += 2) {
      const u = m / 14;
      const p = sampleAt(u, 0);
      const tick = m === 7 ? 7 : 3.5;
      c.strokeStyle = rgba(mixCol(startRgb, endRgb, u), m === 7 ? 0.65 : 0.32);
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(p.x - nx * tick, p.y - ny * tick);
      c.lineTo(p.x + nx * tick, p.y + ny * tick);
      c.stroke();
    }

    // Bidirectional light-lag packets
    const pulseAge = t - this.pulseStart;
    for (const dir of [1, -1] as const) {
      const base = (t * 0.22 + (dir < 0 ? 0.5 : 0)) % 1;
      const u = dir > 0 ? base : 1 - base;
      const p = sampleAt(u, Math.sin(u * 15 - t * 2.8) * 3.5 * Math.sin(u * Math.PI));
      const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 18);
      g.addColorStop(0, 'rgba(235, 255, 248, 0.92)');
      g.addColorStop(0.45, rgba(dir > 0 ? startRgb : endRgb, 0.36));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(p.x, p.y, 18, 0, TAU);
      c.fill();
    }

    // Fresh message burst traveling from #comms-panel toward Probe 1420 (or reply back)
    if (pulseAge >= 0 && pulseAge < 1.6) {
      const u = 1 - pulseAge / 1.6;
      const p = sampleAt(u, 0);
      const fade = Math.sin((1 - u) * Math.PI);
      const bg = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 28);
      bg.addColorStop(0, `rgba(255, 250, 232, ${(fade * 0.95).toFixed(3)})`);
      bg.addColorStop(0.5, rgba(endRgb, fade * 0.42));
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = bg;
      c.beginPath();
      c.arc(p.x, p.y, 28, 0, TAU);
      c.fill();
    }
    c.restore();
  }

  private drawPanelCoupler(c: CanvasRenderingContext2D, x: number, y: number, rgb: readonly [number, number, number], t: number): void {
    const pulse = 0.72 + 0.28 * Math.sin(t * 2.1);
    c.save();
    c.strokeStyle = rgba(rgb, 0.78 * pulse);
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(x - 10, y);
    c.lineTo(x + 2, y);
    c.moveTo(x + 2, y - 16);
    c.lineTo(x + 2, y + 16);
    c.stroke();

    c.fillStyle = 'rgba(232, 255, 246, 0.95)';
    c.beginPath();
    c.arc(x - 2, y, 3.4, 0, TAU);
    c.fill();
    c.restore();
  }

  private renderFrame(): void {
    const w = this.width;
    const h = this.height;
    if (w < 10 || h < 10) return;

    const c = this.ctx;
    c.clearRect(0, 0, w, h);

    // Detect newly added dialogue entries inside #comms-scroll to fire a signal pulse
    const entryCount = this.countCommsEntries();
    if (this.lastEntryCount >= 0 && entryCount > this.lastEntryCount) {
      this.pulseStart = this.elapsed;
    }
    this.lastEntryCount = entryCount;

    const hostRect = this.host.getBoundingClientRect();
    const commsEl = this.appRoot.querySelector<HTMLElement>('#comms-panel:not(.hidden)');
    const commsRect = commsEl?.getBoundingClientRect();
    const headerEl = commsEl?.querySelector<HTMLElement>('.comms-header');
    const headerRect = headerEl?.getBoundingClientRect();

    // Detect left-docked tuner panel so Probe 1420 centers gracefully inside the truly open sky
    const tunerEl = document.querySelector<HTMLElement>('#live-tune-panel:not([hidden])');
    const tunerRect = tunerEl?.getBoundingClientRect();
    const leftEdge = tunerRect && tunerRect.left < w * 0.35 ? tunerRect.right + 28 : w * 0.08;
    const rightEdge = commsRect ? commsRect.left - 24 : w * 0.62;
    const openSpan = Math.max(220, rightEdge - leftEdge);
    const skyMidX = leftEdge + openSpan * 0.44;
    const skyMidY = h * 0.44;

    this.applyOpticsZoom(skyMidX, skyMidY);

    const dockX = commsRect ? commsRect.left - hostRect.left : w * 0.66;
    const dockY = headerRect
      ? headerRect.top - hostRect.top + headerRect.height * 0.5
      : commsRect
        ? commsRect.top - hostRect.top + 32
        : h * 0.28;

    const t = this.elapsed;
    const mintRgb: readonly [number, number, number] = [118, 228, 198];
    const warmRgb: readonly [number, number, number] = [248, 192, 118];
    const coldRgb: readonly [number, number, number] = [132, 206, 250];
    const localRgb = mixCol(coldRgb, warmRgb, this.warmth01);
    const otherRgb = mixCol([112, 214, 240], mintRgb, Math.min(1, 0.45 + this.warmth01 * 0.55));

    c.save();
    c.globalAlpha = this.opacity;

    if (this.proposal === 'sibling_ribbon_twin_orbit') {
      const p1420x = skyMidX + Math.sin(t * 0.26) * Math.min(34, openSpan * 0.09);
      const p1420y = skyMidY - Math.min(72, h * 0.095) + Math.cos(t * 0.22) * 14;
      const p1419x = Math.max(leftEdge + 64, skyMidX - Math.min(82, openSpan * 0.22)) + Math.sin(t * 0.19 + 1.4) * 10;
      const p1419y = skyMidY + Math.min(92, h * 0.125) + Math.cos(t * 0.24) * 8;

      const port1420 = this.drawRotatingProbe(c, p1420x, p1420y, 38, t, otherRgb, localRgb, false);
      const port1419 = this.drawRotatingProbe(c, p1419x, p1419y, 26, -t * 0.72, localRgb, otherRgb, true);

      this.drawAdaptiveRibbon(c, port1419.portX, port1419.portY, port1420.portX, port1420.portY, t, localRgb, otherRgb, 3, -36);
      this.drawAdaptiveRibbon(c, p1420x + 30, p1420y - 8, dockX, dockY, t * 0.9, otherRgb, mintRgb, 1, -24);
      this.drawPanelCoupler(c, dockX, dockY, mintRgb, t);

      c.font = `600 9.5px ${MONO}`;
      c.textAlign = 'center';
      c.shadowColor = 'rgba(4, 8, 16, 0.92)';
      c.shadowBlur = 8;
      c.fillStyle = rgba(otherRgb, 0.92);
      c.fillText('OTHER ME · 14.0m', p1420x, p1420y - 54);
      c.fillStyle = rgba(localRgb, 0.88);
      c.fillText('LOCAL RELAY', p1419x, p1419y + 46);
    } else {
      const minimal = this.proposal === 'sibling_ribbon_carrier';
      const p1420x = skyMidX + Math.sin(t * 0.28) * Math.min(28, openSpan * 0.08);
      const p1420y = skyMidY - Math.min(48, h * 0.06) + Math.cos(t * 0.22) * 16;
      const port = this.drawRotatingProbe(c, p1420x, p1420y, minimal ? 42 : 48, t, otherRgb, localRgb, minimal);

      this.drawAdaptiveRibbon(
        c,
        port.portX,
        port.portY,
        dockX - 2,
        dockY,
        t,
        otherRgb,
        localRgb,
        minimal ? 1 : 3,
        minimal ? -14 : -22,
      );
      this.drawPanelCoupler(c, dockX, dockY, localRgb, t);

      c.font = `600 9.5px ${MONO}`;
      c.textAlign = 'center';
      c.shadowColor = 'rgba(4, 8, 16, 0.92)';
      c.shadowBlur = 8;
      c.fillStyle = rgba(otherRgb, 0.94);
      c.fillText(minimal ? 'CARRIER · 14.0 LIGHT-MIN' : 'OTHER ME · 14.0 LIGHT-MIN', p1420x, p1420y - (minimal ? 58 : 66));
    }

    c.restore();
  }

  dispose(): void {
    this.disposed = true;
    this.stopLoop();
    this.resetOpticsZoom();
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas.remove();
  }
}

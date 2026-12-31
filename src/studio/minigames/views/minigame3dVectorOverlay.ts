import { PHYSICS_LAWS_BY_ID } from './minigame2dLoupeOverlay';
import { drawGameplayLabOverlay, type GameplayLabSnapshot } from './MinigameGameplayLab';

const TAU = Math.PI * 2;

export interface TactileReticleState {
  pointerX01: number;
  pointerY01: number;
  shiftTuning: boolean;
  rippleX01: number;
  rippleY01: number;
  rippleAge01: number; // 0..1 when active, >=1 when inactive
}

export interface VectorHudSnapshot {
  minigameId: string;
  tuneA: number;
  tuneB: number;
  lock01: number;
  warmth01: number;
  orbitYaw: number;
  orbitPitch: number;
  elapsed: number;
  gameplaySnap?: GameplayLabSnapshot | null;
  tactile?: TactileReticleState | null;
}

/**
 * Optional translucent Zeiss Astrophysics Vector & Telemetry HUD overlay drawn cleanly
 * atop any of the 42 3D WebGL2 concept sculptures when the user toggles "📐 Vectors".
 * Pointer-transparent so orbit/zoom/Shift+Drag remain 100% unobstructed.
 */
export class Minigame3DVectorOverlay {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private enabled = false;
  private readonly history: number[] = [];

  constructor(private readonly host: HTMLElement) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'mgs-3d-vector-hud';
    Object.assign(this.canvas.style, { width: '100%', height: '100%', display: 'block' });
    this.canvas.hidden = true;
    this.host.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;
    this.resize();
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    this.canvas.hidden = !on;
    if (on) this.resize();
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  resize(): void {
    const w = Math.max(2, this.host.clientWidth || 1280);
    const h = Math.max(2, this.host.clientHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  render(s: VectorHudSnapshot): void {
    const hasGameplay = Boolean(s.gameplaySnap && (s.gameplaySnap.active || s.gameplaySnap.burst01 > 0.01));
    const hasTactile = Boolean(s.tactile && (s.tactile.shiftTuning || s.tactile.rippleAge01 < 1));
    if (!this.enabled && !hasGameplay && !hasTactile) {
      if (!this.canvas.hidden) this.canvas.hidden = true;
      return;
    }
    if (this.canvas.hidden) { this.canvas.hidden = false; this.resize(); }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.width / dpr;
    const h = this.canvas.height / dpr;
    const c = this.ctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    if (!this.enabled) {
      if (s.gameplaySnap) drawGameplayLabOverlay(c, w, h, s.gameplaySnap, s.warmth01);
      if (s.tactile) drawTactileReticle(c, w, h, s.tactile, s.tuneA, s.tuneB, s.warmth01);
      return;
    }

    this.history.push(s.lock01);
    if (this.history.length > 72) this.history.shift();

    const warm = Math.max(0, Math.min(1, (s.warmth01 - 0.18) / 0.72));
    const accent = warm > 0.38 ? '#f4bd78' : '#8ee2ff';
    const subtle = warm > 0.38 ? 'rgba(244, 189, 120, 0.30)' : 'rgba(142, 226, 255, 0.30)';
    const mint = '#8be9c0';
    const cx = w * 0.5;
    const cy = h * 0.49;
    const rad = Math.min(w, h) * 0.35;

    c.save();
    // 1) Precision celestial caliper arcs & RA/Dec compass ticks framing the 3D sculpture
    c.strokeStyle = subtle;
    c.lineWidth = 1;
    c.beginPath(); c.arc(cx, cy, rad, -0.55, 0.55); c.stroke();
    c.beginPath(); c.arc(cx, cy, rad, Math.PI - 0.55, Math.PI + 0.55); c.stroke();

    const azDeg = (((s.orbitYaw * 180) / Math.PI) % 360 + 360) % 360;
    const elDeg = (s.orbitPitch * 180) / Math.PI;
    for (let i = -8; i <= 8; i++) {
      const aR = i * 0.068;
      const major = i % 4 === 0;
      const len = major ? 10 : 5;
      c.strokeStyle = major ? accent : subtle;
      c.beginPath();
      c.moveTo(cx + Math.cos(aR) * (rad + 2), cy + Math.sin(aR) * (rad + 2));
      c.lineTo(cx + Math.cos(aR) * (rad + 2 + len), cy + Math.sin(aR) * (rad + 2 + len));
      c.moveTo(cx - Math.cos(aR) * (rad + 2), cy + Math.sin(aR) * (rad + 2));
      c.lineTo(cx - Math.cos(aR) * (rad + 2 + len), cy + Math.sin(aR) * (rad + 2 + len));
      c.stroke();
    }

    // 2) Live tuning vector arrows (Azimuth A & Phase B) around caliper ring
    const angA = -Math.PI * 0.5 + (s.tuneA - 0.5) * 1.8;
    const angB = Math.PI * 0.5 + (s.tuneB - 0.5) * 1.8;
    const drawMarker = (ang: number, label: string, color: string) => {
      const x1 = cx + Math.cos(ang) * (rad - 6);
      const y1 = cy + Math.sin(ang) * (rad - 6);
      const x2 = cx + Math.cos(ang) * (rad + 22);
      const y2 = cy + Math.sin(ang) * (rad + 22);
      c.strokeStyle = color; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.fillStyle = color;
      c.beginPath(); c.arc(x2, y2, 3, 0, TAU); c.fill();
      c.font = '600 9.5px ui-monospace, monospace';
      c.fillText(label, x2 + (Math.cos(ang) >= 0 ? 7 : -58), y2 + 3);
    };
    drawMarker(angA, `A ${(s.tuneA * 100).toFixed(0)}%`, accent);
    drawMarker(angB, `B ${(s.tuneB * 100).toFixed(0)}%`, mint);

    // 3) Top-right live Resonance Sparkline + Az/El readout card (below lock pill)
    const bx = w - 210, by = 92, bw = 186, bh = 54;
    c.fillStyle = 'rgba(4, 9, 17, 0.72)';
    c.fillRect(bx, by, bw, bh);
    c.strokeStyle = subtle; c.lineWidth = 1;
    c.strokeRect(bx, by, bw, bh);
    c.font = '600 9px ui-monospace, monospace';
    c.fillStyle = accent;
    c.fillText(`AZ ${azDeg.toFixed(1)}° · EL ${elDeg.toFixed(1)}°`, bx + 8, by + 13);
    c.strokeStyle = s.lock01 > 0.8 ? mint : accent;
    c.lineWidth = 1.5;
    c.beginPath();
    this.history.forEach((v, idx) => {
      const px = bx + 8 + (idx / 71) * (bw - 16);
      const py = by + bh - 8 - v * 28;
      if (idx === 0) c.moveTo(px, py); else c.lineTo(px, py);
    });
    c.stroke();

    // 4) Bottom-left Astrophysics Law blueprint banner
    const law = PHYSICS_LAWS_BY_ID[s.minigameId] ?? 'ZEISS 3D INSTRUMENT TELEMETRY';
    c.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    c.fillStyle = 'rgba(196, 224, 248, 0.84)';
    c.fillText(law, 24, h - 86);
    c.fillStyle = s.lock01 > 0.82 ? mint : accent;
    c.fillText(`LIVE RESONANCE ${(s.lock01 * 100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`, 24, h - 70);
    c.restore();
    if (s.gameplaySnap) drawGameplayLabOverlay(c, w, h, s.gameplaySnap, s.warmth01);
    if (s.tactile) drawTactileReticle(c, w, h, s.tactile, s.tuneA, s.tuneB, s.warmth01);
  }

  dispose(): void {
    this.canvas.remove();
  }
}

function drawTactileReticle(
  c: CanvasRenderingContext2D, w: number, h: number,
  t: TactileReticleState, tuneA: number, tuneB: number, warmth01: number
): void {
  const warm = Math.max(0, Math.min(1, (warmth01 - 0.18) / 0.72));
  const rgb = warm > 0.38 ? '244, 189, 120' : '142, 226, 255';
  c.save();
  if (t.rippleAge01 < 1) {
    const a = 1 - t.rippleAge01;
    const rx = t.rippleX01 * w, ry = t.rippleY01 * h;
    const r1 = 10 + t.rippleAge01 * 48;
    c.strokeStyle = `rgba(${rgb}, ${(a * 0.78).toFixed(2)})`;
    c.lineWidth = 1.6;
    c.beginPath(); c.arc(rx, ry, r1, 0, TAU); c.stroke();
    c.strokeStyle = `rgba(139, 233, 192, ${(a * 0.45).toFixed(2)})`;
    c.lineWidth = 1;
    c.beginPath(); c.arc(rx, ry, r1 * 0.56, 0, TAU); c.stroke();
  }
  if (t.shiftTuning) {
    const px = t.pointerX01 * w, py = t.pointerY01 * h;
    c.strokeStyle = `rgba(${rgb}, 0.72)`;
    c.lineWidth = 1.2;
    c.beginPath();
    c.arc(px, py, 24, 0, TAU);
    c.moveTo(px - 36, py); c.lineTo(px - 10, py);
    c.moveTo(px + 10, py); c.lineTo(px + 36, py);
    c.moveTo(px, py - 36); c.lineTo(px, py - 10);
    c.moveTo(px, py + 10); c.lineTo(px, py + 36);
    c.stroke();
    c.font = '600 9.5px ui-monospace, monospace';
    c.fillStyle = warm > 0.38 ? '#f4bd78' : '#8ee2ff';
    c.fillText(`TUNE A ${Math.round(tuneA * 100)}% · B ${Math.round(tuneB * 100)}%`, px + 30, py - 14);
  }
  c.restore();
}

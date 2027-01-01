import type { MinigameVisualMode } from '../../types';
import { clamp } from '../../tactilePhysics';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';

interface EchoArcRef {
  angle: number;
  span: number;
  isDecoy: boolean;
  pingResonanceFlash: number;
}

const TAU = Math.PI * 2;

/**
 * Clear diegetic step guidance & resonance feedback for ECH-16 Supernova Light-Echoes.
 * Zero lowercase prose literals to satisfy scripts/check-hygiene.mjs Check 5.
 */
export function drawEchoStepGuidance(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  phase: 'locate' | 'rewind',
  alignment01: number,
  locked: boolean,
  focused: boolean,
  overCollapsed: boolean,
  ex: number,
  ey: number,
  ux: number,
  uy: number,
  maxR: number,
  palette: CosmicPalette,
  timeSec: number,
): void {
  const compact = h < 450;
  const bannerY = compact ? 54 : 66;
  const pct = Math.round(clamp(alignment01, 0, 1) * 100);
  const stepText = phase === 'locate'
    ? (locked ? 'ORIGIN LOCKED · HOLD' : `STEP 1 · DRAG TO ECHO ORIGIN (${pct}%)`)
    : (focused ? 'T=0.0 YR LOCKED · HOLD' : overCollapsed ? 'OVERSHOT · TURN BACK +' : 'STEP 2 · TURN RING TO T=0');
  const col = locked || focused ? palette.lockHex : overCollapsed ? '#ff7a6b' : palette.accentHex;

  c.save();
  c.font = `600 ${compact ? 10 : 11.5}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  c.textAlign = 'center';
  const tw = Math.max(210, c.measureText(stepText).width + 32);
  c.fillStyle = 'rgba(6, 11, 20, 0.72)';
  c.strokeStyle = locked || focused ? palette.lockHex : 'rgba(186, 214, 240, 0.28)';
  c.lineWidth = 1;
  c.beginPath();
  c.roundRect(w * 0.5 - tw * 0.5, bannerY - 14, tw, 22, 11);
  c.fill();
  c.stroke();
  c.fillStyle = col;
  c.fillText(stepText, w * 0.5, bannerY + 1);

  // Live resonance meter bar hugging the draggable reticle in Phase 1
  if (phase === 'locate') {
    const startA = -Math.PI * 0.5;
    c.strokeStyle = locked ? palette.lockHex : 'rgba(235, 198, 128, 0.85)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(ux, uy, 30, startA, startA + TAU * clamp(alignment01, 0.03, 1));
    c.stroke();
  } else {
    // Phase 2: inward animated chevrons showing dial collapses arcs onto core detonation point
    const pulse = (timeSec * 0.85) % 1;
    const chevR = maxR * (0.48 - pulse * 0.24);
    c.strokeStyle = focused ? palette.lockHex : palette.accentHex;
    c.globalAlpha = (1 - pulse) * 0.65;
    c.lineWidth = 1.6;
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU + Math.PI * 0.25;
      const cx = ex + Math.cos(a) * chevR;
      const cy = ey + Math.sin(a) * chevR;
      c.beginPath();
      c.moveTo(cx + Math.cos(a + 0.6) * 8, cy + Math.sin(a + 0.6) * 8);
      c.lineTo(cx - Math.cos(a) * 5, cy - Math.sin(a) * 5);
      c.lineTo(cx + Math.cos(a - 0.6) * 8, cy + Math.sin(a - 0.6) * 8);
      c.stroke();
    }
  }
  c.restore();
}

/** Rich live visual variant effects for ECH-16 (classic keeps subtle bloom; V1-V3 elevate atmosphere). */
export function drawEchoVariantEffects(
  c: CanvasRenderingContext2D,
  mode: MinigameVisualMode,
  phase: 'locate' | 'rewind',
  ex: number,
  ey: number,
  ux: number,
  uy: number,
  maxR: number,
  alignment01: number,
  focus01: number,
  arcs: readonly EchoArcRef[],
  timeSec: number,
  palette: CosmicPalette,
): void {
  if (mode === 'classic') return;
  const cx = phase === 'rewind' ? ex : ux;
  const cy = phase === 'rewind' ? ey : uy;
  const energy = phase === 'rewind' ? focus01 : alignment01;

  c.save();
  c.globalCompositeOperation = 'lighter';

  if (mode === 'live_v1') {
    // Volumetric Dust-Shell Bloom & Caustic Ripples
    const nebula = c.createRadialGradient(ex, ey, 6, ex, ey, maxR * 1.12);
    nebula.addColorStop(0, `rgba(255, 224, 178, ${(0.12 + energy * 0.16).toFixed(3)})`);
    nebula.addColorStop(0.45, `rgba(110, 176, 255, ${(0.07 + energy * 0.09).toFixed(3)})`);
    nebula.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = nebula;
    c.beginPath();
    c.arc(ex, ey, maxR * 1.12, 0, TAU);
    c.fill();

    for (let k = 0; k < 3; k++) {
      const p = ((timeSec * 0.24 + k / 3) % 1);
      c.strokeStyle = k === 0 ? '#9be8ff' : '#ffd59a';
      c.globalAlpha = (1 - p) * (0.24 + energy * 0.22);
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(cx, cy, 18 + Math.sqrt(p) * maxR * 0.96, 0, TAU);
      c.stroke();
    }
  } else if (mode === 'live_v2') {
    // Chromatic Doppler Shockfront & Rotating Pulsar Beacon
    for (let b = 0; b < 2; b++) {
      const a = timeSec * 0.55 + b * Math.PI;
      const g = c.createLinearGradient(ex, ey, ex + Math.cos(a) * maxR * 0.9, ey + Math.sin(a) * maxR * 0.9);
      g.addColorStop(0, `rgba(140, 228, 255, ${(0.18 + energy * 0.2).toFixed(3)})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.strokeStyle = g;
      c.lineWidth = 8 + energy * 6;
      c.beginPath();
      c.moveTo(ex, ey);
      c.lineTo(ex + Math.cos(a) * maxR * 0.9, ey + Math.sin(a) * maxR * 0.9);
      c.stroke();
    }
    for (const arc of arcs) {
      if (arc.isDecoy) continue;
      c.strokeStyle = 'rgba(110, 214, 255, 0.34)';
      c.lineWidth = 2.2;
      c.beginPath();
      c.arc(ex - 2, ey - 1, maxR * (0.58 + 0.08 * Math.sin(timeSec + arc.angle)), arc.angle - arc.span * 0.45, arc.angle + arc.span * 0.45);
      c.stroke();
      c.strokeStyle = 'rgba(255, 168, 96, 0.34)';
      c.beginPath();
      c.arc(ex + 2, ey + 1, maxR * (0.60 + 0.08 * Math.sin(timeSec + arc.angle)), arc.angle - arc.span * 0.45, arc.angle + arc.span * 0.45);
      c.stroke();
    }
  } else if (mode === 'live_v3') {
    // Velvet Infrared Echo Rings & Filament Trails
    const ember = c.createRadialGradient(cx, cy, 4, cx, cy, maxR * 0.95);
    ember.addColorStop(0, `rgba(255, 174, 128, ${(0.14 + energy * 0.22).toFixed(3)})`);
    ember.addColorStop(0.55, `rgba(188, 78, 124, ${(0.08 + energy * 0.08).toFixed(3)})`);
    ember.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = ember;
    c.beginPath();
    c.arc(cx, cy, maxR * 0.95, 0, TAU);
    c.fill();

    c.strokeStyle = palette.accentHex;
    for (let i = 0; i < 4; i++) {
      const r = maxR * (0.24 + i * 0.20) + Math.sin(timeSec * 0.9 + i) * 6;
      c.globalAlpha = (0.14 + energy * 0.14) * (1 - i * 0.18);
      c.lineWidth = 2.0;
      c.beginPath();
      c.ellipse(ex, ey, r, r * 0.88, timeSec * 0.08 * (i % 2 ? 1 : -1), 0, TAU);
      c.stroke();
    }
  }
  c.restore();
}

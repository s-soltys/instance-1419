import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import type { MinigameVisualMode } from '../../types';
import { clamp } from '../../tactilePhysics';

const TAU = Math.PI * 2;

export interface ParallaxStarDrawRef {
  found: boolean;
  screenX: number;
  screenY: number;
  velX: number;
  velY: number;
}

/** Live visual variants for PRX-21 · Orbital Parallax Depth. */
export function drawParallaxVariantFx(
  c: CanvasRenderingContext2D,
  mode: MinigameVisualMode,
  cx: number,
  cy: number,
  apR: number,
  bx: number,
  stars: readonly ParallaxStarDrawRef[],
  timeSec: number,
  palette: CosmicPalette,
): void {
  if (mode === 'classic') return;
  c.save();
  c.globalCompositeOperation = 'lighter';

  if (mode === 'live_v1') {
    // Luminous Ephemeris Trails & Depth Halo
    c.strokeStyle = palette.accentHex;
    for (let k = 1; k <= 3; k++) {
      c.globalAlpha = 0.09 + 0.03 * Math.sin(timeSec + k);
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(cx, cy, apR * (k / 3), 0, TAU);
      c.stroke();
    }
    for (const s of stars) {
      c.strokeStyle = s.found ? palette.lockHex : '#b8e8ff';
      c.globalAlpha = s.found ? 0.45 : 0.24;
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(s.screenX, s.screenY);
      c.lineTo(s.screenX - s.velX * 22, s.screenY - s.velY * 22);
      c.stroke();
    }
  } else if (mode === 'live_v2') {
    // Chromatic Stereo Anaglyph Baseline (cyan/amber parallax ghosting, zero target spoilers)
    for (const s of stars) {
      const off = clamp(Math.hypot(s.velX, s.velY) * 9, 1.5, 9);
      c.globalAlpha = 0.34;
      c.fillStyle = '#58d8ff';
      c.beginPath();
      c.arc(s.screenX - off * Math.sign(bx || 1), s.screenY, 3.0, 0, TAU);
      c.fill();
      c.fillStyle = '#ffac5e';
      c.beginPath();
      c.arc(s.screenX + off * Math.sign(bx || 1), s.screenY, 3.0, 0, TAU);
      c.fill();
    }
    c.strokeStyle = 'rgba(255, 198, 128, 0.22)';
    c.lineWidth = 1.2;
    c.beginPath();
    c.arc(cx, cy, apR + 8, Math.PI * 0.14, Math.PI * 0.86);
    c.stroke();
  } else if (mode === 'live_v3') {
    // Velvet Observatory Astrolabe Field
    const rot = bx * 0.55 + timeSec * 0.08;
    c.strokeStyle = palette.accentHex;
    c.globalAlpha = 0.14;
    c.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.ellipse(cx, cy, apR * 1.05, apR * (0.28 + i * 0.26), rot + i * 0.52, 0, TAU);
      c.stroke();
    }
    const glow = c.createRadialGradient(cx, cy, apR * 0.1, cx, cy, apR * 1.08);
    glow.addColorStop(0, 'rgba(255, 214, 152, 0.09)');
    glow.addColorStop(0.65, 'rgba(116, 186, 255, 0.05)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(cx, cy, apR * 1.08, 0, TAU);
    c.fill();
  }
  c.restore();
}

export interface SeamGalaxyDrawRef {
  rx: number;
  ry: number;
  isForegroundDecoy?: boolean;
}

/** Live visual variants for SEM-17 · Horizon Seam Stitcher. */
export function drawSeamVariantFx(
  c: CanvasRenderingContext2D,
  mode: MinigameVisualMode,
  nCx: number,
  nCy: number,
  pCx: number,
  pCy: number,
  patchR: number,
  corr: number,
  aligned: boolean,
  galaxies: readonly SeamGalaxyDrawRef[],
  scalePx: number,
  relRot: number,
  relScale: number,
  drawScaleX: number,
  drawScaleY: number,
  timeSec: number,
  palette: CosmicPalette,
): void {
  if (mode === 'classic') return;
  c.save();
  c.globalCompositeOperation = 'lighter';

  if (mode === 'live_v1') {
    // Golden Suture Filaments connecting paired galaxies + curved glass shimmer
    for (const g of galaxies) {
      if (g.isForegroundDecoy) continue;
      const nx = nCx + g.rx * scalePx;
      const ny = nCy + g.ry * scalePx;
      const rx = g.rx * scalePx * drawScaleX * relScale;
      const ry = g.ry * scalePx * drawScaleY * relScale;
      const px = pCx + Math.cos(relRot) * rx - Math.sin(relRot) * ry;
      const py = pCy + Math.sin(relRot) * rx + Math.cos(relRot) * ry;
      const dist = Math.hypot(px - nx, py - ny);
      if (dist < 4 || dist > 260) continue;
      c.strokeStyle = aligned ? palette.lockHex : '#ffd78e';
      c.globalAlpha = clamp((1 - dist / 260) * 0.42 + corr * 0.25, 0.08, 0.62);
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(nx, ny);
      c.quadraticCurveTo((nx + px) * 0.5, (ny + py) * 0.5 - Math.sin(timeSec * 2 + nx) * 8, px, py);
      c.stroke();
    }
  } else if (mode === 'live_v2') {
    // Chromatic Interferometric Glass Plate + Moiré Calm Rings
    const calm = 1 - clamp(corr, 0, 1);
    c.strokeStyle = 'rgba(104, 224, 255, 0.36)';
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(pCx - 2, pCy - 1, patchR + 3, Math.PI * 0.6, Math.PI * 1.6);
    c.stroke();
    c.strokeStyle = 'rgba(255, 182, 108, 0.36)';
    c.beginPath();
    c.arc(pCx + 2, pCy + 1, patchR + 3, -Math.PI * 0.4, Math.PI * 0.6);
    c.stroke();
    for (let k = 0; k < 3; k++) {
      c.strokeStyle = aligned ? palette.lockHex : '#d8f0ff';
      c.globalAlpha = 0.14 + (1 - calm) * 0.18;
      c.lineWidth = 1;
      c.beginPath();
      c.arc(pCx, pCy, patchR * (0.42 + k * 0.22) + Math.sin(timeSec * 2 + k) * calm * 6, 0, TAU);
      c.stroke();
    }
  } else if (mode === 'live_v3') {
    // Deep Horizon Aurora Rim framing both sky plates
    const midX = (nCx + pCx) * 0.5;
    const midY = (nCy + pCy) * 0.5;
    const halo = c.createRadialGradient(midX, midY, patchR * 0.2, midX, midY, patchR * 1.85);
    halo.addColorStop(0, aligned ? 'rgba(138, 240, 200, 0.22)' : 'rgba(110, 198, 255, 0.14)');
    halo.addColorStop(0.55, 'rgba(232, 168, 104, 0.08)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = halo;
    c.beginPath();
    c.arc(midX, midY, patchR * 1.85, 0, TAU);
    c.fill();
  }
  c.restore();
}

export interface CepheidRefDrawItem {
  x: number;
  y: number;
  freqHz: number;
  phaseOffset: number;
}

/** Live visual variants for CEP-15 · Cepheid Distance Ladder. */
export function drawCepheidVariantFx(
  c: CanvasRenderingContext2D,
  mode: MinigameVisualMode,
  cx: number,
  cy: number,
  lensR: number,
  refs: readonly CepheidRefDrawItem[],
  selectedIdx: number | null,
  tempoMatched: boolean,
  elapsedSec: number,
  palette: CosmicPalette,
): void {
  if (mode === 'classic') return;
  c.save();
  c.globalCompositeOperation = 'lighter';

  if (mode === 'live_v1') {
    // Radiant Supergiant Coronas & expanding heartbeat rings on every Cepheid
    for (const r of refs) {
      const ph = ((elapsedSec * r.freqHz + r.phaseOffset) % 1 + 1) % 1;
      c.strokeStyle = palette.accentHex;
      c.globalAlpha = (1 - ph) * 0.42;
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(r.x, r.y, 12 + ph * 46, 0, TAU);
      c.stroke();
    }
  } else if (mode === 'live_v2') {
    // Photometric Prism Split & Spectral Bloom around central scope
    const rad = tempoMatched ? lensR * 1.18 : 68;
    c.strokeStyle = 'rgba(110, 218, 255, 0.36)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(cx - 2, cy, rad, Math.PI * 0.52, Math.PI * 1.48);
    c.stroke();
    c.strokeStyle = 'rgba(255, 194, 118, 0.36)';
    c.beginPath();
    c.arc(cx + 2, cy, rad, -Math.PI * 0.48, Math.PI * 0.48);
    c.stroke();
  } else if (mode === 'live_v3') {
    // Velvet Gold Distance-Rung Bridge arc connecting selected reference star to center scope
    const glow = c.createRadialGradient(cx, cy, 8, cx, cy, tempoMatched ? lensR * 1.5 : 140);
    glow.addColorStop(0, 'rgba(255, 224, 166, 0.16)');
    glow.addColorStop(0.55, 'rgba(218, 152, 86, 0.07)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(cx, cy, tempoMatched ? lensR * 1.5 : 140, 0, TAU);
    c.fill();
    if (selectedIdx !== null && refs[selectedIdx]) {
      const sel = refs[selectedIdx];
      c.strokeStyle = palette.lockHex;
      c.globalAlpha = 0.48;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(sel.x, sel.y);
      c.quadraticCurveTo((sel.x + cx) * 0.5, Math.min(sel.y, cy) - 42, cx, cy);
      c.stroke();
    }
  }
  c.restore();
}

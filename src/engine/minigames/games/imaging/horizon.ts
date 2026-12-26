import { clamp } from '../../tactilePhysics';
import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawRealGalaxyStamp } from '../../render/GalaxyStampAtlas';
import { drawOpticalStar } from '../../render/StarPSFAtlas';

type Brush = CanvasRenderingContext2D;

interface Galaxy {
  morph: 'spiral' | 'lenticular' | 'ring' | 'pair';
  size: number;
  spiralChirality: 1 | -1;
  tilt: number;
  tintHex: string;
}

export function paintGalaxy(
  c: Brush, x: number, y: number, g: Galaxy, angle: number, scale: number,
  flipX: number, flipY: number, ink: string, alpha: number, overlay: boolean, radius: number,
) {
  const size = radius * (0.127 + g.size * 0.0075) * scale;
  const stamp = g.morph === 'spiral' ? (g.spiralChirality > 0 ? 0 : 4)
    : g.morph === 'ring' ? 1 : g.morph === 'lenticular' ? 2 : 3;
  const aspect = g.morph === 'lenticular' ? 0.68 : g.morph === 'ring' ? 0.92 : g.morph === 'pair' ? 0.8 : 0.88;
  c.save();
  c.translate(x, y);
  // Mirror the local tilt, not just the centroid, before rotating the field.
  c.rotate(angle);
  c.scale(flipX, flipY);
  c.rotate(g.tilt);
  c.scale(1, aspect);
  const loaded = drawRealGalaxyStamp(c, stamp, 0, 0, size, {
    alpha, tintHex: overlay ? ink : undefined, additive: true,
  });
  if (!loaded) drawOpticalStar(c, 0, 0, 9, { spectralClass: overlay ? 'B' : 'G', spikes: 4, alpha });
  c.scale(1, 1 / aspect);
  c.strokeStyle = ink;
  c.globalAlpha = alpha * 0.75;
  c.lineWidth = 1;
  const t0 = size * 0.63;
  const t1 = size * 0.77;
  c.beginPath();
  c.moveTo(-t1, 0); c.lineTo(-t0, 0); c.moveTo(t0, 0); c.lineTo(t1, 0);
  c.moveTo(0, -t1 * aspect); c.lineTo(0, -t0 * aspect);
  c.moveTo(0, t0 * aspect); c.lineTo(0, t1 * aspect);
  c.stroke();
  c.restore();
}

/** The fixed field receives a complementary pin. Only a centred pair
 * makes a closed bullseye, independently of scale and orientation. */
export function drawRegistration(
  c: Brush, x: number, y: number, ink: string, movable: boolean, centered: boolean,
) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = ink;
  c.fillStyle = ink;
  c.lineWidth = 1.3;
  c.beginPath();
  if (movable) {
    c.arc(0, 0, 3, 0, Math.PI * 2);
    c.fill();
  } else {
    c.arc(0, 0, 10, 0, Math.PI * 2);
    c.stroke();
  }
  if (!movable || !centered) {
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI / 2);
      c.beginPath();
      c.moveTo(movable ? 8 : 12, 0);
      c.lineTo(movable ? 12 : 20, 0);
      c.stroke();
    }
  }
  c.restore();
}

export function drawRegistrationGuide(
  c: Brush, px: number, py: number, nx: number, ny: number, radius: number, palette: CosmicPalette,
) {
  const d = Math.hypot(nx - px, ny - py);
  c.save();
  c.translate(px, py);
  c.rotate(Math.atan2(ny - py, nx - px));
  if (d > radius * 2 + 14) {
    c.strokeStyle = palette.accentHex;
    c.lineWidth = 1;
    c.globalAlpha = 0.68;
    const steps = clamp(Math.floor((d - radius * 2 - 7) / 10), 1, 3);
    for (let k = 0; k < steps; k++) {
      const x = d * 0.5 + (k - (steps - 1) / 2) * 10;
      c.beginPath(); c.moveTo(x - 2, -4); c.lineTo(x + 2, 0); c.lineTo(x - 2, 4); c.stroke();
    }
  } else if (d > 25) {
    c.strokeStyle = '#d1e4ff';
    c.globalAlpha = 0.62;
    c.setLineDash([2, 5]);
    c.beginPath(); c.moveTo(14, 0); c.lineTo(d - 12, 0); c.stroke();
  }
  c.restore();
}

/** The graduated annular sector is the remaining correction. */
export function drawCorrection(
  c: Brush, x: number, y: number, r: number, from: number, to: number, color: string,
) {
  c.save();
  c.translate(x, y);
  const dir = to > from ? 1 : -1;
  c.strokeStyle = color;
  c.globalAlpha = 0.34;
  c.lineWidth = 4;
  c.beginPath();
  c.arc(0, 0, r, from, to, dir < 0);
  c.stroke();
  c.rotate(to);
  c.globalAlpha = 1;
  c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(r - 8, -dir * 4); c.lineTo(r, 0); c.lineTo(r + 8, -dir * 4); c.stroke();
  c.restore();
}

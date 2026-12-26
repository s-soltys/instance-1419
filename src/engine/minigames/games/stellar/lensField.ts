import { clamp, createSeededRng } from '../../tactilePhysics';

const TAU = Math.PI * 2;

export interface LensCandidate {
  angle: number;
  distance: number;
  nx: number;
  ny: number;
  quadCtrlDx: number;
  quadCtrlDy: number;
  traceX: number;
  traceY: number;
}

/** Separate screen space for the star and the readout lets the galaxy stay unobstructed. */
export function lensGeometry(w: number, h: number) {
  const scale = clamp(Math.min(w / 1280, h / 720), 0.62, 1.5);
  const r = Math.min(w * 0.17, h * 0.238);
  return {
    cx: w * 0.5, cy: h * 0.535, rx: r * 1.16, ry: r * 0.85,
    traceW: 143 * scale, traceH: 32 * scale, scale,
  };
}

export function layoutLenses(stars: LensCandidate[], w: number, h: number) {
  const g = lensGeometry(w, h);
  for (const s of stars) {
    const dx = Math.cos(s.angle) * g.rx * s.distance;
    const dy = Math.sin(s.angle) * g.ry * s.distance;
    s.nx = (g.cx + dx) / w;
    s.ny = (g.cy + dy) / h;
    s.quadCtrlDx = -dy * 0.24 / w;
    s.quadCtrlDy = dx * 0.24 / h;
  }
  for (const side of [-1, 1]) {
    const column = stars.filter(s => (s.nx < 0.5 ? -1 : 1) === side).sort((a, b) => a.ny - b.ny);
    const step = Math.min(g.ry * 1.33, h * 0.47 / Math.max(1, column.length - 1));
    column.forEach((s, i) => {
      const row = i - (column.length - 1) / 2;
      const gap = g.rx * (1.66 - 0.058 * row ** 2);
      s.traceY = g.cy + row * step;
      s.traceX = g.cx + side * Math.min(gap + g.traceW * 0.5, w * 0.47 - g.traceW * 0.5);
    });
  }
}

export function candidateDistance(s: LensCandidate, x: number, y: number, w: number, h: number) {
  const g = lensGeometry(w, h);
  const dx = Math.max(0, Math.abs(x - s.traceX) - g.traceW * 0.5);
  const dy = Math.max(0, Math.abs(y - s.traceY) - g.traceH * 0.5);
  return Math.min(Math.hypot(x - s.nx * w, y - s.ny * h), Math.hypot(dx, dy) * 2);
}

// Multiple blue arcs with a broken inner counter-image. Fixed in telescope space,
// independent of which stars happen to be lensed in this observation.
let lens: HTMLCanvasElement | undefined;
function caustics() {
  if (typeof document === 'undefined') return;
  const image = document.createElement('canvas');
  image.width = image.height = 768;
  const c = image.getContext('2d');
  if (!c) return;
  const rng = createSeededRng('refsdal-fold');
  c.translate(384, 384);
  c.lineCap = 'round';
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 13; i++) {
    c.rotate(rng() * TAU);
    const mid = 181 + rng() * 83;
    const length = i % 4 === 0 ? 1.38 : 0.24 + 0.42 * rng();
    c.strokeStyle = i % 3 === 0 ? '#91e5ff' : '#6898fa';
    for (let j = 0; j < 220; j++) {
      const t = rng() - 0.5;
      const angle = t * length;
      const scatter = rng() + rng() + rng() - 1.5;
      const radius = mid + scatter * 8 + Math.sin(17 * t) * 1.3;
      c.lineWidth = j % 3 === 0 ? 12 : 1 + rng() * 4;
      c.globalAlpha = (j % 3 === 0 ? 0.02 : 0.11) * (1 - 4 * t * t);
      c.beginPath();
      c.arc(0, 0, radius, angle, angle + rng() * length * 0.17);
      c.stroke();
    }
  }
  lens = image;
  return image;
}

export function drawLensedArcs(
  c: CanvasRenderingContext2D, g: ReturnType<typeof lensGeometry>, tilt: number, progress: number
) {
  const stamp = lens ?? caustics();
  if (!stamp) return;
  const r = g.rx * (1.29 - progress * 0.65);
  c.save();
  c.translate(g.cx, g.cy);
  c.rotate(tilt);
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = 0.8 - progress * 0.5;
  c.drawImage(stamp, -r, -r * 0.78, r * 2, r * 1.56);
  c.restore();
}

export function drawSignalLeader(
  c: CanvasRenderingContext2D, x: number, y: number, star: LensCandidate,
  g: ReturnType<typeof lensGeometry>, color: string, active: boolean
) {
  const dir = x >= g.cx ? 1 : -1;
  const finalX = star.traceX - dir * (g.traceW / 2 + 5);
  const finalY = star.traceY;
  const theta = Math.atan2(finalY - y, finalX - x);
  c.save();
  c.strokeStyle = color;
  c.globalAlpha = active ? 0.9 : 0.46;
  c.lineWidth = active ? 1.45 : 1;
  c.beginPath();
  c.moveTo(x + Math.cos(theta) * 19 * g.scale, y + Math.sin(theta) * 19 * g.scale);
  c.lineTo(finalX - dir * 16, finalY);
  c.lineTo(finalX, finalY);
  c.stroke();
  c.fillStyle = color;
  c.fillRect(finalX - 1, finalY - 2, 2, 4);
  c.restore();
}

import { clamp } from '../../shared/math';

export type DreamSurfaceKind = 'rain_glass' | 'damp_plaster' | 'worn_wood' | 'fogged_mirror';

export interface DreamStampRgb {
  r: number;
  g: number;
  b: number;
}

export interface VolumetricStampBank {
  deep: HTMLCanvasElement;
  mid: HTMLCanvasElement;
  warm: HTMLCanvasElement;
  wisp: HTMLCanvasElement;
  ash: HTMLCanvasElement;
  surfaces: Record<DreamSurfaceKind, HTMLCanvasElement>;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mixRgb(a: DreamStampRgb, b: DreamStampRgb, t: number): DreamStampRgb {
  const k = clamp(t, 0, 1);
  return {
    r: Math.round(a.r + (b.r - a.r) * k),
    g: Math.round(a.g + (b.g - a.g) * k),
    b: Math.round(a.b + (b.b - a.b) * k),
  };
}

function rgba(c: DreamStampRgb, a: number): string {
  return `rgba(${c.r},${c.g},${c.b},${clamp(a, 0, 1).toFixed(3)})`;
}

function buildCloudPuff(size: number, primary: DreamStampRgb, secondary: DreamStampRgb, seed: number, elongated: boolean): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const rand = mulberry32(seed);
  const cx = size * 0.5;
  const cy = size * 0.5;
  const lobes = elongated ? 14 : 18;
  for (let i = 0; i < lobes; i++) {
    const t = i / lobes;
    const ang = rand() * Math.PI * 2;
    const dist = (0.04 + rand() * 0.27) * size;
    const lx = cx + Math.cos(ang) * dist * (elongated ? 1.34 : 1.0);
    const ly = cy + Math.sin(ang) * dist * (elongated ? 0.52 : 0.88);
    const r = size * (elongated ? 0.16 + rand() * 0.2 : 0.18 + rand() * 0.25);
    const col = mixRgb(primary, secondary, t * 0.65 + rand() * 0.25);
    const alpha = elongated ? 0.08 + rand() * 0.09 : 0.085 + rand() * 0.11;

    const grad = g.createRadialGradient(lx, ly, r * 0.06, lx, ly, r);
    grad.addColorStop(0, rgba(col, alpha));
    grad.addColorStop(0.56, rgba(col, alpha * 0.45));
    grad.addColorStop(1, rgba(col, 0));
    g.fillStyle = grad;
    g.beginPath();
    g.arc(lx, ly, r, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

function buildSurfaceStamp(kind: DreamSurfaceKind, seed: number): HTMLCanvasElement {
  const size = 192;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;
  const rand = mulberry32(seed);

  if (kind === 'rain_glass') {
    g.fillStyle = 'rgba(26, 33, 56, 0.55)';
    g.fillRect(0, 0, size, size);
    g.strokeStyle = 'rgba(204, 218, 240, 0.14)';
    g.lineWidth = 1;
    for (let i = 0; i < 36; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 18 + rand() * 38;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - len * 0.12, y + len);
      g.stroke();
    }
    for (let i = 0; i < 42; i++) {
      g.fillStyle = `rgba(225, 232, 248, ${(0.08 + rand() * 0.14).toFixed(3)})`;
      g.beginPath();
      g.arc(rand() * size, rand() * size, 1 + rand() * 2.2, 0, Math.PI * 2);
      g.fill();
    }
  } else if (kind === 'damp_plaster') {
    g.fillStyle = 'rgba(34, 34, 48, 0.58)';
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 24; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 14 + rand() * 32;
      const grad = g.createRadialGradient(x, y, 2, x, y, r);
      const warm = rand() > 0.5;
      grad.addColorStop(0, warm ? 'rgba(182, 148, 114, 0.11)' : 'rgba(18, 22, 36, 0.18)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    for (let i = 0; i < 180; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(240, 224, 200, 0.045)' : 'rgba(8, 10, 18, 0.06)';
      g.fillRect(rand() * size, rand() * size, 2, 2);
    }
  } else if (kind === 'worn_wood') {
    g.fillStyle = 'rgba(38, 28, 24, 0.62)';
    g.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 3) {
      const wave = Math.sin(y * 0.09) * 6;
      g.strokeStyle = y % 6 === 0 ? 'rgba(218, 168, 114, 0.09)' : 'rgba(16, 12, 12, 0.14)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(0, y);
      g.quadraticCurveTo(size * 0.5, y + wave, size, y);
      g.stroke();
    }
    g.strokeStyle = 'rgba(232, 186, 130, 0.14)';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(size * 0.62, size * 0.54, 22, 0, Math.PI * 2);
    g.stroke();
  } else {
    g.fillStyle = 'rgba(36, 42, 62, 0.58)';
    g.fillRect(0, 0, size, size);
    const sheen = g.createLinearGradient(0, 0, size, size);
    sheen.addColorStop(0, 'rgba(210, 220, 242, 0.14)');
    sheen.addColorStop(0.5, 'rgba(165, 178, 210, 0.04)');
    sheen.addColorStop(1, 'rgba(220, 198, 174, 0.12)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, size, size);
    g.strokeStyle = 'rgba(225, 232, 245, 0.09)';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(size * 0.5, size * 0.55, 42, -2.5, -0.5);
    g.stroke();
  }

  g.globalCompositeOperation = 'destination-in';
  const mask = g.createRadialGradient(size * 0.5, size * 0.5, size * 0.12, size * 0.5, size * 0.5, size * 0.49);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.58, 'rgba(255,255,255,0.72)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = mask;
  g.fillRect(0, 0, size, size);
  g.globalCompositeOperation = 'source-over';
  return c;
}

let sharedStamps: VolumetricStampBank | null = null;

export function getSharedCloudStamps(palette: {
  cloudDeep: DreamStampRgb;
  cloudMid: DreamStampRgb;
  cloudSilver: DreamStampRgb;
  warmOchre: DreamStampRgb;
  warmCream: DreamStampRgb;
  ashDark: DreamStampRgb;
  ashCool: DreamStampRgb;
}): VolumetricStampBank | null {
  if (typeof document === 'undefined') return null;
  if (sharedStamps) return sharedStamps;
  sharedStamps = {
    deep: buildCloudPuff(192, palette.cloudDeep, palette.cloudMid, 9101, false),
    mid: buildCloudPuff(192, palette.cloudMid, palette.cloudSilver, 9111, false),
    warm: buildCloudPuff(192, palette.warmOchre, palette.warmCream, 9123, false),
    wisp: buildCloudPuff(192, palette.cloudSilver, palette.warmCream, 9137, true),
    ash: buildCloudPuff(192, palette.ashDark, palette.ashCool, 9151, false),
    surfaces: {
      rain_glass: buildSurfaceStamp('rain_glass', 9201),
      damp_plaster: buildSurfaceStamp('damp_plaster', 9202),
      worn_wood: buildSurfaceStamp('worn_wood', 9203),
      fogged_mirror: buildSurfaceStamp('fogged_mirror', 9204),
    },
  };
  return sharedStamps;
}

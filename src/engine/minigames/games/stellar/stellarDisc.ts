import { clamp, createSeededRng } from '../../tactilePhysics';
import type { SpectralClass } from '../../types';
import { drawLimbDarkenedStar } from '../../render/StarPSFAtlas';

const cache = new Map<SpectralClass, HTMLCanvasElement>();
const THEME = {
  O: [97, 152, 255], B: [117, 169, 255], A: [162, 200, 255], F: [255, 219, 152],
  G: [255, 169, 71], K: [255, 121, 51], M: [255, 91, 47], LOCK: [109, 252, 205], ALERT: [255, 103, 66],
} satisfies Record<SpectralClass, number[]>;

// A monochromatic convection map. Two scales of correlated grain keep photospheric
// detail visible at 1x without crawling as a disc passes through fractional pixels.
function makeSurface(cls: SpectralClass): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (!ctx?.createImageData) return null;
  const rand = createSeededRng('stellar:' + cls);
  const image = ctx.createImageData(384, 384);
  const rgb = THEME[cls];
  const field = Float32Array.from({ length: 128 * 128 }, () => rand() - 0.5);
  const granule = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const i = ix + iy * 128;
    const tx = x - ix, ty = y - iy;
    return (field[i] * (1 - tx) + field[i + 1] * tx) * (1 - ty)
      + (field[i + 128] * (1 - tx) + field[i + 129] * tx) * ty;
  };
  const theta = rand() * 6;
  for (let j = 0; j < 384; j++) {
    for (let i = 0; i < 384; i++) {
      const x = (i - 191.5) / 80, y = (j - 191.5) / 80;
      const r2 = x * x + y * y;
      if (r2 > 5.76) continue;
      const r = Math.sqrt(r2);
      const idx = (i + j * 384) * 4;
      if (r > 1) {
        const a = Math.atan2(y, x) + theta;
        const ray = 0.61 + 0.16 * Math.sin(a * 7) + 0.09 * Math.sin(a * 19) + 0.05 * Math.sin(a * 121);
        const emission = Math.exp((1 - r) * 16) * 0.62 + Math.exp((1 - r) * 3.8) * 0.67;
        for (let c = 0; c < 3; c++) image.data[idx + c] = rgb[c];
        image.data[idx + 3] = 255 * emission * ray * clamp((2.4 - r) * 3, 0, 1);
      } else {
        const mu = Math.sqrt(1 - r2);
        const conv = granule(58 + x * 25, 58 + y * 25) * 0.31
          + granule(58 + x * 7, 58 + y * 7) * 0.19 + (rand() - 0.5) * 0.16;
        const hot = 0.82 * mu + conv * 0.76;
        for (let c = 0; c < 3; c++) {
          const channel = rgb[c];
          image.data[idx + c] = (channel + (255 - channel) * hot) * (0.62 + mu * 0.48 + conv * 0.29);
        }
        image.data[idx + 3] = 255;
      }
    }
  }
  ctx.putImageData(image, 0, 0);
  // Translucent arches of plasma silhouetted against the corona.
  ctx.translate(192, 192);
  ctx.strokeStyle = 'rgb(' + rgb + ')';
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) {
    ctx.rotate(rand() * 6);
    const arch = 3 + rand() ** 3 * 26;
    for (let n = 0; n < 7; n++) {
      ctx.lineWidth = 0.7 + rand() * 2;
      ctx.globalAlpha = 0.02 + rand() * 0.046;
      ctx.beginPath();
      ctx.moveTo(77, -9);
      ctx.bezierCurveTo(78 + arch + rand() * 6, -6, 80 + arch, 5 + rand() * 9, 77, 9);
      ctx.stroke();
    }
  }
  cache.set(cls, canvas);
  return canvas;
}

export function drawStellarDisc(
  ctx: CanvasRenderingContext2D, x: number, y: number, r: number, cls: SpectralClass, alpha = 1
): void {
  if (r < 5 || alpha <= 0.003) {
    drawLimbDarkenedStar(ctx, x, y, r, cls, alpha);
    return;
  }
  const stamp = cache.get(cls) ?? makeSurface(cls);
  if (!stamp) return drawLimbDarkenedStar(ctx, x, y, r, cls, alpha);
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.drawImage(stamp, x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
  ctx.restore();
}

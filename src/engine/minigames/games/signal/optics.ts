import { clamp } from '../../tactilePhysics';

export const TAU = Math.PI * 2;
export const MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';

/** Bake slowly varying optical surfaces once. Transparent pixels retain zero alpha. */
export function surface(
  width: number, height: number,
  paint: (pixels: Uint8ClampedArray, index: number, u: number, v: number) => void,
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx?.createImageData || !ctx.putImageData) return null;
  const img = ctx.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      paint(img.data, (x + y * width) * 4, (x + 0.5) / width, (y + 0.5) / height);
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

/** One neutral falloff for lens edging across the optical instruments. */
let glass: HTMLCanvasElement | null = null;
export function lens(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  glass ??= surface(512, 512, (p, i, u, v) => {
    const d = Math.hypot(u - .5, v - .5) * 2;
    if (d >= 1) return;
    const edge = d ** 8;
    const light = (1 - u) * (1 - v) * (0.25 + 0.75 * edge);
    p[i] = 4 + 66 * light;
    p[i + 1] = 9 + 103 * light;
    p[i + 2] = 20 + 133 * light;
    p[i + 3] = 76 + 120 * edge;
  });
  if (glass) ctx.drawImage(glass, x - r, y - r, r * 2, r * 2);
}

/** Soft-edged light in a finite set of instrument tints. Tint keys are fixed by callers. */
const beams = new Map<string, HTMLCanvasElement>();
export function bloom(
  ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rgb: string, alpha: number
): void {
  if (alpha < .005) return;
  let img = beams.get(rgb);
  if (!img) {
    const [r, g, b] = rgb.split(',').map(Number);
    const spot = surface(96, 96, (p, i, u, v) => {
      const t = Math.max(0, 1 - 4 * ((u - .5) ** 2 + (v - .5) ** 2));
      p[i] = r;
      p[i + 1] = g;
      p[i + 2] = b;
      p[i + 3] = 255 * t ** 3;
    });
    if (!spot) return;
    if (beams.size >= 24) beams.clear();
    beams.set(rgb, spot);
    img = spot;
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha *= clamp(alpha, 0, 1);
  ctx.drawImage(img, x - rx, y - ry, rx * 2, ry * 2);
  ctx.restore();
}

export function circle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
}

export function rule(
  ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number
): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function lazySurface(...args: Parameters<typeof surface>) {
  let image: HTMLCanvasElement | null = null;
  return () => (image ??= surface(...args));
}

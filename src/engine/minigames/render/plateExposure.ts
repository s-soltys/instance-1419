/** Keep the plate's aspect ratio even when a wide display exceeds the cache budget. */
export function plateSize(w: number, h: number): [number, number] {
  const scale = Math.min(1, 1920 / w, 1200 / h);
  return [Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale))];
}

/**
 * Sharp is painted over defocused light using source-over. Compensate for
 * occlusion so a focusing ring can't make the sky jump in brightness at either
 * endpoint. Preserve the mid-focus light of the old double exposure.
 */
export function exposureWeights(opacity: number, blurMix: number) {
  const gain = opacity * (1 + .62 * (1 - opacity));
  const sharp = gain * (1 - blurMix);
  return { sharp, blur: sharp === 1 ? 0 : gain * blurMix / (1 - sharp) };
}

let cachedGrainCanvas: HTMLCanvasElement | null = null;

export function getCachedGrainCanvas(): HTMLCanvasElement | null {
  if (cachedGrainCanvas) return cachedGrainCanvas;
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas?.getContext('2d');
  if (!canvas || !ctx || typeof ctx.createImageData !== 'function' || typeof ctx.putImageData !== 'function') {
    return null;
  }
  const img = ctx.createImageData(size, size);
  const data = img.data;
  let seed = 141908;
  for (let i = 0; i < size * size; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const n = (seed >>> 24) & 0xff;
    const idx = i * 4;
    data[idx] = n;
    data[idx + 1] = n;
    data[idx + 2] = Math.min(255, n + 10);
    data[idx + 3] = 28;
  }
  ctx.putImageData(img, 0, 0);
  cachedGrainCanvas = canvas;
  return canvas;
}

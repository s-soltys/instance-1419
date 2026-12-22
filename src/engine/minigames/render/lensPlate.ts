import type { getPlateCanvasPair } from './BackdropCachePipeline';

/** Use a square source for the rotating annuli, independent of the window's aspect ratio. */
export function drawLensPlate(
  ctx: CanvasRenderingContext2D,
  pair: ReturnType<typeof getPlateCanvasPair>,
  cx: number, cy: number, radius: number, blur: number, alpha: number, gpu: boolean
): void {
  const size = radius * 2.24;
  const x = cx - size / 2;
  const y = cy - size / 2;
  if (gpu) {
    // The clipping path is the annulus. Reveal the synchronized Three layer below the markings.
    ctx.clearRect(x, y, size, size);
  } else if (pair && typeof ctx.drawImage === 'function') {
    ctx.globalAlpha = alpha;
    ctx.drawImage(blur < 0.03 ? pair.sharp : pair.blurred, x, y, size, size);
    if (blur >= 0.03 && blur < 0.97) {
      ctx.globalAlpha = alpha * (1 - blur);
      ctx.drawImage(pair.sharp, x, y, size, size);
    }
  } else {
    ctx.fillStyle = 'rgba(24, 49, 74, 0.5)';
    ctx.fillRect(x, y, size, size);
  }
  ctx.globalAlpha = 1;
}

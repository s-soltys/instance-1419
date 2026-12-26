import { clamp, createSeededRng } from '../../tactilePhysics';

// One deterministic turbulence field, shared by silhouette dust and light echoes.
let cloud: HTMLCanvasElement | undefined;
let echo: HTMLCanvasElement | undefined;
function bakeDust(isEcho: boolean) {
  if (typeof document === 'undefined') return;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 320;
  const c = canvas.getContext('2d');
  if (!c?.createImageData) return;
  const rng = createSeededRng('orbital-dust');
  const noise = Float32Array.from({ length: 65536 }, () => rng() - 0.5);
  const sample = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const i = ((iy & 255) << 8) | (ix & 255);
    const u = x - ix, v = y - iy;
    const tx = u * u * (3 - 2 * u), ty = v * v * (3 - 2 * v);
    return ((1 - tx) * noise[i] + tx * noise[(i + 1) & 65535]) * (1 - ty)
      + ((1 - tx) * noise[(i + 256) & 65535] + tx * noise[(i + 257) & 65535]) * ty;
  };
  const img = c.createImageData(320, 320);
  for (let j = 0; j < 320; j++) {
    for (let i = 0; i < 320; i++) {
      const x = (i - 159.5) / 160;
      const y = (j - 159.5) / 160;
      const r = Math.sqrt(x * x + y * y);
      if (r > 1) continue;
      const coarse = sample(x * 3, y * 3);
      let u = (x + 0.23 * coarse) * 9, v = (y + 0.37 * coarse) * 9;
      let density = coarse * 0.7;
      for (let layer = 0; layer < 5; layer++) {
        const n = sample(u, v);
        density += n * (0.8 - layer * 0.12);
        const nx = u * 1.65 + v * 1.23;
        v = (v * 1.65 - u * 1.23) + n * 0.63;
        u = nx;
      }
      const gas = clamp(0.52 + density * 0.67, 0, 1);
      const idx = (j * 320 + i) * 4;
      if (isEcho) {
        const blue = clamp(gas * 1.36 - 0.28, 0, 1);
        img.data[idx] = 92 + blue * 136;
        img.data[idx + 1] = 154 + blue * 89;
        img.data[idx + 2] = 223 + blue * 32;
        img.data[idx + 3] = 255 * blue * Math.pow(1 - r * r, 2);
      } else {
        const d = r - 0.655 + density * 0.22;
        const hot = Math.exp(-d * d * 38) * (0.2 + 0.4 * gas + x * 0.12) + Math.max(0, gas - 0.31) * 0.26;
        img.data[idx] = 14 + hot * 252;
        img.data[idx + 1] = 9 + hot * 159;
        img.data[idx + 2] = 12 + hot * 72;
        img.data[idx + 3] = 255 * clamp(1.05 - 2 * d, 0, 1) * clamp((1 - r) * 5, 0, 1) * (1 - gas * 0.34);
      }
    }
  }
  c.putImageData(img, 0, 0);
  if (isEcho) echo = canvas;
  else cloud = canvas;
  return canvas;
}

export function drawDustPatch(
  c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, tilt: number,
  isEcho: boolean, alpha = 1
) {
  const stamp = (isEcho ? echo : cloud) ?? bakeDust(isEcho);
  if (!stamp) return;
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.globalAlpha = clamp(alpha, 0, 1);
  if (isEcho) c.globalCompositeOperation = 'lighter';
  c.drawImage(stamp, -rx, -ry, 2 * rx, 2 * ry);
  c.restore();
}

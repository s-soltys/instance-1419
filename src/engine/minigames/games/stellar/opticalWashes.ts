/** Cache in local coordinates. Motion, focus and mechanical translation are
 * canvas transforms, so they never invalidate a wash. The context owns all
 * entries, including the small fixed set of chart positions. */
type Ramp = ReadonlyArray<readonly [number, string]>;
const washes = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasGradient>>();
const PLATE: Ramp = [[0, 'rgba(3,10,18,0.04)'], [1, 'rgba(3,10,18,0.47)']];

export function opticalWash(
  c: CanvasRenderingContext2D,
  key: string,
  shape: 'vertical' | 'horizontal' | 'diagonal' | 'radial',
  stops: Ramp = PLATE
) {
  let fields = washes.get(c);
  if (!fields) {
    fields = new Map();
    washes.set(c, fields);
  }
  const known = fields.get(key);
  if (known) return known;
  const gradient = shape === 'radial' ? c.createRadialGradient(0, 0, 0, 0, 0, 1)
    : shape === 'vertical' ? c.createLinearGradient(0, 0, 0, 1)
    : shape === 'horizontal' ? c.createLinearGradient(-1, 0, 1, 0)
    : c.createLinearGradient(-1, -1, 1, 1);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  fields.set(key, gradient);
  return gradient;
}

export function paintWash(
  c: CanvasRenderingContext2D, key: string, x: number, y: number, w: number, h: number, stops?: Ramp,
) {
  c.save();
  c.translate(x, y);
  c.scale(w, h);
  c.fillStyle = opticalWash(c, key, 'vertical', stops);
  c.fillRect(0, 0, 1, 1);
  c.restore();
}

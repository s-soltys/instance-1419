/** Small numeric helpers shared by engine, UI and studios (previously copy-pasted per file). */

/** Clamps `v` to `[lo, hi]`. NaN passes through. */
export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Clamps `v` to `[0, 1]`. NaN passes through. */
export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/** Clamps `v` to `[0, 1]`, mapping NaN and ±Infinity to 0. */
export function clamp01Finite(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Hermite smoothstep of `x` between `edge0` and `edge1` (GLSL semantics). */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

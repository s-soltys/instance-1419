import { lerp } from '../../tactilePhysics';

export interface EpochPt {
tx: number;
ty: number;
}

export interface GravityMass {
tx: number;
ty: number;
gm: number;
massSolar: number;
}

// Isotropic safe interior box inside [0..1.75] x [0..1.0] (ZERO post-hoc clamping!)
export const SAFE_TX_MIN = 0.2;
export const SAFE_TX_MAX = 1.55;
export const SAFE_TY_MIN = 0.16;
export const SAFE_TY_MAX = 0.8;

function inSafeBounds(tx: number, ty: number): boolean {
return tx >= SAFE_TX_MIN && tx <= SAFE_TX_MAX && ty >= SAFE_TY_MIN && ty <= SAFE_TY_MAX;
}

export function buildLinearGlide(a: EpochPt, b: EpochPt): EpochPt[] {
  const out: EpochPt[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    out.push({ tx: lerp(a.tx, b.tx, t), ty: lerp(a.ty, b.ty, t) });
  }
  return out;
}

function evalGravityAccel(masses: GravityMass[], tx: number, ty: number, gmScale = 1): { ax: number; ay: number } {
  let ax = 0;
  let ay = 0;
  for (let m = 0; m < masses.length; m++) {
    const mass = masses[m];
    const dx = mass.tx - tx;
    const dy = mass.ty - ty;
    const r2 = dx * dx + dy * dy + 0.038;
    const inv = (mass.gm * gmScale) / (r2 * Math.sqrt(r2));
    ax += dx * inv;
    ay += dy * inv;
  }
  return { ax, ay };
}

export function integrateGravityEpochs(
  masses: GravityMass[],
  x0: number,
  y0: number,
  vx0: number,
  vy0: number,
  depth = 0,
  gmScale = 1
): { epochs: EpochPt[]; finalSegment: EpochPt[] } {
  const substeps = 16;
  const h = 1 / substeps;
  let tx = x0;
  let ty = y0;
  let vx = vx0;
  let vy = vy0;
  let { ax, ay } = evalGravityAccel(masses, tx, ty, gmScale);

  const epochs: EpochPt[] = [{ tx, ty }];
  const finalSegment: EpochPt[] = [];

  for (let ep = 1; ep <= 3; ep++) {
    if (ep === 3) finalSegment.push({ tx, ty });
    for (let s = 0; s < substeps; s++) {
      // Velocity Verlet integration for smooth energy-conserving curvature
      tx += vx * h + 0.5 * ax * h * h;
      ty += vy * h + 0.5 * ay * h * h;
      const nextAcc = evalGravityAccel(masses, tx, ty, gmScale);
      vx += 0.5 * (ax + nextAcc.ax) * h;
      vy += 0.5 * (ay + nextAcc.ay) * h;
      ax = nextAcc.ax;
      ay = nextAcc.ay;
      if (ep === 3) finalSegment.push({ tx, ty });
    }
    epochs.push({ tx, ty });
  }

  // If an extreme seed deflected outside safe bounds, reduce gravitational pull (gmScale)
  // instead of shrinking vx0 (which would lengthen dwell time and increase deflection!).
  if (depth < 6 && !epochs.every((p) => inSafeBounds(p.tx, p.ty))) {
    return integrateGravityEpochs(masses, x0, y0, vx0, vy0, depth + 1, gmScale * 0.76);
  }
  return { epochs, finalSegment };
}

/** Fit all observed and forecast positions to the same circular plate.
 * The safe integration bounds are 1.75:1, wider than the old comparator.
 * Preserve aspect so extrapolating distances with a ruler remains valid. */
export function comparatorField(
  w: number, h: number, primary: EpochPt[], secondary: EpochPt[], masses: GravityMass[],
) {
  const compact = h < 450;
  const cx = w / 2;
  const cy = h * (compact ? 0.49 : 0.50);
  const radius = Math.max(50, Math.min(w * 0.43, (compact ? h - 134 : h - 174) * 0.49));
  let minX = 1.75, minY = 1, maxX = 0, maxY = 0;
  for (const track of [primary, secondary, masses]) {
    for (const p of track) {
      minX = Math.min(minX, p.tx);
      maxX = Math.max(maxX, p.tx);
      minY = Math.min(minY, p.ty);
      maxY = Math.max(maxY, p.ty);
    }
  }
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  let span = 0.38;
  for (const track of [primary, secondary, masses]) {
    for (const p of track) span = Math.max(span, Math.hypot(p.tx - midX, p.ty - midY));
  }
  const scale = (radius - (compact ? 23 : 48)) / span;
  return { left: cx - midX * scale, top: cy - midY * scale, scale, compact, cx, cy, radius };
}

export interface WaveVariantProfile {
  harmOrder: 2 | 3;
  harmPhaseOffset: number;
  freqRange: readonly [number, number];
  baseWaveNm: number;
  lineLabel: string;
  travelSpeed: number;
  envelopeDepth: number;
}

export function wrap01(v: number): number {
  const m = v % 1;
  return m < 0 ? m + 1 : m;
}

export function circularDist01(a: number, b: number): number {
  const d = Math.abs(wrap01(a) - wrap01(b));
  return Math.min(d, 1 - d);
}

export function circularLerp01(from: number, to: number, t: number): number {
  let delta = wrap01(to) - wrap01(from);
  if (delta > 0.5) delta -= 1;
  if (delta < -0.5) delta += 1;
  return wrap01(from + delta * t);
}

export const VARIANT_PROFILES: readonly WaveVariantProfile[] = [
  {
    harmOrder: 2,
    harmPhaseOffset: 0,
    freqRange: [1.4, 4.2],
    baseWaveNm: 656.3,
    lineLabel: 'H-α 656nm',
    travelSpeed: 2.0,
    envelopeDepth: 0,
  },
  {
    harmOrder: 3,
    harmPhaseOffset: 0,
    freqRange: [1.3, 3.8],
    baseWaveNm: 500.7,
    lineLabel: '[O III] 501nm',
    travelSpeed: 1.85,
    envelopeDepth: 0.26,
  },
  {
    harmOrder: 2,
    harmPhaseOffset: Math.PI * 0.5,
    freqRange: [1.8, 4.6],
    baseWaveNm: 1282,
    lineLabel: 'Pa-β 1282nm',
    travelSpeed: 2.15,
    envelopeDepth: 0.14,
  },
  {
    harmOrder: 2,
    harmPhaseOffset: Math.PI * 0.25,
    freqRange: [2.0, 4.9],
    baseWaveNm: 1644,
    lineLabel: '[Fe II] 1644nm',
    travelSpeed: 2.5,
    envelopeDepth: 0.2,
  },
];

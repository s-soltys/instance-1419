import { clamp, lerp } from '../../tactilePhysics';
import type { CosmicPlateId, MinigameVariantSpec, SpectralClass } from '../../types';

export interface TransitScenarioConfig {
  starClass: SpectralClass;
  starLabel: string;
  planetColorA: string;
  planetColorB: string;
  grazing: boolean;
  resonantPair: boolean;
  flareSpikes: boolean;
  spotModulation: boolean;
  windowDays: number;
  baseDepthScale: number;
}

export interface SizeStopRect {
  idx: 0 | 1 | 2;
  label: string;
  subLabel: string;
  depthPpt: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export const TRANSIT_PLATES: readonly [CosmicPlateId, CosmicPlateId, CosmicPlateId] = [
  'sombrero',
  'southern_ring',
  'rho_ophiuchi',
];

export const TRANSIT_VARIANTS: readonly MinigameVariantSpec[] = [
  { index: 0, id: 'exoplanet_transit_v1', label: 'Hot Jupiter Dip', plateId: 'sombrero' },
  { index: 1, id: 'exoplanet_transit_v2', label: 'Twin Resonant Worlds', plateId: 'southern_ring' },
  { index: 2, id: 'exoplanet_transit_v3', label: 'Young Protostar Transit', plateId: 'rho_ophiuchi' },
  { index: 3, id: 'exoplanet_transit_v4', label: 'Grazing Inclination', plateId: 'sombrero' },
];

export const SCENARIOS: readonly TransitScenarioConfig[] = [
  {
    starClass: 'G',
    starLabel: 'G2V · 5780 K',
    planetColorA: '#9ed2ff',
    planetColorB: '#ffd48c',
    grazing: false,
    resonantPair: false,
    flareSpikes: false,
    spotModulation: true,
    windowDays: 12.0,
    baseDepthScale: 1.0,
  },
  {
    starClass: 'M',
    starLabel: 'M8V · 2650 K',
    planetColorA: '#ffaa76',
    planetColorB: '#9ee8ff',
    grazing: false,
    resonantPair: true,
    flareSpikes: false,
    spotModulation: false,
    windowDays: 8.0,
    baseDepthScale: 1.15,
  },
  {
    starClass: 'K',
    starLabel: 'K3V · 4620 K',
    planetColorA: '#ffc987',
    planetColorB: '#a8dcff',
    grazing: false,
    resonantPair: false,
    flareSpikes: true,
    spotModulation: false,
    windowDays: 14.0,
    baseDepthScale: 0.96,
  },
  {
    starClass: 'A',
    starLabel: 'A2IV · 8900 K',
    planetColorA: '#b8dcff',
    planetColorB: '#ffe2a6',
    grazing: true,
    resonantPair: false,
    flareSpikes: false,
    spotModulation: false,
    windowDays: 16.0,
    baseDepthScale: 0.92,
  },
];

// Physically quadratic transit depth ΔF = (Rp / R★)² for a compact 0.70 R☉ star (~76.4 R⊕):
// (4.6/76.4)² = 3.6 ppt, (7.7/76.4)² = 10.2 ppt, (10.4/76.4)² = 18.5 ppt.
export const SIZE_CLASSES: readonly { idx: 0 | 1 | 2; label: string; subLabel: string; depthPpt: number; visualR: number }[] = [
  { idx: 0, label: '4.6 R⊕', subLabel: 'MINI-NEPTUNE', depthPpt: 3.6, visualR: 5.2 },
  { idx: 1, label: '7.7 R⊕', subLabel: 'SATURN-CLASS', depthPpt: 10.2, visualR: 7.6 },
  { idx: 2, label: '10.4 R⊕', subLabel: 'GAS GIANT', depthPpt: 18.5, visualR: 10.6 },
];

export const CURVE_SAMPLES = 420;
export const MATCH_SAMPLES = 180;
export const FREQ_A_MIN = 1.0;
export const FREQ_A_MAX = 3.0;
export const FREQ_B_MIN = 1.9;
export const FREQ_B_MAX = 4.6;

export function wrap01(v: number): number {
  const m = v % 1;
  return m < 0 ? m + 1 : m;
}

export function wrapDiff01(a: number, b: number): number {
  let d = wrap01(a) - wrap01(b);
  if (d > 0.5) d -= 1;
  if (d < -0.5) d += 1;
  return d;
}

/**
 * Computes normalized orbital semi-major axis following Kepler's Third Law (a ∝ P^(2/3) = f^(-2/3)).
 */
export function keplerSemiMajor01(freq: number, fMin: number, fMax: number): number {
  const aCur = Math.pow(Math.max(0.2, freq), -2 / 3);
  const aMin = Math.pow(fMax, -2 / 3);
  const aMax = Math.pow(fMin, -2 / 3);
  return clamp((aCur - aMin) / Math.max(0.0001, aMax - aMin), 0, 1);
}

/**
 * Inverse Kepler mapping: converts normalized semi-major axis a01 (0=innermost, 1=outermost) back to speed01.
 */
export function speed01FromKeplerAxis(a01: number, fMin: number, fMax: number): number {
  const aMin = Math.pow(fMax, -2 / 3);
  const aMax = Math.pow(fMin, -2 / 3);
  const a = lerp(aMin, aMax, clamp(a01, 0, 1));
  const freq = Math.pow(a, -1.5);
  return clamp((freq - fMin) / Math.max(0.0001, fMax - fMin), 0, 1);
}

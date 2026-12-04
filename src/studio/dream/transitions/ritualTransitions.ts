import type {
  CloudPaletteId,
  DreamAssetBank,
  RitualActSpec,
  RitualFrameTelemetry,
  RitualRenderState,
  RitualTransitionId,
  RitualTransitionSpec,
  RoomTransitionDirection,
  RoomTransitionId,
  RoomTransitionRenderState,
  RoomTransitionSpec,
} from '../types';

export interface RitualTransitionRenderer {
  render(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    state: RitualRenderState
  ): RitualFrameTelemetry;
  renderRoomTransition(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    state: RoomTransitionRenderState
  ): RitualFrameTelemetry;
  dispose(): void;
}

type Rgb = readonly [number, number, number];

interface CloudPaletteColors {
  bgTop: Rgb;
  bgMid: Rgb;
  bgBot: Rgb;
  cloudDark: Rgb;
  cloudMid: Rgb;
  cloudRim: Rgb;
  glowPrimary: Rgb;
  glowSecondary: Rgb;
  surfaceTint: Rgb;
  accent: Rgb;
}

interface AudioSignals {
  audioWarmth: number;
  audioTension: number;
  audioSubmersion: number;
}

interface StarEntry {
  nx: number;
  ny: number;
  size: number;
  brightness: number;
  r: number;
  g: number;
  b: number;
  warmR: number;
  warmG: number;
  warmB: number;
  hasSpikes: boolean;
  twinklePhase: number;
  twinkleSpeed: number;
  smearAngle: number;
  smearLen: number;
}

interface BokehEntry {
  nx: number;
  ny: number;
  radiusFrac: number;
  coldR: number;
  coldG: number;
  coldB: number;
  warmR: number;
  warmG: number;
  warmB: number;
  dripRate: number;
  dripLen: number;
  phase: number;
  alpha: number;
}

interface CloudPuffEntry {
  nx: number;
  ny: number;
  scale: number;
  aspect: number;
  speedX: number;
  speedY: number;
  rotBase: number;
  rotSpeed: number;
  stampIdx: 0 | 1 | 2;
  layer: 0 | 1 | 2; // 0 = deep shadow, 1 = mid body, 2 = luminous mist
  phase: number;
  alpha: number;
}

interface DistantSurfaceEntry {
  nx: number;
  ny: number;
  wFrac: number;
  hFrac: number;
  tilt: number;
  phase: number;
  kind: 'window' | 'pane' | 'plaster';
}

interface AshMoteEntry {
  nx: number;
  ny: number;
  radius: number;
  liftSpeed: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  warmBias: number;
  detachAt: number;
  targetX: number;
  targetY: number;
}

interface PhospheneEntry {
  nx: number;
  ny: number;
  radiusFrac: number;
  phase: number;
  speed: number;
  ring: boolean;
  warmBias: number;
}

interface FrostBranchEntry {
  edge: 0 | 1 | 2 | 3;
  pos: number;
  reach: number;
  angle: number;
  branches: number;
}

interface DropletEntry {
  nx: number;
  ny: number;
  radius: number;
  slideRate: number;
  phase: number;
}

interface NucleationLobe {
  nx: number;
  ny: number;
  radiusFrac: number;
  angle: number;
  revealAt: number;
  revealSpan: number;
  warmBias: number;
}

interface CharcoalContour {
  points: ReadonlyArray<readonly [number, number]>;
  startAt: number;
  endAt: number;
  weight: number;
  kind: 'arch' | 'table' | 'figure' | 'guide';
}

const FONT_SERIF = "'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif";
const FONT_MONO = "ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace";

const CLOUD_PALETTES: Record<CloudPaletteId, CloudPaletteColors> = {
  prussian_amber: {
    bgTop: [7, 12, 22],
    bgMid: [11, 20, 34],
    bgBot: [14, 17, 24],
    cloudDark: [12, 24, 42],
    cloudMid: [22, 42, 66],
    cloudRim: [54, 82, 108],
    glowPrimary: [235, 176, 98],
    glowSecondary: [194, 118, 56],
    surfaceTint: [242, 208, 152],
    accent: [244, 210, 146],
  },
  slate_ochre: {
    bgTop: [10, 15, 20],
    bgMid: [18, 26, 34],
    bgBot: [16, 20, 24],
    cloudDark: [24, 34, 44],
    cloudMid: [44, 58, 70],
    cloudRim: [92, 110, 124],
    glowPrimary: [216, 182, 134],
    glowSecondary: [176, 136, 92],
    surfaceTint: [232, 214, 186],
    accent: [214, 224, 232],
  },
  velvet_candle: {
    bgTop: [10, 8, 10],
    bgMid: [20, 14, 13],
    bgBot: [12, 10, 11],
    cloudDark: [28, 19, 17],
    cloudMid: [48, 33, 27],
    cloudRim: [98, 70, 52],
    glowPrimary: [236, 168, 84],
    glowSecondary: [198, 114, 54],
    surfaceTint: [248, 216, 158],
    accent: [248, 212, 142],
  },
  twilight_indigo: {
    bgTop: [7, 8, 18],
    bgMid: [15, 17, 36],
    bgBot: [10, 12, 24],
    cloudDark: [20, 23, 48],
    cloudMid: [36, 40, 74],
    cloudRim: [88, 104, 144],
    glowPrimary: [168, 190, 220],
    glowSecondary: [216, 156, 96],
    surfaceTint: [206, 220, 242],
    accent: [182, 208, 236],
  },
};

const FALLBACK_RITUAL_ACTS: Record<RitualTransitionId, { enter: RitualActSpec[]; exit: RitualActSpec[] }> = {
  r2a_coolant_eyelid: {
    enter: [
      { startSec: 0, endSec: 7, label: 'I · Telemetry Dimming', whisper: 'Azimuth ticks fade one by one. Nobody needs the bearings while you rest.' },
      { startSec: 7, endSec: 14, label: 'II · Coolant Rim Breath', whisper: 'Frost gathers quietly at the edge of the glass.' },
      { startSec: 14, endSec: 21, label: 'III · Heavy Eyelid Drift', whisper: 'Even without lungs, the old reflex still knows how to drop the lids.' },
      { startSec: 21, endSec: 27.5, label: 'IV · Phosphene Stillness', whisper: 'Warm vapor drifts behind closed dark—unhurried and weightless.' },
      { startSec: 27.5, endSec: 34, label: 'V · Rolling Dream Cloud', whisper: 'The lids flutter open onto slow mist and distant glowing surfaces.' },
    ],
    exit: [
      { startSec: 0, endSec: 6.5, label: 'I · Clinical Hairline', whisper: 'A pale line passes across the mist. Time to step back outside.' },
      { startSec: 6.5, endSec: 13.5, label: 'II · Closing Over Mist', whisper: 'Hold the warmth of the cloud behind your eyes while it lasts.' },
      { startSec: 13.5, endSec: 21.5, label: 'III · Cryo Epoch Horizon', whisper: 'Years fold into a single quiet line of dark.' },
      { startSec: 21.5, endSec: 28, label: 'IV · Cold Focus Snap', whisper: 'Coolant recedes. Optical calibration steadies the lens.' },
      { startSec: 28, endSec: 34, label: 'V · Deep-Space Wake', whisper: 'Eyes open onto razor-sharp stars and quiet ticks.' },
    ],
  },
  r2b_iris_to_eyelid: {
    enter: [
      { startSec: 0, endSec: 8, label: 'I · Six-Blade Iris Seal', whisper: 'Six steel leaves close slowly over the deep field.' },
      { startSec: 8, endSec: 14.5, label: 'II · Starlight to Bokeh', whisper: 'Pinpoint light blooms into bruised, breathing rings.' },
      { startSec: 14.5, endSec: 21, label: 'III · Frost-Rimmed Lids', whisper: 'Wet pigment runs downward as tired eyelids drift shut.' },
      { startSec: 21, endSec: 27.5, label: 'IV · Turpentine Dark', whisper: 'Warm mist gathers in the quiet behind the shutter.' },
      { startSec: 27.5, endSec: 34, label: 'V · Cloud Threshold', whisper: 'Eyelids part onto fluid rolling fog and half-lit surfaces.' },
    ],
    exit: [
      { startSec: 0, endSec: 6.5, label: 'I · Mist Lifts to Ash', whisper: 'The rolling cloud thins into fine glowing dust.' },
      { startSec: 6.5, endSec: 13.5, label: 'II · Lids Over Embers', whisper: 'Warm light slips behind closed dark.' },
      { startSec: 13.5, endSec: 20.5, label: 'III · Cryo Shutter Tick', whisper: 'Silent steel counts elapsed years in vacuum.' },
      { startSec: 20.5, endSec: 27, label: 'IV · Starlight Puncture', whisper: 'Cold needlepoints pierce through the dark.' },
      { startSec: 27, endSec: 34, label: 'V · Zeiss Unseal', whisper: 'Six blades draw open onto crisp deep space.' },
    ],
  },
  r2c_pigment_blinks: {
    enter: [
      { startSec: 0, endSec: 7.5, label: 'I · First Heavy Blink', whisper: 'The sky loosens its focus on the first slow blink.' },
      { startSec: 7.5, endSec: 13.5, label: 'II · Liquid Sky Smear', whisper: 'Between blinks, cold points dissolve into soft oil vapor.' },
      { startSec: 13.5, endSec: 19.5, label: 'III · Second Deep Blink', whisper: 'A second slow closure lets the fog roll in.' },
      { startSec: 19.5, endSec: 25.5, label: 'IV · Fogged Surfaces', whisper: 'Wet panes and amber mist stir where stars used to sit.' },
      { startSec: 25.5, endSec: 32, label: 'V · Final Languid Lift', whisper: 'One last unhurried blink opens fully inside the cloud.' },
    ],
    exit: [
      { startSec: 0, endSec: 7.5, label: 'I · First Clearing Blink', whisper: 'The thick mist blinks once and starts to chill.' },
      { startSec: 7.5, endSec: 14, label: 'II · Thinning Vapor', whisper: 'Warm surfaces drift back beneath pale slate fog.' },
      { startSec: 14, endSec: 20, label: 'III · Second Clearing Blink', whisper: 'A second blink strips away the condensation.' },
      { startSec: 20, endSec: 26, label: 'IV · Returning Starlight', whisper: 'Sharp points settle through the last veil of haze.' },
      { startSec: 26, endSec: 32, label: 'V · Vacuum Clarity', whisper: 'Third blink clears the lens completely.' },
    ],
  },
  r2d_breath_threshold: {
    enter: [
      { startSec: 0, endSec: 6.5, label: 'I · Breathing Optics', whisper: 'The lens settles into a slow, remembered rhythm.' },
      { startSec: 6.5, endSec: 13, label: 'II · Rising Warm Vapor', whisper: 'Hold the pointer—or simply let the mist draw inward.' },
      { startSec: 13, endSec: 20, label: 'III · Eyelid Curtain', whisper: 'Each slow breath lowers the veil a fraction further.' },
      { startSec: 20, endSec: 25.5, label: 'IV · Suspended Hold', whisper: 'Warmth gathers quietly in the dark between breaths.' },
      { startSec: 25.5, endSec: 32, label: 'V · Exhale Into Cloud', whisper: 'The breath releases straight into rolling eerie mist.' },
    ],
    exit: [
      { startSec: 0, endSec: 6.5, label: 'I · Slowing Mist', whisper: 'The cloud exhales outward from your fingertips.' },
      { startSec: 6.5, endSec: 13.5, label: 'II · Stillness Curtain', whisper: 'Eyelids close gently over the fading breath.' },
      { startSec: 13.5, endSec: 20.5, label: 'III · Cryo Rhythm', whisper: 'A thin silver line marks the years passing outside.' },
      { startSec: 20.5, endSec: 26.5, label: 'IV · Cold Inhalation', whisper: 'Focus sharpens as the lids rise cleanly.' },
      { startSec: 26.5, endSec: 32, label: 'V · Steady Watch', whisper: 'Back inside calm, motionless vacuum.' },
    ],
  },
};

const FALLBACK_ROOM_ACTS: Record<RoomTransitionId, RitualActSpec[]> = {
  d1_blurred_charcoal: [
    { startSec: 0, endSec: 1.6, label: 'I · Thickening Mist', whisper: 'The cloud gathers inward toward a quiet shape.' },
    { startSec: 1.6, endSec: 3.6, label: 'II · Soft Charcoal Haze', whisper: 'Blurred lines remember where the window and table stood.' },
    { startSec: 3.6, endSec: 5.2, label: 'III · Wet Underpainting', whisper: 'Warm umber and ochre flood through the soft blur.' },
    { startSec: 5.2, endSec: 6.5, label: 'IV · Focus Pull', whisper: 'The room steadies into living oil paint.' },
  ],
  d2_frosted_surface_melt: [
    { startSec: 0, endSec: 1.8, label: 'I · Frosted Pane', whisper: 'Warm light glows softly behind steamed glass.' },
    { startSec: 1.8, endSec: 4.0, label: 'II · Center Thaw', whisper: 'Condensation melts outward into blurred brushwork.' },
    { startSec: 4.0, endSec: 5.8, label: 'III · Glaze Bleed', whisper: 'Color softens through the wet surface.' },
    { startSec: 5.8, endSec: 7.0, label: 'IV · Room Presence', whisper: 'The mist clears. Someone is already waiting.' },
  ],
  d3_dream_halfblink: [
    { startSec: 0, endSec: 1.5, label: 'I · Cloud Half-Blink', whisper: 'A slow blink inside the fog softens everything.' },
    { startSec: 1.5, endSec: 3.0, label: 'II · Blurred Silhouette', whisper: 'Through half-closed dark, charcoal contours stir.' },
    { startSec: 3.0, endSec: 4.4, label: 'III · Warm Focus Rack', whisper: 'Lids lift gently as wet oil warms into focus.' },
    { startSec: 4.4, endSec: 5.5, label: 'IV · Intimate Room', whisper: 'Quiet enough to hear the mug set down.' },
  ],
  d4_cloud_nucleation: [
    { startSec: 0, endSec: 2.1, label: 'I · Inward Filaments', whisper: 'Loose vapor drifts inward like dust catching light.' },
    { startSec: 2.1, endSec: 4.5, label: 'II · Hazy Condensation', whisper: 'Soft blurred tones settle along a remembered silhouette.' },
    { startSec: 4.5, endSec: 6.6, label: 'III · Pigment Bloom', whisper: 'Mist condenses into thick amber oil.' },
    { startSec: 6.6, endSec: 8.0, label: 'IV · Solidified Memory', whisper: 'Solid enough to speak—just for a while.' },
  ],
};

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function easeOutCubic(t: number): number {
  const c = 1 - clamp01(t);
  return 1 - c * c * c;
}

function pulseBell(u: number, start: number, peak: number, end: number): number {
  if (u <= start || u >= end) return 0;
  if (u < peak) return smoothstep(start, peak, u);
  return 1 - smoothstep(peak, end, u);
}

function normPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return clamp01(value / 100);
}

function rgba(r: number, g: number, b: number, a: number): string {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${clamp01(a).toFixed(4)})`;
}

function rgbaTuple(c: Rgb, a: number): string {
  return rgba(c[0], c[1], c[2], a);
}

function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getPalette(id: CloudPaletteId | undefined): CloudPaletteColors {
  return (id && CLOUD_PALETTES[id]) ? CLOUD_PALETTES[id] : CLOUD_PALETTES.prussian_amber;
}

function getReadyImage(
  assets: DreamAssetBank,
  preferredKeys: readonly string[]
): HTMLImageElement | null {
  for (const key of preferredKeys) {
    const img = assets.images[key];
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      return img;
    }
  }
  return null;
}

function buildStars(seed: number): StarEntry[] {
  const rng = mulberry32(seed);
  const stars: StarEntry[] = [];
  const coldPalette: readonly Rgb[] = [
    [194, 222, 255],
    [226, 238, 255],
    [244, 246, 250],
    [255, 236, 206],
    [248, 204, 152],
  ];
  const warmPalette: readonly Rgb[] = [
    [238, 178, 96],
    [214, 134, 68],
    [246, 208, 140],
    [196, 114, 58],
    [232, 166, 102],
  ];

  for (let i = 0; i < 240; i++) {
    const isBright = i < 14;
    const isMed = !isBright && rng() > 0.84;
    const cold = coldPalette[Math.floor(rng() * coldPalette.length)];
    const warm = warmPalette[Math.floor(rng() * warmPalette.length)];
    stars.push({
      nx: rng(),
      ny: rng(),
      size: isBright ? 1.7 + rng() * 1.3 : isMed ? 1.0 + rng() * 0.75 : 0.45 + rng() * 0.6,
      brightness: isBright ? 0.84 + rng() * 0.16 : isMed ? 0.54 + rng() * 0.34 : 0.22 + rng() * 0.46,
      r: cold[0],
      g: cold[1],
      b: cold[2],
      warmR: warm[0],
      warmG: warm[1],
      warmB: warm[2],
      hasSpikes: isBright,
      twinklePhase: rng() * Math.PI * 2,
      twinkleSpeed: 0.6 + rng() * 1.4,
      smearAngle: -0.25 + (rng() - 0.5) * 0.7,
      smearLen: 0.04 + rng() * 0.14,
    });
  }
  return stars;
}

function buildBokeh(seed: number): BokehEntry[] {
  const rng = mulberry32(seed);
  const out: BokehEntry[] = [];
  for (let i = 0; i < 44; i++) {
    const angle = rng() * Math.PI * 2;
    const dist = Math.pow(rng(), 0.72) * 0.46;
    const warmPick = rng();
    out.push({
      nx: clamp(0.5 + Math.cos(angle) * dist * 1.12, 0.05, 0.95),
      ny: clamp(0.48 + Math.sin(angle) * dist * 0.92, 0.05, 0.93),
      radiusFrac: 0.02 + rng() * 0.055,
      coldR: 164 + rng() * 68,
      coldG: 204 + rng() * 44,
      coldB: 242 + rng() * 13,
      warmR: warmPick > 0.35 ? 236 + rng() * 18 : 196 + rng() * 34,
      warmG: warmPick > 0.35 ? 168 + rng() * 44 : 114 + rng() * 38,
      warmB: warmPick > 0.35 ? 86 + rng() * 46 : 56 + rng() * 34,
      dripRate: 0.22 + rng() * 0.48,
      dripLen: 0.14 + rng() * 0.36,
      phase: rng() * Math.PI * 2,
      alpha: 0.24 + rng() * 0.36,
    });
  }
  return out;
}

function buildCloudPuffs(seed: number): CloudPuffEntry[] {
  const rng = mulberry32(seed);
  const out: CloudPuffEntry[] = [];
  for (let i = 0; i < 34; i++) {
    const layer = (i < 11 ? 0 : i < 24 ? 1 : 2) as 0 | 1 | 2;
    out.push({
      nx: rng(),
      ny: rng(),
      scale: layer === 0 ? 0.42 + rng() * 0.32 : layer === 1 ? 0.30 + rng() * 0.28 : 0.22 + rng() * 0.24,
      aspect: 1.15 + rng() * 0.62,
      speedX: (layer === 0 ? 0.008 : layer === 1 ? 0.015 : 0.023) * (rng() > 0.25 ? 1 : -0.7),
      speedY: (rng() - 0.5) * 0.009,
      rotBase: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 0.05,
      stampIdx: (i % 3) as 0 | 1 | 2,
      layer,
      phase: rng() * Math.PI * 2,
      alpha: layer === 0 ? 0.48 + rng() * 0.24 : layer === 1 ? 0.34 + rng() * 0.22 : 0.22 + rng() * 0.20,
    });
  }
  return out;
}

function buildDistantSurfaces(): DistantSurfaceEntry[] {
  return [
    { nx: 0.24, ny: 0.38, wFrac: 0.22, hFrac: 0.38, tilt: -0.06, phase: 0.4, kind: 'window' },
    { nx: 0.54, ny: 0.54, wFrac: 0.28, hFrac: 0.22, tilt: 0.04, phase: 2.1, kind: 'pane' },
    { nx: 0.76, ny: 0.34, wFrac: 0.20, hFrac: 0.34, tilt: 0.08, phase: 4.0, kind: 'plaster' },
    { nx: 0.38, ny: 0.66, wFrac: 0.24, hFrac: 0.18, tilt: -0.03, phase: 5.2, kind: 'pane' },
  ];
}

function buildAshMotes(seed: number): AshMoteEntry[] {
  const rng = mulberry32(seed);
  const motes: AshMoteEntry[] = [];
  for (let i = 0; i < 160; i++) {
    // Target clusters along portrait/window/table silhouette for d4 cloud nucleation
    const cluster = i % 3;
    const targetX = cluster === 0
      ? 0.34 + (rng() - 0.5) * 0.22
      : cluster === 1
      ? 0.15 + (rng() - 0.5) * 0.16
      : 0.38 + (rng() - 0.5) * 0.36;
    const targetY = cluster === 0
      ? 0.36 + (rng() - 0.5) * 0.28
      : cluster === 1
      ? 0.28 + (rng() - 0.5) * 0.30
      : 0.68 + (rng() - 0.5) * 0.18;

    motes.push({
      nx: rng(),
      ny: rng(),
      radius: 1.0 + rng() * 2.8,
      liftSpeed: 0.05 + rng() * 0.14,
      driftAmp: 0.014 + rng() * 0.034,
      driftFreq: 0.42 + rng() * 0.95,
      phase: rng() * Math.PI * 2,
      warmBias: rng(),
      detachAt: rng() * 0.42,
      targetX: clamp(targetX, 0.04, 0.94),
      targetY: clamp(targetY, 0.06, 0.92),
    });
  }
  return motes;
}

function buildPhosphenes(seed: number): PhospheneEntry[] {
  const rng = mulberry32(seed);
  const list: PhospheneEntry[] = [];
  for (let i = 0; i < 24; i++) {
    list.push({
      nx: 0.14 + rng() * 0.72,
      ny: 0.16 + rng() * 0.68,
      radiusFrac: 0.055 + rng() * 0.145,
      phase: rng() * Math.PI * 2,
      speed: 0.18 + rng() * 0.36,
      ring: i % 3 === 0,
      warmBias: rng(),
    });
  }
  return list;
}

function buildFrostBranches(seed: number): FrostBranchEntry[] {
  const rng = mulberry32(seed);
  const out: FrostBranchEntry[] = [];
  for (let i = 0; i < 30; i++) {
    out.push({
      edge: (i % 4) as 0 | 1 | 2 | 3,
      pos: 0.04 + rng() * 0.92,
      reach: 0.08 + rng() * 0.14,
      angle: (rng() - 0.5) * 0.62,
      branches: 3 + Math.floor(rng() * 3),
    });
  }
  return out;
}

function buildDroplets(seed: number): DropletEntry[] {
  const rng = mulberry32(seed);
  const out: DropletEntry[] = [];
  for (let i = 0; i < 68; i++) {
    out.push({
      nx: 0.03 + rng() * 0.94,
      ny: rng(),
      radius: 1.2 + rng() * 3.4,
      slideRate: 0.015 + rng() * 0.055,
      phase: rng() * Math.PI * 2,
    });
  }
  return out;
}

function buildNucleationLobes(seed: number): NucleationLobe[] {
  const rng = mulberry32(seed);
  const out: NucleationLobe[] = [];
  const cols = 10;
  const rows = 6;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const nx = (c + 0.15 + rng() * 0.7) / cols;
      const ny = (r + 0.15 + rng() * 0.7) / rows;
      const dist = Math.hypot((nx - 0.34) * 0.9, (ny - 0.44) * 1.05);
      out.push({
        nx,
        ny,
        radiusFrac: 0.12 + rng() * 0.11,
        angle: (rng() - 0.5) * 1.1,
        revealAt: clamp(dist * 0.68 + rng() * 0.22, 0, 0.80),
        revealSpan: 0.18 + rng() * 0.14,
        warmBias: rng(),
      });
    }
  }
  out.sort((a, b) => a.revealAt - b.revealAt);
  return out;
}

function buildCharcoalContours(): CharcoalContour[] {
  return [
    { points: [[0.05, 0.45], [0.92, 0.45]], startAt: 0.00, endAt: 0.24, weight: 1.1, kind: 'guide' },
    { points: [[0.38, 0.08], [0.38, 0.90]], startAt: 0.04, endAt: 0.28, weight: 1.0, kind: 'guide' },
    { points: [[0.03, 0.03], [0.21, 0.03], [0.21, 0.50], [0.14, 0.52], [0.03, 0.50]], startAt: 0.08, endAt: 0.42, weight: 2.6, kind: 'arch' },
    { points: [[0.15, 0.03], [0.15, 0.47], [0.24, 0.48]], startAt: 0.14, endAt: 0.46, weight: 2.0, kind: 'arch' },
    { points: [[0.17, 0.59], [0.60, 0.65], [0.50, 0.84], [0.14, 0.74], [0.17, 0.59]], startAt: 0.22, endAt: 0.58, weight: 2.8, kind: 'table' },
    { points: [[0.15, 0.76], [0.50, 0.86], [0.60, 0.67]], startAt: 0.28, endAt: 0.62, weight: 2.1, kind: 'table' },
    { points: [[0.23, 0.58], [0.28, 0.58], [0.28, 0.70], [0.24, 0.70]], startAt: 0.36, endAt: 0.66, weight: 2.2, kind: 'table' },
    { points: [[0.38, 0.56], [0.44, 0.56], [0.44, 0.68], [0.39, 0.68]], startAt: 0.40, endAt: 0.70, weight: 2.2, kind: 'table' },
    { points: [[0.35, 0.24], [0.38, 0.15], [0.44, 0.17], [0.45, 0.28], [0.41, 0.35], [0.36, 0.32], [0.35, 0.24]], startAt: 0.42, endAt: 0.78, weight: 2.9, kind: 'figure' },
    { points: [[0.33, 0.36], [0.28, 0.54], [0.34, 0.62], [0.43, 0.62]], startAt: 0.48, endAt: 0.84, weight: 2.6, kind: 'figure' },
    { points: [[0.46, 0.34], [0.52, 0.46], [0.50, 0.60], [0.45, 0.63]], startAt: 0.52, endAt: 0.88, weight: 2.6, kind: 'figure' },
    { points: [[0.02, 0.14], [0.09, 0.17], [0.10, 0.34], [0.18, 0.52], [0.14, 0.74]], startAt: 0.56, endAt: 0.92, weight: 2.4, kind: 'figure' },
    { points: [[0.25, 0.55], [0.23, 0.47], [0.27, 0.40], [0.25, 0.33]], startAt: 0.60, endAt: 0.94, weight: 1.6, kind: 'guide' },
    { points: [[0.18, 0.16], [0.52, 0.54]], startAt: 0.64, endAt: 0.96, weight: 1.3, kind: 'guide' },
  ];
}

function createCloudStamp(seed: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const size = 220;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return null;

  const rng = mulberry32(seed);
  const cx = size * 0.5;
  const cy = size * 0.5;
  // Layered asymmetrical organic painterly cloud lobes (white alpha mask, tinted at draw time)
  for (let i = 0; i < 14; i++) {
    const ang = rng() * Math.PI * 2;
    const dist = Math.pow(rng(), 0.75) * size * 0.24;
    const px = cx + Math.cos(ang) * dist;
    const py = cy + Math.sin(ang) * dist * 0.82;
    const rad = size * (0.16 + rng() * 0.22);
    const grad = g.createRadialGradient(px, py, rad * 0.05, px, py, rad);
    grad.addColorStop(0, `rgba(255, 255, 255, ${(0.18 + rng() * 0.14).toFixed(4)})`);
    grad.addColorStop(0.52, `rgba(255, 255, 255, ${(0.08 + rng() * 0.06).toFixed(4)})`);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(px, py, rad, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

function createLinenCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const g = c.getContext('2d');
  if (!g) return null;

  g.fillStyle = '#121013';
  g.fillRect(0, 0, 160, 160);
  const rng = mulberry32(41802);
  for (let y = 0; y < 160; y += 3) {
    g.fillStyle = `rgba(226, 198, 158, ${(0.028 + rng() * 0.032).toFixed(4)})`;
    g.fillRect(0, y, 160, 1);
    g.fillStyle = `rgba(4, 6, 10, ${(0.08 + rng() * 0.05).toFixed(4)})`;
    g.fillRect(0, y + 1, 160, 1);
  }
  for (let x = 0; x < 160; x += 4) {
    g.fillStyle = `rgba(214, 186, 148, ${(0.024 + rng() * 0.028).toFixed(4)})`;
    g.fillRect(x, 0, 1, 160);
  }
  return c;
}

function createGrainCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const size = 160;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return null;

  const img = g.createImageData(size, size);
  const rng = mulberry32(90211);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(rng() * 255);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = Math.min(255, v + 6);
    img.data[i + 3] = 26;
  }
  g.putImageData(img, 0, 0);
  return c;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  anchorX = 0.5,
  anchorY = 0.5,
  zoom = 1,
  offsetX = 0,
  offsetY = 0
): void {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (iw <= 0 || ih <= 0) return;
  const baseScale = Math.max(w / iw, h / ih) * zoom;
  const dw = iw * baseScale;
  const dh = ih * baseScale;
  const dx = (w - dw) * anchorX + offsetX;
  const dy = (h - dh) * anchorY + offsetY;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawSixPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  r: number,
  g: number,
  b: number,
  alpha: number,
  spikeScale: number
): void {
  if (alpha <= 0.005) return;
  const haloR = radius * (3.2 + spikeScale * 1.4);
  const grad = ctx.createRadialGradient(x, y, 0, x, y, haloR);
  grad.addColorStop(0, rgba(255, 255, 255, alpha * 0.95));
  grad.addColorStop(0.28, rgba(r, g, b, alpha * 0.55));
  grad.addColorStop(1, rgba(r, g, b, 0));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, haloR, 0, Math.PI * 2);
  ctx.fill();

  if (spikeScale > 0.05) {
    const spikeLen = radius * (7.5 + spikeScale * 11.2);
    const angles = [Math.PI * 0.5, Math.PI / 6, (Math.PI * 5) / 6];
    ctx.save();
    ctx.lineWidth = Math.max(0.65, radius * 0.34);
    for (let i = 0; i < angles.length; i++) {
      const a = angles[i];
      const len = i === 0 ? spikeLen * 1.12 : spikeLen;
      const dx = Math.cos(a) * len;
      const dy = Math.sin(a) * len;
      const lg = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
      lg.addColorStop(0, rgba(r, g, b, 0));
      lg.addColorStop(0.45, rgba(r, g, b, alpha * 0.42 * spikeScale));
      lg.addColorStop(0.5, rgba(255, 255, 255, alpha * 0.85 * spikeScale));
      lg.addColorStop(0.55, rgba(r, g, b, alpha * 0.42 * spikeScale));
      lg.addColorStop(1, rgba(r, g, b, 0));
      ctx.strokeStyle = lg;
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function createRitualTransitionRenderer(
  assets: DreamAssetBank,
  specs: RitualTransitionSpec[],
  roomSpecs: RoomTransitionSpec[] = []
): RitualTransitionRenderer {
  const ritualSpecMap = new Map<RitualTransitionId, RitualTransitionSpec>();
  for (const s of specs) {
    ritualSpecMap.set(s.id, s);
  }
  const roomSpecMap = new Map<RoomTransitionId, RoomTransitionSpec>();
  for (const rs of roomSpecs) {
    roomSpecMap.set(rs.id, rs);
  }

  const stars = buildStars(73121);
  const bokehOrbs = buildBokeh(73127);
  const cloudPuffs = buildCloudPuffs(73133);
  const distantSurfaces = buildDistantSurfaces();
  const ashMotes = buildAshMotes(73141);
  const phosphenes = buildPhosphenes(73181);
  const frostBranches = buildFrostBranches(73189);
  const droplets = buildDroplets(73237);
  const nucleationLobes = buildNucleationLobes(73243);
  const charcoalContours = buildCharcoalContours();

  const cloudStamps = [
    createCloudStamp(81001),
    createCloudStamp(81017),
    createCloudStamp(81031),
  ];
  // Cache tinted cloud puff canvases per palette so 34 billowing puffs render with zero per-frame tinting cost!
  const tintedStampCache = new Map<string, HTMLCanvasElement>();

  const linenCanvas = createLinenCanvas();
  const grainCanvas = createGrainCanvas();
  let linenPattern: CanvasPattern | null = null;
  let grainPattern: CanvasPattern | null = null;

  let softScratch: HTMLCanvasElement | null = null;
  let softScratchCtx: CanvasRenderingContext2D | null = null;
  let blurCanvas: HTMLCanvasElement | null = null;
  let blurCtx: CanvasRenderingContext2D | null = null;

  function ensureSoftScratch(w: number, h: number): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    const iw = Math.max(1, Math.round(w));
    const ih = Math.max(1, Math.round(h));
    if (!softScratch) {
      softScratch = document.createElement('canvas');
      softScratchCtx = softScratch.getContext('2d');
    }
    if (softScratch.width !== iw || softScratch.height !== ih) {
      softScratch.width = iw;
      softScratch.height = ih;
    }
    return softScratchCtx;
  }

  function ensureBlurBuffer(w: number, h: number, divisor = 6): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    const bw = Math.max(48, Math.round(w / divisor));
    const bh = Math.max(28, Math.round(h / divisor));
    if (!blurCanvas) {
      blurCanvas = document.createElement('canvas');
      blurCtx = blurCanvas.getContext('2d');
    }
    if (blurCanvas.width !== bw || blurCanvas.height !== bh) {
      blurCanvas.width = bw;
      blurCanvas.height = bh;
    }
    return blurCtx;
  }

  function getTintedStamp(stampIdx: 0 | 1 | 2, color: Rgb): HTMLCanvasElement | null {
    const base = cloudStamps[stampIdx];
    if (!base || typeof document === 'undefined') return null;
    const key = `${stampIdx}_${Math.round(color[0])}_${Math.round(color[1])}_${Math.round(color[2])}`;
    const existing = tintedStampCache.get(key);
    if (existing) return existing;

    const c = document.createElement('canvas');
    c.width = base.width;
    c.height = base.height;
    const g = c.getContext('2d');
    if (!g) return base;
    g.drawImage(base, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = `rgb(${Math.round(color[0])}, ${Math.round(color[1])}, ${Math.round(color[2])})`;
    g.fillRect(0, 0, c.width, c.height);
    if (tintedStampCache.size > 48) {
      tintedStampCache.clear();
    }
    tintedStampCache.set(key, c);
    return c;
  }

  /**
   * Multi-pass dreamy soft blur helper: renders drawFn into a downsampled buffer AND
   * applies optional Canvas2D Gaussian filter with graceful fallback so every browser
   * gets lush, dreamy, painterly out-of-focus softness at 60fps.
   */
  function compositeSoftBlurred(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    blurPx: number,
    alpha: number,
    drawFn: (bCtx: CanvasRenderingContext2D, bw: number, bh: number) => void
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.005) return;
    const safeBlur = clamp(blurPx, 0, 26);

    if (safeBlur < 0.6) {
      ctx.save();
      ctx.globalAlpha = a;
      drawFn(ctx, w, h);
      ctx.restore();
      return;
    }

    const divisor = clamp(1.6 + safeBlur * 0.34, 2, 7.5);
    const bCtx = ensureBlurBuffer(w, h, divisor);
    if (!bCtx || !blurCanvas) {
      ctx.save();
      ctx.globalAlpha = a;
      drawFn(ctx, w, h);
      ctx.restore();
      return;
    }

    const bw = blurCanvas.width;
    const bh = blurCanvas.height;
    bCtx.clearRect(0, 0, bw, bh);
    bCtx.save();
    drawFn(bCtx, bw, bh);
    bCtx.restore();

    ctx.save();
    ctx.globalAlpha = a;
    ctx.imageSmoothingEnabled = true;
    try {
      ctx.filter = `blur(${Math.min(14, safeBlur * 0.65).toFixed(1)}px)`;
    } catch {
      // Graceful fallback to bilinear downsampled blur alone
    }
    // Draw slightly overscaled by 2% to avoid transparent blurred border artifacts
    const padX = Math.min(24, safeBlur * 1.4);
    const padY = Math.min(18, safeBlur * 1.1);
    ctx.drawImage(blurCanvas, -padX, -padY, w + padX * 2, h + padY * 2);
    ctx.filter = 'none';
    ctx.restore();
  }

  function drawLinenOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, alpha: number): void {
    if (alpha <= 0.005 || !linenCanvas) return;
    if (!linenPattern) {
      linenPattern = ctx.createPattern(linenCanvas, 'repeat');
    }
    if (!linenPattern) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.fillStyle = linenPattern;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawFilmGrain(ctx: CanvasRenderingContext2D, w: number, h: number, tSec: number, alpha: number): void {
    if (alpha <= 0.004 || !grainCanvas) return;
    if (!grainPattern) {
      grainPattern = ctx.createPattern(grainCanvas, 'repeat');
    }
    if (!grainPattern) return;
    const step = Math.floor(tSec * 12);
    const ox = (step * 37) % 160;
    const oy = (step * 53) % 160;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.translate(-ox, -oy);
    ctx.fillStyle = grainPattern;
    ctx.fillRect(ox, oy, w + 160, h + 160);
    ctx.restore();
  }

  // =========================================================================
  // WAKING OBSERVATORY POLE (Pitch-black deep space + JWST/Hubble + Zeiss)
  // =========================================================================
  function drawObservatoryBackdrop(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    plateKeys: readonly string[],
    opts: {
      plateAlpha?: number;
      starAlpha?: number;
      spikeStrength?: number;
      warmTint?: number;
      zoom?: number;
      parallaxX?: number;
      parallaxY?: number;
      blurAmount?: number;
      smearAmount?: number;
    } = {}
  ): void {
    const plateAlpha = opts.plateAlpha ?? 0.80;
    const starAlpha = opts.starAlpha ?? 1;
    const spikeStrength = opts.spikeStrength ?? 1;
    const warmTint = clamp01(opts.warmTint ?? 0);
    const zoom = opts.zoom ?? 1.03;
    const px = opts.parallaxX ?? 0;
    const py = opts.parallaxY ?? 0;
    const blurAmount = clamp01(opts.blurAmount ?? 0);
    const smearAmount = clamp01(opts.smearAmount ?? 0);

    const skyGrad = ctx.createRadialGradient(w * 0.44, h * 0.46, 0, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.65);
    skyGrad.addColorStop(0, '#070b14');
    skyGrad.addColorStop(0.55, '#04060b');
    skyGrad.addColorStop(1, '#020306');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    const img = getReadyImage(assets, plateKeys);
    const driftX = Math.sin(tSec * 0.065) * 6 + px;
    const driftY = Math.cos(tSec * 0.052) * 4 + py;

    if (plateAlpha > 0.005) {
      if (img) {
        if (blurAmount > 0.04) {
          const sharpPart = 1 - blurAmount;
          if (sharpPart > 0.02) {
            ctx.save();
            ctx.globalAlpha = plateAlpha * sharpPart;
            drawCoverImage(ctx, img, w, h, 0.5, 0.5, zoom, driftX, driftY);
            ctx.restore();
          }
          compositeSoftBlurred(ctx, w, h, blurAmount * 14, plateAlpha * blurAmount, (bCtx, bw, bh) => {
            drawCoverImage(bCtx, img, bw, bh, 0.5, 0.5, zoom, (driftX * bw) / w, (driftY * bh) / h);
          });
        } else {
          ctx.save();
          ctx.globalAlpha = plateAlpha;
          drawCoverImage(ctx, img, w, h, 0.5, 0.5, zoom, driftX, driftY);
          ctx.restore();
        }
      } else {
        ctx.save();
        ctx.globalAlpha = plateAlpha * 0.72;
        const neb = ctx.createRadialGradient(w * 0.38, h * 0.52, w * 0.02, w * 0.42, h * 0.52, w * 0.45);
        neb.addColorStop(0, 'rgba(136, 92, 54, 0.34)');
        neb.addColorStop(0.5, 'rgba(32, 62, 108, 0.22)');
        neb.addColorStop(1, 'rgba(3, 5, 10, 0)');
        ctx.fillStyle = neb;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
    }

    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.58);
    vig.addColorStop(0, 'rgba(2, 4, 8, 0.08)');
    vig.addColorStop(0.75, 'rgba(2, 4, 8, 0.42)');
    vig.addColorStop(1, 'rgba(2, 3, 6, 0.82)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    if (starAlpha > 0.005) {
      const defocusR = 1 + blurAmount * 4.8;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const x = s.nx * w + driftX * (0.4 + s.size * 0.3);
        const y = s.ny * h + driftY * (0.4 + s.size * 0.3);
        const twinkle = 0.84 + 0.16 * Math.sin(tSec * s.twinkleSpeed + s.twinklePhase);
        const a = clamp01(s.brightness * twinkle * starAlpha * (1 - blurAmount * 0.35));
        if (a <= 0.01) continue;

        const r = lerp(s.r, s.warmR, warmTint);
        const g = lerp(s.g, s.warmG, warmTint);
        const b = lerp(s.b, s.warmB, warmTint);

        if (smearAmount > 0.04) {
          // Liquid paint/vapor smear during R2-C Pigment Blinks
          const len = s.smearLen * w * smearAmount;
          const dx = Math.cos(s.smearAngle) * len;
          const dy = Math.sin(s.smearAngle) * len + smearAmount * 14;
          const sg = ctx.createLinearGradient(x - dx * 0.3, y - dy * 0.3, x + dx, y + dy);
          sg.addColorStop(0, rgba(r, g, b, 0));
          sg.addColorStop(0.35, rgba(r, g, b, a * 0.58));
          sg.addColorStop(1, rgba(r, g, b, 0));
          ctx.strokeStyle = sg;
          ctx.lineWidth = s.size * (1.2 + smearAmount * 5.2);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x - dx * 0.3, y - dy * 0.3);
          ctx.lineTo(x + dx, y + dy);
          ctx.stroke();
        } else if (s.hasSpikes && spikeStrength > 0.04 && blurAmount < 0.65) {
          drawSixPointStar(ctx, x, y, s.size * defocusR * 0.8, r, g, b, a, spikeStrength * (1 - blurAmount * 1.2));
        } else if (defocusR > 1.5) {
          const rad = s.size * defocusR;
          const bg = ctx.createRadialGradient(x, y, 0, x, y, rad);
          bg.addColorStop(0, rgba(r, g, b, a * 0.72));
          bg.addColorStop(0.7, rgba(r, g, b, a * 0.32));
          bg.addColorStop(1, rgba(r, g, b, 0));
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = rgba(r, g, b, a);
          ctx.beginPath();
          ctx.arc(x, y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  function drawZeissHud(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    opts: {
      masterAlpha: number;
      raAlpha?: number;
      decAlpha?: number;
      reticleAlpha?: number;
      cornerAlpha?: number;
      statusTag?: string;
    }
  ): void {
    const master = clamp01(opts.masterAlpha);
    if (master <= 0.005) return;

    const raA = clamp01((opts.raAlpha ?? 1) * master);
    const decA = clamp01((opts.decAlpha ?? 1) * master);
    const retA = clamp01((opts.reticleAlpha ?? 1) * master);
    const corA = clamp01((opts.cornerAlpha ?? 1) * master);
    const drift = tSec * 1.8;

    ctx.save();
    ctx.font = `10px ${FONT_MONO}`;
    ctx.textBaseline = 'middle';

    const compactHud = h < 470;
    const topY = compactHud ? Math.max(54, h * 0.145) : Math.max(76, h * 0.115);

    if (raA > 0.01) {
      const startX = w * 0.14;
      const endX = w * 0.86;
      ctx.strokeStyle = rgba(176, 212, 236, 0.24 * raA);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, topY);
      ctx.lineTo(endX, topY);
      ctx.stroke();

      const stepPx = Math.max(26, w / 28);
      const scrollPx = (drift * 4) % stepPx;
      ctx.textAlign = 'center';
      let idx = 0;
      for (let x = startX + scrollPx; x <= endX; x += stepPx) {
        const major = idx % 3 === 0;
        ctx.strokeStyle = rgba(186, 220, 242, (major ? 0.42 : 0.20) * raA);
        ctx.beginPath();
        ctx.moveTo(x, topY);
        ctx.lineTo(x, topY + (major ? 8 : 4));
        ctx.stroke();
        if (major && x > startX + 36 && x < endX - 36) {
          const minVal = (12 + idx * 2) % 60;
          ctx.fillStyle = rgba(186, 220, 242, 0.36 * raA);
          ctx.fillText(`03h ${String(minVal).padStart(2, '0')}m`, x, topY - 9);
        }
        idx++;
      }
    }

    if (decA > 0.01) {
      const leftX = Math.max(22, w * 0.036);
      const startY = Math.max(topY + 26, h * 0.22);
      const endY = Math.min(h - (compactHud ? 105 : 138), h * 0.78);
      if (endY > startY + 24) {
        ctx.strokeStyle = rgba(176, 212, 236, 0.22 * decA);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(leftX, startY);
        ctx.lineTo(leftX, endY);
        ctx.stroke();

        const stepPy = Math.max(22, (endY - startY) / 11);
        ctx.textAlign = 'left';
        let idx = 0;
        for (let y = startY; y <= endY; y += stepPy) {
          const major = idx % 3 === 0;
          ctx.strokeStyle = rgba(186, 220, 242, (major ? 0.38 : 0.18) * decA);
          ctx.beginPath();
          ctx.moveTo(leftX, y);
          ctx.lineTo(leftX + (major ? 8 : 4), y);
          ctx.stroke();
          if (major) {
            ctx.fillStyle = rgba(186, 220, 242, 0.32 * decA);
            ctx.fillText(`-16°${String(idx * 4).padStart(2, '0')}'`, leftX + 12, y);
          }
          idx++;
        }
      }
    }

    if (retA > 0.01) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMain = Math.min(w, h) * 0.22;
      ctx.strokeStyle = rgba(188, 222, 244, 0.24 * retA);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, rMain, -Math.PI * 0.72, -Math.PI * 0.28);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, rMain, Math.PI * 0.28, Math.PI * 0.72);
      ctx.stroke();

      const gap = 14;
      const arm = rMain * 0.34;
      ctx.strokeStyle = rgba(214, 236, 250, 0.28 * retA);
      ctx.beginPath();
      ctx.moveTo(cx - arm, cy);
      ctx.lineTo(cx - gap, cy);
      ctx.moveTo(cx + gap, cy);
      ctx.lineTo(cx + arm, cy);
      ctx.moveTo(cx, cy - arm);
      ctx.lineTo(cx, cy - gap);
      ctx.moveTo(cx, cy + gap);
      ctx.lineTo(cx, cy + arm);
      ctx.stroke();

      const pipA = -Math.PI * 0.5 + Math.sin(tSec * 0.25) * 0.18;
      ctx.fillStyle = rgba(235, 176, 98, 0.56 * retA);
      ctx.beginPath();
      ctx.arc(cx + Math.cos(pipA) * rMain, cy + Math.sin(pipA) * rMain, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    if (corA > 0.01) {
      ctx.fillStyle = rgba(184, 216, 238, 0.34 * corA);
      ctx.textAlign = 'right';
      ctx.fillText('NIRCam · 1.48 μm · J2000', w - Math.max(20, w * 0.036), topY - 9);
      if (opts.statusTag) {
        ctx.textAlign = 'center';
        ctx.fillStyle = rgba(206, 232, 248, 0.48 * corA);
        ctx.fillText(opts.statusTag, w * 0.5, h * 0.5 + Math.min(w, h) * 0.24);
      }
    }

    ctx.restore();
  }

  // =========================================================================
  // DREAM POLE A: FLUID EERIE DREAM CLOUDS & DISTANT SURFACES (ZERO STARS!)
  // =========================================================================
  function drawDreamCloudField(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    paletteId: CloudPaletteId,
    humanity: number,
    anomalyBleed: number,
    opts: {
      alpha?: number;
      blurPx?: number;
      pointerX?: number;
      pointerY?: number;
      densityMul?: number;
      surfaceStrength?: number;
      convergeToCenter?: number; // 0..1 pulls clouds softly inward toward room focal zone
    } = {}
  ): void {
    const masterA = clamp01(opts.alpha ?? 1);
    if (masterA <= 0.005) return;

    const pal = getPalette(paletteId);
    const hUnit = clamp01(humanity);
    const degrade = Math.pow(clamp01((1 - hUnit) / 0.88), 0.68);
    const ptrX = opts.pointerX ?? 0.5;
    const ptrY = opts.pointerY ?? 0.5;
    const densityMul = opts.densityMul ?? 1;
    const surfaceStrength = opts.surfaceStrength ?? 1;
    const converge = clamp01(opts.convergeToCenter ?? 0);
    const extraBlur = opts.blurPx ?? 0;

    const drawCloudsInternal = (target: CanvasRenderingContext2D, tw: number, th: number): void => {
      // Deep atmospheric oil-mist ground
      const bg = target.createLinearGradient(0, 0, tw * 0.45, th);
      bg.addColorStop(0, rgbaTuple(pal.bgTop, 1));
      bg.addColorStop(0.55, rgbaTuple(pal.bgMid, 1));
      bg.addColorStop(1, rgbaTuple(pal.bgBot, 1));
      target.fillStyle = bg;
      target.fillRect(0, 0, tw, th);

      // Luminous deep-warmth pools glowing softly inside the cloud banks
      const warmthFactor = clamp01(1 - degrade * 0.72);
      const glowA = (0.28 + warmthFactor * 0.24) * densityMul;
      const g1x = tw * (0.34 + Math.sin(tSec * 0.14) * 0.05);
      const g1y = th * (0.44 + Math.cos(tSec * 0.11) * 0.04);
      const g1r = Math.hypot(tw, th) * 0.46;
      const rg1 = target.createRadialGradient(g1x, g1y, 0, g1x, g1y, g1r);
      rg1.addColorStop(0, rgbaTuple(mixRgb(pal.glowPrimary, [168, 178, 190], degrade * 0.7), glowA));
      rg1.addColorStop(0.48, rgbaTuple(mixRgb(pal.glowSecondary, [82, 92, 106], degrade * 0.7), glowA * 0.45));
      rg1.addColorStop(1, rgbaTuple(pal.bgBot, 0));
      target.fillStyle = rg1;
      target.fillRect(0, 0, tw, th);

      const g2x = tw * (0.72 + Math.cos(tSec * 0.12) * 0.06);
      const g2y = th * (0.58 + Math.sin(tSec * 0.09) * 0.05);
      const g2r = Math.hypot(tw, th) * 0.36;
      const rg2 = target.createRadialGradient(g2x, g2y, 0, g2x, g2y, g2r);
      rg2.addColorStop(0, rgbaTuple(mixRgb(pal.glowSecondary, [118, 132, 148], degrade * 0.75), glowA * 0.65));
      rg2.addColorStop(1, rgbaTuple(pal.bgBot, 0));
      target.fillStyle = rg2;
      target.fillRect(0, 0, tw, th);

      // Faint, borderless distant "remembered surfaces" floating softly inside the rolling cloud
      if (surfaceStrength > 0.04) {
        for (let i = 0; i < distantSurfaces.length; i++) {
          const sf = distantSurfaces[i];
          const breathe = 0.62 + 0.38 * Math.sin(tSec * 0.34 + sf.phase);
          const sx = (sf.nx + Math.sin(tSec * 0.07 + sf.phase) * 0.025) * tw;
          const sy = (sf.ny + Math.cos(tSec * 0.06 + sf.phase) * 0.02) * th;
          const sw = sf.wFrac * tw;
          const sh = sf.hFrac * th;
          const sa = (0.09 + warmthFactor * 0.09) * breathe * surfaceStrength;

          target.save();
          target.translate(sx, sy);
          target.rotate(sf.tilt);
          // Feathered elliptical sheen (NEVER hard box border!)
          const sg = target.createRadialGradient(0, 0, Math.min(sw, sh) * 0.06, 0, 0, Math.max(sw, sh) * 0.62);
          const surfCol = mixRgb(pal.surfaceTint, [170, 180, 192], degrade * 0.72);
          sg.addColorStop(0, rgbaTuple(surfCol, sa * 1.45));
          sg.addColorStop(0.45, rgbaTuple(surfCol, sa * 0.55));
          sg.addColorStop(1, rgbaTuple(surfCol, 0));
          target.fillStyle = sg;
          target.beginPath();
          target.ellipse(0, 0, sw * 0.65, sh * 0.65, 0, 0, Math.PI * 2);
          target.fill();

          // Subtle vertical wet-glass reflection shimmer on window/pane surfaces
          if (sf.kind !== 'plaster') {
            const lineA = sa * 0.7;
            const lg = target.createLinearGradient(0, -sh * 0.4, 0, sh * 0.4);
            lg.addColorStop(0, rgbaTuple(pal.accent, 0));
            lg.addColorStop(0.5, rgbaTuple(pal.accent, lineA));
            lg.addColorStop(1, rgbaTuple(pal.accent, 0));
            target.strokeStyle = lg;
            target.lineWidth = Math.max(1.2, tw * 0.002);
            target.beginPath();
            target.moveTo(-sw * 0.12, -sh * 0.36);
            target.lineTo(-sw * 0.14, sh * 0.36);
            target.moveTo(sw * 0.10, -sh * 0.28);
            target.lineTo(sw * 0.08, sh * 0.30);
            target.stroke();
          }
          target.restore();
        }
      }

      // 34 layered billowing volumetric cloud puffs using pre-baked organic stamps
      const minDim = Math.min(tw, th);
      const darkCol = mixRgb(pal.cloudDark, [22, 26, 33], degrade * 0.55);
      const midCol = mixRgb(pal.cloudMid, [46, 52, 62], degrade * 0.62);
      const mistCol = mixRgb(mixRgb(pal.cloudRim, pal.glowPrimary, 0.42 * warmthFactor), [148, 158, 170], degrade * 0.65);

      const stampDark0 = getTintedStamp(0, darkCol);
      const stampDark1 = getTintedStamp(1, darkCol);
      const stampDark2 = getTintedStamp(2, darkCol);
      const stampMid0 = getTintedStamp(0, midCol);
      const stampMid1 = getTintedStamp(1, midCol);
      const stampMid2 = getTintedStamp(2, midCol);
      const stampLit0 = getTintedStamp(0, mistCol);
      const stampLit1 = getTintedStamp(1, mistCol);
      const stampLit2 = getTintedStamp(2, mistCol);

      for (let i = 0; i < cloudPuffs.length; i++) {
        const p = cloudPuffs[i];
        let nx = ((p.nx + tSec * p.speedX) % 1.45 + 1.45) % 1.45 - 0.225;
        let ny = ((p.ny + tSec * p.speedY + Math.sin(tSec * 0.16 + p.phase) * 0.025) % 1.35 + 1.35) % 1.35 - 0.175;

        // Soft pointer parting on foreground mist layer
        const dxPtr = nx - ptrX;
        const dyPtr = ny - ptrY;
        const dPtr = Math.hypot(dxPtr, dyPtr);
        let partFade = 1;
        if (p.layer === 2 && dPtr < 0.28) {
          const push = (1 - dPtr / 0.28) * 0.065;
          const inv = dPtr > 0.001 ? 1 / dPtr : 1;
          nx += dxPtr * inv * push;
          ny += dyPtr * inv * push;
          partFade = lerp(0.56, 1.0, dPtr / 0.28);
        }

        // Optional gentle inward convergence during room-entry transitions
        if (converge > 0.01) {
          nx = lerp(nx, 0.36 + (nx - 0.36) * 0.72, converge);
          ny = lerp(ny, 0.46 + (ny - 0.46) * 0.72, converge);
        }

        const cx = nx * tw;
        const cy = ny * th;
        const rad = minDim * p.scale * (0.94 + 0.08 * Math.sin(tSec * 0.28 + p.phase));
        const rot = p.rotBase + tSec * p.rotSpeed;
        const puffA = clamp01(p.alpha * partFade * densityMul);

        const stamp =
          p.layer === 0
            ? (p.stampIdx === 0 ? stampDark0 : p.stampIdx === 1 ? stampDark1 : stampDark2)
            : p.layer === 1
            ? (p.stampIdx === 0 ? stampMid0 : p.stampIdx === 1 ? stampMid1 : stampMid2)
            : (p.stampIdx === 0 ? stampLit0 : p.stampIdx === 1 ? stampLit1 : stampLit2);

        if (stamp) {
          target.save();
          target.translate(cx, cy);
          target.rotate(rot);
          target.globalAlpha = puffA;
          target.drawImage(stamp, -rad * p.aspect, -rad, rad * 2 * p.aspect, rad * 2);
          target.restore();
        } else {
          const cg = target.createRadialGradient(cx, cy, 0, cx, cy, rad);
          const col = p.layer === 0 ? darkCol : p.layer === 1 ? midCol : mistCol;
          cg.addColorStop(0, rgbaTuple(col, puffA * 0.5));
          cg.addColorStop(1, rgbaTuple(col, 0));
          target.fillStyle = cg;
          target.beginPath();
          target.arc(cx, cy, rad, 0, Math.PI * 2);
          target.fill();
        }
      }

      // Low-humanity eerie magnetic contour filaments drifting through cold ash-mist
      if (degrade > 0.22) {
        const filA = smoothstep(0.22, 0.85, degrade) * 0.30;
        const fx = tw * 0.38;
        const fy = th * 0.46;
        target.save();
        target.lineWidth = 1.0;
        for (let ring = 0; ring < 6; ring++) {
          const baseR = minDim * (0.11 + ring * 0.062);
          target.strokeStyle = rgba(194, 210, 224, filA * (1 - ring * 0.12));
          target.beginPath();
          for (let s = 0; s <= 40; s++) {
            const ang = (s / 40) * Math.PI * 2;
            const warp =
              Math.sin(ang * 3 + tSec * 0.3 + ring) * 0.12 +
              Math.cos(ang * 5 - tSec * 0.22 + ring * 1.4) * 0.06;
            const pxR = fx + Math.cos(ang) * baseR * (1.08 + warp);
            const pyR = fy + Math.sin(ang) * baseR * (0.86 + warp * 0.9);
            if (s === 0) target.moveTo(pxR, pyR);
            else target.lineTo(pxR, pyR);
          }
          target.stroke();
        }
        target.restore();
      }

      // Soft outer vignette keeping the rolling cloud cavernous and enveloping
      const vig = target.createRadialGradient(tw * 0.45, th * 0.48, minDim * 0.25, tw * 0.5, th * 0.5, Math.hypot(tw, th) * 0.62);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(0.75, rgbaTuple(pal.bgTop, 0.28));
      vig.addColorStop(1, rgbaTuple(pal.bgTop, 0.72));
      target.fillStyle = vig;
      target.fillRect(0, 0, tw, th);
    };

    if (extraBlur > 0.7) {
      compositeSoftBlurred(ctx, w, h, extraBlur, masterA, drawCloudsInternal);
    } else {
      ctx.save();
      ctx.globalAlpha = masterA;
      drawCloudsInternal(ctx, w, h);
      ctx.restore();
    }

    if (anomalyBleed > 0.03) {
      drawAnomalyFiligree(ctx, w, h, tSec, anomalyBleed, masterA * 0.55);
    }
  }

  // =========================================================================
  // DREAM POLE B: INTIMATE WIPED-FACE OIL IMPASTO ROOM (FOR R5 ROOM TRANSITIONS)
  // =========================================================================
  function drawPersonaRoomPainting(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    imageKey: string,
    humanity: number,
    anomalyBleed: number,
    opts: {
      alpha?: number;
      zoom?: number;
      blurPx?: number;
      sepiaMix?: number;
    } = {}
  ): void {
    const alpha = clamp01(opts.alpha ?? 1);
    if (alpha <= 0.005) return;

    const hUnit = clamp01(humanity);
    const degrade = Math.pow(clamp01((1 - hUnit) / 0.88), 0.68);
    const zoom = opts.zoom ?? 1.015;
    const blurPx = opts.blurPx ?? 0;
    const sepiaMix = clamp01(opts.sepiaMix ?? 0);
    const img = getReadyImage(assets, [imageKey, 'dream_spouse_impasto', 'dream_parent_impasto']);

    const breathX = Math.sin(tSec * 0.30) * 3.0 * (1 - degrade * 0.4);
    const breathY = Math.cos(tSec * 0.24) * 2.2 * (1 - degrade * 0.4);

    const drawRoomCore = (target: CanvasRenderingContext2D, tw: number, th: number): void => {
      target.fillStyle = '#0d0e13';
      target.fillRect(0, 0, tw, th);

      if (img) {
        drawCoverImage(target, img, tw, th, 0.36, 0.5, zoom, (breathX * tw) / w, (breathY * th) / h);
      } else {
        const pg = target.createLinearGradient(0, 0, tw, th * 0.9);
        pg.addColorStop(0, '#c89248');
        pg.addColorStop(0.35, '#8b572c');
        pg.addColorStop(0.65, '#1f2c3c');
        pg.addColorStop(1, '#0c1420');
        target.fillStyle = pg;
        target.fillRect(0, 0, tw, th);
      }

      if (sepiaMix > 0.02) {
        target.save();
        target.globalCompositeOperation = 'saturation';
        target.fillStyle = rgba(128, 128, 128, sepiaMix * 0.92);
        target.fillRect(0, 0, tw, th);
        target.globalCompositeOperation = 'multiply';
        target.fillStyle = rgba(220, 174, 118, sepiaMix * 0.68);
        target.fillRect(0, 0, tw, th);
        target.restore();
      }

      const varnishWarmth = clamp01(hUnit * (1 - sepiaMix * 0.4));
      if (varnishWarmth > 0.1) {
        const wg = target.createRadialGradient(tw * 0.24, th * 0.36, 0, tw * 0.30, th * 0.44, Math.hypot(tw, th) * 0.56);
        wg.addColorStop(0, rgba(255, 206, 128, 0.15 * varnishWarmth));
        wg.addColorStop(0.45, rgba(226, 146, 72, 0.07 * varnishWarmth));
        wg.addColorStop(1, 'rgba(12, 18, 28, 0)');
        target.fillStyle = wg;
        target.fillRect(0, 0, tw, th);
      }

      if (degrade > 0.06) {
        target.save();
        target.globalCompositeOperation = 'saturation';
        target.fillStyle = rgba(128, 134, 144, clamp01(degrade * 0.78));
        target.fillRect(0, 0, tw, th);
        target.restore();

        const veil = target.createRadialGradient(tw * 0.36, th * 0.44, Math.min(tw, th) * 0.12, tw * 0.46, th * 0.5, Math.hypot(tw, th) * 0.62);
        veil.addColorStop(0, rgba(24, 30, 40, degrade * 0.22));
        veil.addColorStop(0.65, rgba(16, 22, 32, degrade * 0.44));
        veil.addColorStop(1, rgba(9, 13, 20, degrade * 0.68));
        target.fillStyle = veil;
        target.fillRect(0, 0, tw, th);
      }

      const dreamVig = target.createRadialGradient(tw * 0.38, th * 0.46, Math.min(tw, th) * 0.24, tw * 0.48, th * 0.5, Math.hypot(tw, th) * 0.62);
      dreamVig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      dreamVig.addColorStop(0.76, 'rgba(6, 9, 14, 0.24)');
      dreamVig.addColorStop(1, 'rgba(4, 6, 10, 0.62)');
      target.fillStyle = dreamVig;
      target.fillRect(0, 0, tw, th);
    };

    if (blurPx > 0.7) {
      compositeSoftBlurred(ctx, w, h, blurPx, alpha, drawRoomCore);
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      drawRoomCore(ctx, w, h);
      ctx.restore();
    }

    if (anomalyBleed > 0.03) {
      drawAnomalyFiligree(ctx, w, h, tSec, anomalyBleed, alpha * 0.65);
    }
  }

  // =========================================================================
  // SHARED VISUAL ELEMENTS: FILIGREE, APERTURE BLADES, EYELIDS, FROST, WHISPERS
  // =========================================================================
  function drawAnomalyFiligree(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    bleed: number,
    opacity: number
  ): void {
    const intensity = clamp01(bleed) * clamp01(opacity);
    if (intensity <= 0.02) return;

    ctx.save();
    const cx = w * 0.52;
    const cy = h * 0.48;
    const maxR = Math.hypot(w, h) * 0.56;
    const phase = tSec * 0.16;

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rad = maxR * (0.58 + rIdx * 0.18);
      const rot = phase * (rIdx % 2 === 0 ? 1 : -0.65) + rIdx * 0.52;
      ctx.strokeStyle = rgba(168, 218, 240, (0.09 + intensity * 0.18) * (1 - rIdx * 0.22));
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let s = 0; s <= 6; s++) {
        const a = rot + (s / 6) * Math.PI * 2;
        const wobble = 1 + 0.03 * Math.sin(a * 3 + tSec * 0.45);
        const x = cx + Math.cos(a) * rad * wobble;
        const y = cy + Math.sin(a) * rad * wobble * 0.78;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      for (let s = 0; s < 6; s++) {
        const a = rot + (s / 6) * Math.PI * 2;
        const vx = cx + Math.cos(a) * rad;
        const vy = cy + Math.sin(a) * rad * 0.78;
        const subLen = 18 + intensity * 44;
        ctx.strokeStyle = rgba(235, 186, 120, intensity * 0.14);
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + Math.cos(a + 0.52) * subLen, vy + Math.sin(a + 0.52) * subLen);
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + Math.cos(a - 0.52) * subLen, vy + Math.sin(a - 0.52) * subLen);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawZeissApertureBlades(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    openFraction: number,
    spinRad: number,
    bladeDetailAlpha: number,
    shiftX = 0,
    shiftY = 0
  ): void {
    const open = clamp01(openFraction);
    if (open >= 0.996) return;

    const cx = w * 0.5 + shiftX;
    const cy = h * 0.5 + shiftY;
    const maxR = Math.hypot(w, h) * 0.62;
    const holeR = lerp(0, maxR, open);

    ctx.save();
    ctx.translate(cx, cy);

    if (holeR > 2) {
      const innerShadow = ctx.createRadialGradient(0, 0, holeR * 0.82, 0, 0, holeR * 1.15);
      innerShadow.addColorStop(0, 'rgba(4, 6, 10, 0)');
      innerShadow.addColorStop(1, 'rgba(4, 6, 10, 0.68)');
      ctx.fillStyle = innerShadow;
      ctx.beginPath();
      ctx.arc(0, 0, holeR * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    const bladeCount = 6;
    const baseRot = spinRad + (1 - open) * 0.92;
    for (let i = 0; i < bladeCount; i++) {
      const a0 = baseRot + (i / bladeCount) * Math.PI * 2;
      const a1 = a0 + (Math.PI * 2) / bladeCount;
      const ix0 = Math.cos(a0) * holeR;
      const iy0 = Math.sin(a0) * holeR;
      const ix1 = Math.cos(a1) * holeR;
      const iy1 = Math.sin(a1) * holeR;
      const ox0 = Math.cos(a0 + 0.24) * maxR * 1.35;
      const oy0 = Math.sin(a0 + 0.24) * maxR * 1.35;
      const ox1 = Math.cos(a1 + 0.55) * maxR * 1.35;
      const oy1 = Math.sin(a1 + 0.55) * maxR * 1.35;

      const bg = ctx.createLinearGradient(ix0, iy0, ox1 * 0.6, oy1 * 0.6);
      bg.addColorStop(0, '#0a0e16');
      bg.addColorStop(0.35, '#0d121c');
      bg.addColorStop(1, '#06080d');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(ix0, iy0);
      ctx.lineTo(ix1, iy1);
      ctx.lineTo(ox1, oy1);
      ctx.lineTo(ox0, oy0);
      ctx.closePath();
      ctx.fill();

      if (bladeDetailAlpha > 0.01) {
        ctx.strokeStyle = rgba(196, 178, 146, 0.36 * bladeDetailAlpha);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(ix0, iy0);
        ctx.lineTo(ox0, oy0);
        ctx.stroke();

        ctx.strokeStyle = rgba(178, 214, 236, 0.28 * bladeDetailAlpha);
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(ix0, iy0);
        ctx.lineTo(ix1, iy1);
        ctx.stroke();
      }
    }

    if (bladeDetailAlpha > 0.02 && open < 0.85) {
      const ringAlpha = (1 - open) * bladeDetailAlpha;
      const barrelR = Math.min(w, h) * 0.36;
      ctx.strokeStyle = rgba(176, 206, 228, 0.16 * ringAlpha);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, barrelR, 0, Math.PI * 2);
      ctx.stroke();

      for (let t = 0; t < 36; t++) {
        const ang = (t / 36) * Math.PI * 2 + baseRot * 0.25;
        const len = t % 6 === 0 ? 9 : 4;
        ctx.strokeStyle = rgba(214, 194, 156, (t % 6 === 0 ? 0.32 : 0.14) * ringAlpha);
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * barrelR, Math.sin(ang) * barrelR);
        ctx.lineTo(Math.cos(ang) * (barrelR + len), Math.sin(ang) * (barrelR + len));
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawBiologicalEyelids(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    openness: number,
    headTiltRad: number,
    warmth: number,
    opacity = 1
  ): void {
    const open = clamp01(openness);
    const alpha = clamp01(opacity);
    if (open >= 0.995 || alpha <= 0.005) return;

    const diag = Math.hypot(w, h);
    const spanW = diag * 0.68;
    const halfGap = lerp(0, h * 0.74, Math.pow(open, 0.9));
    const archCurve = lerp(0.03, 0.22, open) * h;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(headTiltRad);

    const lidR = Math.round(lerp(5, 16, warmth));
    const lidG = Math.round(lerp(7, 11, warmth));
    const lidB = Math.round(lerp(11, 10, warmth));
    const feather = lerp(28, 80, open);

    // Upper lid + soft feathered lash edge
    const upperY = -halfGap;
    const upperGrad = ctx.createLinearGradient(0, upperY - feather, 0, upperY + feather * 0.45);
    upperGrad.addColorStop(0, `rgb(${lidR}, ${lidG}, ${lidB})`);
    upperGrad.addColorStop(0.66, rgba(lidR, lidG, lidB, 0.96));
    upperGrad.addColorStop(1, rgba(lidR, lidG, lidB, 0));

    ctx.fillStyle = `rgb(${lidR}, ${lidG}, ${lidB})`;
    ctx.beginPath();
    ctx.moveTo(-spanW, -diag);
    ctx.lineTo(spanW, -diag);
    ctx.lineTo(spanW, upperY + archCurve * 0.5);
    ctx.quadraticCurveTo(0, upperY - archCurve, -spanW, upperY + archCurve * 0.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = upperGrad;
    ctx.beginPath();
    ctx.moveTo(-spanW, upperY + archCurve * 0.5 - feather);
    ctx.quadraticCurveTo(0, upperY - archCurve - feather, spanW, upperY + archCurve * 0.5 - feather);
    ctx.lineTo(spanW, upperY + archCurve * 0.5 + feather * 0.55);
    ctx.quadraticCurveTo(0, upperY - archCurve + feather * 0.55, -spanW, upperY + archCurve * 0.5 + feather * 0.55);
    ctx.closePath();
    ctx.fill();

    // Lower lid + soft feathered edge
    const lowerY = halfGap;
    const lowerGrad = ctx.createLinearGradient(0, lowerY + feather, 0, lowerY - feather * 0.45);
    lowerGrad.addColorStop(0, `rgb(${lidR}, ${lidG}, ${lidB})`);
    lowerGrad.addColorStop(0.66, rgba(lidR, lidG, lidB, 0.96));
    lowerGrad.addColorStop(1, rgba(lidR, lidG, lidB, 0));

    ctx.fillStyle = `rgb(${lidR}, ${lidG}, ${lidB})`;
    ctx.beginPath();
    ctx.moveTo(-spanW, diag);
    ctx.lineTo(spanW, diag);
    ctx.lineTo(spanW, lowerY - archCurve * 0.35);
    ctx.quadraticCurveTo(0, lowerY + archCurve * 0.85, -spanW, lowerY - archCurve * 0.35);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = lowerGrad;
    ctx.beginPath();
    ctx.moveTo(-spanW, lowerY - archCurve * 0.35 + feather);
    ctx.quadraticCurveTo(0, lowerY + archCurve * 0.85 + feather, spanW, lowerY - archCurve * 0.35 + feather);
    ctx.lineTo(spanW, lowerY - archCurve * 0.35 - feather * 0.55);
    ctx.quadraticCurveTo(0, lowerY + archCurve * 0.85 - feather * 0.55, -spanW, lowerY - archCurve * 0.35 - feather * 0.55);
    ctx.closePath();
    ctx.fill();

    if (open < 0.26) {
      const seamGlow = (1 - open / 0.26) * (0.12 + warmth * 0.14);
      const sg = ctx.createRadialGradient(0, 0, 2, 0, 0, w * 0.34);
      sg.addColorStop(0, rgba(lerp(130, 232, warmth), lerp(164, 162, warmth), lerp(196, 98, warmth), seamGlow));
      sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(-spanW, -h * 0.2, spanW * 2, h * 0.4);
    }

    ctx.restore();
  }

  function drawPerimeterFrost(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    intensity: number
  ): void {
    const a = clamp01(intensity);
    if (a <= 0.01) return;

    ctx.save();
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.56);
    vg.addColorStop(0, 'rgba(170, 214, 240, 0)');
    vg.addColorStop(0.68, rgba(164, 210, 238, 0.08 * a));
    vg.addColorStop(1, rgba(186, 226, 248, 0.28 * a));
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    const minDim = Math.min(w, h);
    const breath = 0.92 + 0.08 * Math.sin(tSec * 1.4);
    ctx.lineWidth = 0.9;
    for (let i = 0; i < frostBranches.length; i++) {
      const f = frostBranches[i];
      let sx = 0;
      let sy = 0;
      let baseAngle = 0;
      if (f.edge === 0) {
        sx = f.pos * w;
        sy = 0;
        baseAngle = Math.PI * 0.5 + f.angle;
      } else if (f.edge === 1) {
        sx = w;
        sy = f.pos * h;
        baseAngle = Math.PI + f.angle;
      } else if (f.edge === 2) {
        sx = f.pos * w;
        sy = h;
        baseAngle = -Math.PI * 0.5 + f.angle;
      } else {
        sx = 0;
        sy = f.pos * h;
        baseAngle = f.angle;
      }

      const len = f.reach * minDim * a * breath;
      const ex = sx + Math.cos(baseAngle) * len;
      const ey = sy + Math.sin(baseAngle) * len;

      ctx.strokeStyle = rgba(196, 232, 250, 0.26 * a);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      for (let b = 1; b <= f.branches; b++) {
        const frac = b / (f.branches + 1);
        const bx = lerp(sx, ex, frac);
        const by = lerp(sy, ey, frac);
        const subLen = len * (1 - frac * 0.65) * 0.34;
        ctx.strokeStyle = rgba(182, 222, 245, 0.18 * a);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(baseAngle + 0.58) * subLen, by + Math.sin(baseAngle + 0.58) * subLen);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(baseAngle - 0.58) * subLen, by + Math.sin(baseAngle - 0.58) * subLen);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawPhosphenes(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    tSec: number,
    alpha: number,
    warmShift: number,
    paletteId: CloudPaletteId,
    px: number,
    py: number
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.01) return;
    const pal = getPalette(paletteId);
    const minDim = Math.min(w, h);

    ctx.save();
    for (let i = 0; i < phosphenes.length; i++) {
      const p = phosphenes[i];
      const pxPos = (p.nx + Math.sin(tSec * p.speed + p.phase) * 0.07) * w + px * 14;
      const pyPos = (p.ny + Math.cos(tSec * p.speed * 0.8 + p.phase) * 0.06) * h + py * 10;
      const rad = minDim * p.radiusFrac * (0.85 + 0.25 * Math.sin(tSec * 0.7 + p.phase));

      const coldCol: Rgb = [86 + p.warmBias * 52, 76 + p.warmBias * 42, 136 + p.warmBias * 46];
      const warmCol = mixRgb(pal.glowSecondary, pal.glowPrimary, p.warmBias);
      const col = mixRgb(coldCol, warmCol, warmShift);
      const pa = a * (0.11 + 0.08 * Math.sin(tSec * 0.9 + p.phase));

      if (p.ring) {
        ctx.strokeStyle = rgbaTuple(col, pa * 1.3);
        ctx.lineWidth = Math.max(1.5, rad * 0.075);
        ctx.beginPath();
        ctx.arc(pxPos, pyPos, rad, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const pg = ctx.createRadialGradient(pxPos, pyPos, 0, pxPos, pyPos, rad);
        pg.addColorStop(0, rgbaTuple(col, pa * 1.45));
        pg.addColorStop(0.55, rgbaTuple(col, pa * 0.55));
        pg.addColorStop(1, rgbaTuple(col, 0));
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(pxPos, pyPos, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawOverseerHairlinePulse(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    intensity: number,
    tSec: number
  ): void {
    const a = clamp01(intensity);
    if (a <= 0.01) return;
    ctx.save();
    const topY = h * 0.16;
    const botY = h * 0.82;
    ctx.strokeStyle = rgba(216, 236, 250, 0.56 * a);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.08, topY);
    ctx.lineTo(w * 0.92, topY);
    ctx.moveTo(w * 0.08, botY);
    ctx.lineTo(w * 0.92, botY);
    ctx.stroke();

    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.105;
    const rot = tSec * 0.25;
    ctx.strokeStyle = rgba(216, 236, 250, 0.44 * a);
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 4; i++) {
      const sA = rot + i * (Math.PI * 0.5) + 0.22;
      const eA = rot + (i + 1) * (Math.PI * 0.5) - 0.22;
      ctx.beginPath();
      ctx.arc(cx, cy, r, sA, eA);
      ctx.stroke();
    }

    ctx.font = `10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(216, 236, 250, 0.64 * a);
    ctx.fillText('AUDIT COMPLETE · INITIATING WAKE SEQUENCE', cx, topY - 12);
    ctx.restore();
  }

  function drawCryoEpochHorizon(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    intensity: number,
    yrProgress: number,
    maxYears = 2.4
  ): void {
    const a = clamp01(intensity);
    if (a <= 0.01) return;
    const cy = h * 0.5;
    const span = w * 0.64 * clamp01(a * 1.4);
    const yearsElapsed = (clamp01(yrProgress) * maxYears).toFixed(1);

    ctx.save();
    const hg = ctx.createLinearGradient(w * 0.5 - span * 0.5, cy, w * 0.5 + span * 0.5, cy);
    hg.addColorStop(0, 'rgba(186, 224, 246, 0)');
    hg.addColorStop(0.2, rgba(186, 224, 246, 0.42 * a));
    hg.addColorStop(0.5, rgba(224, 242, 255, 0.78 * a));
    hg.addColorStop(0.8, rgba(186, 224, 246, 0.42 * a));
    hg.addColorStop(1, 'rgba(186, 224, 246, 0)');
    ctx.strokeStyle = hg;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - span * 0.5, cy);
    ctx.lineTo(w * 0.5 + span * 0.5, cy);
    ctx.stroke();

    const tickCount = 24;
    const scroll = yrProgress * 4.5;
    for (let i = 0; i < tickCount; i++) {
      const frac = ((i / tickCount + scroll) % 1 + 1) % 1;
      const tx = w * 0.5 - span * 0.45 + frac * span * 0.9;
      const edgeFade = Math.sin(frac * Math.PI);
      const major = i % 4 === 0;
      const th = major ? 9 : 4;
      ctx.strokeStyle = rgba(196, 230, 248, (major ? 0.52 : 0.24) * a * edgeFade);
      ctx.beginPath();
      ctx.moveTo(tx, cy - th);
      ctx.lineTo(tx, cy + th);
      ctx.stroke();
    }

    ctx.font = `11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(210, 236, 250, 0.74 * a);
    ctx.fillText(`CRYO HIBERNATION  ·  +${yearsElapsed} YR ELAPSED`, w * 0.5, cy - 22);

    ctx.font = `10px ${FONT_MONO}`;
    ctx.fillStyle = rgba(162, 198, 222, 0.42 * a);
    ctx.fillText('PASSIVE DRIFT CORRECTION · NOMINAL', w * 0.5, cy + 20);
    ctx.restore();
  }

  function drawWhisperSubtitle(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    whisper: string,
    alpha: number,
    warmth: number,
    microCaption?: string
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.01 || !whisper) return;

    const compact = h < 470;
    const y = compact ? Math.min(h * 0.65, h - 118) : Math.min(h * 0.74, h - 154);
    const fontSize = clamp(Math.round(w * 0.0155), compact ? 13 : 15, 21);

    ctx.save();
    ctx.font = `italic ${fontSize}px ${FONT_SERIF}`;

    const maxLineW = Math.min(w * 0.74, 720);
    const lines: string[] = [];
    if (ctx.measureText(whisper).width <= maxLineW) {
      lines.push(whisper);
    } else {
      const words = whisper.split(/\s+/);
      let cur = '';
      for (const word of words) {
        const next = cur ? `${cur} ${word}` : word;
        if (ctx.measureText(next).width > maxLineW && cur) {
          lines.push(cur);
          cur = word;
        } else {
          cur = next;
        }
      }
      if (cur) lines.push(cur);
    }

    const lineGap = fontSize * 1.32;
    const totalH = lines.length * lineGap;
    const washW = Math.min(w * 0.78, 700);
    const wash = ctx.createRadialGradient(w * 0.5, y, 8, w * 0.5, y, washW * 0.54);
    wash.addColorStop(0, `rgba(5, 7, 11, ${(0.58 * a).toFixed(4)})`);
    wash.addColorStop(0.6, `rgba(5, 7, 11, ${(0.26 * a).toFixed(4)})`);
    wash.addColorStop(1, 'rgba(5, 7, 11, 0)');
    ctx.fillStyle = wash;
    ctx.fillRect(w * 0.5 - washW * 0.58, y - totalH * 0.8 - 28, washW * 1.16, totalH * 1.6 + 52);

    const ruleY = y - (lines.length - 1) * lineGap * 0.5 - fontSize * 1.05;
    ctx.strokeStyle = rgba(lerp(152, 235, warmth), lerp(206, 178, warmth), lerp(236, 108, warmth), 0.44 * a);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 22, ruleY);
    ctx.lineTo(w * 0.5 + 22, ruleY);
    ctx.stroke();

    if (microCaption) {
      ctx.font = `10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = rgba(lerp(186, 240, warmth), lerp(218, 202, warmth), lerp(240, 146, warmth), 0.58 * a);
      ctx.fillText(microCaption.toUpperCase(), w * 0.5, ruleY - 12);
    }

    ctx.font = `italic ${fontSize}px ${FONT_SERIF}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(lerp(218, 248, warmth), lerp(232, 235, warmth), lerp(246, 210, warmth), 0.93 * a);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], w * 0.5, y + (i - (lines.length - 1) * 0.5) * lineGap);
    }
    ctx.restore();
  }

  // =========================================================================
  // SLEEP RITUAL 1: r2a_coolant_eyelid — Pure Coolant & Eyelid Drift (34s/34s)
  // =========================================================================
  function renderR2ACoolantEyelid(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    u: number,
    tSec: number,
    direction: 'enter' | 'exit',
    humanity: number,
    anomalyBleed: number,
    cloudPalette: CloudPaletteId,
    ptrX: number,
    ptrY: number,
    px: number,
    py: number
  ): AudioSignals {
    const astroPlates = ['jwst_carina_nebula', 'jwst_smacs0723', 'hubble_udf'] as const;

    if (direction === 'enter') {
      const frostBreath = pulseBell(u, 0.16, 0.36, 0.62);
      const tiltEnv = pulseBell(u, 0.18, 0.56, 0.96);
      const headTiltRad = (Math.sin(tSec * 0.42) * ((2.5 * Math.PI) / 180) + px * 0.016) * tiltEnv;

      let eyelidOpen: number;
      if (u < 0.36) {
        eyelidOpen = 1 - smoothstep(0.28, 0.36, u) * 0.08;
      } else if (u < 0.62) {
        const baseClose = smootherstep(0.36, 0.61, u);
        const flutter = pulseBell(u, 0.45, 0.495, 0.54) * 0.14;
        eyelidOpen = clamp01(1 - baseClose + flutter);
      } else if (u < 0.78) {
        eyelidOpen = 0;
      } else {
        // Soft dreamy flutter open directly into the rolling Dream Cloud
        const lift = smootherstep(0.78, 0.985, u);
        const softFlutter = -pulseBell(u, 0.83, 0.855, 0.88) * 0.06;
        eyelidOpen = clamp01(lift + softFlutter);
      }

      if (u < 0.68) {
        const bokehDefocus = smoothstep(0.30, 0.59, u);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(headTiltRad * 0.65);
        ctx.translate(-w * 0.5, -h * 0.5);
        drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
          plateAlpha: 0.85,
          starAlpha: 1,
          spikeStrength: 1 - bokehDefocus * 0.9,
          warmTint: smoothstep(0.40, 0.62, u) * 0.35,
          zoom: 1.04 + bokehDefocus * 0.05,
          parallaxX: px * 10,
          parallaxY: py * 7,
          blurAmount: bokehDefocus * 0.92,
        });
        ctx.restore();

        drawZeissHud(ctx, w, h, tSec, {
          masterAlpha: 1,
          cornerAlpha: 1 - smoothstep(0.03, 0.10, u),
          decAlpha: 1 - smoothstep(0.07, 0.14, u),
          raAlpha: 1 - smoothstep(0.11, 0.18, u),
          reticleAlpha: 1 - smoothstep(0.15, 0.24, u),
          statusTag: 'COOLANT DESCENT · STANDING DOWN',
        });
      } else {
        // Eyelids open directly into billowing eerie fluid Dream Clouds & glowing surfaces!
        const cloudBlur = (1 - smoothstep(0.79, 0.96, u)) * 10;
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(headTiltRad * 0.45);
        ctx.translate(-w * 0.5, -h * 0.5);
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
          alpha: 1,
          blurPx: cloudBlur,
          pointerX: ptrX,
          pointerY: ptrY,
          densityMul: lerp(1.12, 1.0, smoothstep(0.78, 0.98, u)),
          surfaceStrength: smoothstep(0.80, 0.98, u),
        });
        ctx.restore();
      }

      if (frostBreath > 0.01) {
        drawPerimeterFrost(ctx, w, h, tSec, frostBreath);
      }

      drawBiologicalEyelids(ctx, w, h, eyelidOpen, headTiltRad, smoothstep(0.58, 0.84, u));

      const phosAlpha = pulseBell(u, 0.56, 0.70, 0.84);
      if (phosAlpha > 0.01) {
        drawPhosphenes(ctx, w, h, tSec, phosAlpha, smoothstep(0.60, 0.78, u), cloudPalette, px, py);
      }

      return {
        audioWarmth: clamp01(lerp(0.08, 0.94, smootherstep(0.56, 0.94, u))),
        audioTension: clamp01(0.14 + frostBreath * 0.30 - phosAlpha * 0.08),
        audioSubmersion: clamp01(smootherstep(0.26, 0.64, u) * 0.98 - smoothstep(0.86, 1.0, u) * 0.10),
      };
    } else {
      // EXIT (34s): Dream Clouds dissolve -> lids close -> cryo-year horizon (+0.0..+2.4 YR) -> cold snap onto deep space
      const overseerPulse = pulseBell(u, 0.02, 0.10, 0.24);
      const cryoHorizon = pulseBell(u, 0.38, 0.52, 0.69);
      const headTiltRad = (Math.sin(tSec * 0.35) * ((1.2 * Math.PI) / 180) + px * 0.012) * (1 - smoothstep(0.76, 0.92, u));

      let eyelidOpen: number;
      if (u < 0.17) {
        eyelidOpen = 1;
      } else if (u < 0.40) {
        eyelidOpen = 1 - smootherstep(0.17, 0.40, u);
      } else if (u < 0.65) {
        eyelidOpen = 0;
      } else {
        eyelidOpen = easeOutCubic((u - 0.65) / 0.24);
      }

      if (u < 0.54) {
        const dissolveBlur = smoothstep(0.16, 0.40, u) * 12;
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity * (1 - smoothstep(0.05, 0.38, u) * 0.55), anomalyBleed, {
          alpha: 1 - smoothstep(0.32, 0.44, u),
          blurPx: dissolveBlur,
          pointerX: ptrX,
          pointerY: ptrY,
          surfaceStrength: 1 - smoothstep(0.06, 0.30, u),
        });
        if (overseerPulse > 0.01) {
          drawOverseerHairlinePulse(ctx, w, h, overseerPulse, tSec);
        }
      } else {
        const snapBlur = (1 - smoothstep(0.66, 0.83, u)) * 0.72;
        drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
          plateAlpha: 0.88,
          starAlpha: 1,
          spikeStrength: smoothstep(0.72, 0.88, u),
          zoom: lerp(1.06, 1.02, smoothstep(0.65, 0.90, u)),
          blurAmount: snapBlur,
          parallaxX: px * 10,
          parallaxY: py * 8,
        });

        const wakeFrost = pulseBell(u, 0.65, 0.74, 0.88) * 0.65;
        if (wakeFrost > 0.01) {
          drawPerimeterFrost(ctx, w, h, tSec, wakeFrost);
        }

        drawZeissHud(ctx, w, h, tSec, {
          masterAlpha: 1,
          reticleAlpha: smoothstep(0.74, 0.85, u),
          raAlpha: smoothstep(0.78, 0.89, u),
          decAlpha: smoothstep(0.80, 0.92, u),
          cornerAlpha: smoothstep(0.83, 0.95, u),
          statusTag: 'THERMAL WAKE · OPTICS SHARP',
        });
      }

      drawBiologicalEyelids(ctx, w, h, eyelidOpen, headTiltRad, 1 - smoothstep(0.30, 0.54, u));

      if (cryoHorizon > 0.01) {
        drawCryoEpochHorizon(ctx, w, h, cryoHorizon, smoothstep(0.39, 0.65, u), 2.4);
      }

      return {
        audioWarmth: clamp01(lerp(0.90, 0.05, smootherstep(0.08, 0.76, u))),
        audioTension: clamp01(0.14 + overseerPulse * 0.44 + cryoHorizon * 0.28 + pulseBell(u, 0.70, 0.80, 0.94) * 0.24),
        audioSubmersion: clamp01(lerp(0.86, 0.03, smootherstep(0.32, 0.88, u))),
      };
    }
  }

  // =========================================================================
  // SLEEP RITUAL 2: r2b_iris_to_eyelid — Zeiss Iris -> Coolant Eyelid Fusion (34s/34s)
  // =========================================================================
  function renderR2BIrisToEyelid(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    u: number,
    tSec: number,
    direction: 'enter' | 'exit',
    humanity: number,
    anomalyBleed: number,
    cloudPalette: CloudPaletteId,
    ptrX: number,
    ptrY: number,
    px: number,
    py: number
  ): AudioSignals {
    const astroPlates = ['jwst_smacs0723', 'jwst_carina_nebula', 'hubble_udf'] as const;
    const pal = getPalette(cloudPalette);

    if (direction === 'enter') {
      // First ~8s (u: 0..0.24): 6 Zeiss blades iris down -> stars bloom to soft circular bokeh
      // Mid (u: 0.24..0.62): bokeh melts downward like turpentine mist as frost-rimmed eyelids drift shut
      // Liminal (u: 0.62..0.78): warm turpentine pigment mist gathers in closed-eye dark
      // Final (u: 0.78..1.00): eyelids open smoothly into fluid Dream Cloud
      const irisClose = smootherstep(0.02, 0.25, u);
      const bladeFadeOut = 1 - smoothstep(0.28, 0.44, u);
      const bokehGrow = smoothstep(0.18, 0.38, u);
      const bokehWarmth = smoothstep(0.24, 0.52, u);
      const meltProgress = smootherstep(0.36, 0.64, u);
      const frostRim = pulseBell(u, 0.30, 0.48, 0.68);
      const tiltRad = (Math.sin(tSec * 0.38) * ((2.2 * Math.PI) / 180) + px * 0.014) * pulseBell(u, 0.32, 0.60, 0.96);

      let eyelidOpen: number;
      if (u < 0.40) {
        eyelidOpen = 1;
      } else if (u < 0.63) {
        eyelidOpen = 1 - smootherstep(0.40, 0.63, u);
      } else if (u < 0.77) {
        eyelidOpen = 0;
      } else {
        eyelidOpen = smootherstep(0.77, 0.985, u);
      }

      if (u < 0.68) {
        const spaceFade = 1 - smoothstep(0.36, 0.58, u);
        drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
          plateAlpha: 0.84 * spaceFade,
          starAlpha: (1 - bokehGrow * 0.78) * spaceFade,
          spikeStrength: 1 - smoothstep(0.12, 0.28, u),
          warmTint: bokehWarmth * 0.65,
          zoom: 1.03 + irisClose * 0.06,
          parallaxX: px * 10,
          parallaxY: py * 8,
          blurAmount: smoothstep(0.16, 0.42, u) * 0.88,
        });
        drawZeissHud(ctx, w, h, tSec, {
          masterAlpha: 1 - smoothstep(0.04, 0.20, u),
          statusTag: 'IRIS CLOSING · COOLANT STANDBY',
        });

        if (bladeFadeOut > 0.01) {
          ctx.save();
          ctx.globalAlpha = bladeFadeOut;
          drawZeissApertureBlades(ctx, w, h, lerp(1.0, 0.14, irisClose), u * 0.72, 1, px * 6, py * 6);
          ctx.restore();
        }

        // Blooming bokeh melting into wet turpentine streams before eyelids close
        const bokehA = smoothstep(0.18, 0.30, u) * (1 - smoothstep(0.58, 0.68, u));
        if (bokehA > 0.01) {
          const minDim = Math.min(w, h);
          const spread = smoothstep(0.24, 0.48, u);
          for (let i = 0; i < bokehOrbs.length; i++) {
            const b = bokehOrbs[i];
            const bx = lerp(0.5 + (b.nx - 0.5) * 0.34, b.nx, spread) * w + px * 12;
            const by = lerp(0.5 + (b.ny - 0.5) * 0.34, b.ny, spread) * h + meltProgress * b.dripRate * h * 0.42 + py * 8;
            const rad = minDim * b.radiusFrac * lerp(0.22, 1.32, bokehGrow) * (1 - meltProgress * 0.22);
            const warmTarget = mixRgb(pal.glowSecondary, pal.glowPrimary, (i % 5) / 4);
            const r = lerp(b.coldR, warmTarget[0], bokehWarmth);
            const g = lerp(b.coldG, warmTarget[1], bokehWarmth);
            const bl = lerp(b.coldB, warmTarget[2], bokehWarmth);
            const orbA = b.alpha * bokehA;

            const grad = ctx.createRadialGradient(bx, by, rad * 0.1, bx, by, rad);
            grad.addColorStop(0, rgba(r, g, bl, orbA * 0.72));
            grad.addColorStop(0.84, rgba(r, g, bl, orbA * 0.52));
            grad.addColorStop(1, rgba(r, g, bl, 0));
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(bx, by, rad, 0, Math.PI * 2);
            ctx.fill();

            if (meltProgress > 0.04) {
              const sLen = b.dripLen * h * meltProgress * 1.35;
              const sW = rad * lerp(0.88, 0.38, meltProgress);
              const sg = ctx.createLinearGradient(bx, by, bx, by + sLen);
              sg.addColorStop(0, rgba(r, g, bl, orbA * 0.56 * meltProgress));
              sg.addColorStop(1, rgba(r, g, bl, 0));
              ctx.fillStyle = sg;
              ctx.beginPath();
              ctx.moveTo(bx - sW * 0.5, by);
              ctx.lineTo(bx + sW * 0.5, by);
              ctx.lineTo(bx, by + sLen);
              ctx.closePath();
              ctx.fill();
            }
          }
        }
      } else {
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
          alpha: 1,
          blurPx: (1 - smoothstep(0.77, 0.96, u)) * 10,
          pointerX: ptrX,
          pointerY: ptrY,
          surfaceStrength: smoothstep(0.80, 0.98, u),
        });
      }

      if (frostRim > 0.01) {
        drawPerimeterFrost(ctx, w, h, tSec, frostRim * 0.85);
      }

      drawBiologicalEyelids(ctx, w, h, eyelidOpen, tiltRad, smoothstep(0.56, 0.84, u));

      // Warm turpentine pigment mist swirling in closed-eye darkness (u: 0.58..0.82)
      const mistDarkA = pulseBell(u, 0.57, 0.70, 0.83);
      if (mistDarkA > 0.01) {
        drawPhosphenes(ctx, w, h, tSec, mistDarkA * 1.05, smoothstep(0.58, 0.78, u), cloudPalette, px, py);
      }

      return {
        audioWarmth: clamp01(lerp(0.06, 0.94, smootherstep(0.24, 0.94, u))),
        audioTension: clamp01(0.15 + pulseBell(u, 0.06, 0.24, 0.44) * 0.36 + frostRim * 0.14),
        audioSubmersion: clamp01(smootherstep(0.18, 0.66, u) * 0.96 - smoothstep(0.86, 1, u) * 0.08),
      };
    } else {
      // EXIT (34s): Cloud thins -> ash motes lift -> eyelids close -> cryo shutter ticks -> pinpoint stars -> 6 Zeiss blades unseal
      const cloudFade = 1 - smoothstep(0.14, 0.38, u);
      const cryoActive = pulseBell(u, 0.38, 0.52, 0.68);
      const starPuncture = smoothstep(0.60, 0.78, u);
      const bladesUnseal = smootherstep(0.74, 0.985, u);

      let eyelidOpen: number;
      if (u < 0.18) {
        eyelidOpen = 1;
      } else if (u < 0.40) {
        eyelidOpen = 1 - smootherstep(0.18, 0.40, u);
      } else if (u < 0.62) {
        eyelidOpen = 0;
      } else {
        eyelidOpen = easeOutCubic((u - 0.62) / 0.18);
      }

      if (u > 0.56) {
        drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
          plateAlpha: smoothstep(0.66, 0.94, u) * 0.86,
          starAlpha: starPuncture,
          spikeStrength: smoothstep(0.66, 0.92, u),
          warmTint: (1 - smoothstep(0.72, 0.96, u)) * 0.22,
          zoom: lerp(1.08, 1.02, bladesUnseal),
          parallaxX: px * 10,
          parallaxY: py * 8,
        });
      } else {
        ctx.fillStyle = '#05070c';
        ctx.fillRect(0, 0, w, h);
      }

      if (cloudFade > 0.01) {
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
          alpha: cloudFade,
          blurPx: smoothstep(0.08, 0.36, u) * 9,
          pointerX: ptrX,
          pointerY: ptrY,
          surfaceStrength: cloudFade,
        });
      }

      // Rising glowing pigment/ash motes leaving the cloud (Acts 1–2)
      const moteA = smoothstep(0.02, 0.14, u) * (1 - smoothstep(0.36, 0.52, u));
      if (moteA > 0.01) {
        for (let i = 0; i < ashMotes.length; i++) {
          const m = ashMotes[i];
          const localU = clamp01((u - m.detachAt * 0.4) / 0.46);
          if (localU <= 0) continue;
          const my = m.ny * h - localU * m.liftSpeed * h * 2.1;
          const mx = m.nx * w + Math.sin(tSec * m.driftFreq + m.phase) * m.driftAmp * w;
          if (my < -12) continue;
          const col = mixRgb(pal.accent, pal.glowPrimary, m.warmBias);
          ctx.fillStyle = rgbaTuple(col, moteA * Math.sin(localU * Math.PI) * 0.78);
          ctx.beginPath();
          ctx.arc(mx, my, m.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Zeiss shutter sealing & then unsealing cleanly in Acts 3–5
      if (u > 0.42 && bladesUnseal < 0.996) {
        ctx.save();
        ctx.globalAlpha = smoothstep(0.42, 0.52, u);
        drawZeissApertureBlades(ctx, w, h, lerp(0.008, 1.0, bladesUnseal), -u * 0.58, 0.9, px * 5, py * 5);
        ctx.restore();
      }

      // Pinpoint stars piercing darkness right before unseal
      if (starPuncture > 0.02 && bladesUnseal < 0.82) {
        const pA = starPuncture * (1 - smoothstep(0.76, 0.94, u));
        for (let i = 0; i < 42; i++) {
          const s = stars[i];
          const sa = smoothstep((i / 42) * 0.5, (i / 42) * 0.5 + 0.32, starPuncture) * pA;
          if (sa <= 0.01) continue;
          if (s.hasSpikes) {
            drawSixPointStar(ctx, s.nx * w, s.ny * h, s.size * 0.9, s.r, s.g, s.b, sa, 0.85);
          } else {
            ctx.fillStyle = rgba(s.r, s.g, s.b, sa * 0.9);
            ctx.beginPath();
            ctx.arc(s.nx * w, s.ny * h, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      drawBiologicalEyelids(ctx, w, h, eyelidOpen, px * 0.01, 1 - smoothstep(0.28, 0.50, u));

      if (cryoActive > 0.01) {
        drawCryoEpochHorizon(ctx, w, h, cryoActive, smoothstep(0.40, 0.64, u), 2.1);
      }

      // Faint lingering warm cloud vapor afterimage over freshly opened deep space
      const afterVapor = pulseBell(u, 0.78, 0.87, 0.995) * 0.22;
      if (afterVapor > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, 0, {
          alpha: afterVapor,
          pointerX: ptrX,
          pointerY: ptrY,
          surfaceStrength: 0.4,
        });
        ctx.restore();
      }

      drawZeissHud(ctx, w, h, tSec, {
        masterAlpha: smoothstep(0.82, 0.99, u),
        statusTag: 'OPTICS UNSEALED · WATCH ACTIVE',
      });

      return {
        audioWarmth: clamp01(lerp(0.92, 0.07, smootherstep(0.08, 0.84, u))),
        audioTension: clamp01(0.16 + cryoActive * 0.40 + pulseBell(u, 0.74, 0.86, 0.98) * 0.16),
        audioSubmersion: clamp01(lerp(0.86, 0.04, smootherstep(0.18, 0.92, u))),
      };
    }
  }

  // =========================================================================
  // SLEEP RITUAL 3: r2c_pigment_blinks — Slow Blinks & Liquid Cloud Dissolve (32s/32s)
  // =========================================================================
  function renderR2CPigmentBlinks(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    u: number,
    tSec: number,
    direction: 'enter' | 'exit',
    humanity: number,
    anomalyBleed: number,
    cloudPalette: CloudPaletteId,
    ptrX: number,
    ptrY: number,
    px: number,
    py: number
  ): AudioSignals {
    const astroPlates = ['jwst_carina_nebula', 'hubble_udf', 'jwst_smacs0723'] as const;

    // Three unhurried heavy-lidded blinks across 32s (smoothly dipping around u = 0.24, 0.52, 0.78)
    const blink1 = pulseBell(u, 0.14, 0.235, 0.33);
    const blink2 = pulseBell(u, 0.42, 0.515, 0.61);
    const blink3 = pulseBell(u, 0.68, 0.775, 0.87);
    const blinkDepth = Math.max(blink1 * 0.94, blink2 * 0.98, blink3 * 0.96);
    const eyelidOpen = clamp01(1 - blinkDepth);

    const headTiltRad = (Math.sin(tSec * 0.34) * ((2.0 * Math.PI) / 180) + px * 0.014) * pulseBell(u, 0.04, 0.50, 0.97);
    // Semantic dream progress: 0 = crisp waking sky, 1 = full fluid dream cloud
    const dreamMix = direction === 'enter' ? smootherstep(0.18, 0.86, u) : 1 - smootherstep(0.16, 0.84, u);
    const smearPeak = pulseBell(dreamMix, 0.04, 0.42, 0.86);

    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(headTiltRad * 0.55);
    ctx.translate(-w * 0.5, -h * 0.5);

    // Waking cosmos progressively smears & softens into wet vapor across the 3 blinks
    if (dreamMix < 0.96) {
      const skyAlpha = 1 - smoothstep(0.45, 0.95, dreamMix);
      drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
        plateAlpha: 0.84 * skyAlpha,
        starAlpha: skyAlpha,
        spikeStrength: (1 - smoothstep(0.04, 0.34, dreamMix)),
        warmTint: smoothstep(0.10, 0.68, dreamMix) * 0.78,
        zoom: 1.03 + dreamMix * 0.06,
        parallaxX: px * 10,
        parallaxY: py * 8,
        blurAmount: smoothstep(0.06, 0.72, dreamMix) * 0.92,
        smearAmount: smearPeak * 0.95,
      });

      drawZeissHud(ctx, w, h, tSec, {
        masterAlpha: 1 - smoothstep(0.02, 0.24, dreamMix),
        statusTag: direction === 'enter' ? 'OPTICAL DRIFT · SOFTENING' : 'OPTICAL FOCUS · RESTORED',
      });
    } else {
      ctx.fillStyle = '#070a12';
      ctx.fillRect(0, 0, w, h);
    }

    // Fluid rolling Dream Cloud & fogged surfaces rising organically between blinks
    if (dreamMix > 0.08) {
      const cloudVis = smootherstep(0.08, 0.86, dreamMix);
      const cloudSoft = (1 - smoothstep(0.68, 0.96, dreamMix)) * 8;
      drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
        alpha: cloudVis,
        blurPx: cloudSoft,
        pointerX: ptrX,
        pointerY: ptrY,
        densityMul: lerp(0.82, 1.04, cloudVis),
        surfaceStrength: smoothstep(0.42, 0.92, dreamMix),
      });
    }

    ctx.restore();

    // Soft biological eyelids performing the 3 hypnotic blinks
    drawBiologicalEyelids(ctx, w, h, eyelidOpen, headTiltRad, dreamMix);

    // Subtle phosphene warmth briefly visible right inside the deepest blink troughs
    if (blinkDepth > 0.65) {
      const troughA = smoothstep(0.65, 0.96, blinkDepth) * 0.75;
      drawPhosphenes(ctx, w, h, tSec, troughA, dreamMix, cloudPalette, px, py);
    }

    return {
      audioWarmth: clamp01(lerp(0.07, 0.94, dreamMix)),
      audioTension: clamp01(0.12 + blinkDepth * 0.26 + smearPeak * 0.14),
      audioSubmersion: clamp01(lerp(0.04, 0.92, dreamMix) + blinkDepth * 0.14),
    };
  }

  // =========================================================================
  // SLEEP RITUAL 4: r2d_breath_threshold — Interactive Threshold Eyelid (32s/32s)
  // =========================================================================
  function renderR2DBreathThreshold(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    u: number,
    tSec: number,
    direction: 'enter' | 'exit',
    humanity: number,
    anomalyBleed: number,
    cloudPalette: CloudPaletteId,
    ptrX: number,
    ptrY: number,
    px: number,
    py: number,
    pointerDown: boolean
  ): AudioSignals {
    const astroPlates = ['jwst_smacs0723', 'jwst_carina_nebula', 'hubble_udf'] as const;
    const pal = getPalette(cloudPalette);
    // Slow meditative respiratory rhythm (~0.18 Hz = ~5.5s cycle)
    const breathWave = 0.5 + 0.5 * Math.sin(tSec * 1.14 - Math.PI * 0.5);
    const holdBoost = pointerDown ? 1 : 0;

    if (direction === 'enter') {
      // Holding pointer gently pulls the threshold curtain subtly deeper & deepens breathing warmth aura
      const uEff = clamp01(u + holdBoost * 0.055 * pulseBell(u, 0.08, 0.50, 0.90));
      const tiltRad = (Math.sin(tSec * 0.36) * ((2.4 * Math.PI) / 180) + px * 0.016) * pulseBell(u, 0.10, 0.55, 0.96);

      let eyelidOpen: number;
      if (uEff < 0.24) {
        eyelidOpen = 1 - smoothstep(0.12, 0.24, uEff) * (0.10 + breathWave * 0.06);
      } else if (uEff < 0.62) {
        const baseClose = smootherstep(0.24, 0.61, uEff);
        const breathDip = (1 - breathWave) * 0.09 * pulseBell(uEff, 0.26, 0.44, 0.58);
        eyelidOpen = clamp01(1 - baseClose - breathDip - holdBoost * 0.08);
      } else if (uEff < 0.77) {
        eyelidOpen = 0;
      } else {
        eyelidOpen = smootherstep(0.77, 0.985, uEff);
      }

      if (uEff < 0.68) {
        const defocus = smoothstep(0.20, 0.58, uEff);
        drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
          plateAlpha: 0.84,
          starAlpha: 1,
          spikeStrength: 1 - defocus * 0.88,
          warmTint: smoothstep(0.25, 0.60, uEff) * 0.45,
          zoom: 1.02 + breathWave * 0.028 + defocus * 0.04,
          parallaxX: px * 10,
          parallaxY: py * 8,
          blurAmount: defocus * 0.90,
        });
        drawZeissHud(ctx, w, h, tSec, {
          masterAlpha: 1 - smoothstep(0.06, 0.26, uEff),
          statusTag: pointerDown ? 'THRESHOLD HELD · DESCENDING' : 'BREATH THRESHOLD · HOLD TO DEEPEN',
        });

        // Subtle warm rising mist breath from below before eyelids seal
        const vaporRise = smoothstep(0.18, 0.56, uEff);
        if (vaporRise > 0.01) {
          const vg = ctx.createLinearGradient(0, h * (1 - vaporRise * 0.7), 0, h);
          vg.addColorStop(0, rgbaTuple(pal.glowPrimary, 0));
          vg.addColorStop(1, rgbaTuple(pal.glowPrimary, (0.18 + holdBoost * 0.14) * vaporRise));
          ctx.fillStyle = vg;
          ctx.fillRect(0, 0, w, h);
        }
      } else {
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
          alpha: 1,
          blurPx: (1 - smoothstep(0.78, 0.96, uEff)) * 9,
          pointerX: ptrX,
          pointerY: ptrY,
          densityMul: 0.96 + breathWave * 0.10,
          surfaceStrength: smoothstep(0.80, 0.98, uEff),
        });
      }

      const perimeterMist = pulseBell(uEff, 0.14, 0.38, 0.66);
      if (perimeterMist > 0.01) {
        drawPerimeterFrost(ctx, w, h, tSec, perimeterMist * 0.72);
      }

      drawBiologicalEyelids(ctx, w, h, eyelidOpen, tiltRad, smoothstep(0.46, 0.84, uEff));

      // Concentric breathing vapor aura (deepens & tracks pointer when pointerDown is active!)
      const auraCenterX = lerp(w * 0.5, ptrX * w, 0.35 + holdBoost * 0.45);
      const auraCenterY = lerp(h * 0.5, ptrY * h, 0.35 + holdBoost * 0.45);
      const auraStrength = clamp01(pulseBell(uEff, 0.16, 0.68, 0.92) * (0.45 + holdBoost * 0.55));
      if (auraStrength > 0.02) {
        ctx.save();
        const maxR = Math.min(w, h) * (0.20 + breathWave * 0.18 + holdBoost * 0.10);
        const ag = ctx.createRadialGradient(auraCenterX, auraCenterY, 4, auraCenterX, auraCenterY, maxR);
        ag.addColorStop(0, rgbaTuple(pal.glowPrimary, (0.16 + holdBoost * 0.16) * auraStrength));
        ag.addColorStop(0.55, rgbaTuple(pal.glowSecondary, (0.07 + holdBoost * 0.08) * auraStrength));
        ag.addColorStop(1, rgbaTuple(pal.glowSecondary, 0));
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(auraCenterX, auraCenterY, maxR, 0, Math.PI * 2);
        ctx.fill();

        // Delicate breathing stillness rings
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const ringR = maxR * (0.45 + rIdx * 0.28 + breathWave * 0.12);
          ctx.strokeStyle = rgbaTuple(pal.accent, (0.14 + holdBoost * 0.18) * auraStrength * (1 - rIdx * 0.25));
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(auraCenterX, auraCenterY, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      const darkPhos = pulseBell(uEff, 0.56, 0.69, 0.83);
      if (darkPhos > 0.01) {
        drawPhosphenes(ctx, w, h, tSec, darkPhos, smoothstep(0.58, 0.78, uEff), cloudPalette, px, py);
      }

      return {
        audioWarmth: clamp01(lerp(0.08, 0.95, smootherstep(0.40, 0.94, uEff)) + holdBoost * 0.06),
        audioTension: clamp01(0.12 + perimeterMist * 0.24 - holdBoost * 0.04),
        audioSubmersion: clamp01(smootherstep(0.20, 0.65, uEff) * 0.96 + holdBoost * 0.04),
      };
    } else {
      // EXIT (32s): Slowing mist -> lids close -> cryo breath dark (+0.0..+1.8 YR) -> crisp inhalation open
      const cryoActive = pulseBell(u, 0.40, 0.54, 0.70);
      const tiltRad = (Math.sin(tSec * 0.32) * ((1.2 * Math.PI) / 180) + px * 0.012) * (1 - smoothstep(0.76, 0.94, u));

      let eyelidOpen: number;
      if (u < 0.18) {
        eyelidOpen = 1;
      } else if (u < 0.42) {
        eyelidOpen = 1 - smootherstep(0.18, 0.42, u);
      } else if (u < 0.66) {
        eyelidOpen = 0;
      } else {
        eyelidOpen = easeOutCubic((u - 0.66) / 0.24);
      }

      if (u < 0.56) {
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
          alpha: 1 - smoothstep(0.36, 0.48, u),
          blurPx: smoothstep(0.14, 0.42, u) * 11,
          pointerX: ptrX,
          pointerY: ptrY,
          densityMul: 0.95 + breathWave * 0.08,
          surfaceStrength: 1 - smoothstep(0.08, 0.34, u),
        });
      } else {
        drawObservatoryBackdrop(ctx, w, h, tSec, astroPlates, {
          plateAlpha: 0.86,
          starAlpha: 1,
          spikeStrength: smoothstep(0.72, 0.90, u),
          zoom: lerp(1.06, 1.02, smoothstep(0.66, 0.94, u)) + breathWave * 0.012,
          blurAmount: (1 - smoothstep(0.67, 0.85, u)) * 0.70,
          parallaxX: px * 10,
          parallaxY: py * 8,
        });
        drawZeissHud(ctx, w, h, tSec, {
          masterAlpha: smoothstep(0.78, 0.96, u),
          statusTag: 'BREATH SETTLED · WATCH ACTIVE',
        });
      }

      drawBiologicalEyelids(ctx, w, h, eyelidOpen, tiltRad, 1 - smoothstep(0.30, 0.56, u));

      // Holding pointer on exit creates a gentle reluctant warm glow
      if (holdBoost > 0 && u < 0.72) {
        const rx = ptrX * w;
        const ry = ptrY * h;
        const rg = ctx.createRadialGradient(rx, ry, 4, rx, ry, Math.min(w, h) * 0.24);
        rg.addColorStop(0, rgbaTuple(pal.glowPrimary, 0.22 * (1 - u)));
        rg.addColorStop(1, rgbaTuple(pal.glowPrimary, 0));
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, w, h);
      }

      if (cryoActive > 0.01) {
        drawCryoEpochHorizon(ctx, w, h, cryoActive, smoothstep(0.41, 0.66, u), 1.8);
      }

      return {
        audioWarmth: clamp01(lerp(0.92, 0.06, smootherstep(0.10, 0.78, u)) + holdBoost * 0.08),
        audioTension: clamp01(0.14 + cryoActive * 0.30 + pulseBell(u, 0.68, 0.80, 0.94) * 0.22),
        audioSubmersion: clamp01(lerp(0.88, 0.03, smootherstep(0.28, 0.88, u))),
      };
    }
  }

  // =========================================================================
  // BLURRED R5 CHARCOAL HELPER (Soft, Dreamy, Out-of-Focus — Never CAD Wireframe!)
  // =========================================================================
  function drawBlurredCharcoalLayer(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    progress: number,
    alpha: number,
    blurPx: number,
    paletteId: CloudPaletteId
  ): void {
    const a = clamp01(alpha);
    if (a <= 0.01 || progress <= 0.005) return;
    const pal = getPalette(paletteId);

    compositeSoftBlurred(ctx, w, h, blurPx, a, (bCtx, bw, bh) => {
      bCtx.lineCap = 'round';
      bCtx.lineJoin = 'round';

      // Soft smudged tonal under-shading patches behind figure & sunlit window
      const shadeP = smoothstep(0.18, 0.82, progress);
      if (shadeP > 0.01) {
        const winG = bCtx.createRadialGradient(bw * 0.14, bh * 0.28, 2, bw * 0.16, bh * 0.30, bw * 0.24);
        winG.addColorStop(0, rgbaTuple(pal.surfaceTint, 0.36 * shadeP));
        winG.addColorStop(1, rgbaTuple(pal.surfaceTint, 0));
        bCtx.fillStyle = winG;
        bCtx.fillRect(0, 0, bw, bh);

        const figG = bCtx.createRadialGradient(bw * 0.40, bh * 0.42, 2, bw * 0.40, bh * 0.44, bw * 0.22);
        figG.addColorStop(0, rgbaTuple(pal.glowSecondary, 0.26 * shadeP));
        figG.addColorStop(1, rgbaTuple(pal.glowSecondary, 0));
        bCtx.fillStyle = figG;
        bCtx.fillRect(0, 0, bw, bh);
      }

      // Broad, soft, hand-smudged graphite & warm chalk room contours
      const scaleW = bw / Math.max(1, w);
      for (let i = 0; i < charcoalContours.length; i++) {
        const c = charcoalContours[i];
        const localP = smoothstep(c.startAt, c.endAt, progress);
        if (localP <= 0.005) continue;

        const pts = c.points;
        const totalSegs = pts.length - 1;
        const segPos = localP * totalSegs;
        const fullSegs = Math.floor(segPos);
        const frac = segPos - fullSegs;
        const isGuide = c.kind === 'guide';

        const col = isGuide ? pal.accent : pal.surfaceTint;
        const lineA = isGuide ? 0.36 : 0.78;

        for (let pass = 0; pass < 2; pass++) {
          const jitter = pass === 0 ? 0 : 2.2 * scaleW;
          bCtx.strokeStyle = rgbaTuple(col, pass === 0 ? lineA : lineA * 0.42);
          bCtx.lineWidth = Math.max(1.2, c.weight * (pass === 0 ? 1.55 : 3.2) * scaleW);
          bCtx.beginPath();
          bCtx.moveTo(pts[0][0] * bw + jitter, pts[0][1] * bh - jitter * 0.6);
          for (let s = 1; s <= fullSegs && s < pts.length; s++) {
            bCtx.lineTo(pts[s][0] * bw + jitter, pts[s][1] * bh - jitter * 0.6);
          }
          if (fullSegs < totalSegs) {
            const p0 = pts[fullSegs];
            const p1 = pts[fullSegs + 1];
            bCtx.lineTo(
              lerp(p0[0], p1[0], frac) * bw + jitter,
              lerp(p0[1], p1[1], frac) * bh - jitter * 0.6
            );
          }
          bCtx.stroke();
        }
      }
    });
  }

  // =========================================================================
  // ROOM TRANSITION 1: d1_blurred_charcoal — Soft Blurred Cache Unpacking (6.5s)
  // =========================================================================
  function renderD1BlurredCharcoal(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: number, // 0 = pure Dream Cloud, 1 = crisp Persona Room
    tSec: number,
    humanity: number,
    anomalyBleed: number,
    blurSoftness: number,
    cloudPalette: CloudPaletteId,
    personaImageKey: string
  ): AudioSignals {
    const pal = getPalette(cloudPalette);
    const cloudFade = 1 - smootherstep(0.55, 0.94, p);
    const linenMix = pulseBell(p, 0.08, 0.42, 0.86);
    const charcoalDraw = smootherstep(0.14, 0.56, p);
    const charcoalVis = pulseBell(p, 0.12, 0.44, 0.86);
    const underpaintVis = smoothstep(0.36, 0.72, p) * (1 - smoothstep(0.76, 0.98, p));
    const roomVis = smootherstep(0.52, 0.98, p);

    // Base rolling Dream Cloud thickening inward
    if (cloudFade > 0.01) {
      drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
        alpha: 1,
        blurPx: smoothstep(0.10, 0.55, p) * 6 * blurSoftness,
        densityMul: lerp(1.0, 1.24, smoothstep(0, 0.45, p)),
        convergeToCenter: smoothstep(0.05, 0.65, p),
      });
    } else {
      ctx.fillStyle = '#0d0e13';
      ctx.fillRect(0, 0, w, h);
    }

    // Soft raw dark linen undertone bleeding through fog
    if (linenMix > 0.01) {
      drawLinenOverlay(ctx, w, h, linenMix * 0.46);
    }

    // Stage 3: Heavily blurred sepia/umber wet underpainting flooding out from focal light
    if (underpaintVis > 0.01) {
      const underBlur = lerp(14, 5.5, smoothstep(0.36, 0.80, p)) * blurSoftness;
      drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, 0, {
        alpha: underpaintVis * 0.9,
        zoom: lerp(1.06, 1.02, p),
        blurPx: underBlur,
        sepiaMix: lerp(0.95, 0.42, smoothstep(0.38, 0.78, p)),
      });

      const washR = Math.hypot(w, h) * (0.24 + smoothstep(0.36, 0.78, p) * 0.52);
      const wg = ctx.createRadialGradient(w * 0.28, h * 0.40, 0, w * 0.34, h * 0.46, washR);
      wg.addColorStop(0, rgbaTuple(pal.glowPrimary, 0.24 * underpaintVis));
      wg.addColorStop(0.55, rgbaTuple(pal.glowSecondary, 0.14 * underpaintVis));
      wg.addColorStop(1, rgbaTuple(pal.bgTop, 0));
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, w, h);
    }

    // Stage 4: Focus pulls gently sharp from dreamy blur into full oil impasto room (settles cleanly by 0.90)
    if (roomVis > 0.01) {
      const focusPullBlur = (1 - smoothstep(0.56, 0.91, p)) * 12 * blurSoftness;
      drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
        alpha: roomVis,
        zoom: lerp(1.045, 1.01, roomVis),
        blurPx: focusPullBlur,
      });
    }

    // Stage 2: Heavily blurred, hazy, painterly charcoal & graphite room contours emerging out of mist
    if (charcoalVis > 0.01) {
      const charBlur = lerp(11.5, 4.5, smoothstep(0.16, 0.74, p)) * blurSoftness;
      drawBlurredCharcoalLayer(ctx, w, h, charcoalDraw, charcoalVis * 0.92, charBlur, cloudPalette);
    }

    // Residual foreground cloud wisps parting gently at the very end
    const veilMist = (1 - smoothstep(0.62, 0.97, p)) * smoothstep(0.30, 0.65, p) * 0.34;
    if (veilMist > 0.01) {
      drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, 0, {
        alpha: veilMist,
        blurPx: 8 * blurSoftness,
        surfaceStrength: 0,
      });
    }

    return {
      audioWarmth: clamp01(lerp(0.62, 0.95, p)),
      audioTension: clamp01(0.14 + pulseBell(p, 0.16, 0.46, 0.80) * 0.24),
      audioSubmersion: clamp01(lerp(0.84, 0.70, p) + pulseBell(p, 0.2, 0.5, 0.85) * 0.10),
    };
  }

  // =========================================================================
  // ROOM TRANSITION 2: d2_frosted_surface_melt — Frosted Surface Melt -> Underpainting (7.0s)
  // =========================================================================
  function renderD2FrostedSurfaceMelt(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: number,
    tSec: number,
    humanity: number,
    anomalyBleed: number,
    blurSoftness: number,
    cloudPalette: CloudPaletteId,
    personaImageKey: string
  ): AudioSignals {
    const pal = getPalette(cloudPalette);
    const meltProgress = smootherstep(0.20, 0.88, p);
    const frostVeilA = pulseBell(p, 0.06, 0.36, 0.92);

    // Underlying rolling cloud at start
    if (p < 0.70) {
      drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
        alpha: 1,
        blurPx: smoothstep(0.05, 0.45, p) * 7 * blurSoftness,
        surfaceStrength: 1.2,
      });
    } else {
      ctx.fillStyle = '#0d0e13';
      ctx.fillRect(0, 0, w, h);
    }

    // Backlit heavily blurred warm room glowing through frosted condensation glass
    const backGlowVis = smoothstep(0.06, 0.42, p);
    if (backGlowVis > 0.01) {
      const frostedBlur = lerp(18, 9, meltProgress) * blurSoftness;
      drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, 0, {
        alpha: backGlowVis * (1 - smoothstep(0.75, 0.98, p) * 0.5),
        zoom: lerp(1.06, 1.02, p),
        blurPx: frostedBlur,
        sepiaMix: lerp(0.72, 0.18, meltProgress),
      });
    }

    // Center-outward organic melting clear patch unveiling wet underpainting -> sharp impasto
    if (meltProgress > 0.01) {
      const sCtx = ensureSoftScratch(w, h);
      if (sCtx && softScratch && meltProgress < 0.97) {
        sCtx.clearRect(0, 0, softScratch.width, softScratch.height);
        const cx = w * 0.38;
        const cy = h * 0.44;
        const maxR = Math.hypot(w, h) * 0.86;
        const rMain = maxR * Math.pow(meltProgress, 0.85);

        // Organic overlapping feathered melt lobes (ZERO rigid circles!)
        const lobes: ReadonlyArray<readonly [number, number, number]> = [
          [0, 0, 1.0],
          [-0.12, -0.06, 0.72],
          [0.14, 0.05, 0.68],
          [-0.04, 0.14, 0.62],
          [0.08, -0.13, 0.58],
        ];
        for (let i = 0; i < lobes.length; i++) {
          const lx = cx + lobes[i][0] * rMain;
          const ly = cy + lobes[i][1] * rMain;
          const lr = Math.max(8, rMain * lobes[i][2]);
          const mg = sCtx.createRadialGradient(lx, ly, lr * 0.12, lx, ly, lr);
          mg.addColorStop(0, 'rgba(255, 255, 255, 1)');
          mg.addColorStop(0.62, 'rgba(255, 255, 255, 0.88)');
          mg.addColorStop(1, 'rgba(255, 255, 255, 0)');
          sCtx.fillStyle = mg;
          sCtx.beginPath();
          sCtx.arc(lx, ly, lr, 0, Math.PI * 2);
          sCtx.fill();
        }

        sCtx.save();
        sCtx.globalCompositeOperation = 'source-in';
        const innerBlur = (1 - smoothstep(0.45, 0.94, p)) * 7.5 * blurSoftness;
        drawPersonaRoomPainting(sCtx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
          alpha: 1,
          zoom: lerp(1.035, 1.01, meltProgress),
          blurPx: innerBlur,
          sepiaMix: (1 - smoothstep(0.32, 0.74, p)) * 0.48,
        });
        sCtx.restore();

        ctx.drawImage(softScratch, 0, 0, w, h);
      } else {
        drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
          alpha: smoothstep(0.84, 0.99, p),
          zoom: 1.01,
          blurPx: (1 - smoothstep(0.84, 0.99, p)) * 3 * blurSoftness,
        });
      }
    }

    // Subtle blurred charcoal edges surfacing briefly inside the thawing warmth
    const charTraceA = pulseBell(p, 0.24, 0.48, 0.78) * 0.55;
    if (charTraceA > 0.01) {
      drawBlurredCharcoalLayer(ctx, w, h, smoothstep(0.22, 0.62, p), charTraceA, 8.5 * blurSoftness, cloudPalette);
    }

    // Steamy condensation haze & delicate rain beads sliding along outer un-melted perimeter
    if (frostVeilA > 0.01) {
      ctx.save();
      const frostRim = ctx.createRadialGradient(w * 0.38, h * 0.44, Math.min(w, h) * (0.12 + meltProgress * 0.58), w * 0.45, h * 0.5, Math.hypot(w, h) * 0.68);
      frostRim.addColorStop(0, rgbaTuple(pal.accent, 0));
      frostRim.addColorStop(0.55, rgbaTuple(pal.surfaceTint, 0.14 * frostVeilA));
      frostRim.addColorStop(1, rgbaTuple(pal.cloudMid, 0.48 * frostVeilA));
      ctx.fillStyle = frostRim;
      ctx.fillRect(0, 0, w, h);

      // Soft beads gliding slowly down glass
      const beadA = frostVeilA * (1 - smoothstep(0.68, 0.95, p));
      if (beadA > 0.01) {
        for (let i = 0; i < droplets.length; i++) {
          const d = droplets[i];
          const dx = d.nx * w;
          const dy = (((d.ny + tSec * d.slideRate) % 1.08) + 1.08) % 1.08 * h;
          const distFromMelt = Math.hypot((dx - w * 0.38) / w, (dy - h * 0.44) / h);
          if (distFromMelt < meltProgress * 0.52) continue;
          ctx.fillStyle = rgbaTuple(pal.surfaceTint, 0.34 * beadA);
          ctx.beginPath();
          ctx.ellipse(dx, dy, d.radius * 0.72, d.radius * 1.35, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    return {
      audioWarmth: clamp01(lerp(0.60, 0.96, p)),
      audioTension: clamp01(0.12 + pulseBell(p, 0.14, 0.44, 0.76) * 0.22),
      audioSubmersion: clamp01(lerp(0.86, 0.68, p)),
    };
  }

  // =========================================================================
  // ROOM TRANSITION 3: d3_dream_halfblink — Dream Half-Blink Focus Pull (5.5s)
  // =========================================================================
  function renderD3DreamHalfblink(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: number,
    tSec: number,
    humanity: number,
    anomalyBleed: number,
    blurSoftness: number,
    cloudPalette: CloudPaletteId,
    personaImageKey: string
  ): AudioSignals {
    // Single hypnotic half-blink dipping cleanly around p = 0.42
    const blinkCurve = pulseBell(p, 0.08, 0.42, 0.82);
    const eyelidOpen = clamp01(1 - blinkCurve * 0.88);
    const headTiltRad = Math.sin(p * Math.PI) * ((1.8 * Math.PI) / 180);

    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(headTiltRad * 0.55);
    ctx.translate(-w * 0.5, -h * 0.5);

    if (p < 0.44) {
      // Drifting Dream Cloud softens smoothly as eyelids lower into the half-blink
      const cloudBlur = smoothstep(0.05, 0.42, p) * 14 * blurSoftness;
      drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
        alpha: 1,
        blurPx: cloudBlur,
        convergeToCenter: smoothstep(0.08, 0.44, p) * 0.6,
      });

      // Blurred linen & charcoal silhouette already stirring through the closing blur
      const preCharA = smoothstep(0.18, 0.44, p) * 0.72;
      if (preCharA > 0.01) {
        drawLinenOverlay(ctx, w, h, preCharA * 0.32);
        drawBlurredCharcoalLayer(ctx, w, h, smoothstep(0.16, 0.46, p), preCharA, 11 * blurSoftness, cloudPalette);
      }
    } else {
      // Eyelids lift smoothly as heavily-blurred underpainting racks into warm oil clarity
      const focusPull = smootherstep(0.44, 0.96, p);
      const roomBlur = (1 - focusPull) * 16 * blurSoftness;
      drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
        alpha: 1,
        zoom: lerp(1.075, 1.01, focusPull),
        blurPx: roomBlur,
        sepiaMix: (1 - smoothstep(0.44, 0.78, p)) * 0.58,
      });

      // Fading soft charcoal memory echoes dissolving into wet paint as focus sharpens
      const postCharA = (1 - smoothstep(0.46, 0.80, p)) * 0.72;
      if (postCharA > 0.01) {
        drawBlurredCharcoalLayer(ctx, w, h, 1, postCharA, lerp(10, 4.5, focusPull) * blurSoftness, cloudPalette);
      }

      // Soft parting cloud wisps clearing corners
      const wispA = (1 - smoothstep(0.46, 0.84, p)) * 0.36;
      if (wispA > 0.01) {
        drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, 0, {
          alpha: wispA,
          blurPx: 9 * blurSoftness,
          surfaceStrength: 0,
        });
      }
    }

    ctx.restore();

    // Soft dreamy half-blink eyelids (echoing R2!)
    drawBiologicalEyelids(ctx, w, h, eyelidOpen, headTiltRad, 0.82, 0.95);

    return {
      audioWarmth: clamp01(lerp(0.64, 0.95, p)),
      audioTension: clamp01(0.10 + blinkCurve * 0.24),
      audioSubmersion: clamp01(lerp(0.84, 0.72, p) + blinkCurve * 0.14),
    };
  }

  // =========================================================================
  // ROOM TRANSITION 4: d4_cloud_nucleation — Slow Pigment Condensation (8.0s)
  // =========================================================================
  function renderD4CloudNucleation(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    p: number,
    tSec: number,
    humanity: number,
    anomalyBleed: number,
    blurSoftness: number,
    cloudPalette: CloudPaletteId,
    personaImageKey: string
  ): AudioSignals {
    const pal = getPalette(cloudPalette);
    const condense = smootherstep(0.08, 0.76, p);
    const pigmentBloom = smootherstep(0.42, 0.97, p);

    // Base rolling cloud gently condensing inward
    if (p < 0.92) {
      drawDreamCloudField(ctx, w, h, tSec, cloudPalette, humanity, anomalyBleed, {
        alpha: 1,
        blurPx: pulseBell(p, 0.08, 0.45, 0.88) * 7 * blurSoftness,
        convergeToCenter: condense * 0.85,
        densityMul: lerp(1.0, 1.18, pulseBell(p, 0.1, 0.45, 0.85)),
      });
    } else {
      ctx.fillStyle = '#0d0e13';
      ctx.fillRect(0, 0, w, h);
    }

    // Stage 2: Blurred charcoal/umber tonal masses condensing organically along silhouettes
    const hazySilA = pulseBell(p, 0.16, 0.48, 0.84);
    if (hazySilA > 0.01) {
      drawBlurredCharcoalLayer(
        ctx,
        w,
        h,
        smoothstep(0.14, 0.62, p),
        hazySilA * 0.85,
        lerp(14, 6.5, p) * blurSoftness,
        cloudPalette
      );
    }

    // Stage 3–4: Feathered painterly pigment lobes nucleate & composite the real room out of mist
    if (pigmentBloom > 0.01) {
      const sCtx = ensureSoftScratch(w, h);
      if (sCtx && softScratch && pigmentBloom < 0.96) {
        sCtx.clearRect(0, 0, softScratch.width, softScratch.height);
        const minDim = Math.min(w, h);

        for (let i = 0; i < nucleationLobes.length; i++) {
          const lb = nucleationLobes[i];
          const lp = smoothstep(lb.revealAt, lb.revealAt + lb.revealSpan, pigmentBloom);
          if (lp <= 0.01) continue;
          const lx = lb.nx * w;
          const ly = lb.ny * h;
          const rad = minDim * lb.radiusFrac * (0.65 + lp * 1.15);
          const lg = sCtx.createRadialGradient(lx, ly, rad * 0.08, lx, ly, rad);
          lg.addColorStop(0, `rgba(255, 255, 255, ${clamp01(lp * 1.15).toFixed(4)})`);
          lg.addColorStop(0.62, `rgba(255, 255, 255, ${(lp * 0.72).toFixed(4)})`);
          lg.addColorStop(1, 'rgba(255, 255, 255, 0)');
          sCtx.fillStyle = lg;
          sCtx.beginPath();
          sCtx.arc(lx, ly, rad, 0, Math.PI * 2);
          sCtx.fill();
        }

        sCtx.save();
        sCtx.globalCompositeOperation = 'source-in';
        const innerBlur = (1 - smoothstep(0.54, 0.96, p)) * 11 * blurSoftness;
        drawPersonaRoomPainting(sCtx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
          alpha: 1,
          zoom: lerp(1.045, 1.01, pigmentBloom),
          blurPx: innerBlur,
          sepiaMix: (1 - smoothstep(0.46, 0.82, p)) * 0.45,
        });
        sCtx.restore();

        ctx.drawImage(softScratch, 0, 0, w, h);

        const finalBlend = smoothstep(0.78, 0.98, pigmentBloom);
        if (finalBlend > 0.01) {
          drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
            alpha: finalBlend,
            zoom: 1.01,
            blurPx: (1 - finalBlend) * 3.5 * blurSoftness,
          });
        }
      } else {
        drawPersonaRoomPainting(ctx, w, h, tSec, personaImageKey, humanity, anomalyBleed, {
          alpha: pigmentBloom,
          zoom: 1.01,
          blurPx: (1 - pigmentBloom) * 3 * blurSoftness,
        });
      }
    }

    // 160 eerie luminous pigment-condensation motes streaming smoothly onto figure & table silhouettes
    const moteVis = pulseBell(p, 0.02, 0.44, 0.92);
    if (moteVis > 0.01) {
      ctx.save();
      for (let i = 0; i < ashMotes.length; i++) {
        const m = ashMotes[i];
        const pull = smootherstep(0.05 + m.detachAt * 0.35, 0.85, p);
        const swirl = Math.sin(pull * Math.PI) * 0.055;
        const mx = (lerp(m.nx, m.targetX, pull) + Math.cos(m.phase + p * 4) * swirl) * w;
        const my = (lerp(m.ny, m.targetY, pull) + Math.sin(m.phase + p * 4) * swirl) * h;
        const col = mixRgb(pal.accent, pal.glowPrimary, m.warmBias);
        const rad = m.radius * lerp(1.4, 0.75, pull) * (0.8 + blurSoftness * 0.25);

        const mg = ctx.createRadialGradient(mx, my, 0, mx, my, rad * 2.4);
        mg.addColorStop(0, rgbaTuple(col, 0.56 * moteVis));
        mg.addColorStop(1, rgbaTuple(col, 0));
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, rad * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    return {
      audioWarmth: clamp01(lerp(0.60, 0.96, p)),
      audioTension: clamp01(0.14 + pulseBell(p, 0.14, 0.48, 0.82) * 0.26),
      audioSubmersion: clamp01(lerp(0.88, 0.72, p)),
    };
  }

  // =========================================================================
  // TELEMETRY RESOLVERS
  // =========================================================================
  function resolveRitualAct(
    ritualId: RitualTransitionId,
    direction: 'enter' | 'exit',
    tSec: number,
    durationSec: number
  ): { activeActIndex: number; activeActLabel: string; activeWhisper: string; whisperAlpha: number } {
    const spec = ritualSpecMap.get(ritualId);
    const specActs = spec ? (direction === 'enter' ? spec.enterActs : spec.exitActs) : null;
    const acts = specActs && specActs.length > 0 ? specActs : FALLBACK_RITUAL_ACTS[ritualId][direction];

    let activeIdx = acts.length - 1;
    for (let i = 0; i < acts.length; i++) {
      if (tSec >= acts[i].startSec && tSec < acts[i].endSec) {
        activeIdx = i;
        break;
      }
      if (tSec < acts[i].startSec) {
        activeIdx = Math.max(0, i - 1);
        break;
      }
    }

    const act = acts[activeIdx] ?? {
      startSec: 0,
      endSec: durationSec,
      label: direction === 'enter' ? 'Descending' : 'Waking',
      whisper: '',
    };

    const actLen = Math.max(0.5, act.endSec - act.startSec);
    const localT = clamp(tSec - act.startSec, 0, actLen);
    const fadeWindow = Math.min(0.85, actLen * 0.24);
    const whisperAlpha = clamp01(smoothstep(0, fadeWindow, localT) * (1 - smoothstep(actLen - fadeWindow, actLen, localT)));

    return {
      activeActIndex: activeIdx,
      activeActLabel: act.label,
      activeWhisper: act.whisper,
      whisperAlpha,
    };
  }

  function resolveRoomAct(
    transitionId: RoomTransitionId,
    direction: RoomTransitionDirection,
    tSec: number,
    durationSec: number
  ): { activeActIndex: number; activeActLabel: string; activeWhisper: string; whisperAlpha: number } {
    const spec = roomSpecMap.get(transitionId);
    const acts = spec && spec.acts.length > 0 ? spec.acts : FALLBACK_ROOM_ACTS[transitionId];
    // For 'leave_room', step backward across the acts so the active stage matches dissolving back to cloud
    const effectiveT = direction === 'enter_room' ? tSec : clamp(durationSec - tSec, 0, durationSec);

    let activeIdx = acts.length - 1;
    for (let i = 0; i < acts.length; i++) {
      if (effectiveT >= acts[i].startSec && effectiveT < acts[i].endSec) {
        activeIdx = i;
        break;
      }
      if (effectiveT < acts[i].startSec) {
        activeIdx = Math.max(0, i - 1);
        break;
      }
    }

    const act = acts[activeIdx] ?? {
      startSec: 0,
      endSec: durationSec,
      label: direction === 'enter_room' ? 'Entering Room' : 'Returning to Cloud',
      whisper: '',
    };

    const actLen = Math.max(0.4, act.endSec - act.startSec);
    const localT = clamp(effectiveT - act.startSec, 0, actLen);
    const fadeWindow = Math.min(0.45, actLen * 0.24);
    const whisperAlpha = clamp01(smoothstep(0, fadeWindow, localT) * (1 - smoothstep(actLen - fadeWindow, actLen, localT)));

    return {
      activeActIndex: activeIdx,
      activeActLabel: act.label,
      activeWhisper: act.whisper,
      whisperAlpha,
    };
  }

  return {
    render(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      state: RitualRenderState
    ): RitualFrameTelemetry {
      const safeDur = Math.max(1, state.durationSec || 34);
      const tSec = clamp(state.tSec, 0, safeDur);
      const u = clamp01(tSec / safeDur);
      const actInfo = resolveRitualAct(state.ritualId, state.direction, tSec, safeDur);

      if (width < 4 || height < 4) {
        return {
          normalizedProgress: u,
          activeActIndex: actInfo.activeActIndex,
          activeActLabel: actInfo.activeActLabel,
          activeWhisper: actInfo.activeWhisper,
          audioWarmth: state.direction === 'enter' ? u : 1 - u,
          audioTension: 0.2,
          audioSubmersion: state.direction === 'enter' ? u : 1 - u,
        };
      }

      const humanity = normPercent(state.humanity);
      const anomalyBleed = normPercent(state.anomalyBleed);
      const ptrX = Number.isFinite(state.pointerX) ? clamp01(state.pointerX) : 0.5;
      const ptrY = Number.isFinite(state.pointerY) ? clamp01(state.pointerY) : 0.5;
      const leanScale = state.pointerDown ? 1.45 : 1.0;
      const px = (ptrX - 0.5) * 2 * leanScale;
      const py = (ptrY - 0.5) * 2 * leanScale;
      const palette = state.cloudPalette ?? 'prussian_amber';

      ctx.save();
      ctx.clearRect(0, 0, width, height);

      let audio: AudioSignals;
      switch (state.ritualId) {
        case 'r2a_coolant_eyelid':
          audio = renderR2ACoolantEyelid(ctx, width, height, u, tSec, state.direction, humanity, anomalyBleed, palette, ptrX, ptrY, px, py);
          break;
        case 'r2b_iris_to_eyelid':
          audio = renderR2BIrisToEyelid(ctx, width, height, u, tSec, state.direction, humanity, anomalyBleed, palette, ptrX, ptrY, px, py);
          break;
        case 'r2c_pigment_blinks':
          audio = renderR2CPigmentBlinks(ctx, width, height, u, tSec, state.direction, humanity, anomalyBleed, palette, ptrX, ptrY, px, py);
          break;
        case 'r2d_breath_threshold':
          audio = renderR2DBreathThreshold(ctx, width, height, u, tSec, state.direction, humanity, anomalyBleed, palette, ptrX, ptrY, px, py, state.pointerDown);
          break;
      }

      if (anomalyBleed > 0.03) {
        drawAnomalyFiligree(ctx, width, height, tSec, anomalyBleed, 0.42);
      }

      drawFilmGrain(ctx, width, height, tSec, 0.30);

      if (state.showWhispers && actInfo.activeWhisper) {
        drawWhisperSubtitle(ctx, width, height, actInfo.activeWhisper, actInfo.whisperAlpha, audio.audioWarmth);
      }

      ctx.restore();

      return {
        normalizedProgress: u,
        activeActIndex: actInfo.activeActIndex,
        activeActLabel: actInfo.activeActLabel,
        activeWhisper: actInfo.activeWhisper,
        audioWarmth: clamp01(audio.audioWarmth),
        audioTension: clamp01(audio.audioTension),
        audioSubmersion: clamp01(audio.audioSubmersion),
      };
    },

    renderRoomTransition(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      state: RoomTransitionRenderState
    ): RitualFrameTelemetry {
      const safeDur = Math.max(0.5, state.durationSec || 6.5);
      const tSec = clamp(state.tSec, 0, safeDur);
      const u = clamp01(tSec / safeDur);
      // p = 0 means pure Dream Cloud, p = 1 means full Persona Room
      const p = state.direction === 'enter_room' ? u : 1 - u;
      const actInfo = resolveRoomAct(state.transitionId, state.direction, tSec, safeDur);

      if (width < 4 || height < 4) {
        return {
          normalizedProgress: u,
          activeActIndex: actInfo.activeActIndex,
          activeActLabel: actInfo.activeActLabel,
          activeWhisper: actInfo.activeWhisper,
          audioWarmth: lerp(0.62, 0.94, p),
          audioTension: 0.16,
          audioSubmersion: lerp(0.84, 0.70, p),
        };
      }

      const humanity = normPercent(state.humanity);
      const anomalyBleed = normPercent(state.anomalyBleed);
      const blurSoftness = clamp(Number.isFinite(state.blurSoftness) ? state.blurSoftness : 1.15, 0.45, 1.8);
      const palette = state.cloudPalette ?? 'prussian_amber';
      const personaKey = state.personaImageKey || 'dream_spouse_impasto';

      ctx.save();
      ctx.clearRect(0, 0, width, height);

      let audio: AudioSignals;
      switch (state.transitionId) {
        case 'd1_blurred_charcoal':
          audio = renderD1BlurredCharcoal(ctx, width, height, p, tSec, humanity, anomalyBleed, blurSoftness, palette, personaKey);
          break;
        case 'd2_frosted_surface_melt':
          audio = renderD2FrostedSurfaceMelt(ctx, width, height, p, tSec, humanity, anomalyBleed, blurSoftness, palette, personaKey);
          break;
        case 'd3_dream_halfblink':
          audio = renderD3DreamHalfblink(ctx, width, height, p, tSec, humanity, anomalyBleed, blurSoftness, palette, personaKey);
          break;
        case 'd4_cloud_nucleation':
          audio = renderD4CloudNucleation(ctx, width, height, p, tSec, humanity, anomalyBleed, blurSoftness, palette, personaKey);
          break;
      }

      drawFilmGrain(ctx, width, height, tSec, 0.28);

      // Subtle poetic act whisper + room caption during the transition (fades cleanly out before 0.90 dialogue open)
      const labelFade = pulseBell(u, 0.04, 0.44, 0.87);
      const microTag = state.roomLabel
        ? `${state.direction === 'enter_room' ? 'ENTERING' : 'LEAVING'} · ${state.roomLabel}`
        : undefined;
      if (actInfo.activeWhisper && labelFade > 0.01) {
        drawWhisperSubtitle(
          ctx,
          width,
          height,
          actInfo.activeWhisper,
          actInfo.whisperAlpha * labelFade,
          audio.audioWarmth,
          microTag
        );
      }

      ctx.restore();

      return {
        normalizedProgress: u,
        activeActIndex: actInfo.activeActIndex,
        activeActLabel: actInfo.activeActLabel,
        activeWhisper: actInfo.activeWhisper,
        audioWarmth: clamp01(audio.audioWarmth),
        audioTension: clamp01(audio.audioTension),
        audioSubmersion: clamp01(audio.audioSubmersion),
      };
    },

    dispose(): void {
      if (softScratch) {
        softScratch.width = 0;
        softScratch.height = 0;
        softScratch = null;
        softScratchCtx = null;
      }
      if (blurCanvas) {
        blurCanvas.width = 0;
        blurCanvas.height = 0;
        blurCanvas = null;
        blurCtx = null;
      }
      if (linenCanvas) {
        linenCanvas.width = 0;
        linenCanvas.height = 0;
      }
      if (grainCanvas) {
        grainCanvas.width = 0;
        grainCanvas.height = 0;
      }
      for (const stamp of cloudStamps) {
        if (stamp) {
          stamp.width = 0;
          stamp.height = 0;
        }
      }
      for (const c of tintedStampCache.values()) {
        c.width = 0;
        c.height = 0;
      }
      tintedStampCache.clear();
      linenPattern = null;
      grainPattern = null;
    },
  };
}

import type {
  CastingRating,
  CloudPaletteId,
  DreamAssetBank,
  DreamCastingDecisions,
  DreamVisualTuning,
  DreamWorldId,
  DreamWorldSpec,
  FlashStyleId,
  OverseerStyleId,
  RitualTransitionId,
  RitualTransitionSpec,
  RoomCadenceId,
  RoomTransitionId,
  RoomTransitionSpec,
} from './types';

export interface VisualLockInPanelOptions {
  container: HTMLElement;
  assets: DreamAssetBank;
  decisions: DreamCastingDecisions;
  worlds: DreamWorldSpec[];
  rituals: RitualTransitionSpec[];
  roomTransitions: RoomTransitionSpec[];
  onDecisionsChange: (next: DreamCastingDecisions) => void;
  onLaunchFullArc: (
    entryRitual: RitualTransitionId,
    worldId: DreamWorldId,
    roomTransition: RoomTransitionId,
    exitRitual: RitualTransitionId
  ) => void;
  onJumpToWorld: (id: DreamWorldId) => void;
  onJumpToRitual: (id: RitualTransitionId) => void;
  onJumpToRoomTransition: (id: RoomTransitionId) => void;
}

export type TuningAxisId = 'cloudPalette' | 'flashStyle' | 'overseerStyle' | 'roomCadence';

export interface TuningOptionSpec {
  id: string;
  label: string;
  tagline: string;
  detail: string;
  previewKind: string;
  blurSoftness?: number;
  cadenceSec?: number;
}

export interface TuningAxisSpec {
  axisId: TuningAxisId;
  number: number;
  shortLabel: string;
  title: string;
  prompt: string;
  liveScopeTag: string;
  options: TuningOptionSpec[];
}

export const DEFAULT_ROUND2_TUNING: DreamVisualTuning = {
  cloudPalette: 'prussian_amber',
  flashStyle: 'ghost_vignette',
  overseerStyle: 'vacuum_caliper',
  roomCadence: 'balanced_soft_6s',
  blurSoftness: 1.15,
};

export const VISUAL_TUNING_AXES: TuningAxisSpec[] = [
  {
    axisId: 'cloudPalette',
    number: 1,
    shortLabel: 'PALETTE',
    title: 'Dream Cloud Palette & Eerie Mood',
    prompt:
      'Choose the atmospheric vapor palette for rolling dream clouds and veiled memory surfaces—live-updating Tabs 01, 02 & 03.',
    liveScopeTag: 'LIVE ON TABS 01 · 02 · 03',
    options: [
      {
        id: 'prussian_amber',
        label: 'Prussian Ink & Amber Steam',
        tagline: 'Deep oil-navy billowing clouds · warm golden memory pools',
        detail: 'Heavy Prussian ink vapor rolling around warm ochre-amber room impressions suspended in soft dark linen.',
        previewKind: 'palette_prussian_amber',
      },
      {
        id: 'slate_ochre',
        label: 'Wet Slate Fog & Pale Ochre',
        tagline: 'Cool misty gray-blue vapor · muted bone-ochre surfaces',
        detail: 'Overcast rain-mist drifting across soft matte plaster and understated pale ochre warmth.',
        previewKind: 'palette_slate_ochre',
      },
      {
        id: 'velvet_candle',
        label: 'Velvet Umber & Candlelit Haze',
        tagline: 'Dark intimate linen-umber mist · flickering hearthlight blooms',
        detail: 'Deep charcoal-umber darkness cradling slow, breathing candlelit pools of domestic warmth.',
        previewKind: 'palette_velvet_candle',
      },
      {
        id: 'twilight_indigo',
        label: 'Twilight Rain-Mist & Cold Indigo',
        tagline: 'Eerie dusk-indigo fog · silver condensation & faint amber hints',
        detail: 'Bruised indigo-violet twilight haze laced with cool silver mist and solitary warm embers.',
        previewKind: 'palette_twilight_indigo',
      },
    ],
  },
  {
    axisId: 'flashStyle',
    number: 2,
    shortLabel: 'FLASHES',
    title: 'How Memory Flashes Surface in the Cloud',
    prompt: 'Select how eerie pre-upload fragments materialize out of the rolling fog during exploration.',
    liveScopeTag: 'LIVE ON TAB 02',
    options: [
      {
        id: 'ghost_vignette',
        label: 'Ghostly Blurred Vignettes in Mist',
        tagline: 'Feathered painting fragments breathing briefly inside rolling cloud',
        detail: 'Soft out-of-focus oil tableaus inhale gently through the vapor and dissolve with zero hard borders.',
        previewKind: 'flash_ghost_vignette',
      },
      {
        id: 'surface_wipe',
        label: 'Condensation Surface Reveal',
        tagline: 'Lingering warms a foggy pane to unveil the memory behind it',
        detail: 'Warm attention clears mist and damp glass over cloud-veiled surfaces, letting memories emerge organically.',
        previewKind: 'flash_surface_wipe',
      },
      {
        id: 'emulsion_stutter',
        label: 'Eerie Emulsion Stutter',
        tagline: 'Brief 3-beat haunting double-exposure pulse + quiet foley',
        detail: 'An uncanny three-step pre-upload tremor (kettle, wipers, doorframe) flickers softly inside the haze.',
        previewKind: 'flash_emulsion_stutter',
      },
      {
        id: 'object_silhouette',
        label: 'Quiet Object Silhouette Echoes',
        tagline: 'Luminous outline of a mug, glasses, or ticket whispering out of fog',
        detail: 'Solitary domestic silhouettes glimmer inside drifting vapor and radiate quiet sensory echoes.',
        previewKind: 'flash_object_silhouette',
      },
    ],
  },
  {
    axisId: 'overseerStyle',
    number: 3,
    shortLabel: 'OVERSEER',
    title: 'How the Overseer Cuts Into the Dream Cloud',
    prompt: 'When the clinical caretaker interrupts an organic dream cloud for an audit, choose how the vapor fractures.',
    liveScopeTag: 'LIVE ON TAB 02',
    options: [
      {
        id: 'vacuum_caliper',
        label: 'Vacuum Caliper Sweep',
        tagline: 'Vertical white-cyan bar sweeps fog into sterile monochrome',
        detail: 'A razor-thin calibration beam crosses the rolling cloud, evacuating mist and amber into stark silver behind it.',
        previewKind: 'ov_vacuum_caliper',
      },
      {
        id: 'frost_partition',
        label: 'Freezing Frost Partition',
        tagline: 'Sterile frosted glass slides over the cloud with caliper marks',
        detail: 'A pale translucent clinical pane glides across the vapor, muffling warmth beneath frost sheen and etches.',
        previewKind: 'ov_frost_partition',
      },
      {
        id: 'closing_aperture',
        label: 'Closing Clinical Aperture',
        tagline: 'Thin Zeiss circle steadily compresses the billowing cloud inward',
        detail: 'An eye-less optical iris and six hairline shutter arcs smoothly close inward around the drifting mist.',
        previewKind: 'ov_closing_aperture',
      },
      {
        id: 'grid_projection',
        label: 'Coordinate Grid Through Fog',
        tagline: 'Stark white architectural gridlines & [AUDIT] brackets pierce mist',
        detail: 'Crisp survey lattices and registration brackets snap through the fog to isolate organic silhouettes.',
        previewKind: 'ov_grid_projection',
      },
    ],
  },
  {
    axisId: 'roomCadence',
    number: 4,
    shortLabel: 'R5 BLUR',
    title: 'Cloud → Conversation Blur & Cadence (R5 Tuning)',
    prompt:
      'Tune how softly blurred charcoal underpainting emerges from the dream cloud when entering a Persona room.',
    liveScopeTag: 'LIVE ON TABS 02 · 03',
    options: [
      {
        id: 'heavy_blur_8s',
        label: 'Dreamy Heavy Blur · 8s',
        tagline: 'Thick mist → very soft out-of-focus charcoal → slow oil bloom',
        detail: 'Unhurried 8s crossing (blur 1.45×) letting heavily softened charcoal silhouettes breathe before oil clarity.',
        previewKind: 'cadence_heavy_blur_8s',
        blurSoftness: 1.45,
        cadenceSec: 8.0,
      },
      {
        id: 'balanced_soft_6s',
        label: 'Balanced Soft Charcoal · 6.5s',
        tagline: 'Soft blurred underpainting emerging smoothly into room',
        detail: 'Balanced 6.5s crossing (blur 1.15×) bridging rolling fog through soft charcoal washes into Layout A.',
        previewKind: 'cadence_balanced_soft_6s',
        blurSoftness: 1.15,
        cadenceSec: 6.5,
      },
      {
        id: 'crisp_pull_4s',
        label: 'Quick Wet-Glaze Pull · 4.5s',
        tagline: 'Brisker focus pull from cloud to oil portrait',
        detail: 'Taut 4.5s crossing (blur 0.78×) with a fleeting softened charcoal whisper before opening the room.',
        previewKind: 'cadence_crisp_pull_4s',
        blurSoftness: 0.78,
        cadenceSec: 4.5,
      },
    ],
  },
];

interface PaletteTheme {
  bgDeep: string;
  bgMid: string;
  cloudDark: string;
  cloudMid: string;
  cloudLight: string;
  warmGlow: string;
  warmHex: string;
  mistTint: string;
  accentLine: string;
}

const PALETTE_THEMES: Record<CloudPaletteId, PaletteTheme> = {
  prussian_amber: {
    bgDeep: '#060c15',
    bgMid: '#0e1b2d',
    cloudDark: 'rgba(12, 26, 46, 0.74)',
    cloudMid: 'rgba(26, 48, 76, 0.42)',
    cloudLight: 'rgba(92, 128, 162, 0.22)',
    warmGlow: 'rgba(235, 176, 98, 0.54)',
    warmHex: '#ebb062',
    mistTint: 'rgba(18, 32, 52, 0.34)',
    accentLine: 'rgba(235, 176, 98, 0.72)',
  },
  slate_ochre: {
    bgDeep: '#0a0f14',
    bgMid: '#18222c',
    cloudDark: 'rgba(26, 36, 46, 0.74)',
    cloudMid: 'rgba(62, 78, 92, 0.4)',
    cloudLight: 'rgba(156, 172, 184, 0.22)',
    warmGlow: 'rgba(218, 186, 134, 0.48)',
    warmHex: '#daba86',
    mistTint: 'rgba(42, 54, 66, 0.32)',
    accentLine: 'rgba(218, 186, 134, 0.72)',
  },
  velvet_candle: {
    bgDeep: '#0a0706',
    bgMid: '#1b130e',
    cloudDark: 'rgba(32, 21, 15, 0.76)',
    cloudMid: 'rgba(64, 41, 26, 0.42)',
    cloudLight: 'rgba(146, 102, 66, 0.24)',
    warmGlow: 'rgba(246, 188, 102, 0.58)',
    warmHex: '#f6bc66',
    mistTint: 'rgba(38, 24, 15, 0.3)',
    accentLine: 'rgba(246, 188, 102, 0.78)',
  },
  twilight_indigo: {
    bgDeep: '#080814',
    bgMid: '#17152e',
    cloudDark: 'rgba(24, 21, 52, 0.75)',
    cloudMid: 'rgba(54, 48, 98, 0.4)',
    cloudLight: 'rgba(144, 156, 198, 0.24)',
    warmGlow: 'rgba(222, 166, 106, 0.4)',
    warmHex: '#dea66a',
    mistTint: 'rgba(34, 30, 68, 0.34)',
    accentLine: 'rgba(164, 188, 224, 0.74)',
  },
};

const CANVAS_W = 240;
const CANVAS_H = 135;
const STYLE_TAG_ID = 'dream-vquiz-styles';
const TARGET_FPS_MS = 1000 / 24;

interface SeededPuff {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  layer: number;
}

const SEED_PUFFS: SeededPuff[] = (() => {
  const puffs: SeededPuff[] = [];
  let s = 482711;
  const next = (): number => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 42; i++) {
    puffs.push({
      x: next(),
      y: next(),
      r: 22 + next() * 44,
      phase: next() * Math.PI * 2,
      speed: 0.25 + next() * 0.75,
      layer: i % 3,
    });
  }
  return puffs;
})();

const SCOPED_CSS = `
.vquiz-root {
  position: relative;
  width: 100%;
  min-height: 100%;
  overflow-x: clip;
  background:
    radial-gradient(ellipse 75% 45% at 18% 0%, rgba(235, 176, 98, 0.065), transparent 64%),
    radial-gradient(ellipse 65% 48% at 86% 12%, rgba(128, 194, 219, 0.055), transparent 62%),
    #090c11;
  color: #edf1f5;
  font-family: var(--font-sans, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
}

.vquiz-root *,
.vquiz-root *::before,
.vquiz-root *::after {
  box-sizing: border-box;
}

.vquiz-shell {
  max-width: 1480px;
  margin: 0 auto;
  padding: 20px 24px 44px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 374px;
  gap: 24px;
  align-items: start;
}

.vquiz-stream {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

/* Editorial Masthead */
.vquiz-masthead {
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.16);
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.vquiz-masthead-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.vquiz-kicker {
  font-family: var(--font-mono, ui-monospace, 'SFMono-Regular', Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #ebb062;
}

.vquiz-masthead-title {
  margin-top: 4px;
  font-family: var(--font-serif, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif);
  font-size: 24px;
  font-weight: 400;
  letter-spacing: 0.015em;
  color: #f4efe4;
  line-height: 1.2;
}

.vquiz-masthead-sub {
  font-family: var(--font-serif, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif);
  font-style: italic;
  font-size: 13.5px;
  color: rgba(226, 234, 242, 0.72);
  max-width: 74ch;
  line-height: 1.48;
}

.vquiz-progress-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.vquiz-step-pill {
  appearance: none;
  border: 1px solid rgba(186, 212, 235, 0.18);
  background: rgba(14, 19, 28, 0.72);
  color: rgba(196, 212, 228, 0.72);
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.12em;
  padding: 4px 9px;
  border-radius: 2px;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.vquiz-step-pill:hover {
  border-color: rgba(235, 176, 98, 0.55);
  color: #f4efe4;
}

.vquiz-step-pill.is-locked {
  border-color: rgba(235, 176, 98, 0.68);
  background: rgba(235, 176, 98, 0.14);
  color: #f8d9a3;
}

.vquiz-jump-synth-btn {
  display: none;
  margin-left: auto;
  appearance: none;
  border: 1px solid rgba(128, 194, 219, 0.45);
  background: rgba(128, 194, 219, 0.1);
  color: #bde6f5;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.12em;
  padding: 4px 10px;
  border-radius: 2px;
  cursor: pointer;
}

/* Question Block */
.vquiz-question {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 22px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.1);
}

.vquiz-question:last-child {
  border-bottom: none;
  padding-bottom: 4px;
}

.vquiz-q-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.vquiz-q-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
  flex-wrap: wrap;
}

.vquiz-q-num {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.18em;
  color: #ebb062;
}

.vquiz-q-scope {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 2px 6px;
  border: 1px solid rgba(128, 194, 219, 0.34);
  color: #80c2db;
  border-radius: 2px;
}

.vquiz-q-status {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: rgba(154, 174, 194, 0.62);
  white-space: nowrap;
  padding-top: 2px;
}

.vquiz-q-status.is-locked {
  color: #7ad4b6;
}

.vquiz-q-title {
  font-family: var(--font-serif, 'Iowan Old Style', Georgia, serif);
  font-size: 19px;
  font-weight: 400;
  color: #f3efe6;
  line-height: 1.25;
}

.vquiz-q-prompt {
  margin-top: 3px;
  font-family: var(--font-serif, Georgia, serif);
  font-style: italic;
  font-size: 13px;
  color: rgba(212, 224, 236, 0.68);
  line-height: 1.4;
}

/* Swatch Grids */
.vquiz-grid {
  display: grid;
  gap: 12px;
}

.vquiz-grid--4 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.vquiz-grid--3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

/* Visual Swatch Card */
.vquiz-card {
  appearance: none;
  position: relative;
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0;
  background: rgba(13, 18, 26, 0.86);
  border: 1px solid rgba(186, 212, 235, 0.16);
  border-radius: 3px;
  color: inherit;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.18s ease, background 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}

.vquiz-card:hover {
  border-color: rgba(235, 176, 98, 0.58);
  background: rgba(18, 24, 34, 0.94);
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
}

.vquiz-card:focus-visible {
  outline: 1px solid #ebb062;
  outline-offset: 2px;
}

.vquiz-card.is-selected {
  border-color: rgba(128, 194, 219, 0.65);
  background: linear-gradient(180deg, rgba(128, 194, 219, 0.08), rgba(15, 20, 30, 0.95) 56%);
}

.vquiz-card.is-selected.is-locked {
  border-color: #ebb062;
  background: linear-gradient(180deg, rgba(235, 176, 98, 0.12), rgba(16, 21, 30, 0.96) 56%);
  box-shadow: 0 0 0 1px rgba(235, 176, 98, 0.35), 0 10px 26px rgba(0, 0, 0, 0.44);
}

.vquiz-card-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #05080d;
  overflow: hidden;
  border-bottom: 1px solid rgba(186, 212, 235, 0.12);
}

.vquiz-swatch-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.vquiz-card-badge {
  position: absolute;
  top: 7px;
  right: 7px;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  padding: 2px 6px;
  border-radius: 2px;
  background: rgba(8, 11, 17, 0.84);
  border: 1px solid rgba(186, 212, 235, 0.26);
  color: rgba(214, 226, 238, 0.68);
  pointer-events: none;
  transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
}

.vquiz-card.is-selected .vquiz-card-badge {
  border-color: rgba(128, 194, 219, 0.65);
  color: #c2e8f7;
}

.vquiz-card.is-selected.is-locked .vquiz-card-badge {
  background: rgba(22, 16, 8, 0.92);
  border-color: #ebb062;
  color: #f8dba8;
}

.vquiz-card-body {
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.vquiz-card-label {
  font-family: var(--font-serif, 'Iowan Old Style', Georgia, serif);
  font-size: 14.5px;
  font-weight: 400;
  color: #f4efe4;
  line-height: 1.25;
}

.vquiz-card.is-selected.is-locked .vquiz-card-label {
  color: #ffe7bf;
}

.vquiz-card-tagline {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.04em;
  color: #80c2db;
  line-height: 1.35;
}

.vquiz-card-detail {
  margin-top: 2px;
  font-size: 11.5px;
  line-height: 1.42;
  color: rgba(206, 219, 232, 0.66);
}

/* Sticky Synchronized Vision Blueprint Sidebar */
.vquiz-synthesis {
  position: sticky;
  top: 16px;
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 16px 16px 18px;
  background: linear-gradient(180deg, rgba(16, 22, 33, 0.96), rgba(10, 14, 21, 0.97));
  border: 1px solid rgba(186, 212, 235, 0.2);
  border-top: 2px solid #ebb062;
  border-radius: 3px;
  scrollbar-width: thin;
  scrollbar-color: rgba(186, 212, 235, 0.22) transparent;
}

.vquiz-synth-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.14);
}

.vquiz-synth-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.vquiz-synth-kicker {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: #ebb062;
}

.vquiz-progress-label {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: #80c2db;
}

.vquiz-synth-title {
  font-family: var(--font-serif, 'Iowan Old Style', Georgia, serif);
  font-size: 18px;
  font-weight: 400;
  color: #f4efe4;
}

.vquiz-progress-bar {
  width: 100%;
  height: 3px;
  background: rgba(186, 212, 235, 0.14);
  border-radius: 2px;
  overflow: hidden;
}

.vquiz-progress-fill {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #ebb062, #7ad4b6);
  transition: width 0.24s ease;
}

.vquiz-vision-blurb {
  font-family: var(--font-serif, Georgia, serif);
  font-style: italic;
  font-size: 12.5px;
  line-height: 1.5;
  color: rgba(235, 227, 212, 0.88);
  padding: 9px 11px;
  background: rgba(235, 176, 98, 0.06);
  border-left: 2px solid rgba(235, 176, 98, 0.55);
  border-radius: 2px;
}

.vquiz-synth-section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.vquiz-synth-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(186, 206, 224, 0.62);
}

.vquiz-jump-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vquiz-jump-item {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  background: rgba(12, 17, 25, 0.82);
  border: 1px solid rgba(186, 212, 235, 0.14);
  border-radius: 2px;
  color: #e4ebf2;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.vquiz-jump-item:hover {
  border-color: rgba(235, 176, 98, 0.58);
  background: rgba(235, 176, 98, 0.08);
}

.vquiz-jump-name {
  font-family: var(--font-serif, Georgia, serif);
  font-size: 12.5px;
  color: #f0ece2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vquiz-rating-tag {
  flex-shrink: 0;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.11em;
  padding: 2px 5px;
  border-radius: 2px;
}

.vquiz-rating-tag.is-top {
  color: #ffe3b0;
  background: rgba(235, 176, 98, 0.18);
  border: 1px solid rgba(235, 176, 98, 0.55);
}

.vquiz-rating-tag.is-like {
  color: #bce4f5;
  background: rgba(128, 194, 219, 0.14);
  border: 1px solid rgba(128, 194, 219, 0.42);
}

.vquiz-rating-tag.is-default {
  color: rgba(186, 206, 224, 0.66);
  border: 1px dashed rgba(186, 212, 235, 0.28);
}

/* 4-Axis Live Tuning Ledger */
.vquiz-ledger {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vquiz-ledger-row {
  appearance: none;
  width: 100%;
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  background: rgba(10, 14, 21, 0.72);
  border: 1px solid rgba(186, 212, 235, 0.11);
  border-radius: 2px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.vquiz-ledger-row:hover {
  border-color: rgba(128, 194, 219, 0.48);
  background: rgba(128, 194, 219, 0.06);
}

.vquiz-ledger-q {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.1em;
  color: #ebb062;
}

.vquiz-ledger-val {
  font-size: 11.5px;
  line-height: 1.3;
  color: #edf1f5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vquiz-ledger-state {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  color: rgba(164, 184, 204, 0.56);
}

.vquiz-ledger-state.is-locked {
  color: #7ad4b6;
}

/* Seamless Full Arc Box */
.vquiz-arc-box {
  padding: 10px 11px;
  background: rgba(8, 12, 19, 0.86);
  border: 1px solid rgba(235, 176, 98, 0.28);
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vquiz-arc-chain {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  line-height: 1.5;
  color: #d6e4f0;
}

.vquiz-arc-chain strong {
  color: #f8d9a3;
  font-weight: 500;
}

.vquiz-arc-chain .vquiz-arc-arrow {
  color: #80c2db;
  margin: 0 4px;
}

.vquiz-arc-note {
  font-family: var(--font-serif, Georgia, serif);
  font-style: italic;
  font-size: 11px;
  color: rgba(186, 206, 224, 0.58);
}

/* Notes Textarea */
.vquiz-notes-input {
  width: 100%;
  min-height: 70px;
  resize: vertical;
  padding: 8px 10px;
  background: rgba(7, 10, 16, 0.88);
  border: 1px solid rgba(186, 212, 235, 0.2);
  border-radius: 2px;
  color: #edf1f5;
  font-family: var(--font-serif, Georgia, serif);
  font-size: 13px;
  line-height: 1.45;
  user-select: text;
}

.vquiz-notes-input::placeholder {
  color: rgba(164, 184, 204, 0.44);
  font-style: italic;
}

.vquiz-notes-input:focus {
  outline: none;
  border-color: #ebb062;
  background: rgba(10, 14, 22, 0.96);
}

/* Action Buttons */
.vquiz-actions {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.vquiz-actions-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}

.vquiz-btn {
  appearance: none;
  width: 100%;
  padding: 8px 10px;
  border-radius: 2px;
  border: 1px solid rgba(186, 212, 235, 0.24);
  background: rgba(16, 22, 32, 0.88);
  color: #e4ebf2;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
}

.vquiz-btn:hover {
  border-color: rgba(235, 176, 98, 0.65);
  color: #ffffff;
}

.vquiz-btn--primary {
  padding: 10px 12px;
  border-color: rgba(235, 176, 98, 0.78);
  background: linear-gradient(135deg, rgba(235, 176, 98, 0.22), rgba(235, 176, 98, 0.08));
  color: #ffebc7;
  font-size: 10.5px;
  letter-spacing: 0.14em;
}

.vquiz-btn--primary:hover {
  border-color: #ebb062;
  background: linear-gradient(135deg, rgba(235, 176, 98, 0.32), rgba(235, 176, 98, 0.14));
}

.vquiz-btn--cyan {
  border-color: rgba(128, 194, 219, 0.48);
  background: rgba(128, 194, 219, 0.11);
  color: #cdebf7;
}

.vquiz-btn--cyan:hover {
  border-color: #80c2db;
  background: rgba(128, 194, 219, 0.2);
}

.vquiz-btn--danger {
  border-color: rgba(226, 120, 128, 0.34);
  background: rgba(226, 120, 128, 0.06);
  color: rgba(240, 166, 172, 0.84);
}

.vquiz-btn--danger:hover,
.vquiz-btn--danger.is-armed {
  border-color: #e27880;
  background: rgba(226, 120, 128, 0.2);
  color: #ffd6da;
}

.vquiz-toast {
  min-height: 14px;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: #7ad4b6;
}

.vquiz-brief-preview {
  display: none;
  max-height: 190px;
  overflow: auto;
  padding: 9px 10px;
  background: #05080d;
  border: 1px solid rgba(128, 194, 219, 0.28);
  border-radius: 2px;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  line-height: 1.45;
  color: rgba(218, 232, 244, 0.88);
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}

.vquiz-brief-preview.is-open {
  display: block;
}

/* Responsive: Narrow Desktop & Mobile Landscape (844x390) */
@media (max-width: 1080px) {
  .vquiz-shell {
    grid-template-columns: minmax(0, 1fr);
    padding: 14px 16px 32px;
    gap: 20px;
  }

  .vquiz-jump-synth-btn {
    display: inline-flex;
    align-items: center;
  }

  .vquiz-synthesis {
    position: static;
    max-height: none;
    overflow: visible;
  }

  .vquiz-grid--3,
  .vquiz-grid--4 {
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  }
}

@media (max-width: 880px) {
  .vquiz-masthead-title {
    font-size: 19px;
  }

  .vquiz-grid--3,
  .vquiz-grid--4 {
    grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
    gap: 10px;
  }

  .vquiz-card-body {
    padding: 8px 10px 10px;
  }
}
`;

interface SwatchCanvasRecord {
  axisId: TuningAxisId;
  optionId: string;
  previewKind: string;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  card: HTMLButtonElement;
  badge: HTMLSpanElement;
  hoverTarget: number;
  hoverCurrent: number;
  inView: boolean;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function getReadyImage(assets: DreamAssetBank, key: string): HTMLImageElement | null {
  const img = assets.images[key];
  if (img && img.complete && img.naturalWidth > 0) {
    return img;
  }
  return null;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  w: number,
  h: number,
  alpha: number,
  anchorX = 0.38,
  scale = 1,
  offsetX = 0,
  offsetY = 0
): boolean {
  if (!img || alpha <= 0.004) return false;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return false;

  const baseScale = Math.max(w / iw, h / ih) * scale;
  const dw = iw * baseScale;
  const dh = ih * baseScale;
  const dx = (w - dw) * anchorX + offsetX;
  const dy = (h - dh) * 0.5 + offsetY;

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
  return true;
}

function drawRollingCloudField(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: PaletteTheme,
  t: number,
  speedMul = 1,
  density = 1
): void {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, theme.bgDeep);
  bg.addColorStop(0.55, theme.bgMid);
  bg.addColorStop(1, theme.bgDeep);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Volumetric star-free rolling clouds using soft layered radial puffs
  const count = Math.round(24 * clamp(density, 0.5, 1.3));
  for (let i = 0; i < count; i++) {
    const p = SEED_PUFFS[i];
    const driftX = ((p.x + t * 0.032 * p.speed * speedMul * (p.layer === 2 ? 1.4 : 0.75)) % 1.4) - 0.2;
    const driftY = p.y + Math.sin(t * 0.45 * p.speed + p.phase) * 0.055;
    const cx = driftX * w;
    const cy = driftY * h;
    const rx = p.r * (1.2 + 0.15 * Math.sin(t * 0.6 + p.phase));
    const col = p.layer === 0 ? theme.cloudDark : p.layer === 1 ? theme.cloudMid : theme.cloudLight;

    const grad = ctx.createRadialGradient(cx, cy, rx * 0.08, cx, cy, rx);
    grad.addColorStop(0, col);
    grad.addColorStop(1, 'rgba(6, 9, 14, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCloudWarmPool(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  theme: PaletteTheme,
  intensity = 1
): void {
  const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
  g.addColorStop(0, theme.warmGlow);
  g.addColorStop(0.55, theme.mistTint);
  g.addColorStop(1, 'rgba(6, 9, 14, 0)');
  ctx.save();
  ctx.globalAlpha = clamp(intensity, 0, 1);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawVignette(ctx: CanvasRenderingContext2D, w: number, h: number, strength = 0.62): void {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.7);
  g.addColorStop(0, 'rgba(5, 8, 13, 0)');
  g.addColorStop(1, `rgba(4, 6, 10, ${clamp(strength, 0, 0.96)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function drawBrokenCaliperReticle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  alpha: number,
  rot = 0
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(216, 236, 250, ${clamp(alpha, 0, 1)})`;
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const start = i * (Math.PI * 0.5) + 0.22;
    const end = (i + 1) * (Math.PI * 0.5) - 0.22;
    ctx.beginPath();
    ctx.arc(0, 0, r, start, end);
    ctx.stroke();
  }
  const tick = 5;
  ctx.beginPath();
  ctx.moveTo(-r - tick, 0);
  ctx.lineTo(-r + 3, 0);
  ctx.moveTo(r - 3, 0);
  ctx.lineTo(r + tick, 0);
  ctx.moveTo(0, -r - tick);
  ctx.lineTo(0, -r + 3);
  ctx.moveTo(0, r - 3);
  ctx.lineTo(0, r + tick);
  ctx.stroke();
  ctx.restore();
}

function drawObjectSilhouetteGlyph(
  ctx: CanvasRenderingContext2D,
  kind: 'mug' | 'glasses' | 'ticket',
  cx: number,
  cy: number,
  color: string,
  alpha: number
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.lineWidth = 1.3;
  if (kind === 'mug') {
    ctx.strokeRect(-5.5, -4, 9.5, 9.5);
    ctx.beginPath();
    ctx.arc(4, 0.8, 3.2, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, -7);
    ctx.quadraticCurveTo(-3.8, -11, -1, -14);
    ctx.moveTo(2, -7);
    ctx.quadraticCurveTo(3.8, -11, 1.5, -14);
    ctx.stroke();
  } else if (kind === 'glasses') {
    ctx.beginPath();
    ctx.arc(-5.5, 0, 3.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(5.5, 0, 3.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1.7, 0);
    ctx.lineTo(1.7, 0);
    ctx.stroke();
  } else {
    ctx.strokeRect(-7.5, -4.5, 15, 9);
    ctx.beginPath();
    ctx.moveTo(2.5, -4.5);
    ctx.lineTo(2.5, 4.5);
    ctx.moveTo(-4.8, -1);
    ctx.lineTo(0.5, -1);
    ctx.moveTo(-4.8, 1.8);
    ctx.lineTo(-0.5, 1.8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSoftCharcoalSketch(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  alpha: number,
  blurPx: number,
  warmHex: string
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  if (blurPx > 0.2) {
    ctx.filter = `blur(${blurPx.toFixed(1)}px)`;
  }
  // Soft painterly architectural & anonymized figure contour lines (zero crisp eyes/box)
  ctx.strokeStyle = warmHex;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  // Window & doorframe silhouette
  ctx.moveTo(w * 0.14, h * 0.86);
  ctx.lineTo(w * 0.14, h * 0.16);
  ctx.lineTo(w * 0.56, h * 0.16);
  ctx.moveTo(w * 0.1, h * 0.78);
  ctx.lineTo(w * 0.64, h * 0.78);
  ctx.stroke();

  // Soft head & shoulder curve
  ctx.strokeStyle = 'rgba(235, 218, 192, 0.78)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(w * 0.35, h * 0.4, 14, 18, -0.08, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w * 0.35, h * 0.84, 34, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  ctx.filter = 'none';
  ctx.restore();
}

function drawLayoutAColumnPreview(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  alpha: number
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  const fade = ctx.createLinearGradient(w * 0.54, 0, w, 0);
  fade.addColorStop(0, 'rgba(6, 9, 14, 0)');
  fade.addColorStop(0.32, `rgba(7, 10, 16, ${0.72 * alpha})`);
  fade.addColorStop(1, `rgba(6, 9, 14, ${0.92 * alpha})`);
  ctx.fillStyle = fade;
  ctx.fillRect(w * 0.52, 0, w * 0.48, h);

  ctx.globalAlpha = alpha;
  const x0 = w * 0.65;
  ctx.fillStyle = 'rgba(235, 176, 98, 0.85)';
  ctx.fillRect(x0, h * 0.3, 28, 2);
  ctx.fillStyle = 'rgba(237, 241, 245, 0.72)';
  ctx.fillRect(x0, h * 0.37, 64, 2);
  ctx.fillRect(x0, h * 0.42, 52, 2);

  // Cerulean ASK plate
  ctx.fillStyle = 'rgba(128, 194, 219, 0.16)';
  ctx.fillRect(x0, h * 0.52, 66, 11);
  ctx.fillStyle = '#80c2db';
  ctx.fillRect(x0, h * 0.52, 2, 11);
  ctx.fillStyle = 'rgba(208, 236, 247, 0.82)';
  ctx.fillRect(x0 + 6, h * 0.565, 40, 2);

  // Terracotta REPLY plate
  ctx.fillStyle = 'rgba(235, 176, 98, 0.18)';
  ctx.fillRect(x0, h * 0.66, 66, 11);
  ctx.fillStyle = '#ebb062';
  ctx.fillRect(x0, h * 0.66, 2, 11);
  ctx.fillStyle = 'rgba(250, 224, 180, 0.88)';
  ctx.fillRect(x0 + 6, h * 0.705, 46, 2);
  ctx.restore();
}

function renderPaletteStudy(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  paletteId: CloudPaletteId,
  img: HTMLImageElement | null,
  t: number,
  hover: number
): void {
  const theme = PALETTE_THEMES[paletteId];
  drawRollingCloudField(ctx, w, h, theme, t, 1 + hover * 0.5, 1.15);

  // Soft veiled memory surface emerging in the rolling mist
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.85);
  const surfX = w * 0.4 + Math.sin(t * 0.4) * 10;
  const surfY = h * 0.48 + Math.cos(t * 0.32) * 5;
  const rad = 42 + pulse * 10 + hover * 8;

  ctx.save();
  ctx.beginPath();
  ctx.arc(surfX, surfY, rad, 0, Math.PI * 2);
  ctx.clip();
  drawCoverImage(ctx, img, w, h, 0.54 + pulse * 0.24, 0.38, 1.06);
  const feather = ctx.createRadialGradient(surfX, surfY, rad * 0.25, surfX, surfY, rad);
  feather.addColorStop(0, 'rgba(6, 9, 14, 0)');
  feather.addColorStop(1, theme.bgDeep);
  ctx.fillStyle = feather;
  ctx.fillRect(surfX - rad, surfY - rad, rad * 2, rad * 2);
  ctx.restore();

  drawCloudWarmPool(ctx, surfX, surfY, rad * 1.4, theme, 0.52 + pulse * 0.25);

  // Foreground drifting mist veils crossing softly over the warm surface
  for (let i = 0; i < 6; i++) {
    const p = SEED_PUFFS[i + 24];
    const px = (((p.x + t * 0.055 * p.speed) % 1.45) - 0.22) * w;
    const py = (0.2 + p.y * 0.65) * h;
    const pr = p.r * 1.15;
    const g = ctx.createRadialGradient(px, py, 2, px, py, pr);
    g.addColorStop(0, theme.cloudLight);
    g.addColorStop(1, 'rgba(6, 9, 14, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle twilight silver rain wisps on twilight_indigo
  if (paletteId === 'twilight_indigo') {
    ctx.strokeStyle = 'rgba(186, 206, 238, 0.22)';
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 12; i++) {
      const p = SEED_PUFFS[i + 10];
      const rx = p.x * w;
      const ry = ((p.y + t * (0.35 + p.speed * 0.22)) % 1) * h;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 1.5, ry + 8);
      ctx.stroke();
    }
  }

  drawVignette(ctx, w, h, 0.58);
}

function renderCadenceStudy(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: PaletteTheme,
  img: HTMLImageElement | null,
  t: number,
  hover: number,
  durationSec: number,
  blurStrength: number,
  labelText: string
): void {
  const cycle = ((t * (1 + hover * 0.35)) % durationSec) / durationSec;
  drawRollingCloudField(ctx, w, h, theme, t, 0.85, 1.0);

  // Phase 1 (0..0.48): heavily blurred charcoal silhouettes emerge from thick cloud
  const sketchAlpha = smoothstep(0.08, 0.32, cycle) * (1 - smoothstep(0.55, 0.82, cycle));
  const sketchBlur = (2.6 + (1 - cycle) * 3.4) * blurStrength;
  drawSoftCharcoalSketch(ctx, w, h, sketchAlpha * 0.92, sketchBlur, theme.warmHex);

  // Phase 2 (0.32..0.88): blurred oil painting pulls slowly into clarity
  const oilAlpha = smoothstep(0.28, 0.8, cycle);
  const oilBlur = Math.max(0, (1 - smoothstep(0.35, 0.85, cycle)) * 5.2 * blurStrength);
  if (oilAlpha > 0.02) {
    ctx.save();
    if (oilBlur > 0.2) {
      ctx.filter = `blur(${oilBlur.toFixed(1)}px)`;
    }
    drawCoverImage(ctx, img, w, h, oilAlpha * 0.92, 0.36, 1.04 + (1 - oilAlpha) * 0.04);
    ctx.filter = 'none';
    ctx.restore();
  }

  // Lingering mist veil thinning away as room opens
  const mistAlpha = (1 - smoothstep(0.45, 0.9, cycle)) * 0.58;
  if (mistAlpha > 0.02) {
    drawCloudWarmPool(ctx, w * 0.38, h * 0.48, 76, theme, mistAlpha);
  }

  // Layout-A right reading column emerges cleanly at final focus settle
  drawLayoutAColumnPreview(ctx, w, h, smoothstep(0.64, 0.92, cycle));

  // Bottom calibrated hairline progress bar showing exact timing + blur weight
  const barY = h - 14;
  ctx.strokeStyle = 'rgba(186, 212, 235, 0.28)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(14, barY);
  ctx.lineTo(w - 14, barY);
  ctx.stroke();

  const px = 14 + cycle * (w - 28);
  ctx.strokeStyle = theme.warmHex;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(14, barY);
  ctx.lineTo(px, barY);
  ctx.stroke();

  ctx.fillStyle = '#ffe5b8';
  ctx.beginPath();
  ctx.arc(px, barY, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(235, 226, 210, 0.88)';
  ctx.font = '600 7.5px ui-monospace, Menlo, monospace';
  ctx.fillText(labelText, 14, barY - 6);
  drawVignette(ctx, w, h, 0.48);
}

function renderSwatchPreview(
  ctx: CanvasRenderingContext2D,
  kind: string,
  assets: DreamAssetBank,
  activePalette: CloudPaletteId,
  t: number,
  hover: number,
  selected: boolean,
  locked: boolean
): void {
  const w = CANVAS_W;
  const h = CANVAS_H;
  const theme = PALETTE_THEMES[activePalette] ?? PALETTE_THEMES.prussian_amber;
  const spouse = getReadyImage(assets, 'dream_spouse_impasto');
  const spouseMug = getReadyImage(assets, 'dream_spouse_mug') ?? spouse;
  const parent = getReadyImage(assets, 'dream_parent_impasto');
  const waiting = getReadyImage(assets, 'dream_waiting_room_impasto');
  const stranger = getReadyImage(assets, 'dream_afternoon_stranger_impasto');

  ctx.clearRect(0, 0, w, h);

  switch (kind) {
    /* ==================== Q1: CLOUD PALETTES ==================== */
    case 'palette_prussian_amber':
      renderPaletteStudy(ctx, w, h, 'prussian_amber', spouse, t, hover);
      break;
    case 'palette_slate_ochre':
      renderPaletteStudy(ctx, w, h, 'slate_ochre', parent ?? spouse, t, hover);
      break;
    case 'palette_velvet_candle':
      renderPaletteStudy(ctx, w, h, 'velvet_candle', spouseMug, t, hover);
      break;
    case 'palette_twilight_indigo':
      renderPaletteStudy(ctx, w, h, 'twilight_indigo', stranger ?? waiting ?? spouse, t, hover);
      break;

    /* ==================== Q2: MEMORY FLASHES IN CLOUD ==================== */
    case 'flash_ghost_vignette': {
      drawRollingCloudField(ctx, w, h, theme, t, 1, 1.1);
      const pulse = Math.sin(((t * (0.38 + hover * 0.14)) % 1) * Math.PI);
      const a = Math.pow(pulse, 1.25);
      if (a > 0.03) {
        const cx = w * 0.46;
        const cy = h * 0.48;
        const rx = 56 + a * 26;
        const ry = 38 + a * 18;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.clip();
        ctx.filter = `blur(${(2.6 - a * 1.4).toFixed(1)}px)`;
        drawCoverImage(ctx, spouse, w, h, a * 0.86, 0.38, 1.08);
        ctx.filter = 'none';
        const feath = ctx.createRadialGradient(cx, cy, rx * 0.25, cx, cy, rx);
        feath.addColorStop(0, 'rgba(6, 9, 14, 0)');
        feath.addColorStop(1, theme.bgDeep);
        ctx.fillStyle = feath;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
        drawCloudWarmPool(ctx, cx, cy, rx * 1.15, theme, a * 0.45);
      }
      drawVignette(ctx, w, h, 0.62);
      break;
    }

    case 'flash_surface_wipe': {
      drawRollingCloudField(ctx, w, h, theme, t, 0.8, 1.0);
      drawCoverImage(ctx, parent ?? spouse, w, h, 0.35, 0.38, 1.04);
      // Damp condensation glass veil over cloud surface
      ctx.fillStyle = 'rgba(176, 198, 214, 0.26)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = theme.cloudDark;
      ctx.fillRect(0, 0, w, h);

      // Animated soft organic clear wipe unveiling warm memory underneath
      const wipeProg = (t * (0.32 + hover * 0.16)) % 1;
      const trail = 14;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < trail; i++) {
        const p = clamp(wipeProg - i * 0.03, 0, 1);
        const wx = 34 + p * (w - 68);
        const wy = h * 0.5 + Math.sin(p * Math.PI * 2.1) * 24;
        const rad = 22 * (1 - i / (trail + 4));
        ctx.moveTo(wx + rad, wy);
        ctx.arc(wx, wy, rad, 0, Math.PI * 2);
      }
      ctx.clip();
      drawCoverImage(ctx, parent ?? spouse, w, h, 0.94, 0.38, 1.04);
      ctx.restore();

      const hx = 34 + wipeProg * (w - 68);
      const hy = h * 0.5 + Math.sin(wipeProg * Math.PI * 2.1) * 24;
      drawCloudWarmPool(ctx, hx, hy, 26, theme, 0.6);
      ctx.strokeStyle = theme.accentLine;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(hx, hy, 12, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle rain beads on pane
      ctx.strokeStyle = 'rgba(205, 228, 244, 0.25)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 10; i++) {
        const p = SEED_PUFFS[i + 5];
        const rx = p.x * w;
        const ry = ((p.y + t * (0.4 + p.speed * 0.25)) % 1) * h;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 0.8, ry + 6);
        ctx.stroke();
      }
      drawVignette(ctx, w, h, 0.55);
      break;
    }

    case 'flash_emulsion_stutter': {
      drawRollingCloudField(ctx, w, h, theme, t, 0.95, 1.05);
      // 3-beat double-exposure pulse inside soft mist (zero rigid rectangular frame!)
      const step = Math.floor(t * (2.6 + hover * 1.1)) % 3;
      const dx = [-7, 1, 8][step];
      const dy = [2, -2, 1][step];
      const cx = w * 0.48 + dx;
      const cy = h * 0.48 + dy;

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 78, 48, 0, 0, Math.PI * 2);
      ctx.clip();
      drawCoverImage(ctx, spouseMug, w, h, 0.72, 0.38, 1.06 + step * 0.025, dx, dy);
      drawCoverImage(ctx, waiting ?? stranger ?? parent, w, h, 0.24, 0.46, 1.1, -dx * 1.2, -dy);
      const feath = ctx.createRadialGradient(cx, cy, 24, cx, cy, 78);
      feath.addColorStop(0, 'rgba(6, 9, 14, 0)');
      feath.addColorStop(1, theme.bgDeep);
      ctx.fillStyle = feath;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Subtle 3-beat pulse pips along lower margin
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === step ? theme.warmHex : 'rgba(186, 212, 235, 0.24)';
        ctx.fillRect(w * 0.5 - 20 + i * 16, h - 11, 10, 2.5);
      }
      drawVignette(ctx, w, h, 0.6);
      break;
    }

    case 'flash_object_silhouette': {
      drawRollingCloudField(ctx, w, h, theme, t, 0.9, 1.1);
      const objs: Array<{ kind: 'mug' | 'glasses' | 'ticket'; x: number; y: number }> = [
        { kind: 'mug', x: 64, y: 74 },
        { kind: 'glasses', x: 124, y: 50 },
        { kind: 'ticket', x: 180, y: 80 },
      ];
      const activeIdx = Math.floor(t * (0.58 + hover * 0.2)) % objs.length;
      const localP = (t * (0.58 + hover * 0.2)) % 1;

      for (let i = 0; i < objs.length; i++) {
        const o = objs[i];
        const isAct = i === activeIdx;
        if (isAct) {
          drawCloudWarmPool(ctx, o.x, o.y, 44, theme, 0.72);
          ctx.strokeStyle = theme.accentLine;
          ctx.globalAlpha = (1 - localP) * 0.78;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(o.x, o.y, 13 + localP * 28, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        drawObjectSilhouetteGlyph(
          ctx,
          o.kind,
          o.x,
          o.y,
          isAct ? '#ffebc4' : 'rgba(186, 212, 235, 0.54)',
          isAct ? 0.95 : 0.56
        );
      }
      drawVignette(ctx, w, h, 0.58);
      break;
    }

    /* ==================== Q3: OVERSEER CUTS INTO CLOUD ==================== */
    case 'ov_vacuum_caliper': {
      const sweepX = ((t * (0.28 + hover * 0.12)) % 1.18) * w - 12;
      drawRollingCloudField(ctx, w, h, theme, t, 1, 1.15);
      drawCloudWarmPool(ctx, w * 0.55, h * 0.5, 62, theme, 0.65);
      drawCoverImage(ctx, spouse, w, h, 0.5, 0.42, 1.04);

      // Left of sweep: fog vacuumed away into stark clinical monochrome
      if (sweepX > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, sweepX, h);
        ctx.clip();
        ctx.fillStyle = '#0c1219';
        ctx.fillRect(0, 0, sweepX, h);
        ctx.filter = 'grayscale(100%) contrast(114%) brightness(74%)';
        drawCoverImage(ctx, spouse, w, h, 0.62, 0.42, 1.04);
        ctx.filter = 'none';
        ctx.fillStyle = 'rgba(186, 216, 236, 0.14)';
        ctx.fillRect(0, 0, sweepX, h);
        ctx.strokeStyle = 'rgba(216, 236, 250, 0.1)';
        ctx.lineWidth = 0.7;
        for (let sy = 10; sy < h; sy += 10) {
          ctx.beginPath();
          ctx.moveTo(0, sy);
          ctx.lineTo(sweepX, sy);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Razor vertical white-cyan caliper bar
      ctx.strokeStyle = 'rgba(216, 236, 250, 0.96)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sweepX, 0);
      ctx.lineTo(sweepX, h);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(216, 236, 250, 0.62)';
      ctx.lineWidth = 0.9;
      for (let y = 12; y < h; y += 12) {
        const len = y % 36 === 0 ? 7 : 3.5;
        ctx.beginPath();
        ctx.moveTo(sweepX - len, y);
        ctx.lineTo(sweepX + 2, y);
        ctx.stroke();
      }
      drawBrokenCaliperReticle(ctx, clamp(sweepX - 24, 24, w - 24), 24, 9, 0.78, t * 0.3);
      break;
    }

    case 'ov_frost_partition': {
      drawRollingCloudField(ctx, w, h, theme, t, 1, 1.15);
      drawCloudWarmPool(ctx, w * 0.34, h * 0.5, 58, theme, 0.68);
      drawCoverImage(ctx, parent ?? spouse, w, h, 0.55, 0.36, 1.04);

      const slide = smoothstep(0.1, 0.78, 0.5 - 0.5 * Math.cos(t * (0.95 + hover * 0.35)));
      const glassX = w - slide * (w * 0.68);
      ctx.save();
      ctx.beginPath();
      ctx.rect(glassX, 0, w - glassX, h);
      ctx.clip();
      ctx.fillStyle = 'rgba(196, 220, 238, 0.32)';
      ctx.fillRect(glassX, 0, w - glassX, h);
      ctx.fillStyle = 'rgba(15, 24, 34, 0.54)';
      ctx.fillRect(glassX, 0, w - glassX, h);

      const sheen = ctx.createLinearGradient(glassX, 0, w, h);
      sheen.addColorStop(0, 'rgba(232, 246, 255, 0.24)');
      sheen.addColorStop(0.5, 'rgba(232, 246, 255, 0.03)');
      sheen.addColorStop(1, 'rgba(208, 232, 248, 0.16)');
      ctx.fillStyle = sheen;
      ctx.fillRect(glassX, 0, w - glassX, h);

      // Fine clinical caliper ticks etched on frosted pane
      ctx.strokeStyle = 'rgba(216, 236, 250, 0.38)';
      ctx.lineWidth = 0.85;
      for (let y = 18; y < h - 12; y += 16) {
        ctx.beginPath();
        ctx.moveTo(glassX + 5, y);
        ctx.lineTo(glassX + (y % 32 === 0 ? 15 : 9), y);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = 'rgba(220, 238, 252, 0.88)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(glassX, 0);
      ctx.lineTo(glassX, h);
      ctx.stroke();
      break;
    }

    case 'ov_closing_aperture': {
      drawRollingCloudField(ctx, w, h, theme, t, 1, 1.15);
      drawCloudWarmPool(ctx, w * 0.5, h * 0.5, 58, theme, 0.72);
      drawCoverImage(ctx, spouse, w, h, 0.54, 0.42, 1.04);

      const close = 0.5 - 0.5 * Math.cos(t * (1.02 + hover * 0.35));
      const r = 82 - close * 56;
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.arc(cx, cy, Math.max(12, r), 0, Math.PI * 2, true);
      ctx.fillStyle = `rgba(6, 10, 16, ${0.78 + close * 0.18})`;
      ctx.fill('evenodd');
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(close * 0.72);
      ctx.strokeStyle = 'rgba(216, 236, 250, 0.46)';
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + 1.15) * (r + 54), Math.sin(a + 1.15) * (r + 54));
        ctx.stroke();
      }
      ctx.restore();

      drawBrokenCaliperReticle(ctx, cx, cy, Math.max(12, r), 0.92, -close * 0.4);
      break;
    }

    case 'ov_grid_projection': {
      drawRollingCloudField(ctx, w, h, theme, t, 1, 1.1);
      drawCloudWarmPool(ctx, w * 0.42, h * 0.5, 54, theme, 0.62);
      drawCoverImage(ctx, waiting ?? spouse, w, h, 0.46, 0.38, 1.04);

      const snap = smoothstep(0.14, 0.4, (t * (0.45 + hover * 0.15)) % 1);
      ctx.strokeStyle = `rgba(216, 236, 250, ${0.24 * snap})`;
      ctx.lineWidth = 0.75;
      for (let x = 24; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 22; y < h; y += 22) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const bx = 42;
      const by = 24;
      const bw = 98;
      const bh = 74;
      const c = 10;
      ctx.strokeStyle = `rgba(216, 236, 250, ${0.88 * snap})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(bx, by + c);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + c, by);
      ctx.moveTo(bx + bw - c, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw, by + c);
      ctx.moveTo(bx, by + bh - c);
      ctx.lineTo(bx, by + bh);
      ctx.lineTo(bx + c, by + bh);
      ctx.moveTo(bx + bw - c, by + bh);
      ctx.lineTo(bx + bw, by + bh);
      ctx.lineTo(bx + bw, by + bh - c);
      ctx.stroke();

      ctx.fillStyle = `rgba(216, 236, 250, ${0.9 * snap})`;
      ctx.font = '600 8px ui-monospace, Menlo, monospace';
      ctx.fillText('[AUDIT · MIST LOCK]', bx + 5, by - 5);
      break;
    }

    /* ==================== Q4: R5 CLOUD -> ROOM BLUR & CADENCE ==================== */
    case 'cadence_heavy_blur_8s':
      renderCadenceStudy(ctx, w, h, theme, spouse, t, hover, 8.0, 1.45, '8.0s · BLUR 1.45× · DEEP HAZE');
      break;
    case 'cadence_balanced_soft_6s':
      renderCadenceStudy(
        ctx,
        w,
        h,
        theme,
        parent ?? spouse,
        t,
        hover,
        6.5,
        1.15,
        '6.5s · BLUR 1.15× · SOFT CHARCOAL'
      );
      break;
    case 'cadence_crisp_pull_4s':
      renderCadenceStudy(
        ctx,
        w,
        h,
        theme,
        waiting ?? spouse,
        t,
        hover,
        4.5,
        0.78,
        '4.5s · BLUR 0.78× · WET GLAZE'
      );
      break;

    default:
      drawRollingCloudField(ctx, w, h, theme, t);
      drawVignette(ctx, w, h, 0.58);
      break;
  }

  if (locked) {
    ctx.strokeStyle = 'rgba(235, 176, 98, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(0.8, 0.8, w - 1.6, h - 1.6);
  } else if (selected) {
    ctx.strokeStyle = 'rgba(128, 194, 219, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(0.6, 0.6, w - 1.2, h - 1.2);
  }
}

function getAxisOption(axisId: TuningAxisId, optionId: string): TuningOptionSpec | null {
  const axis = VISUAL_TUNING_AXES.find((a) => a.axisId === axisId);
  if (!axis) return null;
  return axis.options.find((o) => o.id === optionId) ?? null;
}

function cloneDecisions(d: DreamCastingDecisions): DreamCastingDecisions {
  return {
    worldRatings: { ...(d.worldRatings ?? {}) },
    worldNotes: { ...(d.worldNotes ?? {}) },
    ritualRatings: { ...(d.ritualRatings ?? {}) },
    ritualNotes: { ...(d.ritualNotes ?? {}) },
    roomTransitionRatings: { ...(d.roomTransitionRatings ?? {}) },
    roomTransitionNotes: { ...(d.roomTransitionNotes ?? {}) },
    tuning: {
      cloudPalette: d.tuning?.cloudPalette ?? DEFAULT_ROUND2_TUNING.cloudPalette,
      flashStyle: d.tuning?.flashStyle ?? DEFAULT_ROUND2_TUNING.flashStyle,
      overseerStyle: d.tuning?.overseerStyle ?? DEFAULT_ROUND2_TUNING.overseerStyle,
      roomCadence: d.tuning?.roomCadence ?? DEFAULT_ROUND2_TUNING.roomCadence,
      blurSoftness:
        typeof d.tuning?.blurSoftness === 'number'
          ? d.tuning.blurSoftness
          : DEFAULT_ROUND2_TUNING.blurSoftness,
    },
    lockedAxes: { ...(d.lockedAxes ?? {}) },
    directorGeneralNotes: d.directorGeneralNotes ?? '',
    updatedAt: d.updatedAt ?? new Date().toISOString(),
  };
}

export class VisualLockInPanel {
  private readonly opts: VisualLockInPanelOptions;
  private decisions: DreamCastingDecisions;
  private visible = false;
  private disposed = false;

  private rootEl: HTMLDivElement;
  private styleEl: HTMLStyleElement | null = null;
  private swatches: SwatchCanvasRecord[] = [];
  private stepPills = new Map<TuningAxisId, HTMLButtonElement>();
  private qStatusEls = new Map<TuningAxisId, HTMLSpanElement>();

  // Synchronized Vision Blueprint refs
  private progressLabelEl!: HTMLSpanElement;
  private progressFillEl!: HTMLDivElement;
  private visionBlurbEl!: HTMLDivElement;
  private ritualListEl!: HTMLDivElement;
  private worldListEl!: HTMLDivElement;
  private roomTransListEl!: HTMLDivElement;
  private ledgerEl!: HTMLDivElement;
  private arcChainEl!: HTMLDivElement;
  private arcNoteEl!: HTMLDivElement;
  private notesInputEl!: HTMLTextAreaElement;
  private toastEl!: HTMLDivElement;
  private briefPreviewEl!: HTMLPreElement;
  private resetBtnEl!: HTMLButtonElement;
  private toggleBriefBtnEl!: HTMLButtonElement;

  private rafId = 0;
  private lastTickMs = 0;
  private elapsedSec = 0;
  private tickCount = 0;
  private intersectionObserver: IntersectionObserver | null = null;
  private resetArmed = false;
  private resetTimer = 0;
  private toastTimer = 0;
  private briefOpen = false;

  constructor(opts: VisualLockInPanelOptions) {
    this.opts = opts;
    this.decisions = cloneDecisions(opts.decisions);
    this.injectStyles();

    this.rootEl = document.createElement('div');
    this.rootEl.className = 'vquiz-root';
    this.buildDom();
    this.opts.container.innerHTML = '';
    this.opts.container.appendChild(this.rootEl);

    this.setupIntersectionObserver();
    this.syncUi();
    this.renderAllSwatches(true, 0);
  }

  public updateDecisions(decisions: DreamCastingDecisions): void {
    if (this.disposed) return;
    this.decisions = cloneDecisions(decisions);
    this.syncUi();
    if (this.visible) {
      this.renderAllSwatches(true, 0);
    }
  }

  public setVisible(visible: boolean): void {
    if (this.disposed) return;
    this.visible = visible;
    if (visible) {
      this.syncUi();
      this.renderAllSwatches(true, 0);
      this.startLoop();
    } else {
      this.stopLoop();
    }
  }

  public buildMarkdownBrief(): string {
    const lockedCount = this.countLockedAxes();
    const arc = this.resolveRecommendedArc();
    const entrySpec = this.opts.rituals.find((r) => r.id === arc.entryRitual);
    const exitSpec = this.opts.rituals.find((r) => r.id === arc.exitRitual);
    const worldSpec = this.opts.worlds.find((w) => w.id === arc.worldId);
    const roomSpec = this.opts.roomTransitions.find((t) => t.id === arc.roomTransition);

    const lines: string[] = [];
    lines.push('# Dream Sequence Vision Brief (Round 2)');
    lines.push(`- **Updated:** ${this.decisions.updatedAt || new Date().toISOString()}`);
    lines.push(`- **Live Visual Tuning Axes Locked:** ${lockedCount} / ${VISUAL_TUNING_AXES.length}`);
    lines.push('');
    lines.push('## Synchronized Coherent Vision Summary');
    lines.push(this.composeSynchronizedSummary());
    lines.push('');
    lines.push('## Active Full Seamless Arc');
    lines.push(
      `- **Entry Ritual (Tab 01):** ${entrySpec ? `${entrySpec.code} — ${entrySpec.title} (${entrySpec.enterDurationSec}s)` : arc.entryRitual}`
    );
    lines.push(
      `- **Dream Cloud World (Tab 02):** ${worldSpec ? `C${worldSpec.index} — ${worldSpec.title}` : arc.worldId}`
    );
    lines.push(
      `- **Cloud → Room Transition (Tab 03):** ${roomSpec ? `${roomSpec.code} — ${roomSpec.title} (${roomSpec.durationSec}s · blur ${this.decisions.tuning.blurSoftness.toFixed(2)}×)` : arc.roomTransition}`
    );
    lines.push(
      `- **Exit Ritual (Tab 01):** ${exitSpec ? `${exitSpec.code} — ${exitSpec.title} (${exitSpec.exitDurationSec}s)` : arc.exitRitual}`
    );
    lines.push('');

    lines.push('## Tab 01 · Entry & Exit Sleep Ritual Ratings (R2 Evolution)');
    const ratedRituals = this.getRatedRituals();
    if (ratedRituals.length === 0) {
      lines.push(`- _Unstarred — defaulting to ${entrySpec?.code ?? 'R2-A'} (${entrySpec?.title ?? arc.entryRitual})._`);
    } else {
      for (const { spec, rating } of ratedRituals) {
        const note = this.decisions.ritualNotes[spec.id]?.trim();
        lines.push(
          `- **[${rating.toUpperCase()}]** \`${spec.id}\` — ${spec.code} ${spec.title} (${spec.enterDurationSec}s / ${spec.exitDurationSec}s)${note ? ` — _"${note}"_` : ''}`
        );
      }
    }
    lines.push('');

    lines.push('## Tab 02 · Dream Cloud & Surfaces Ratings');
    const ratedWorlds = this.getRatedWorlds();
    if (ratedWorlds.length === 0) {
      lines.push(`- _Unstarred — defaulting to ${worldSpec ? `C${worldSpec.index} ${worldSpec.title}` : arc.worldId}._`);
    } else {
      for (const { spec, rating } of ratedWorlds) {
        const note = this.decisions.worldNotes[spec.id]?.trim();
        lines.push(
          `- **[${rating.toUpperCase()}]** \`${spec.id}\` — ${spec.title}${note ? ` — _"${note}"_` : ''}`
        );
      }
    }
    lines.push('');

    lines.push('## Tab 03 · Cloud → Persona Room Blurred R5 Ratings');
    const ratedRooms = this.getRatedRoomTransitions();
    if (ratedRooms.length === 0) {
      lines.push(`- _Unstarred — defaulting to ${roomSpec ? `${roomSpec.code} ${roomSpec.title}` : arc.roomTransition}._`);
    } else {
      for (const { spec, rating } of ratedRooms) {
        const note = this.decisions.roomTransitionNotes[spec.id]?.trim();
        lines.push(
          `- **[${rating.toUpperCase()}]** \`${spec.id}\` — ${spec.code} ${spec.title} (${spec.durationSec}s)${note ? ` — _"${note}"_` : ''}`
        );
      }
    }
    lines.push('');

    lines.push('## Tab 04 · 4 Live Visual Tuning Locks');
    for (const axis of VISUAL_TUNING_AXES) {
      const activeId = this.getActiveOptionId(axis.axisId);
      const opt = getAxisOption(axis.axisId, activeId);
      const isLocked = Boolean(this.decisions.lockedAxes[axis.axisId]);
      const extraBlur =
        axis.axisId === 'roomCadence' ? ` · blurSoftness=${this.decisions.tuning.blurSoftness.toFixed(2)}` : '';
      lines.push(
        `- **Q${axis.number} · ${axis.title}:** ${opt ? `${opt.label} (\`${activeId}\`${extraBlur})` : `\`${activeId}\``} — _${isLocked ? 'LOCKED' : 'Active Default'}_`
      );
    }
    lines.push('');

    lines.push('## Director Overall Direction Notes');
    const notes = this.decisions.directorGeneralNotes.trim();
    lines.push(notes.length > 0 ? notes : '_None added yet._');
    lines.push('');

    return lines.join('\n');
  }

  public buildVerdictJson(): Record<string, unknown> {
    const arc = this.resolveRecommendedArc();
    const tuningAxes: Record<string, unknown> = {};
    for (const axis of VISUAL_TUNING_AXES) {
      const id = this.getActiveOptionId(axis.axisId);
      tuningAxes[axis.axisId] = {
        id,
        label: getAxisOption(axis.axisId, id)?.label ?? id,
        locked: Boolean(this.decisions.lockedAxes[axis.axisId]),
      };
    }
    return {
      schemaVersion: 'dream-casting-verdict-v2',
      exportedAt: new Date().toISOString(),
      lockedAxesCount: this.countLockedAxes(),
      totalAxes: VISUAL_TUNING_AXES.length,
      synchronizedSummary: this.composeSynchronizedSummary(),
      recommendedArc: arc,
      tuning: this.decisions.tuning,
      tuningAxes,
      decisions: this.decisions,
    };
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stopLoop();
    if (this.resetTimer) {
      window.clearTimeout(this.resetTimer);
      this.resetTimer = 0;
    }
    if (this.toastTimer) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = 0;
    }
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }
    this.swatches.length = 0;
    this.stepPills.clear();
    this.qStatusEls.clear();
    this.rootEl.remove();
    if (this.styleEl) {
      this.styleEl.remove();
      this.styleEl = null;
    }
  }

  private injectStyles(): void {
    const existing = document.getElementById(STYLE_TAG_ID);
    if (existing) {
      existing.textContent = SCOPED_CSS;
      this.styleEl = existing as HTMLStyleElement;
      return;
    }
    const style = document.createElement('style');
    style.id = STYLE_TAG_ID;
    style.textContent = SCOPED_CSS;
    document.head.appendChild(style);
    this.styleEl = style;
  }

  private buildDom(): void {
    const shell = document.createElement('div');
    shell.className = 'vquiz-shell';

    const stream = document.createElement('div');
    stream.className = 'vquiz-stream';

    const synthesis = document.createElement('aside');
    synthesis.className = 'vquiz-synthesis';
    synthesis.setAttribute('aria-label', 'Synchronized Vision Blueprint');

    // 1. Editorial Masthead (Zero Contradictory Presets)
    const masthead = document.createElement('header');
    masthead.className = 'vquiz-masthead';

    const mTop = document.createElement('div');
    mTop.className = 'vquiz-masthead-top';

    const titleWrap = document.createElement('div');
    const kicker = document.createElement('div');
    kicker.className = 'vquiz-kicker';
    kicker.textContent = 'LIVE VISUAL TUNING · R2 SLEEP + FLUID CLOUD + BLURRED R5';
    const h2 = document.createElement('h2');
    h2.className = 'vquiz-masthead-title';
    h2.textContent = 'Tune Your Locked Dreamspace Vision';
    titleWrap.append(kicker, h2);
    mTop.appendChild(titleWrap);

    const sub = document.createElement('p');
    sub.className = 'vquiz-masthead-sub';
    sub.textContent =
      'Every card below is a live motion study bound directly to Tabs 01–03. Selecting any swatch updates the rolling dream cloud, eerie flashes, Overseer intrusion, and blurred room-entry blur immediately.';

    const progressStrip = document.createElement('div');
    progressStrip.className = 'vquiz-progress-strip';
    for (const axis of VISUAL_TUNING_AXES) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'vquiz-step-pill';
      pill.textContent = `Q${axis.number} · ${axis.shortLabel}`;
      pill.title = axis.title;
      pill.addEventListener('click', () => this.scrollToAxis(axis.axisId));
      this.stepPills.set(axis.axisId, pill);
      progressStrip.appendChild(pill);
    }

    const jumpSynthBtn = document.createElement('button');
    jumpSynthBtn.type = 'button';
    jumpSynthBtn.className = 'vquiz-jump-synth-btn';
    jumpSynthBtn.textContent = 'VISION BLUEPRINT ↓';
    jumpSynthBtn.addEventListener('click', () => {
      synthesis.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    progressStrip.appendChild(jumpSynthBtn);

    masthead.append(mTop, sub, progressStrip);
    stream.appendChild(masthead);

    // 2. The 4 Live-Connected Visual Tuning Axes (15 Live Animated Canvases)
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const axis of VISUAL_TUNING_AXES) {
      const section = document.createElement('section');
      section.className = 'vquiz-question';
      section.dataset.axisId = axis.axisId;
      section.dataset.questionId = axis.axisId;

      const header = document.createElement('div');
      header.className = 'vquiz-q-header';

      const headLeft = document.createElement('div');
      const meta = document.createElement('div');
      meta.className = 'vquiz-q-meta';

      const numEl = document.createElement('span');
      numEl.className = 'vquiz-q-num';
      numEl.textContent = `0${axis.number} / 0${VISUAL_TUNING_AXES.length}`;

      const scopeEl = document.createElement('span');
      scopeEl.className = 'vquiz-q-scope';
      scopeEl.textContent = axis.liveScopeTag;
      meta.append(numEl, scopeEl);

      const titleEl = document.createElement('h3');
      titleEl.className = 'vquiz-q-title';
      titleEl.textContent = axis.title;

      const promptEl = document.createElement('p');
      promptEl.className = 'vquiz-q-prompt';
      promptEl.textContent = axis.prompt;

      headLeft.append(meta, titleEl, promptEl);

      const statusEl = document.createElement('span');
      statusEl.className = 'vquiz-q-status';
      statusEl.textContent = 'ACTIVE';
      this.qStatusEls.set(axis.axisId, statusEl);

      header.append(headLeft, statusEl);

      const grid = document.createElement('div');
      grid.className = `vquiz-grid ${axis.options.length === 3 ? 'vquiz-grid--3' : 'vquiz-grid--4'}`;

      for (const opt of axis.options) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'vquiz-card';
        card.dataset.axisId = axis.axisId;
        card.dataset.questionId = axis.axisId;
        card.dataset.optionId = opt.id;
        card.setAttribute('aria-pressed', 'false');

        const stage = document.createElement('div');
        stage.className = 'vquiz-card-stage';

        const canvas = document.createElement('canvas');
        canvas.className = 'vquiz-swatch-canvas';
        canvas.dataset.previewKind = opt.previewKind;
        canvas.width = Math.round(CANVAS_W * dpr);
        canvas.height = Math.round(CANVAS_H * dpr);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        const badge = document.createElement('span');
        badge.className = 'vquiz-card-badge';
        badge.textContent = 'SELECT';

        stage.append(canvas, badge);

        const body = document.createElement('div');
        body.className = 'vquiz-card-body';

        const labelEl = document.createElement('div');
        labelEl.className = 'vquiz-card-label';
        labelEl.textContent = opt.label;

        const taglineEl = document.createElement('div');
        taglineEl.className = 'vquiz-card-tagline';
        taglineEl.textContent = opt.tagline;

        const detailEl = document.createElement('div');
        detailEl.className = 'vquiz-card-detail';
        detailEl.textContent = opt.detail;

        body.append(labelEl, taglineEl, detailEl);
        card.append(stage, body);

        const rec: SwatchCanvasRecord = {
          axisId: axis.axisId,
          optionId: opt.id,
          previewKind: opt.previewKind,
          canvas,
          ctx: ctx!,
          card,
          badge,
          hoverTarget: 0,
          hoverCurrent: 0,
          inView: true,
        };
        if (ctx) {
          this.swatches.push(rec);
        }

        card.addEventListener('pointerenter', () => {
          rec.hoverTarget = 1;
        });
        card.addEventListener('pointerleave', () => {
          rec.hoverTarget = 0;
        });
        card.addEventListener('click', () => {
          this.handleSelectOption(axis.axisId, opt);
        });

        grid.appendChild(card);
      }

      section.append(header, grid);
      stream.appendChild(section);
    }

    // 3. Synchronized Vision Blueprint Sidebar
    const synthHead = document.createElement('div');
    synthHead.className = 'vquiz-synth-head';

    const synthTitleRow = document.createElement('div');
    synthTitleRow.className = 'vquiz-synth-title-row';

    const synthKicker = document.createElement('span');
    synthKicker.className = 'vquiz-synth-kicker';
    synthKicker.textContent = 'SYNCHRONIZED VISION BLUEPRINT';

    this.progressLabelEl = document.createElement('span');
    this.progressLabelEl.className = 'vquiz-progress-label';
    this.progressLabelEl.textContent = '0 / 4 Locked';

    synthTitleRow.append(synthKicker, this.progressLabelEl);

    const synthTitle = document.createElement('h3');
    synthTitle.className = 'vquiz-synth-title';
    synthTitle.textContent = "Director's Round 2 Vision";

    const progressBar = document.createElement('div');
    progressBar.className = 'vquiz-progress-bar';
    this.progressFillEl = document.createElement('div');
    this.progressFillEl.className = 'vquiz-progress-fill';
    progressBar.appendChild(this.progressFillEl);

    synthHead.append(synthTitleRow, synthTitle, progressBar);

    this.visionBlurbEl = document.createElement('div');
    this.visionBlurbEl.className = 'vquiz-vision-blurb';

    // Full Seamless Arc Queue
    const arcBox = document.createElement('div');
    arcBox.className = 'vquiz-arc-box';
    const arcLbl = document.createElement('div');
    arcLbl.className = 'vquiz-synth-label';
    arcLbl.innerHTML = '<span>SEAMLESS FULL ARC QUEUE</span><span>4 STAGES</span>';
    this.arcChainEl = document.createElement('div');
    this.arcChainEl.className = 'vquiz-arc-chain';
    this.arcNoteEl = document.createElement('div');
    this.arcNoteEl.className = 'vquiz-arc-note';

    const playArcBtn = document.createElement('button');
    playArcBtn.type = 'button';
    playArcBtn.className = 'vquiz-btn vquiz-btn--primary';
    playArcBtn.dataset.action = 'launch-full-arc';
    playArcBtn.textContent = '▶ PLAY FULL SEAMLESS ARC';
    playArcBtn.addEventListener('click', () => {
      const arc = this.resolveRecommendedArc();
      this.opts.onLaunchFullArc(arc.entryRitual, arc.worldId, arc.roomTransition, arc.exitRitual);
    });
    arcBox.append(arcLbl, this.arcChainEl, this.arcNoteEl, playArcBtn);

    // Tab 01 · Entry/Exit Ritual
    const ritualSection = document.createElement('div');
    ritualSection.className = 'vquiz-synth-section';
    const ritualLabel = document.createElement('div');
    ritualLabel.className = 'vquiz-synth-label';
    ritualLabel.innerHTML = '<span>ENTRY / EXIT RITUAL</span><span>TAB 01</span>';
    this.ritualListEl = document.createElement('div');
    this.ritualListEl.className = 'vquiz-jump-list';
    ritualSection.append(ritualLabel, this.ritualListEl);

    // Tab 02 · Dream Cloud World
    const worldSection = document.createElement('div');
    worldSection.className = 'vquiz-synth-section';
    const worldLabel = document.createElement('div');
    worldLabel.className = 'vquiz-synth-label';
    worldLabel.innerHTML = '<span>DREAM CLOUD WORLD</span><span>TAB 02</span>';
    this.worldListEl = document.createElement('div');
    this.worldListEl.className = 'vquiz-jump-list';
    worldSection.append(worldLabel, this.worldListEl);

    // Tab 03 · Cloud -> Room Transition (R5 Blur)
    const roomTransSection = document.createElement('div');
    roomTransSection.className = 'vquiz-synth-section';
    const roomTransLabel = document.createElement('div');
    roomTransLabel.className = 'vquiz-synth-label';
    roomTransLabel.innerHTML = '<span>CLOUD → ROOM (R5 BLUR)</span><span>TAB 03</span>';
    this.roomTransListEl = document.createElement('div');
    this.roomTransListEl.className = 'vquiz-jump-list';
    roomTransSection.append(roomTransLabel, this.roomTransListEl);

    // 4 Live Visual Tuning Locks
    const ledgerSection = document.createElement('div');
    ledgerSection.className = 'vquiz-synth-section';
    const ledgerLabel = document.createElement('div');
    ledgerLabel.className = 'vquiz-synth-label';
    ledgerLabel.innerHTML = '<span>LIVE VISUAL TUNING LOCKS</span><span>Q1 – Q4</span>';
    this.ledgerEl = document.createElement('div');
    this.ledgerEl.className = 'vquiz-ledger';
    ledgerSection.append(ledgerLabel, this.ledgerEl);

    // Director General Notes
    const notesSection = document.createElement('div');
    notesSection.className = 'vquiz-synth-section';
    const notesLabel = document.createElement('label');
    notesLabel.className = 'vquiz-synth-label';
    notesLabel.textContent = 'DIRECTOR OVERALL DIRECTION NOTES';
    this.notesInputEl = document.createElement('textarea');
    this.notesInputEl.className = 'vquiz-notes-input';
    this.notesInputEl.placeholder =
      'Cloud density, blur softness, soundscape feel, or refinements for production implementation…';
    this.notesInputEl.addEventListener('input', () => {
      this.decisions = {
        ...this.decisions,
        directorGeneralNotes: this.notesInputEl.value,
        updatedAt: new Date().toISOString(),
      };
      this.emitDecisionsChange();
      if (this.briefOpen) {
        this.briefPreviewEl.textContent = this.buildMarkdownBrief();
      }
    });
    notesSection.append(notesLabel, this.notesInputEl);

    // Export & Reset Action Buttons
    const actions = document.createElement('div');
    actions.className = 'vquiz-actions';

    const copyMdBtn = document.createElement('button');
    copyMdBtn.type = 'button';
    copyMdBtn.className = 'vquiz-btn vquiz-btn--cyan';
    copyMdBtn.dataset.action = 'copy-markdown';
    copyMdBtn.textContent = 'COPY ROUND 2 DIRECTOR BRIEF (MARKDOWN)';
    copyMdBtn.addEventListener('click', () => {
      void this.handleCopyMarkdown();
    });

    const row = document.createElement('div');
    row.className = 'vquiz-actions-row';

    const dlJsonBtn = document.createElement('button');
    dlJsonBtn.type = 'button';
    dlJsonBtn.className = 'vquiz-btn';
    dlJsonBtn.dataset.action = 'download-json';
    dlJsonBtn.textContent = 'DOWNLOAD VERDICT JSON';
    dlJsonBtn.addEventListener('click', () => this.handleDownloadJson());

    this.toggleBriefBtnEl = document.createElement('button');
    this.toggleBriefBtnEl.type = 'button';
    this.toggleBriefBtnEl.className = 'vquiz-btn';
    this.toggleBriefBtnEl.dataset.action = 'toggle-brief';
    this.toggleBriefBtnEl.textContent = 'INSPECT BRIEF';
    this.toggleBriefBtnEl.addEventListener('click', () => {
      this.briefOpen = !this.briefOpen;
      this.syncBriefPreview();
    });

    row.append(dlJsonBtn, this.toggleBriefBtnEl);

    this.resetBtnEl = document.createElement('button');
    this.resetBtnEl.type = 'button';
    this.resetBtnEl.className = 'vquiz-btn vquiz-btn--danger';
    this.resetBtnEl.dataset.action = 'reset-all';
    this.resetBtnEl.textContent = 'RESET ALL CHOICES';
    this.resetBtnEl.addEventListener('click', () => this.handleResetClick());

    this.toastEl = document.createElement('div');
    this.toastEl.className = 'vquiz-toast';
    this.toastEl.setAttribute('role', 'status');

    this.briefPreviewEl = document.createElement('pre');
    this.briefPreviewEl.className = 'vquiz-brief-preview';
    this.briefPreviewEl.dataset.briefPreview = 'true';

    actions.append(copyMdBtn, row, this.resetBtnEl, this.toastEl, this.briefPreviewEl);

    synthesis.append(
      synthHead,
      this.visionBlurbEl,
      arcBox,
      ritualSection,
      worldSection,
      roomTransSection,
      ledgerSection,
      notesSection,
      actions
    );

    shell.append(stream, synthesis);
    this.rootEl.appendChild(shell);
  }

  private setupIntersectionObserver(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLCanvasElement;
          const rec = this.swatches.find((s) => s.canvas === el);
          if (rec) {
            rec.inView = entry.isIntersecting;
          }
        }
      },
      { root: null, rootMargin: '240px 0px' }
    );
    for (const rec of this.swatches) {
      this.intersectionObserver.observe(rec.canvas);
    }
  }

  private getActiveOptionId(axisId: TuningAxisId): string {
    switch (axisId) {
      case 'cloudPalette':
        return this.decisions.tuning.cloudPalette;
      case 'flashStyle':
        return this.decisions.tuning.flashStyle;
      case 'overseerStyle':
        return this.decisions.tuning.overseerStyle;
      case 'roomCadence':
        return this.decisions.tuning.roomCadence;
    }
  }

  private handleSelectOption(axisId: TuningAxisId, opt: TuningOptionSpec): void {
    const nextTuning: DreamVisualTuning = { ...this.decisions.tuning };
    switch (axisId) {
      case 'cloudPalette':
        nextTuning.cloudPalette = opt.id as CloudPaletteId;
        break;
      case 'flashStyle':
        nextTuning.flashStyle = opt.id as FlashStyleId;
        break;
      case 'overseerStyle':
        nextTuning.overseerStyle = opt.id as OverseerStyleId;
        break;
      case 'roomCadence':
        nextTuning.roomCadence = opt.id as RoomCadenceId;
        if (typeof opt.blurSoftness === 'number') {
          nextTuning.blurSoftness = opt.blurSoftness;
        }
        break;
    }

    const nextLocked = { ...this.decisions.lockedAxes, [axisId]: true };
    this.decisions = {
      ...this.decisions,
      tuning: nextTuning,
      lockedAxes: nextLocked,
      updatedAt: new Date().toISOString(),
    };

    this.emitDecisionsChange();
    this.syncUi();
    this.renderAllSwatches(true, 0);
  }

  private countLockedAxes(): number {
    let count = 0;
    for (const axis of VISUAL_TUNING_AXES) {
      if (this.decisions.lockedAxes[axis.axisId]) count++;
    }
    return count;
  }

  private getRatedRituals(): Array<{ spec: RitualTransitionSpec; rating: CastingRating }> {
    const order: Record<CastingRating, number> = { top: 0, like: 1, skip: 2, unset: 3 };
    const rated: Array<{ spec: RitualTransitionSpec; rating: CastingRating }> = [];
    for (const spec of this.opts.rituals) {
      const r = this.decisions.ritualRatings[spec.id];
      if (r && r !== 'unset') rated.push({ spec, rating: r });
    }
    rated.sort((a, b) => order[a.rating] - order[b.rating]);
    return rated;
  }

  private getRatedWorlds(): Array<{ spec: DreamWorldSpec; rating: CastingRating }> {
    const order: Record<CastingRating, number> = { top: 0, like: 1, skip: 2, unset: 3 };
    const rated: Array<{ spec: DreamWorldSpec; rating: CastingRating }> = [];
    for (const spec of this.opts.worlds) {
      const r = this.decisions.worldRatings[spec.id];
      if (r && r !== 'unset') rated.push({ spec, rating: r });
    }
    rated.sort((a, b) => order[a.rating] - order[b.rating]);
    return rated;
  }

  private getRatedRoomTransitions(): Array<{ spec: RoomTransitionSpec; rating: CastingRating }> {
    const order: Record<CastingRating, number> = { top: 0, like: 1, skip: 2, unset: 3 };
    const rated: Array<{ spec: RoomTransitionSpec; rating: CastingRating }> = [];
    for (const spec of this.opts.roomTransitions) {
      const r = this.decisions.roomTransitionRatings[spec.id];
      if (r && r !== 'unset') rated.push({ spec, rating: r });
    }
    rated.sort((a, b) => order[a.rating] - order[b.rating]);
    return rated;
  }

  private resolveRecommendedArc(): {
    entryRitual: RitualTransitionId;
    worldId: DreamWorldId;
    roomTransition: RoomTransitionId;
    exitRitual: RitualTransitionId;
    usedDefaults: boolean;
  } {
    const topRituals = this.opts.rituals.filter((r) => this.decisions.ritualRatings[r.id] === 'top');
    const likeRituals = this.opts.rituals.filter((r) => this.decisions.ritualRatings[r.id] === 'like');
    const preferredRituals = topRituals.length > 0 ? topRituals : likeRituals;

    const topWorlds = this.opts.worlds.filter((w) => this.decisions.worldRatings[w.id] === 'top');
    const likeWorlds = this.opts.worlds.filter((w) => this.decisions.worldRatings[w.id] === 'like');
    const preferredWorlds = topWorlds.length > 0 ? topWorlds : likeWorlds;

    const topRooms = this.opts.roomTransitions.filter((t) => this.decisions.roomTransitionRatings[t.id] === 'top');
    const likeRooms = this.opts.roomTransitions.filter((t) => this.decisions.roomTransitionRatings[t.id] === 'like');
    const preferredRooms = topRooms.length > 0 ? topRooms : likeRooms;

    const defaultRitual: RitualTransitionId = this.opts.rituals[0]?.id ?? 'r2a_coolant_eyelid';
    const defaultWorld: DreamWorldId = this.opts.worlds[0]?.id ?? 'c1_cloud_surfaces';
    const defaultRoom: RoomTransitionId = this.opts.roomTransitions[0]?.id ?? 'd1_blurred_charcoal';

    const entryRitual = preferredRituals[0]?.id ?? defaultRitual;
    const exitRitual = preferredRituals.length >= 2 ? preferredRituals[1].id : entryRitual;
    const worldId = preferredWorlds[0]?.id ?? defaultWorld;
    const roomTransition = preferredRooms[0]?.id ?? defaultRoom;

    return {
      entryRitual,
      worldId,
      roomTransition,
      exitRitual,
      usedDefaults:
        preferredRituals.length === 0 || preferredWorlds.length === 0 || preferredRooms.length === 0,
    };
  }

  private composeSynchronizedSummary(): string {
    const arc = this.resolveRecommendedArc();
    const ritualSpec = this.opts.rituals.find((r) => r.id === arc.entryRitual);
    const worldSpec = this.opts.worlds.find((w) => w.id === arc.worldId);
    const roomSpec = this.opts.roomTransitions.find((t) => t.id === arc.roomTransition);

    const paletteOpt = getAxisOption('cloudPalette', this.decisions.tuning.cloudPalette);
    const flashOpt = getAxisOption('flashStyle', this.decisions.tuning.flashStyle);
    const overseerOpt = getAxisOption('overseerStyle', this.decisions.tuning.overseerStyle);
    const cadenceOpt = getAxisOption('roomCadence', this.decisions.tuning.roomCadence);

    const ritualName = ritualSpec ? ritualSpec.title : arc.entryRitual;
    const worldName = worldSpec ? worldSpec.title : arc.worldId;
    const roomName = roomSpec ? roomSpec.title : arc.roomTransition;
    const paletteName = paletteOpt ? paletteOpt.label.toLowerCase() : this.decisions.tuning.cloudPalette;
    const flashName = flashOpt ? flashOpt.label.toLowerCase() : this.decisions.tuning.flashStyle;
    const overseerName = overseerOpt ? overseerOpt.label.toLowerCase() : this.decisions.tuning.overseerStyle;
    const cadenceName = cadenceOpt ? cadenceOpt.label.toLowerCase() : this.decisions.tuning.roomCadence;
    const blurText = `${this.decisions.tuning.blurSoftness.toFixed(2)}×`;

    return `Sleep crosses through ${ritualName} into ${worldName} steeped in ${paletteName}. Eerie memories surface as ${flashName}, Persona rooms emerge via ${roomName} (${cadenceName}, blur ${blurText}), and Overseer audits slice the mist with ${overseerName}.`;
  }

  private syncUi(): void {
    // 1. Update swatch selection & lock badges
    for (const rec of this.swatches) {
      const isActive = this.getActiveOptionId(rec.axisId) === rec.optionId;
      const isAxisLocked = Boolean(this.decisions.lockedAxes[rec.axisId]);
      const isLockedCard = isActive && isAxisLocked;

      rec.card.classList.toggle('is-selected', isActive);
      rec.card.classList.toggle('is-locked', isLockedCard);
      rec.card.setAttribute('aria-pressed', isActive ? 'true' : 'false');

      if (isLockedCard) {
        rec.badge.textContent = '✓ LOCKED';
      } else if (isActive) {
        rec.badge.textContent = 'ACTIVE · LOCK';
      } else {
        rec.badge.textContent = 'SELECT';
      }
    }

    // 2. Update masthead pills & per-question status badges
    for (const axis of VISUAL_TUNING_AXES) {
      const isLocked = Boolean(this.decisions.lockedAxes[axis.axisId]);
      const pill = this.stepPills.get(axis.axisId);
      if (pill) pill.classList.toggle('is-locked', isLocked);
      const st = this.qStatusEls.get(axis.axisId);
      if (st) {
        st.classList.toggle('is-locked', isLocked);
        if (axis.axisId === 'roomCadence') {
          const blurStr = `${this.decisions.tuning.blurSoftness.toFixed(2)}×`;
          st.textContent = isLocked ? `LOCKED · BLUR ${blurStr}` : `ACTIVE · BLUR ${blurStr}`;
        } else {
          st.textContent = isLocked ? 'LOCKED' : 'ACTIVE DEFAULT';
        }
      }
    }

    // 3. Blueprint header progress & synchronized narrative summary
    const lockedCount = this.countLockedAxes();
    this.progressLabelEl.textContent = `${lockedCount} / ${VISUAL_TUNING_AXES.length} Locked`;
    this.progressFillEl.style.width = `${Math.round((lockedCount / VISUAL_TUNING_AXES.length) * 100)}%`;
    this.visionBlurbEl.textContent = this.composeSynchronizedSummary();

    // 4. Tab 01 Entry/Exit Ritual list
    this.ritualListEl.innerHTML = '';
    const ratedRituals = this.getRatedRituals().filter((r) => r.rating === 'top' || r.rating === 'like');
    if (ratedRituals.length === 0) {
      const def = this.opts.rituals[0];
      const defId: RitualTransitionId = def?.id ?? 'r2a_coolant_eyelid';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vquiz-jump-item';
      const name = document.createElement('span');
      name.className = 'vquiz-jump-name';
      name.textContent = def ? `${def.code} · ${def.title}` : 'R2-A · Coolant & Eyelid Drift';
      const tag = document.createElement('span');
      tag.className = 'vquiz-rating-tag is-default';
      tag.textContent = 'DEFAULT →';
      btn.append(name, tag);
      btn.addEventListener('click', () => this.opts.onJumpToRitual(defId));
      this.ritualListEl.appendChild(btn);
    } else {
      for (const { spec, rating } of ratedRituals.slice(0, 2)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vquiz-jump-item';
        const name = document.createElement('span');
        name.className = 'vquiz-jump-name';
        name.textContent = `${spec.code} · ${spec.title}`;
        const tag = document.createElement('span');
        tag.className = `vquiz-rating-tag ${rating === 'top' ? 'is-top' : 'is-like'}`;
        tag.textContent = rating === 'top' ? '★ TOP' : '◇ LIKE';
        btn.append(name, tag);
        btn.addEventListener('click', () => this.opts.onJumpToRitual(spec.id));
        this.ritualListEl.appendChild(btn);
      }
    }

    // 5. Tab 02 Dream Cloud World list
    this.worldListEl.innerHTML = '';
    const ratedWorlds = this.getRatedWorlds().filter((w) => w.rating === 'top' || w.rating === 'like');
    if (ratedWorlds.length === 0) {
      const def = this.opts.worlds[0];
      const defId: DreamWorldId = def?.id ?? 'c1_cloud_surfaces';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vquiz-jump-item';
      const name = document.createElement('span');
      name.className = 'vquiz-jump-name';
      name.textContent = def ? `C${def.index} · ${def.title}` : 'C1 · Cloud & Surfaces';
      const tag = document.createElement('span');
      tag.className = 'vquiz-rating-tag is-default';
      tag.textContent = 'DEFAULT →';
      btn.append(name, tag);
      btn.addEventListener('click', () => this.opts.onJumpToWorld(defId));
      this.worldListEl.appendChild(btn);
    } else {
      for (const { spec, rating } of ratedWorlds.slice(0, 2)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vquiz-jump-item';
        const name = document.createElement('span');
        name.className = 'vquiz-jump-name';
        name.textContent = `C${spec.index} · ${spec.title}`;
        const tag = document.createElement('span');
        tag.className = `vquiz-rating-tag ${rating === 'top' ? 'is-top' : 'is-like'}`;
        tag.textContent = rating === 'top' ? '★ TOP' : '◇ LIKE';
        btn.append(name, tag);
        btn.addEventListener('click', () => this.opts.onJumpToWorld(spec.id));
        this.worldListEl.appendChild(btn);
      }
    }

    // 6. Tab 03 Cloud -> Room Blurred R5 Transition list
    this.roomTransListEl.innerHTML = '';
    const ratedRooms = this.getRatedRoomTransitions().filter((t) => t.rating === 'top' || t.rating === 'like');
    if (ratedRooms.length === 0) {
      const def = this.opts.roomTransitions[0];
      const defId: RoomTransitionId = def?.id ?? 'd1_blurred_charcoal';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vquiz-jump-item';
      const name = document.createElement('span');
      name.className = 'vquiz-jump-name';
      name.textContent = def ? `${def.code} · ${def.title}` : 'D1 · Blurred Charcoal';
      const tag = document.createElement('span');
      tag.className = 'vquiz-rating-tag is-default';
      tag.textContent = 'DEFAULT →';
      btn.append(name, tag);
      btn.addEventListener('click', () => this.opts.onJumpToRoomTransition(defId));
      this.roomTransListEl.appendChild(btn);
    } else {
      for (const { spec, rating } of ratedRooms.slice(0, 2)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vquiz-jump-item';
        const name = document.createElement('span');
        name.className = 'vquiz-jump-name';
        name.textContent = `${spec.code} · ${spec.title}`;
        const tag = document.createElement('span');
        tag.className = `vquiz-rating-tag ${rating === 'top' ? 'is-top' : 'is-like'}`;
        tag.textContent = rating === 'top' ? '★ TOP' : '◇ LIKE';
        btn.append(name, tag);
        btn.addEventListener('click', () => this.opts.onJumpToRoomTransition(spec.id));
        this.roomTransListEl.appendChild(btn);
      }
    }

    // 7. 4 Live Visual Tuning Locks Ledger (1:1 with decisions.tuning)
    this.ledgerEl.innerHTML = '';
    for (const axis of VISUAL_TUNING_AXES) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'vquiz-ledger-row';
      row.addEventListener('click', () => this.scrollToAxis(axis.axisId));

      const qTag = document.createElement('span');
      qTag.className = 'vquiz-ledger-q';
      qTag.textContent = `Q${axis.number}`;

      const activeId = this.getActiveOptionId(axis.axisId);
      const opt = getAxisOption(axis.axisId, activeId);
      const valEl = document.createElement('span');
      valEl.className = 'vquiz-ledger-val';
      valEl.textContent = opt ? opt.label : activeId;

      const stateEl = document.createElement('span');
      const isLocked = Boolean(this.decisions.lockedAxes[axis.axisId]);
      stateEl.className = `vquiz-ledger-state ${isLocked ? 'is-locked' : ''}`;
      stateEl.textContent = isLocked ? 'LOCKED' : 'LIVE';

      row.append(qTag, valEl, stateEl);
      this.ledgerEl.appendChild(row);
    }

    // 8. Combined Full Seamless Arc preview chain
    const arc = this.resolveRecommendedArc();
    const entrySpec = this.opts.rituals.find((r) => r.id === arc.entryRitual);
    const exitSpec = this.opts.rituals.find((r) => r.id === arc.exitRitual);
    const worldSpec = this.opts.worlds.find((w) => w.id === arc.worldId);
    const roomSpec = this.opts.roomTransitions.find((t) => t.id === arc.roomTransition);

    this.arcChainEl.innerHTML = '';
    const pieces = [
      entrySpec ? `${entrySpec.code} ${entrySpec.title}` : arc.entryRitual,
      worldSpec ? `C${worldSpec.index} ${worldSpec.title}` : arc.worldId,
      roomSpec ? `${roomSpec.code} ${roomSpec.title}` : arc.roomTransition,
      exitSpec ? `${exitSpec.code} Exit` : arc.exitRitual,
    ];
    for (let i = 0; i < pieces.length; i++) {
      if (i > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'vquiz-arc-arrow';
        arrow.textContent = '→';
        this.arcChainEl.appendChild(arrow);
      }
      const strong = document.createElement('strong');
      strong.textContent = pieces[i];
      this.arcChainEl.appendChild(strong);
    }
    this.arcNoteEl.textContent = arc.usedDefaults
      ? 'Using R2 defaults where unstarred — star rituals, cloud worlds, or R5 room entries in Tabs 01–03.'
      : 'Synthesized 1:1 from your top-rated Ritual, Cloud World, Blurred R5 Entry & Live Tuning.';

    // 9. Notes textarea sync (preserve cursor when active)
    if (document.activeElement !== this.notesInputEl) {
      this.notesInputEl.value = this.decisions.directorGeneralNotes ?? '';
    }

    this.syncBriefPreview();
  }

  private syncBriefPreview(): void {
    this.briefPreviewEl.classList.toggle('is-open', this.briefOpen);
    this.toggleBriefBtnEl.textContent = this.briefOpen ? 'HIDE BRIEF' : 'INSPECT BRIEF';
    if (this.briefOpen) {
      this.briefPreviewEl.textContent = this.buildMarkdownBrief();
    }
  }

  private scrollToAxis(axisId: TuningAxisId): void {
    const target = this.rootEl.querySelector<HTMLElement>(
      `.vquiz-question[data-axis-id="${axisId}"]`
    );
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private async handleCopyMarkdown(): Promise<void> {
    const md = this.buildMarkdownBrief();
    this.briefOpen = true;
    this.briefPreviewEl.textContent = md;
    this.briefPreviewEl.classList.add('is-open');
    this.toggleBriefBtnEl.textContent = 'HIDE BRIEF';

    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(md);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const tmp = document.createElement('textarea');
        tmp.value = md;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        copied = document.execCommand('copy');
        tmp.remove();
      } catch {
        copied = false;
      }
    }

    this.showToast(
      copied
        ? 'Copied Round 2 Markdown Brief to clipboard ✓'
        : 'Round 2 Markdown Brief ready below for copy ✓'
    );
  }

  private handleDownloadJson(): void {
    const payload = JSON.stringify(this.buildVerdictJson(), null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dream-vision-round2-verdict.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.showToast('Downloaded dream-vision-round2-verdict.json ✓');
  }

  private handleResetClick(): void {
    if (!this.resetArmed) {
      this.resetArmed = true;
      this.resetBtnEl.classList.add('is-armed');
      this.resetBtnEl.textContent = 'CONFIRM RESET ALL CHOICES?';
      this.showToast('Click again within 4s to reset all Round 2 ratings, tuning & notes.');
      if (this.resetTimer) window.clearTimeout(this.resetTimer);
      this.resetTimer = window.setTimeout(() => {
        this.disarmReset();
      }, 4000);
      return;
    }

    this.disarmReset();
    this.decisions = {
      worldRatings: {},
      worldNotes: {},
      ritualRatings: {},
      ritualNotes: {},
      roomTransitionRatings: {},
      roomTransitionNotes: {},
      tuning: { ...DEFAULT_ROUND2_TUNING },
      lockedAxes: {},
      directorGeneralNotes: '',
      updatedAt: new Date().toISOString(),
    };
    this.notesInputEl.value = '';
    this.emitDecisionsChange();
    this.syncUi();
    this.renderAllSwatches(true, 0);
    this.showToast('Reset all Round 2 ratings, tuning locks & notes.');
  }

  private disarmReset(): void {
    this.resetArmed = false;
    if (this.resetTimer) {
      window.clearTimeout(this.resetTimer);
      this.resetTimer = 0;
    }
    this.resetBtnEl.classList.remove('is-armed');
    this.resetBtnEl.textContent = 'RESET ALL CHOICES';
  }

  private showToast(message: string): void {
    this.toastEl.textContent = message;
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      if (!this.disposed) this.toastEl.textContent = '';
    }, 3600);
  }

  private emitDecisionsChange(): void {
    this.opts.onDecisionsChange(cloneDecisions(this.decisions));
  }

  private startLoop(): void {
    if (this.rafId !== 0 || !this.visible || this.disposed) return;
    this.lastTickMs = performance.now();
    const tick = (now: number): void => {
      if (!this.visible || this.disposed) {
        this.rafId = 0;
        return;
      }
      const deltaMs = now - this.lastTickMs;
      if (deltaMs >= TARGET_FPS_MS) {
        const dtSec = Math.min(deltaMs / 1000, 0.12);
        this.lastTickMs = now;
        this.elapsedSec += dtSec;
        this.tickCount++;
        this.renderAllSwatches(false, dtSec);
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== 0) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private renderAllSwatches(forceAll: boolean, dtSec: number): void {
    const refreshOffscreen = forceAll || this.tickCount % 6 === 0;
    const activePalette = this.decisions.tuning.cloudPalette;
    for (let i = 0; i < this.swatches.length; i++) {
      const rec = this.swatches[i];
      if (!rec.inView && !refreshOffscreen) continue;
      if (dtSec > 0) {
        const lerp = Math.min(1, dtSec * 8);
        rec.hoverCurrent += (rec.hoverTarget - rec.hoverCurrent) * lerp;
      }
      const selected = this.getActiveOptionId(rec.axisId) === rec.optionId;
      const locked = selected && Boolean(this.decisions.lockedAxes[rec.axisId]);
      renderSwatchPreview(
        rec.ctx,
        rec.previewKind,
        this.opts.assets,
        activePalette,
        this.elapsedSec + i * 0.43,
        rec.hoverCurrent,
        selected,
        locked
      );
    }
  }
}

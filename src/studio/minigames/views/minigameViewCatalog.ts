import { waveStudies } from './waveStudies';
import { orbitStudies } from './orbitStudies';
import { deepStudies } from './deepStudies';

export const instrumentStudies = { ...waveStudies, ...orbitStudies, ...deepStudies };

export type MinigameViewChoice = '0' | 'study' | 'glass' | 'silver' | 'b' | 'c' | 'd';

export type MinigameLayoutShellId =
  | 'fullbleed'
  | 'brass_ocular'
  | 'blueprint_plate'
  | 'telemetry_arc'
  | 'polar_radar'
  | 'synesthesia_ring'
  | 'monolith_slit';

export type MinigameOpticalGradeId =
  | 'zeiss'
  | 'cyanotype'
  | 'infrared'
  | 'prism_chromatic'
  | 'oneiric_dream'
  | 'chagall_gouache'
  | 'spice_mirage';

export interface MinigameOpticalGradeSpec {
  id: MinigameOpticalGradeId;
  label: string;
  shortDesc: string;
}

export const MINIGAME_OPTICAL_GRADES: readonly MinigameOpticalGradeSpec[] = [
  { id: 'zeiss', label: '✦ Zeiss Optical Glass', shortDesc: 'Anamorphic highlight flare, filmic clarity & subtle optical micro-grain.' },
  { id: 'cyanotype', label: '✦ Prussian Cyanotype', shortDesc: 'Real-time GPU Sobel ink blueprint lines over textured Prussian drafting paper.' },
  { id: 'infrared', label: '✦ JWST Thermal IR', shortDesc: 'Spitzer/Webb blackbody false-color colormap: indigo, crimson, solar gold & pearl.' },
  { id: 'prism_chromatic', label: '✦ 6-Band Cauchy Prism', shortDesc: 'Physical 6-wavelength radial dispersion splitting starlight across every facet.' },
  { id: 'oneiric_dream', label: '✦ Oneiric Dream Haze', shortDesc: 'Breathing organic silk drift & amethyst-gold dream aura bridging optics and sleep.' },
  { id: 'chagall_gouache', label: '✦ Chagall Cobalt Gouache', shortDesc: 'Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings.' },
  { id: 'spice_mirage', label: '✦ Desert Spice Mirage', shortDesc: 'Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes.' },
];

export interface MinigameLayoutShellSpec {
  id: MinigameLayoutShellId;
  badge: string;
  label: string;
  shortDesc: string;
}

export interface MinigameChoiceSpec {
  key: MinigameViewChoice;
  badge: string;
  dimension: '2D LIVE' | '2D LAYOUT' | '3D WEBGL' | '2D LAB';
  name: string;
  summary: string;
  recommendedShell?: MinigameLayoutShellId;
}

export interface MinigameViewCatalogEntry {
  id: string;
  code: string;
  title: string;
  group: 'wave_spectrum' | 'gravity_orbits' | 'deep_sky_optics' | 'horizon_survey';
  choices: readonly MinigameChoiceSpec[];
  /** Effects unassigned from this game and pre-parked in the Freeform Visual Vault. */
  vaultConcepts?: readonly MinigameChoiceSpec[];
}

export const MINIGAME_LAYOUT_SHELLS: readonly MinigameLayoutShellSpec[] = [
  {
    id: 'fullbleed',
    badge: 'L0',
    label: 'Full-Bleed Zeiss',
    shortDesc: 'Current borderless sky-first reticle with floating top/bottom whisper HUD.',
  },
  {
    id: 'brass_ocular',
    badge: 'L2',
    label: 'Brass Ocular Eyepiece',
    shortDesc: 'Circular machined 180-tick refractor eyepiece framing the live optics with illuminated perimeter pass-lock arc.',
  },
  {
    id: 'blueprint_plate',
    badge: 'L3',
    label: 'Darkroom Plate Grid',
    shortDesc: 'Palomar glass photographic plate border with astrometric RA/Dec rulers, vernier ticks & corner film notches.',
  },
  {
    id: 'telemetry_arc',
    badge: 'L5',
    label: 'Curved Telemetry Arc',
    shortDesc: 'Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right.',
  },
  {
    id: 'polar_radar',
    badge: 'L12',
    label: 'Polar Astrometric Radar',
    shortDesc: 'Slow-sweeping amber-and-teal radial azimuth phase scanner with 12 bearing callouts and pulsing harmonic echoes.',
  },
  {
    id: 'synesthesia_ring',
    badge: 'L13',
    label: 'Synesthetic Aurora Ring',
    shortDesc: 'Living 72-bar harmonic spectrum & dream-aurora crown breathing around live optics and crystallizing at lock.',
  },
  {
    id: 'monolith_slit',
    badge: 'L14',
    label: 'Monolith Basalt Aperture',
    shortDesc: 'Brutalist dark basalt proscenium pillars with glowing bronze solar calibration slits & drifting amber spice motes.',
  },
];

export const OPTICAL_ALCHEMY_PRESETS: ReadonlyArray<{
  label: string;
  gradeA: MinigameOpticalGradeId;
  gradeB: MinigameOpticalGradeId;
  blend: number;
}> = [
  { label: '⚗ Alchemy: Off', gradeA: 'zeiss', gradeB: 'zeiss', blend: 0 },
  { label: '⚗ Thermal Prism', gradeA: 'infrared', gradeB: 'prism_chromatic', blend: 0.46 },
  { label: '⚗ Dream Prism', gradeA: 'oneiric_dream', gradeB: 'prism_chromatic', blend: 0.48 },
  { label: '⚗ Chagall Dream', gradeA: 'chagall_gouache', gradeB: 'oneiric_dream', blend: 0.46 },
  { label: '⚗ Spice Cyanotype', gradeA: 'spice_mirage', gradeB: 'cyanotype', blend: 0.45 },
  { label: '⚗ Chagall Thermal', gradeA: 'chagall_gouache', gradeB: 'infrared', blend: 0.44 },
];

function choicesFor(id: string): readonly MinigameChoiceSpec[] {
  const study = instrumentStudies[id];
  return [
    { key: '0', badge: '0', dimension: '2D LIVE', name: 'Current Build', summary: 'Approved playable view with its production instrument frame.' },
    { key: 'study', badge: 'P', dimension: '2D LAB', name: study.name, summary: study.hint },
    { key: 'glass', badge: 'G', dimension: '2D LIVE', name: 'Meniscus Glass', summary: 'Cool edge reflections and a curved grazing highlight around the live field.' },
    { key: 'silver', badge: 'S', dimension: '2D LIVE', name: 'Silver Gelatin', summary: 'Subtle photographic silver grain, split corner fiducials and warm edge fog.' },
  ];
}

const instruments: Omit<MinigameViewCatalogEntry, 'choices'>[] = [
  { id: 'wave_shaper', code: 'WAV-01', title: 'Carina Wave Tuner', group: 'wave_spectrum',
    vaultConcepts: [
      { key: 'c', badge: 'C', dimension: '3D WEBGL', name: '3D Fourier Spectral Mountain Waterfall',
        summary: "Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges." },
      { key: 'd', badge: 'D', dimension: '2D LAB', name: '2D Chladni Harmonic Nodal Plate',
        summary: "Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock." },
    ],
  },
  { id: 'light_dispersion', code: 'DSP-05', title: 'Chromatic Light Disperser', group: 'wave_spectrum' },
  { id: 'spectral_prism', code: 'PRM-09', title: 'Spectral Prism Mixer', group: 'wave_spectrum' },
  { id: 'michelson_fringe', code: 'INT-18', title: 'Michelson Fringe Tuner', group: 'wave_spectrum',
    vaultConcepts: [
      { key: 'd', badge: 'D', dimension: '2D LAB', name: '2D Copperplate Moiré Interference Plate',
        summary: "Fine engraved concentric Moiré rings sharpening out of turbulent phase noise into luminous white-light fringes." },
    ],
  },
  { id: 'polarization_filter', code: 'POL-12', title: 'Cosmic Polarization Filter', group: 'wave_spectrum',
    vaultConcepts: [
      { key: 'c', badge: 'C', dimension: '3D WEBGL', name: '3D Magnetized Horsehead Dust Veil',
        summary: "Layered 3D magnetically aligned dust ribbons fading transparent under Malus law to reveal hidden stars behind." },
      { key: 'd', badge: 'D', dimension: '2D LAB', name: '2D Photoelastic Soap-Film Stress Map',
        summary: "Iridescent birefringent stress contours draining cleanly to velvet-black space when the crossed analyzer locks." },
    ],
  },
  { id: 'lens_focus', code: 'LNS-04', title: 'Gravitational Lens Focus', group: 'gravity_orbits' },
  { id: 'gravity_slingshot', code: 'ORB-07', title: 'Gravity Slingshot', group: 'gravity_orbits',
    vaultConcepts: [
      { key: 'b', badge: 'B', dimension: '3D WEBGL', name: '3D Warped Gravity-Well Funnel & Geodesic',
        summary: "Sculpted 3D Roche potential funnel plunging around twin stars as the golden ballistic ribbon whips through the gate." },
    ],
  },
  { id: 'exoplanet_transit', code: 'TRN-08', title: 'Exoplanet Transit Lab', group: 'gravity_orbits' },
  { id: 'binary_mass_scale', code: 'BIN-14', title: 'Binary Star Mass Scale', group: 'gravity_orbits' },
  { id: 'einstein_cross', code: 'MIR-20', title: 'Einstein Cross Mirage', group: 'gravity_orbits' },
  { id: 'pulsar_echo', code: 'PLS-03', title: 'Pulsar Beacon Timing', group: 'gravity_orbits',
    vaultConcepts: [
      { key: 'c', badge: 'C', dimension: '3D WEBGL', name: '3D Joy-Division Stacked Pulse Ridges',
        summary: "Stacked 3D synchrotron pulse-profile mountain ridges snapping into razor central phase alignment." },
    ],
  },
  { id: 'constellation_recall', code: 'CON-02', title: 'Stellar Constellation', group: 'deep_sky_optics' },
  { id: 'blink_spotter', code: 'BLK-06', title: 'Star Trajectory Predictor', group: 'deep_sky_optics' },
  { id: 'radio_triangulation', code: 'TRI-10', title: 'Radio Dish Array', group: 'deep_sky_optics' },
  { id: 'coronagraph_mask', code: 'COR-11', title: 'Solar Coronagraph Mask', group: 'deep_sky_optics',
    vaultConcepts: [
      { key: 'b', badge: 'B', dimension: '3D WEBGL', name: '3D Volumetric Star Corona & Floating Occulter',
        summary: "Blazing 3D solar corona physically eclipsed by a floating obsidian Lyot disk, revealing faint orbiting worlds behind." },
    ],
  },
  { id: 'exposure_stacker', code: 'EXP-13', title: 'Long-Exposure Stacker', group: 'deep_sky_optics' },
  { id: 'cepheid_ladder', code: 'CEP-15', title: 'Cepheid Distance Ladder', group: 'horizon_survey' },
  { id: 'horizon_seam_stitcher', code: 'SEM-17', title: 'Horizon Seam Stitcher', group: 'horizon_survey' },
  { id: 'multiband_loupe', code: 'BND-19', title: 'Spectral Band Loupe', group: 'horizon_survey',
    vaultConcepts: [
      { key: 'c', badge: 'C', dimension: '3D WEBGL', name: '3D Volumetric Pillar Tomographic Slicer',
        summary: "Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column." },
    ],
  },
  { id: 'parallax_depth', code: 'PRX-21', title: 'Orbital Parallax Depth', group: 'horizon_survey' },
];

export const MINIGAME_VIEW_CATALOG: readonly MinigameViewCatalogEntry[] = instruments.map(entry => ({
  ...entry, choices: choicesFor(entry.id),
}));

export const MINIGAME_VIEW_PICKS_KEY = 'i1419.minigamestudio.viewPicks.v2';

export interface MinigameViewPickRecord {
  choice?: MinigameViewChoice;
  shell?: MinigameLayoutShellId;
  grade?: string;
  backdrop?: string;
  note?: string;
  logged?: boolean;
}

export type MinigameViewPickStore = Record<string, MinigameViewPickRecord>;

export function findMinigameViewEntry(id: string): MinigameViewCatalogEntry {
  return MINIGAME_VIEW_CATALOG.find((e) => e.id === id) ?? MINIGAME_VIEW_CATALOG[0];
}

export function loadMinigameViewPicks(): MinigameViewPickStore {
  try {
    const raw = localStorage.getItem(MINIGAME_VIEW_PICKS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as MinigameViewPickStore) : {};
  } catch {
    return {};
  }
}

export function saveMinigameViewPicks(store: MinigameViewPickStore): void {
  try {
    localStorage.setItem(MINIGAME_VIEW_PICKS_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors in sandboxed frames
  }
}

export function exportMinigameViewsMarkdown(
  store: MinigameViewPickStore,
  onlyIds?: ReadonlyArray<string>,
): string {
  const lines: string[] = [
    '# Instance-1419 · Minigame Views & Layouts Feedback',
    '',
  ];
  const hasAny = MINIGAME_VIEW_CATALOG.some((item) => {
    const rec = store[item.id];
    return Boolean(rec && (rec.choice || rec.note?.trim()));
  });
  const allowed = onlyIds ? new Set(onlyIds) : null;
  let emitted = 0;

  for (const item of MINIGAME_VIEW_CATALOG) {
    if (allowed && !allowed.has(item.id)) continue;
    const rec = store[item.id];
    if (!allowed && hasAny && !(rec?.choice || rec?.note?.trim())) continue;
    const picked = item.choices.find((c) => c.key === rec?.choice);
    lines.push(`## ${item.code} · ${item.title} (\`${item.id}\`)`);
    if (picked) {
      lines.push(`- **Selected View:** \`${picked.badge}\` (${picked.dimension}) — ${picked.name}`);
    } else {
      lines.push('- **Selected View:** *(unpicked)*');
    }
    if (rec?.shell) {
      const sh = MINIGAME_LAYOUT_SHELLS.find((s) => s.id === rec.shell);
      lines.push(`- **Layout Shell:** ${sh?.label ?? rec.shell}`);
    }
    if (rec?.grade) {
      const gr = MINIGAME_OPTICAL_GRADES.find((g) => g.id === rec.grade);
      lines.push(`- **Optical Lens:** ${gr?.label ?? rec.grade}`);
    }
    if (rec?.backdrop) {
      lines.push(`- **3D Backdrop:** \`${rec.backdrop}\``);
    }
    if (rec?.note?.trim()) {
      lines.push(`- **Director Note:** ${rec.note.trim()}`);
    }
    lines.push('');
    emitted++;
  }
  if (!emitted) {
    lines.push('_No minigames selected or noted yet._');
  }
  return lines.join('\n').trimEnd();
}

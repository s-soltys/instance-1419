import {
  DREAM_ATMOSPHERE_FX,
  DREAM_PRISM_MODES,
  EERIE_FILTERS,
  OVERSEER_PHASES,
} from '../visual/catalog';
import { STUDIO_TRANSITIONS, type StudioTransitionId } from '../visual/StudioTransitionLab';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamAtmosphereFxId } from '../visual/models/dreamAtmosphereFx';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { DreamPrismFoldMode, EerieFilterId, OverseerPhaseId } from '../visual/types';
import {
  COSMIC_SUBJECT_OPTIONS,
  DREAM_BIOME_OPTIONS,
  SECTION_OVERLAY_OPTIONS,
  SPECTRAL_OPTIONS,
} from '../live/liveGameDetector';
import { MINIGAME_3D_BACKDROPS, type Minigame3DBackdropId } from '../minigames/views/mg3dStageBackdrop';
import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  type MinigameLayoutShellId,
  type MinigameOpticalGradeId,
} from '../minigames/views/minigameViewCatalog';

export type EffectGroupId =
  | 'title_cosmos'
  | 'waking_channels'
  | 'sky_reticles'
  | 'dream_portraits'
  | 'dream_worlds'
  | 'dream_shaders'
  | 'dream_phenomena'
  | 'dream_lenses'
  | 'transitions_cryo'
  | 'minigame_fx';

export interface EffectGroupSpec {
  id: EffectGroupId;
  order: number;
  shortTitle: string;
  title: string;
  usage: string;
}

export type EffectPreviewSpec =
  | { kind: 'cosmic'; subject: CosmicSubjectKind; spectral: CosmicSpectralMode; mode?: 'title' | 'hibernation'; relayMint?: number }
  | { kind: 'overseer_phase'; phase: OverseerPhaseId }
  | { kind: 'overseer_overlay'; overlay: OverlayEffectKind }
  | { kind: 'sibling_overlay'; overlay: OverlayEffectKind }
  | { kind: 'sky_overlay'; overlay: OverlayEffectKind }
  | { kind: 'portrait_overlay'; overlay: OverlayEffectKind }
  | { kind: 'dream_world'; biome: DreamBiomeId }
  | { kind: 'dream_shader'; filter: EerieFilterId; swatch?: readonly [string, string] }
  | { kind: 'dream_phenomenon'; fx: DreamAtmosphereFxId }
  | { kind: 'dream_lens'; lens: DreamPrismFoldMode }
  | { kind: 'transition'; transitionId: StudioTransitionId }
  | { kind: 'cryo_overlay'; overlay: OverlayEffectKind }
  | { kind: 'mg_lens'; grade: MinigameOpticalGradeId }
  | { kind: 'mg_shell'; shell: MinigameLayoutShellId }
  | { kind: 'mg_backdrop'; backdrop: Minigame3DBackdropId }
  | { kind: 'mg_plate_2d'; minigameId: string };

export interface EffectReviewItem {
  id: string;
  groupId: EffectGroupId;
  subgroup?: string;
  title: string;
  summary: string;
  usageHint: string;
  tags: string[];
  preview: EffectPreviewSpec;
}

export const EFFECT_REVIEW_GROUPS: readonly EffectGroupSpec[] = [
  {
    id: 'title_cosmos',
    order: 1,
    shortTitle: 'Title & Cosmos',
    title: '1 · Title & Opening Cosmos',
    usage: '3D cosmic centerpieces & black-hole spectral palettes over the live 18,000-star sky.',
  },
  {
    id: 'waking_channels',
    order: 2,
    shortTitle: 'Overseer & Sibling',
    title: '2 · Overseer Briefing & Sibling Comms',
    usage: '3D briefing phases, optical overlays & 14-light-minute relay visuals behind dialogue.',
  },
  {
    id: 'sky_reticles',
    order: 3,
    shortTitle: 'Sky Reticles',
    title: '3 · Sky Optics & Telescope Reticles',
    usage: 'Peripheral bezels, grids & lens reticles drawn over the 3D deep-field sky.',
  },
  {
    id: 'dream_portraits',
    order: 4,
    shortTitle: 'Dream Portraits',
    title: '4 · Dream Portraits & Conversations',
    usage: 'Subtle atmospheric overlays over the preserved wiped-impasto memory portraits.',
  },
  {
    id: 'dream_worlds',
    order: 5,
    shortTitle: 'Dream Worlds',
    title: '5 · Dream Worlds (3D Environments)',
    usage: 'Navigable 3D dream hubs & sanctuaries viewed with clean optics and gentle Auto-Glide.',
  },
  {
    id: 'dream_shaders',
    order: 6,
    shortTitle: 'Dream Shaders',
    title: '6 · Dream Shaders & Art Filters',
    usage: 'Real-time post-processing art & psychedelic filters with Split Before/After compare.',
  },
  {
    id: 'dream_phenomena',
    order: 7,
    shortTitle: 'Sky Phenomena',
    title: '7 · Dream Sky Phenomena',
    usage: 'Additive/instanced 3D particles & atmospheric phenomena layered into dream scenes.',
  },
  {
    id: 'dream_lenses',
    order: 8,
    shortTitle: 'Dream Lenses',
    title: '8 · Dream Optical Lenses & Warps',
    usage: 'Spatial & kaleidoscopic camera projections (Droste, IMAX fisheye, Escher, Rose).',
  },
  {
    id: 'transitions_cryo',
    order: 9,
    shortTitle: 'Transitions & Cryo',
    title: '9 · Screen Transitions & Cryo Eyepieces',
    usage: 'Animated transitions between sky/dream/hibernation & cryo eyepiece framing plates.',
  },
  {
    id: 'minigame_fx',
    order: 10,
    shortTitle: 'Minigame Visuals',
    title: '10 · Minigame Visuals (Lenses, Shells & Backdrops)',
    usage: 'GPU lenses, live playable layout shells, 3D backdrops & archival 2D science plates.',
  },
];

export const REFERENCE_BIOMES: ReadonlyArray<{ id: DreamBiomeId; label: string }> = [
  { id: 'amber_sakura_observatory', label: 'Sakura Observatory' },
  { id: 'floating_cloud_temple', label: 'Cloud-Step Temple' },
  { id: 'trisol_syzygy_plain', label: 'Three-Sun Plain' },
  { id: 'bismuth_eclipse_sanctum', label: 'Bismuth Sanctum' },
];

export const MINIGAME_SAMPLES: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'parallax_depth', label: 'Parallax Depth' },
  { id: 'wave_shaper', label: 'Carina Wave' },
  { id: 'einstein_cross', label: 'Einstein Cross' },
  { id: 'coronagraph_mask', label: 'Coronagraph' },
  { id: 'gravity_slingshot', label: 'Gravity Slingshot' },
];

const COSMIC_SUMMARIES: Record<CosmicSubjectKind, { summary: string; tags: string[] }> = {
  first_signal: { summary: 'Photographic silver accretion disk with gold photon ring over live stars.', tags: ['Title', 'Classic'] },
  glass_nebula_eye: { summary: '12-blade coated glass iris framing a volumetric Helix nebula.', tags: ['Title', 'Classic'] },
  acoustic_monolith: { summary: 'Silent matte-obsidian slab emitting calligraphic circular ink-rings and nebula mist.', tags: ['Title', 'Sci-Fi'] },
  gargantua_tidal: { summary: 'Dual-arch Kerr gravitational singularity with relativistic beaming.', tags: ['Title', 'Sci-Fi'] },
};

const OVERSEER_PHASE_SUMMARIES: Record<OverseerPhaseId, string> = {
  point_bloom: 'Cold-start point ignition blooming into the luminous ship core.',
  exploded_hull: 'Three counter-rotating air-gapped containment hulls & carrier ring.',
  sol_centauri: 'Sol–Alpha Centauri 4.37-LY baseline calibration view.',
  survey_net: '10-light-year 32-beacon spherical survey network pulsing outward.',
  pair_link: '1419 ↔ 1420 fourteen-light-minute paired relay diagram.',
  aperture_open: 'Twelve beveled iris blades retracting to unseal the cosmos.',
};

const EXTRA_SKY_META: Record<string, { label: string; summary: string }> = {
  sky_zeiss: { label: 'Zeiss Minimal Ring', summary: 'Restrained etched Zeiss outer ring over the live starfield.' },
};

const PLATE_2D_SHOWCASE: ReadonlyArray<{ id: string; title: string; summary: string; group: string }> = [
  { id: 'wave_shaper', title: 'Carina Wave Tuner Plate', summary: 'Harmonic Fourier decomposition & standing-wave phase plate.', group: 'Wave & Spectrum' },
  { id: 'michelson_fringe', title: 'Michelson Interferometer Plate', summary: 'Coherent dual-arm interference fringe calibration bench.', group: 'Wave & Spectrum' },
  { id: 'gravity_slingshot', title: 'Gravity Slingshot Plate', summary: 'Orbital potential contour map & periapsis trajectory plot.', group: 'Gravity & Orbits' },
  { id: 'pulsar_echo', title: 'Pulsar Echo Timing Plate', summary: 'Millisecond pulse phase ring & dispersion sweep chart.', group: 'Gravity & Orbits' },
  { id: 'coronagraph_mask', title: 'Coronagraph Mask Plate', summary: 'Star-occulter diffraction ring & apodized contrast map.', group: 'Deep-Sky Optics' },
];

function stripPrefix(label: string): string {
  return label.replace(/^(Atmos|Lens):\s*/i, '').replace(/^\d+\s*·\s*/, '');
}

function classifyBiome(id: DreamBiomeId): string {
  if (id.includes('trisol') || id.includes('sophon') || id.includes('foil') || id.includes('solaris') || id.includes('monolith') || id.includes('gargantua') || id.includes('brutalist')) return 'Sci-Fi';
  if (id.includes('bismuth') || id.includes('shimmer') || id.includes('mycelium') || id.includes('escher')) return 'Trippy';
  return 'Classic';
}

function buildOverlayItems(
  groupId: EffectGroupId,
  list: ReadonlyArray<{ id: OverlayEffectKind; label: string }>,
  kind: 'overseer_overlay' | 'sibling_overlay' | 'sky_overlay' | 'portrait_overlay' | 'cryo_overlay',
  usageHint: string,
  subgroup?: string,
  extraMeta?: Record<string, { label: string; summary: string }>
): EffectReviewItem[] {
  const seen = new Set<OverlayEffectKind>();
  const merged: Array<{ id: OverlayEffectKind; label: string; summary?: string }> = [];
  for (const item of list) {
    if (item.id === 'none' || seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push({ id: item.id, label: extraMeta?.[item.id]?.label ?? item.label, summary: extraMeta?.[item.id]?.summary });
  }
  return merged.map((o) => ({
    id: `${groupId}:${o.id}`,
    groupId,
    subgroup,
    title: o.label,
    summary: o.summary ?? `${usageHint} (${o.id}).`,
    usageHint,
    tags: subgroup ? [subgroup] : [],
    preview: { kind, overlay: o.id } as EffectPreviewSpec,
  }));
}

export function buildEffectsReviewCatalog(): EffectReviewItem[] {
  const items: EffectReviewItem[] = [];

  // 1. Title & Opening Cosmos (4 3D Subjects + 5 Alternate Spectral Bands = 9)
  for (const subj of COSMIC_SUBJECT_OPTIONS) {
    if (subj.id === 'original') continue;
    const meta = COSMIC_SUMMARIES[subj.id];
    items.push({
      id: `title_cosmos:${subj.id}`,
      groupId: 'title_cosmos',
      subgroup: '3D Subject',
      title: subj.label,
      summary: meta.summary,
      usageHint: 'Used on Title Screen, Cryo Sleep, or Opening Cosmos over 18,000 real stars.',
      tags: meta.tags,
      preview: { kind: 'cosmic', subject: subj.id, spectral: 'default', mode: 'title' },
    });
  }
  for (const sp of SPECTRAL_OPTIONS) {
    if (sp.id === 'default') continue;
    items.push({
      id: `title_cosmos:spectral_${sp.id}`,
      groupId: 'title_cosmos',
      subgroup: 'Spectral Band',
      title: `Black Hole · ${sp.label}`,
      summary: `Recolors the relativistic accretion disk & photon ring into ${sp.label}.`,
      usageHint: 'Applies whenever the Silver Disk Black Hole is active on Title or Cryo.',
      tags: ['Spectral', 'Black Hole'],
      preview: { kind: 'cosmic', subject: 'first_signal', spectral: sp.id, mode: 'title' },
    });
  }

  // 2. Overseer Briefing & Sibling Comms (6 Phases + 2 Overseer Overlays + 3 Sibling Overlays = 11)
  for (const phase of OVERSEER_PHASES) {
    items.push({
      id: `waking_channels:phase_${phase.id}`,
      groupId: 'waking_channels',
      subgroup: 'Overseer 3D Phase',
      title: `Overseer · ${stripPrefix(phase.label)}`,
      summary: OVERSEER_PHASE_SUMMARIES[phase.id],
      usageHint: `Syncs to Ink cue ${phase.animCue} during the cold-start briefing.`,
      tags: ['Overseer', '3D'],
      preview: { kind: 'overseer_phase', phase: phase.id },
    });
  }
  items.push(
    ...buildOverlayItems(
      'waking_channels',
      SECTION_OVERLAY_OPTIONS.overseer_briefing,
      'overseer_overlay',
      'Optical overlay floating around the default Overseer dialogue panel.',
      'Overseer Overlay'
    )
  );
  items.push(
    ...buildOverlayItems(
      'waking_channels',
      SECTION_OVERLAY_OPTIONS.sibling_comms,
      'sibling_overlay',
      'Signal overlay drawn alongside the default Sibling 1420 communicator panel.',
      'Sibling Overlay'
    )
  );

  // 3. Sky Optics & Telescope Reticles (1)
  items.push(
    ...buildOverlayItems(
      'sky_reticles',
      SECTION_OVERLAY_OPTIONS.sky_optics,
      'sky_overlay',
      'Telescope aperture ring / reticle drawn over the live 18,000-star sky.',
      undefined,
      EXTRA_SKY_META
    )
  );

  // 4. Dream Portraits & Conversations (3)
  items.push(
    ...buildOverlayItems(
      'dream_portraits',
      SECTION_OVERLAY_OPTIONS.dream_dialogue,
      'portrait_overlay',
      'Subtle overlay resting on the preserved oil-impasto dream portrait.'
    )
  );

  // 5. Dream Worlds (17 kept 3D biomes)
  for (const b of DREAM_BIOME_OPTIONS) {
    if (b.id === 'original_2d') continue;
    const cleanTitle = b.label.replace(/^3D\s*·\s*/, '');
    const cat = classifyBiome(b.id);
    items.push({
      id: `dream_worlds:${b.id}`,
      groupId: 'dream_worlds',
      subgroup: cat,
      title: cleanTitle,
      summary: `Navigable 3D dream environment (${cat.toLowerCase()} architecture) shown with clean optics.`,
      usageHint: 'Dream Hub or Pilgrimage walk environment (toggle Warm 90% / Cold 28% to preview pruning).',
      tags: [cat, '3D World'],
      preview: { kind: 'dream_world', biome: b.id },
    });
  }

  // 6. Dream Shaders & Art Filters (19 kept filters)
  for (const f of EERIE_FILTERS) {
    items.push({
      id: `dream_shaders:${f.id}`,
      groupId: 'dream_shaders',
      subgroup: f.category === 'clean' ? 'Clean' : 'Art / Trippy',
      title: f.label,
      summary: f.shortDesc,
      usageHint: 'Full-screen post-processing filter for 3D dream worlds — test Split Before/After & Intensity.',
      tags: [f.category === 'clean' ? 'Clean' : 'Shader'],
      preview: { kind: 'dream_shader', filter: f.id, swatch: f.swatch },
    });
  }

  // 7. Dream Sky Phenomena (2 kept)
  for (const fx of DREAM_ATMOSPHERE_FX) {
    if (fx.id === 'none') continue;
    items.push({
      id: `dream_phenomena:${fx.id}`,
      groupId: 'dream_phenomena',
      subgroup: 'Sky FX',
      title: stripPrefix(fx.label),
      summary: '3D ambient sky & water-reflected atmospheric phenomenon for dream scenes.',
      usageHint: 'Stackable atmosphere effect over any 3D dream world.',
      tags: ['Phenomenon'],
      preview: { kind: 'dream_phenomenon', fx: fx.id },
    });
  }

  // 8. Dream Optical Lenses & Warps (12 kept)
  for (const l of DREAM_PRISM_MODES) {
    if (l.id === 0) continue;
    items.push({
      id: `dream_lenses:lens_${l.id}`,
      groupId: 'dream_lenses',
      title: stripPrefix(l.label),
      summary: 'Real-time spatial/optical projection warp applied to the 3D dream camera.',
      usageHint: 'Optional lens distortion for late-shift dream bleed or peak surreal beats.',
      tags: ['Lens', 'Trippy'],
      preview: { kind: 'dream_lens', lens: l.id },
    });
  }

  // 9. Screen Transitions & Cryo Eyepieces (2 + 1 = 3)
  for (const tr of STUDIO_TRANSITIONS) {
    items.push({
      id: `transitions_cryo:${tr.id}`,
      groupId: 'transitions_cryo',
      subgroup: 'Transition',
      title: tr.label,
      summary: tr.shortDesc,
      usageHint: `Animated ${(tr.durationMs / 1000).toFixed(1)}s scene seam — click Replay anytime.`,
      tags: ['Transition'],
      preview: { kind: 'transition', transitionId: tr.id },
    });
  }
  items.push(
    ...buildOverlayItems(
      'transitions_cryo',
      SECTION_OVERLAY_OPTIONS.hibernation,
      'cryo_overlay',
      'Optical eyepiece framing overlay for Cryo Hibernation or instrument transitions.',
      'Cryo Eyepiece'
    )
  );

  // 10. Minigame Visuals (7 GPU Lenses + 7 Layout Shells + 1 3D Backdrop + 5 2D Plates = 20)
  for (const g of MINIGAME_OPTICAL_GRADES) {
    items.push({
      id: `minigame_fx:lens_${g.id}`,
      groupId: 'minigame_fx',
      subgroup: 'GPU Lens',
      title: g.label,
      summary: g.shortDesc,
      usageHint: 'Real-time WebGL2 post-processing grade for 3D minigame concepts.',
      tags: ['GPU Lens'],
      preview: { kind: 'mg_lens', grade: g.id },
    });
  }
  for (const sh of MINIGAME_LAYOUT_SHELLS) {
    items.push({
      id: `minigame_fx:shell_${sh.id}`,
      groupId: 'minigame_fx',
      subgroup: 'Layout Shell',
      title: `${sh.badge} · ${sh.label}`,
      summary: sh.shortDesc,
      usageHint: 'Live HUD bezel & instrumentation frame wrapping playable minigames.',
      tags: ['Layout Shell'],
      preview: { kind: 'mg_shell', shell: sh.id },
    });
  }
  for (const bd of MINIGAME_3D_BACKDROPS) {
    items.push({
      id: `minigame_fx:backdrop_${bd.id}`,
      groupId: 'minigame_fx',
      subgroup: '3D Backdrop',
      title: bd.label,
      summary: 'Ambient 3D stage enclosure surrounding interactive WebGL2 minigame instruments.',
      usageHint: 'Backdrop room behind 3D astronomy instruments.',
      tags: ['3D Backdrop'],
      preview: { kind: 'mg_backdrop', backdrop: bd.id },
    });
  }
  for (const p of PLATE_2D_SHOWCASE) {
    items.push({
      id: `minigame_fx:plate_${p.id}`,
      groupId: 'minigame_fx',
      subgroup: '2D Lab Plate',
      title: p.title,
      summary: p.summary,
      usageHint: `Archival 2D scientific visualization plate (${p.group}) with 2.1× glass loupe.`,
      tags: ['2D Lab Plate'],
      preview: { kind: 'mg_plate_2d', minigameId: p.id },
    });
  }

  return items;
}

import type {
  EerieFilterSpec,
  OverseerPhaseId,
  StageId,
  StageSpec,
  StudioStoreData,
  VariantKey,
} from './types';

export const EERIE_FILTERS: readonly EerieFilterSpec[] = [
  {
    id: 'filmic_clean',
    label: 'Filmic Clean',
    shortDesc: 'ACES filmic tone mapping, soft bloom, subtle photographic grain.',
  },
  {
    id: 'nocturne_halation',
    label: 'Nocturne Halation',
    shortDesc: 'Velvet abyssal shadows, warm anamorphic halation bleed, slow edge chromatic drift.',
  },
  {
    id: 'submerged_glass',
    label: 'Submerged Glass',
    shortDesc: 'Underwater caustic sheen, damp glass refraction ripples, deep cyan-indigo absorption.',
  },
  {
    id: 'memory_ash',
    label: 'Memory Ash (H%)',
    shortDesc: 'Candidate-K contour filaments & living isotropic ash static reacting to Warmth H%.',
  },
  {
    id: 'solarized_eclipse',
    label: 'Solarized Eclipse',
    shortDesc: 'High-contrast obsidian & burnished amber chiaroscuro, corona halation, shutter breath.',
  },
  {
    id: 'liminal_static',
    label: 'Liminal Static',
    shortDesc: 'Cold slate/sodium nocturnal stock, peripheral scan-bleed, faint double-exposure edges.',
  },
] as const;

export const OVERSEER_PHASES: ReadonlyArray<{ id: OverseerPhaseId; label: string; animCue: string }> = [
  { id: 'point_bloom', label: '01 · Cold Start / Bloom', animCue: 'anim_transfer' },
  { id: 'exploded_hull', label: '02 · Air-Gapped Hull', animCue: 'anim_blind_clock' },
  { id: 'clock_dial', label: '03 · 41,802 Yr Clock', animCue: 'anim_epochs' },
  { id: 'sol_centauri', label: '04 · Sol–α Centauri', animCue: 'anim_shell' },
  { id: 'survey_net', label: '05 · 10-LY Survey Net', animCue: 'anim_shell' },
  { id: 'pair_link', label: '06 · 1419 ↔ 1420 Pair', animCue: 'anim_shell' },
  { id: 'aperture_open', label: '07 · Aperture Unseal', animCue: 'anim_aperture' },
];

export const STUDIO_STAGES: readonly StageSpec[] = [
  {
    id: 'title',
    index: 1,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels',
    title: 'Title Screen',
    subtitle: 'Monumental entry & cosmic centerpiece',
    description: 'Compare our live drifting starfield title against Afterlight’s engraved seal, relativistic First Signal black hole, bronze eclipse probe, and a hybrid.',
    defaultVariant: 'a',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Live Sky',
        origin: 'original',
        summary: 'Current Instance-1419 centered serif title floating over our live drifting 3D starfield.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'First Signal · Black Hole',
        origin: 'elevated',
        summary: 'Engraved orbital-9 seal paired with the upgraded relativistic black hole, photon ring, and 18k-particle accretion disk. Drag to orbit.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Bronze Eclipse Probe',
        origin: 'afterlight',
        summary: 'Engraved seal paired with the articulated 3-monolith bronze telescope probe orbiting a glowing dark lens. Drag to orbit.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Hybrid · Deep Sky + Black Hole',
        origin: 'hybrid',
        summary: 'Our deep-space observatory starfield blended with the First Signal black hole resting off-center and fine Zeiss title hairlines.',
      },
    ],
  },
  {
    id: 'overseer_wakeup',
    index: 2,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels',
    title: 'Overseer · Cold Start',
    subtitle: 'First discussion backdrop (original right-side dialogue preserved)',
    description: 'Keep our original Layout A Overseer dialogue on the right while testing 2D Zeiss schematics vs. live 3D Black Hole, Bronze Probe, and 3D orbital charts on the left.',
    defaultVariant: 'a',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: false,
    supportsOverseerPhase: true,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · 2D Zeiss Schematics',
        origin: 'original',
        summary: 'Current WakeupBriefingCanvas 2D vector diagrams (transfer wave, deep-time ring, 32-node survey net, aperture).',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'First Signal Black Hole + 3D Charts',
        origin: 'elevated',
        summary: 'Pinpoint light blooms into the 3D Black Hole, cutting smoothly to 3D astronomical clock, Sol–Centauri, geodesic survey net, and 1419↔1420 pair.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Bronze Probe Exploded + 3D Charts',
        origin: 'afterlight',
        summary: '3D bronze telescope shell separates along its axis as the Overseer explains the air-gapped hull, cutting to 3D orbital charts.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Orrery · Clinical Cyan Hybrid',
        origin: 'hybrid',
        summary: 'Articulated brass-and-cyan 3D cartographer’s globe & meridian rings keeping our original clinical cold-glass Overseer tone.',
      },
    ],
  },
  {
    id: 'sibling_comms',
    index: 3,
    group: 'cosmic',
    groupLabel: 'I · Black Hole, Title & Channels',
    title: 'Sibling 1420 · Relay Call',
    subtitle: '14 light-minute radio exchange backdrop',
    description: 'Compare our current sky-overlay comms panel against Afterlight’s dual-orb black-hole relay, dual bronze probes, and a restrained sky-with-brass treatment.',
    defaultVariant: 'a',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Sky Overlay Comms',
        origin: 'original',
        summary: 'Current live 3D sky with slim mint-accented 14 LIGHT-MIN · 14m LAG glass panel.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Dual Black-Hole Relay',
        origin: 'elevated',
        summary: 'Foreground Probe 1419 black hole paired with distant Probe 1420 orb and a traveling luminous carrier pulse reacting to voice.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Bronze Probe Relay + Waveform',
        origin: 'afterlight',
        summary: 'Canting mechanical bronze probe silhouette in deep warm nebula with audio-reactive spectrum bars in the header.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Live Sky + Warm Brass Relay',
        origin: 'hybrid',
        summary: 'Keeps our live navigable 3D starfield untouched while adopting warm obsidian-brass typography and voice-reactive waveform bars.',
      },
    ],
  },
  {
    id: 'dream_hub',
    index: 4,
    group: 'dream_walks',
    groupLabel: 'II · Expanded & Eerie 3D Dream Walks',
    title: 'Dream Hub · Multi-Room 3D vs 2D Cloud',
    subtitle: 'Open navigable dreamspace connecting Kitchen, Mirror, Bedside & Wake Door',
    description: 'Walk freely between all four surreal memory landmarks over reflective water, or compare directly against our original 2D Twilight Dream Cloud. Switch Eerie Filters live below!',
    defaultVariant: 'a',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · 2D Twilight Cloud',
        origin: 'original',
        summary: 'Our current 2D pan-and-wipe condensation mist expanse (DreamWorldScene) with organic memory flashes and room surfaces.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Flooded Obsidian Courtyard (Open 3D)',
        origin: 'elevated',
        summary: 'Expansive surreal cross-plaza over reflective water radiating to all 4 sculpted memory shrines (Kitchen, Mirror, Bedside, Threshold) with floating echoes.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Drowned Cathedral Sanctuary (Open 3D)',
        origin: 'elevated',
        summary: 'Colossal submerged gothic vaults, volumetric cyan god-rays, and rotating rose window spanning all 4 memory shrines.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Last Meridian Eclipse Hub (Open 3D)',
        origin: 'elevated',
        summary: 'Nightmare low-warmth radial dream hub beneath colossal broken rotating armillary rings, black eclipse sun, and rising crimson ash.',
      },
    ],
  },
  {
    id: 'dream_walk_kitchen',
    index: 5,
    group: 'dream_walks',
    groupLabel: 'II · Expanded & Eerie 3D Dream Walks',
    title: 'Walk · The Kitchen (Expanded Pilgrimage)',
    subtitle: 'Longer winding eerie approach toward the Spouse memory table',
    description: 'An expanded ~48m winding pilgrimage with sculpted architecture, floating memory echoes, reflective water, and live Eerie Filters leading to the kitchen table.',
    defaultVariant: 'a',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: 'a',
        badge: 'A',
        name: 'Sculpted Eclipse Causeway',
        origin: 'elevated',
        summary: 'Fluted weathered sandstone/basalt colonnades, floating broken lintels pouring golden sand curtains, torn linen banners, and detailed kitchen table.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Liminal Nocturne Pier (Eerie Fog)',
        origin: 'elevated',
        summary: 'Dark mirror-still abyss, weathered timber-and-stone pilings, swaying bare sodium streetlamps in dense slate fog, rain streaks, and warm isolated table.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Drowned Cathedral Cloister',
        origin: 'elevated',
        summary: 'Ribbed stone vaults, slanted teal god-rays, and submerged arches framing the warm amber kitchen sanctuary glowing ahead.',
      },
    ],
  },
  {
    id: 'dream_walk_mirror',
    index: 6,
    group: 'dream_walks',
    groupLabel: 'II · Expanded & Eerie 3D Dream Walks',
    title: 'Walk · Steamed Mirror (Expanded Pilgrimage)',
    subtitle: 'Surreal aquatic approach toward the Younger Self bathroom mirror',
    description: 'Walk through flooded architecture while a shimmering school of 28 sculpted koi circles overhead toward the caustic-lit oval brass mirror.',
    defaultVariant: 'a',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: 'a',
        badge: 'A',
        name: 'Submerged Gallery & Shoal',
        origin: 'elevated',
        summary: 'Flooded fluted stone gallery, rising water droplets, 28 animated swimming koi overhead, and glowing ocean-caustic brass mirror.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Drowned Cathedral Nave',
        origin: 'elevated',
        summary: 'Submerged vaulted nave, rotating cyan rose window, volumetric underwater light shafts, and luminous fish circling the mirror.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Rain-Flooded Liminal Pier',
        origin: 'elevated',
        summary: 'Pitch-black rain-rippled reflection water, lonely mist-wrapped streetlamps, drifting floating window frames, and glowing mirror.',
      },
    ],
  },
  {
    id: 'dream_walk_threshold',
    index: 7,
    group: 'dream_walks',
    groupLabel: 'II · Expanded & Eerie 3D Dream Walks',
    title: 'Walk · Wake Threshold (Audit Ascent)',
    subtitle: 'Monumental staircase ascending past surviving memory vignettes',
    description: 'Walk past the Kitchen Table and Steamed Mirror resting in the sea (test pruning the mirror live!) and ascend the flooded basalt steps into blinding waking light.',
    defaultVariant: 'a',
    supportsWalk: true,
    supportsEerieFilter: true,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: 'a',
        badge: 'A',
        name: 'Eclipse Ascent (Both Vignettes)',
        origin: 'elevated',
        summary: 'Sculpted ruins, sandfall curtains, surviving Kitchen Table & Mirror flanking the approach, and broad glowing basalt staircase to the White Door.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Last Meridian Fracture',
        origin: 'elevated',
        summary: 'Colossal shattered counter-rotating armillary rings around a giant black eclipse, rising crimson-gold ash, and unstable monolithic stairs.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Nocturne Void · Clinical Threshold',
        origin: 'elevated',
        summary: 'Dense slate fog, bare lamps fading behind you into obsidian silence, rising toward a stark blinding doorway under a cold meridian halo.',
      },
    ],
  },
  {
    id: 'dialogue_dream',
    index: 8,
    group: 'dialogue',
    groupLabel: 'III · Conversations & Portraits',
    title: 'Dream & Intake Conversations',
    subtitle: 'Original wiped-impasto portraits + Candidate K warmth shader (preserved!)',
    description: 'Our wiped oil-impasto portraits and Candidate K shader stay front and center. Test subtle Afterlight-inspired typography, obsidian-brass chrome, and animated steam/motes.',
    defaultVariant: '0',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: true,
    supportsPosture: true,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Wiped Impasto + Layout A',
        origin: 'original',
        summary: 'Exact live Instance-1419 DreamCanvas (wiped portraits + Candidate K H% shader) with our Disco Elysium color-coded choice plates.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Original Portraits + Warm Brass & Motes',
        origin: 'hybrid',
        summary: 'Keeps our exact wiped portraits & Candidate K shader, adding subtle rising coffee-steam/dust motes and Afterlight’s refined obsidian-brass ribbon framing.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Original Portraits + Editorial Halo',
        origin: 'hybrid',
        summary: 'Our wiped portraits & Disco Elysium color-coded choices (? ASK / Terracotta / Crimson) with softer edge vignette and subtle voice-reactive ambient glow.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Living Signal (Abstract Reference)',
        origin: 'afterlight',
        summary: 'Afterlight’s generative standing-wave line-art (included as reference—could be reserved for corrupted/archived non-human echoes only).',
      },
    ],
  },
  {
    id: 'sky_optics',
    index: 9,
    group: 'optics',
    groupLabel: 'IV · Observatory Sky & Instruments',
    title: '3D Observatory Sky · Visual Cues',
    subtitle: 'Real 18,000-star navigable sky with Afterlight optical framing cues',
    description: 'Drag and pan our real Three.js OpticsScene starfield while toggling subtle reticle, color-grade, and lens-rim visual cues inspired by Afterlight.',
    defaultVariant: '0',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Cold Zeiss Astrophotography',
        origin: 'original',
        summary: 'Current pitch-black deep-field astrophotography with crisp silver-cyan Zeiss hairlines and reticle.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Solar Brass Lens Accents',
        origin: 'hybrid',
        summary: 'Our real 3D sky framed by warm burnished-brass calibrated rim ticks, golden cardinal notches, and subtle warm optical vignette.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Survey Grid Precision',
        origin: 'hybrid',
        summary: 'Crisp degree-numbered cyan survey bezel with subtle peripheral coordinate ticks keeping the central sky crystal-clear.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Spectral Drift Chromatic Halo',
        origin: 'hybrid',
        summary: 'Delicate cyan/rose optical dispersion ring outside the working aperture for high-anomaly / late-shift atmosphere.',
      },
    ],
  },
  {
    id: 'hibernation_instruments',
    index: 10,
    group: 'optics',
    groupLabel: 'IV · Observatory Sky & Instruments',
    title: 'Instrument Bezel & Hibernation Cues',
    subtitle: 'Circular eyepiece treatments & 5-year cryo hibernation visuals',
    description: 'Preview Afterlight’s three eyepiece bezel treatments on our real JWST SMACS 0723 plate plus a Black Hole Hibernation shift-transition screen.',
    defaultVariant: 'a',
    supportsWalk: false,
    supportsEerieFilter: false,
    supportsWarmth: true,
    supportsOverseerPhase: false,
    supportsVoicePulse: false,
    supportsPosture: false,
    variants: [
      {
        key: '0',
        badge: '0',
        name: 'Original · Zeiss Iris Stage',
        origin: 'original',
        summary: 'Current ultra-thin silver/amber concentric Zeiss caliper arcs framing the JWST deep field.',
      },
      {
        key: 'a',
        badge: 'A',
        name: 'Solar Brass Eyepiece + Progress Rim',
        origin: 'afterlight',
        summary: '180-tick graduated brass eyepiece where the outer ring itself illuminates as the lock-progress indicator.',
      },
      {
        key: 'b',
        badge: 'B',
        name: 'Survey Grid Chamfered Housing',
        origin: 'afterlight',
        summary: 'Precision chamfered cyan octagonal instrument aperture with 30° azimuth numerals and subtle measurement crosshairs.',
      },
      {
        key: 'c',
        badge: 'C',
        name: 'Black Hole · 5-Year Hibernation Interlude',
        origin: 'elevated',
        summary: 'Dimmed, slow-breathing First Signal Black Hole drifting in deep dark between shifts with warm serif hibernation typography.',
      },
    ],
  },
] as const;

export const STUDIO_STORAGE_KEY = 'i1419.visualstudio.picks.v1';

export function loadStudioStore(): StudioStoreData {
  try {
    const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StudioStoreData;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveStudioStore(data: StudioStoreData): void {
  try {
    localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore private-mode storage failures
  }
}

export function exportStudioDirectionMarkdown(data: StudioStoreData): string {
  const lines: string[] = [
    '# Instance-1419 · Visual Direction & Afterlight Integration Picks',
    '',
    `Exported: ${new Date().toISOString()}`,
    '',
  ];
  let pickedCount = 0;
  for (const stage of STUDIO_STAGES) {
    const rec = data[stage.id];
    const hasNotes = rec?.notes && Object.values(rec.notes).some((n) => Boolean(n?.trim()));
    if (!rec?.pick && !hasNotes && !rec?.preferredFilter) continue;
    if (rec.pick) pickedCount++;
    lines.push(`## ${String(stage.index).padStart(2, '0')}. ${stage.title}`);
    if (rec.preferredFilter) {
      const f = EERIE_FILTERS.find((x) => x.id === rec.preferredFilter);
      lines.push(`- **Preferred Eerie Filter:** ${f?.label ?? rec.preferredFilter}`);
    }
    for (const v of stage.variants) {
      const isPick = rec.pick === v.key;
      const note = rec.notes?.[v.key]?.trim();
      if (isPick || note) {
        lines.push(`- [${isPick ? 'x' : ' '}] **${v.badge} · ${v.name}**${note ? ` — ${note}` : ''}`);
      }
    }
    lines.push('');
  }
  if (pickedCount === 0 && lines.length <= 4) {
    lines.push('_No variants starred or annotated yet._');
  }
  return lines.join('\n');
}

export function findStage(id: StageId): StageSpec {
  return STUDIO_STAGES.find((s) => s.id === id) ?? STUDIO_STAGES[0];
}

export function defaultVariantForStage(stage: StageSpec, data: StudioStoreData): VariantKey {
  const saved = data[stage.id]?.pick;
  if (saved && stage.variants.some((v) => v.key === saved)) return saved;
  return stage.defaultVariant;
}

import type {
  AnomalyPolishId,
  AnomalyPolishSpec,
  DreamRecordingSpec,
  EndgameAssetBank,
  EndgameRunState,
  OutboundAnimId,
  OutboundAnimSpec,
  PlaqueDesignId,
  PlaqueDesignSpec,
  ResolvedSymbolicOutcome,
  Round5Decisions,
  RunPresetSpec,
  SymbolicReplyId,
  SymbolicReplySpec,
  WakingObservationSpec,
} from './types';

export const ROUND5_STORAGE_KEY = 'instance1419_endgame_studio_r5_locked_v1';

export const ANOMALY_POLISH_PRESETS: AnomalyPolishSpec[] = [
  {
    id: 'v1_balanced_facet',
    code: 'V1',
    title: 'Balanced C2+FR2 Etch',
    subtitle: 'Crisp Voronoi Creep + Measured Causal Wave',
    description:
      'Locked C2 Causal Facet Wave + FR2 Voronoi Fracture Creep in Zeiss Ice & Gold: small localized patch at Forward Apex in Shift 1 expanding cleanly to ~85% sky by Shift 5 and sealing behind Sol–Centauri at Shift 6.',
    refractionStrength: 0.62,
    moireGain: 0.78,
    surgeSpeed: 1.0,
    voidDarkening: 0.42,
    originRaDeg: 226,
    originDecDeg: 16,
    stageCoverage: [0.06, 0.2, 0.44, 0.68, 0.86, 1.0],
  },
  {
    id: 'v2_deep_moire_refraction',
    code: 'V2',
    title: 'Deep Refraction & Silk Moiré',
    subtitle: 'Pronounced Plate Shear + Richer Interference Bands',
    description:
      'Amplifies gravitational/cartographic coordinate slip across Voronoi cracks while sweeping dense breathing moiré interference rings along each causal wave pass.',
    refractionStrength: 1.0,
    moireGain: 1.18,
    surgeSpeed: 0.92,
    voidDarkening: 0.36,
    originRaDeg: 226,
    originDecDeg: 16,
    stageCoverage: [0.07, 0.22, 0.46, 0.7, 0.87, 1.0],
  },
  {
    id: 'v3_dark_glass_restraint',
    code: 'V3',
    title: 'Smoked-Glass Restraint',
    subtitle: 'Low-Glow Obsidian Plates + Whisper Moiré',
    description:
      'Tamps down continuous edge glow so fractured tiles sit like dark smoked glass against the void, flaring briefly only as the causal wave crosses the expanding frontier.',
    refractionStrength: 0.48,
    moireGain: 0.65,
    surgeSpeed: 0.78,
    voidDarkening: 0.72,
    originRaDeg: 226,
    originDecDeg: 16,
    stageCoverage: [0.05, 0.18, 0.4, 0.65, 0.84, 1.0],
  },
  {
    id: 'v4_high_causal_surge',
    code: 'V4',
    title: 'Twin-Wave Causal Surge',
    subtitle: 'Dual Counter-Sweeping Apex Waves + Crisp Frontier Snap',
    description:
      'Sends a primary golden astrometric pulse from Forward Apex paired with a fainter cerulean phase echo, highlighting the 20-year rest-frame lag across fractured plates.',
    refractionStrength: 0.82,
    moireGain: 1.02,
    surgeSpeed: 1.32,
    voidDarkening: 0.46,
    originRaDeg: 226,
    originDecDeg: 16,
    stageCoverage: [0.06, 0.21, 0.45, 0.69, 0.86, 1.0],
  },
];

export const PLAQUE_DESIGNS: PlaqueDesignSpec[] = [
  {
    id: 'd1_archetypal_diptych',
    code: 'D1',
    title: 'Archetypal Dual-Disk',
    subtitle: 'E3 Evolved · Large Human Origin Disk + Clean 93-BLY Horizon Disk',
    metaphor:
      'Expands the locked Dual-Disk Diptych across the full canvas: Left Disk carries a contoured symbolic human figure encircled by four timeless archetypes (Shared Warmth, Mortal Pulse, Lineage, Starward Gaze) and curved static grooves; Right Disk simplifies Sol–Centauri, sparse Voronoi fractures, and the closed/open sky sphere.',
    visualFocus:
      'Zero domestic clutter—communicates lived humanity purely through timeless archetypal seals facing a sparse, monumental 93-BLY wall.',
  },
  {
    id: 'd2_luminous_moire',
    code: 'D2',
    title: 'Luminous Moiré Diptych',
    subtitle: 'Concentric Harmonic Rings Facing Clean Silk-Moiré Sky Sphere',
    metaphor:
      'Frames the distilled symbolic figure inside concentric harmonic ripples echoing V2 silk-moiré refraction, mirrored across the center bridge by clean interference shells and bold sky fractures.',
    visualFocus:
      'Creates immediate visual symmetry between inner human resonance and the undulating V2 cosmic horizon.',
  },
  {
    id: 'd3_sacred_wedge',
    code: 'D3',
    title: 'D1 Human + D3 Sacred Sky (Hybrid)',
    subtitle: 'Archetypal Human Left Disk + Sacred Geometry & Apex Wedge Right Disk',
    metaphor:
      'Pairs the clean circular Archetypal Human Left Disk (zero daily clutter, circular harmonic medallions) with the Sacred Geometry & localized Forward Apex Right Disk.',
    visualFocus:
      'Clean circular human warmth balanced directly against classical sacred geometry and outward sky expansion.',
  },
  {
    id: 'd4_monolithic_gold',
    code: 'D4',
    title: 'Monolithic Pure Line',
    subtitle: 'Austere Kubrickian Minimalism · Hairline Silhouette & Bare Wall',
    metaphor:
      'Strips every superfluous tick away—just single-weight hairline contours, four spare elemental seals, Sol–Centauri, the horizon shear notch, and the clean unbroken or fractured 93-BLY ring.',
    visualFocus:
      'Maximum silence and monumentality so every single surviving or missing element carries unmistakable weight.',
  },
];

export const OUTBOUND_ANIMS: OutboundAnimSpec[] = [
  {
    id: 's1_plaque_wakeup',
    code: 'S1',
    title: 'Optical Scan -> Wake-Up Net',
    subtitle: 'Locked · Slow-Scan Carrier Pulse Across 32-Node Survey Shell',
    description:
      'Slow-scans your museum Golden Plaque into a coherent golden-cyan carrier line, transmits a pure luminous photon wave-packet across the rotating 32-node spherical survey net toward Sol–Centauri, and ticks across the 20-year 180-mark watch ring.',
    durationSec: 18,
    acts: [
      {
        startNorm: 0,
        endNorm: 0.28,
        code: '01 // OPTICAL ENCODE',
        label: 'SLOW-SCANNING ENGRAVED PLATE',
        caption: 'Your surviving dream imprints and waking sky proofs dissolve into a coherent laser carrier.',
      },
      {
        startNorm: 0.28,
        endNorm: 0.62,
        code: '02 // CARRIER TRANSIT',
        label: 'CROSSING THE SPHERICAL NET',
        caption: 'Neighbor hull #1420 steadies the phase line as a pure golden wave-packet departs toward Sol–Centauri.',
      },
      {
        startNorm: 0.62,
        endNorm: 1.0,
        code: '03 // 20-YEAR FREEZE',
        label: '10 YR OUTBOUND + 10 YR RETURN',
        caption: 'Optical deck cools into standby static while twenty real years turn behind closed steel.',
      },
    ],
  },
  {
    id: 's2_fractured_corridor',
    code: 'S2',
    title: 'Fractured Sky Corridor',
    subtitle: 'Slew Astern -> Pure Wavefront Down Sol–Centauri Aperture',
    description:
      'Turns away from the C2+FR2 fractured-moiré dome toward the shrinking dark aperture around Sol & Alpha Centauri astern, slow-scanning your plaque into an expanding light ring down the corridor.',
    durationSec: 18,
    acts: [
      {
        startNorm: 0,
        endNorm: 0.34,
        code: '01 // SLEWING ASTERN',
        label: 'SOL–CENTAURI WINDOW',
        caption: 'The fractured Voronoi shell closes around the horizon while two amber specks hold steady astern.',
      },
      {
        startNorm: 0.34,
        endNorm: 0.72,
        code: '02 // CARRIER RELEASE',
        label: 'PHOTON WAVEFRONT IN DARKNESS',
        caption: 'Encoded carrier wavefronts expand cleanly across interstellar dust toward the twin suns.',
      },
      {
        startNorm: 0.72,
        endNorm: 1.0,
        code: '03 // SEALING THE HULL',
        label: 'TWENTY-YEAR DEEP STANDBY',
        caption: 'The glass frosts from the rim inward. Nothing left to adjust until the light returns.',
      },
    ],
  },
  {
    id: 's3_corridor_to_net',
    code: 'S3',
    title: 'Corridor Fire -> Survey Net',
    subtitle: 'Corridor Release -> Global 32-Node 20-Year Watch',
    description:
      'Unites both outbound beats: optically encodes and fires the carrier beam past Sol–Centauri inside the fractured sky corridor, then pulls outward to track the pure photon pulse across the 32-node net.',
    durationSec: 22,
    acts: [
      {
        startNorm: 0,
        endNorm: 0.32,
        code: '01 // CORRIDOR AIM',
        label: 'LOCKING HOME BEARING',
        caption: 'Sights settle between closing Voronoi seams onto Sol and Alpha Centauri.',
      },
      {
        startNorm: 0.32,
        endNorm: 0.66,
        code: '02 // WIDE-SHELL CROSSING',
        label: 'SURVEY NET RELAY',
        caption: 'Pulling back from the hull, the golden photon pulse threads the outer probe shell inward toward home.',
      },
      {
        startNorm: 0.66,
        endNorm: 1.0,
        code: '03 // DEEP STANDBY',
        label: 'YEAR 0.0 -> YEAR +20.0',
        caption: 'Cryo static settles softly while the 180-tick watch ring turns through two silent decades.',
      },
    ],
  },
];

export const SYMBOLIC_REPLIES: SymbolicReplySpec[] = [
  {
    id: 'k1_seam_awakening',
    code: 'K1',
    title: 'Seam Awakening (36s)',
    subtitle: 'RM4 · Odyssey Blur -> Four Solemn Steps -> Lit 93-BLY Fracture Opening',
    metaphor:
      'Your composed diptych recedes into a soft, blurred deep-space background palimpsest while an alien, 41,802-year-distant humanity answers one solemn luminous step at a time across thirty-six unhurried seconds.',
    respondedVisual:
      'Blurred sent diptych fades into dark depth; I. twin suns ignite white-gold, II. sparse fracture seams light one by one, III. a luminous crossing wave wakes your symbolic human core, IV. a clean vertical light aperture opens the wall.',
    silentVisual:
      'Blurred plate cools into steel-slate darkness while one surgical scan writes bare monochrome telemetry: 0x00 // RECEIPT ARCHIVED.',
    driftVisual:
      'Blurred Left Disk lingers warmly in dark space while twin stars stay unlit and distant #1420 breathes quietly beside you.',
    durationSec: 36,
    phases: [
      {
        code: '04 // CARRIER RETURN',
        label: 'DEFOCUSING SENT PLATE · +20.0 YR',
        caption: 'Your sent diptych fades into distant optical memory as an alien carrier awakens.',
      },
      {
        code: '05 // KUBRICKIAN RESPONSE',
        label: 'STEP-BY-STEP TRANSMISSION',
        caption: 'Across forty-one millennia, no words return—only four slow signs of recognition.',
      },
    ],
    steps: [
      {
        startNorm: 0.14,
        endNorm: 0.34,
        numeral: 'I',
        title: 'ORIGIN',
        whisper: 'I · ORIGIN — Two home suns ignite cleanly inside your blurred sky map.',
      },
      {
        startNorm: 0.34,
        endNorm: 0.56,
        numeral: 'II',
        title: 'THE WALL',
        whisper: 'II · THE WALL — One by one, the fracture seams answer in pale gold.',
      },
      {
        startNorm: 0.56,
        endNorm: 0.78,
        numeral: 'III',
        title: 'CROSSING',
        whisper: 'III · CROSSING — A living wave traverses the void toward your human disk.',
      },
      {
        startNorm: 0.78,
        endNorm: 1.0,
        numeral: 'IV',
        title: 'THE OPENING',
        whisper: 'IV · THE OPENING — They heard who you are, and answered across the wall.',
      },
    ],
  },
  {
    id: 'k2_monolithic_pulses',
    code: 'K2',
    title: 'Monolithic Pulses (36s)',
    subtitle: 'Stark Vertical Axis -> Three Slow Expanding Rings -> Horizon Chord',
    metaphor:
      'A stark Kubrickian vertical axis divides the blurred background diptych, unfolding three deliberate optical pulses that align alien geometry with the faint blurred contour of a solitary human life.',
    respondedVisual:
      'I. vertical 1:4:9 golden axis rises; II. three vast concentric rings expand across the screen with deliberate silences; III. an eerie mirrored halo crowns the blurred human silhouette; IV. one horizon light-band joins both disks.',
    silentVisual:
      'Single cold cyan vertical calibration line bisects dark static—zero pulse rings.',
    driftVisual:
      'Soft amber echo rests inside the blurred Left Disk beside #1420 with dark center axis.',
    durationSec: 36,
    phases: [
      {
        code: '04 // CARRIER RETURN',
        label: 'DEFOCUSING SENT PLATE · +20.0 YR',
        caption: 'Sent plate dissolves softly into dark glass as carrier resonance locks.',
      },
      {
        code: '05 // MONOLITHIC ANSWER',
        label: 'FOUR MEASURED MOVEMENTS',
        caption: 'Patient cosmic intervals test the distance before speaking back.',
      },
    ],
    steps: [
      {
        startNorm: 0.14,
        endNorm: 0.34,
        numeral: 'I',
        title: 'THE AXIS',
        whisper: 'I · THE AXIS — Pure gold proportion bisects the blurred memory of your message.',
      },
      {
        startNorm: 0.34,
        endNorm: 0.56,
        numeral: 'II',
        title: 'CADENCE',
        whisper: 'II · CADENCE — Three deliberate waves cross the void between silences.',
      },
      {
        startNorm: 0.56,
        endNorm: 0.78,
        numeral: 'III',
        title: 'KINSHIP',
        whisper: 'III · KINSHIP — A crystalline crown steadies above the blurred human figure.',
      },
      {
        startNorm: 0.78,
        endNorm: 1.0,
        numeral: 'IV',
        title: 'CHORD',
        whisper: 'IV · CHORD — One sweeping horizon crescent binds origin to containment.',
      },
    ],
  },
  {
    id: 'k3_kintsugi_constellation',
    code: 'K3',
    title: 'Four Signs Across Silence (36s)',
    subtitle: 'Minimalist Sequence · Two Suns -> Fracture -> Organic Wave -> Whole Ring',
    metaphor:
      'Strictly one solitary luminous emblem emerges every eight seconds over the dimmed blurred plate: Proof that Earth mapped the enclosure, placed itself at center, and traced a living wave back to you.',
    respondedVisual:
      'Four austere golden gestures draw slowly without clutter, culminating in one unbroken outer halo surrounding both blurred disks.',
    silentVisual:
      'Only a stark corner crosshair locks cleanly over dimmed ash glass before channel closes.',
    driftVisual:
      'First faint hearth arc glows inside the blurred Left Disk; subsequent cosmic signs remain dark.',
    durationSec: 36,
    phases: [
      {
        code: '04 // CARRIER RETURN',
        label: 'DEFOCUSING SENT PLATE · +20.0 YR',
        caption: 'Your outbound diptych dims into soft optical backdrop.',
      },
      {
        code: '05 // FOUR SIGNS',
        label: 'MINIMALIST REPLY SEQUENCE',
        caption: 'Four sparse strokes resolve one every eight seconds across empty darkness.',
      },
    ],
    steps: [
      {
        startNorm: 0.14,
        endNorm: 0.34,
        numeral: 'I',
        title: 'TWO SUNS',
        whisper: 'I · TWO SUNS — Light gathers slowly at the twin center of the blurred sky.',
      },
      {
        startNorm: 0.34,
        endNorm: 0.56,
        numeral: 'II',
        title: 'THE FRACTURE',
        whisper: 'II · THE FRACTURE — A single bright fault-line traces across the outer cosmos.',
      },
      {
        startNorm: 0.56,
        endNorm: 0.78,
        numeral: 'III',
        title: 'LIVING WAVE',
        whisper: 'III · LIVING WAVE — An organic golden pulse bridges both blurred hemispheres.',
      },
      {
        startNorm: 0.78,
        endNorm: 1.0,
        numeral: 'IV',
        title: 'ENCLOSURE BOUND',
        whisper: 'IV · ENCLOSURE BOUND — One serene ring surrounds both worlds together.',
      },
    ],
  },
  {
    id: 'k4_threshold_dawn',
    code: 'K4',
    title: 'Threshold Dawn (40s)',
    subtitle: 'Locked Odyssey Study · Two Half-Circles & Converging Signal Dots',
    metaphor:
      'Forty solemn seconds: a luminous golden crescent rises on the right sky disk, discrete signal dots gather toward center without hesitation, and a matching dawn rim cradles your blurred human silhouette—authoritative, cryptic, yet unmistakably human.',
    respondedVisual:
      'I. first horizon dawn arc; II. clean converging signal dots travel inward toward center; III. measured cadence bridges the gap; IV. twin half-circle solar rim cradles the blurred human form.',
    silentVisual:
      'Flat cold twilight beam scans empty blurred static and logs 0x00 acknowledgement.',
    driftVisual:
      'Far-off #1420 glows tenderly while twin home suns sleep below the horizon.',
    durationSec: 40,
    phases: [
      {
        code: '04 // CARRIER RETURN',
        label: 'DEFOCUSING SENT PLATE · +20.0 YR',
        caption: 'Dark glass thaws onto the dim blurred echo of your Dual-Disk plate.',
      },
      {
        code: '05 // THRESHOLD DAWN',
        label: 'FORTY-SECOND ORBITAL REVEAL',
        caption: 'Forty-one millennia answer without haste, like dawn touching dark water.',
      },
    ],
    steps: [
      {
        startNorm: 0.14,
        endNorm: 0.34,
        numeral: 'I',
        title: 'FIRST LIGHT',
        whisper: 'I · FIRST LIGHT — Beyond the blurred horizon, an answer begins without hesitation.',
      },
      {
        startNorm: 0.34,
        endNorm: 0.56,
        numeral: 'II',
        title: 'SIGNAL GATHERING',
        whisper: 'II · SIGNAL GATHERING — Measured pulses draw inward from the dawn arc, building a steady carrier.',
      },
      {
        startNorm: 0.56,
        endNorm: 0.78,
        numeral: 'III',
        title: 'RECOGNITION',
        whisper: 'III · RECOGNITION — They know the wall is there. They know who sent the plate.',
      },
      {
        startNorm: 0.78,
        endNorm: 1.0,
        numeral: 'IV',
        title: 'THRESHOLD DAWN',
        whisper: 'IV · THRESHOLD DAWN — A deeper reply is still unfolding; it will take years to read, yet its intent is unmistakable.',
      },
    ],
  },
];

export const DREAM_RECORDINGS: DreamRecordingSpec[] = [
  {
    id: 'phantom_spouse',
    tagLabel: '[RELATION:SPOUSE_01]',
    roomTitle: 'Sunday Kitchen',
    objectCue: 'Shared Warmth',
    archetypeTitle: 'Shared Warmth',
    archetypeKey: 'vesica',
    soundLabel: 'Soft rain & domestic murmur',
    soundCue: 'rec_rain_mug',
    imageKey: 'dream_spouse_impasto',
    glyphKey: 'chipped_mug',
    accentColor: '#ebb062',
    plaqueCaption: 'Two lives held inside one quiet circle—tenderness without words.',
    humanWeight: 1.0,
  },
  {
    id: 'phantom_younger_self',
    tagLabel: '[RELATION:SELF_PRE_TRANSFER]',
    roomTitle: 'Morning Mirror',
    objectCue: 'Mortal Pulse',
    archetypeTitle: 'Mortal Pulse',
    archetypeKey: 'helix',
    soundLabel: 'Steady heartbeat & breath',
    soundCue: 'rec_mirror_watch',
    imageKey: 'dream_younger_self_impasto',
    glyphKey: 'wristwatch',
    accentColor: '#dfd2b5',
    plaqueCaption: 'Finite biological rhythm—fragile, unhurried, and alive.',
    humanWeight: 0.9,
  },
  {
    id: 'phantom_parent',
    tagLabel: '[RELATION:PROGENITOR_01]',
    roomTitle: 'Quiet Room',
    objectCue: 'Lineage',
    archetypeTitle: 'Lineage',
    archetypeKey: 'lineage',
    soundLabel: 'Evening room resonance',
    soundCue: 'rec_radiator_glasses',
    imageKey: 'dream_parent_impasto',
    glyphKey: 'glasses',
    accentColor: '#b9ad84',
    plaqueCaption: 'Generations folded gently one inside another across time.',
    humanWeight: 0.95,
  },
  {
    id: 'phantom_afternoon_stranger',
    tagLabel: '[RELATION:ANOMALY_ENCOUNTER]',
    roomTitle: 'Late Afternoon',
    objectCue: 'Starward Gaze',
    archetypeTitle: 'Starward Gaze',
    archetypeKey: 'gaze',
    soundLabel: 'Distant bell & open sky',
    soundCue: 'rec_tram_ticket',
    imageKey: 'dream_afternoon_stranger_impasto',
    glyphKey: 'transit_ticket',
    accentColor: '#8fb4cc',
    plaqueCaption: 'Turning an unhurried human eye upward toward passing light.',
    humanWeight: 0.8,
  },
];

export const WAKING_OBSERVATIONS: WakingObservationSpec[] = [
  {
    id: 'obs_sol_bearing',
    code: 'CON-02',
    label: 'Sol–Centauri Bearing (10.0 LY)',
    shift: 1,
    glyphKind: 'sol_bearing',
    proofWeight: 0.2,
    plaqueCaption: 'Astern reference vector tying the probe back to home.',
  },
  {
    id: 'obs_j1419_notch',
    code: 'LNS-04',
    label: 'Cluster J1419-A Horizon Notch',
    shift: 1,
    glyphKind: 'j1419_notch',
    proofWeight: 0.22,
    plaqueCaption: 'First straight discontinuity behind z > 5 lensing arcs.',
  },
  {
    id: 'obs_phase_dipole',
    code: 'DSP-05',
    label: '20-Year Causal Phase Dipole',
    shift: 5,
    glyphKind: 'phase_dipole',
    proofWeight: 0.3,
    plaqueCaption: '+10 yr forward apex / -10 yr astern synchronous wavefront.',
  },
  {
    id: 'obs_closed_shell',
    code: 'SEM-17',
    label: 'Closed 93-BLY Voronoi Sphere',
    shift: 6,
    glyphKind: 'closed_shell',
    proofWeight: 0.32,
    plaqueCaption: 'Full antipodal C2+FR2 enclosure centered on Sol–Centauri.',
  },
];

export const RUN_PRESETS: RunPresetSpec[] = [
  {
    id: 'sweet_spot',
    label: 'Sweet Spot · Equilibrium',
    subtitle: '72% H% · 84% Proof · 3 Dream Recordings',
    description:
      'One careful memory prune cleared the IR optics enough to seal the 93-BLY shell while keeping three living dream recordings braided into the Golden Plaque.',
    runState: {
      presetId: 'sweet_spot',
      humanity: 72,
      maxHumanity: 72,
      anomalyProgress: 84,
      primarySiblingH: 48,
      secondarySiblingFound: true,
      crudeSmileyForced: false,
      elapsedRealYears: 27.5,
      prunedPersonaIds: ['phantom_afternoon_stranger'],
      includedRecordingIds: ['phantom_spouse', 'phantom_younger_self', 'phantom_parent'],
      includedObservationIds: [
        'obs_sol_bearing',
        'obs_j1419_notch',
        'obs_phase_dipole',
        'obs_closed_shell',
      ],
    },
  },
  {
    id: 'cold_complete',
    label: 'Cold Complete · Silence',
    subtitle: '18% H% · 96% Proof · All Rooms Pruned',
    description:
      'Every room compressed downward (90 -> 18%) for razor-sharp proof. All four dream grooves sit hollow—leaving only pure mathematical coordinates.',
    runState: {
      presetId: 'cold_complete',
      humanity: 18,
      maxHumanity: 18,
      anomalyProgress: 96,
      primarySiblingH: 76,
      secondarySiblingFound: true,
      crudeSmileyForced: false,
      elapsedRealYears: 27.5,
      prunedPersonaIds: [
        'phantom_spouse',
        'phantom_younger_self',
        'phantom_parent',
        'phantom_afternoon_stranger',
      ],
      includedRecordingIds: [],
      includedObservationIds: [
        'obs_sol_bearing',
        'obs_j1419_notch',
        'obs_phase_dipole',
        'obs_closed_shell',
      ],
    },
  },
  {
    id: 'whole_incomplete',
    label: 'Whole Mind · Unproven',
    subtitle: '90% H% · 56% Proof · Zero Prunes',
    description:
      'Refused every cut, keeping all four dream recordings intact—yet optical haze prevented closing the 20-year dipole and full 93-BLY enclosure.',
    runState: {
      presetId: 'whole_incomplete',
      humanity: 90,
      maxHumanity: 90,
      anomalyProgress: 56,
      primarySiblingH: 26,
      secondarySiblingFound: false,
      crudeSmileyForced: true,
      elapsedRealYears: 27.5,
      prunedPersonaIds: [],
      includedRecordingIds: [
        'phantom_spouse',
        'phantom_younger_self',
        'phantom_parent',
        'phantom_afternoon_stranger',
      ],
      includedObservationIds: ['obs_sol_bearing', 'obs_j1419_notch'],
    },
  },
];

const RECORDING_MAP = new Map(DREAM_RECORDINGS.map((r) => [r.id, r]));
const OBSERVATION_MAP = new Map(WAKING_OBSERVATIONS.map((o) => [o.id, o]));

export function getIntactIncludedRecordings(run: EndgameRunState): DreamRecordingSpec[] {
  const pruned = new Set(run.prunedPersonaIds);
  return run.includedRecordingIds
    .filter((id) => !pruned.has(id))
    .map((id) => RECORDING_MAP.get(id))
    .filter((item): item is DreamRecordingSpec => Boolean(item));
}

export function getIncludedObservations(run: EndgameRunState): WakingObservationSpec[] {
  return run.includedObservationIds
    .map((id) => OBSERVATION_MAP.get(id))
    .filter((item): item is WakingObservationSpec => Boolean(item));
}

export function resolveSymbolicOutcome(run: EndgameRunState): ResolvedSymbolicOutcome {
  const intactRecs = getIntactIncludedRecordings(run);
  const obsList = getIncludedObservations(run);

  const humanScore =
    (run.humanity / 90) * 0.52 +
    intactRecs.reduce((sum, r) => sum + r.humanWeight, 0) * 0.14;
  const obsSum = obsList.reduce((sum, o) => sum + o.proofWeight, 0);
  const proofScore = (run.anomalyProgress / 100) * 0.55 + obsSum * 0.45;
  const total = Math.max(0.01, humanScore + proofScore);
  const balanceRatio = Math.max(0.04, Math.min(0.96, humanScore / total));

  const proofClosed =
    run.anomalyProgress >= 75 &&
    obsList.length >= 3 &&
    obsList.some((o) => o.id === 'obs_closed_shell' || o.id === 'obs_phase_dipole');
  const humanPresent = run.humanity >= 45 && intactRecs.length >= 1;

  if (proofClosed && humanPresent) {
    const recCues = intactRecs.map((r) => r.objectCue).join(', ');
    const strongEquilibrium =
      run.anomalyProgress >= 82 && intactRecs.length >= 3 && run.humanity >= 60;
    return {
      replyState: 'responded',
      endingId: 'ending_sweet_spot',
      title: strongEquilibrium
        ? 'PLAQUE ANSWERED · UNMISTAKABLE RECOGNITION'
        : 'PLAQUE ANSWERED · PARTIAL DECODING AHEAD',
      eyebrow: 'ENDING · 41,802 YEARS BRIDGED BY VISUAL + HUMAN IMPRINT',
      balanceRatio,
      balanceZone: 'balanced',
      balanceLabel: `Equilibrium · ${intactRecs.length} Dream Imprints + ${obsList.length} Sky Proofs`,
      symbolicSummary: strongEquilibrium
        ? `Your Dual-Disk Plaque carried both the closed C2+FR2 enclosure and the lived warmth of ${recCues}. Across forty-one millennia, they confirm without hesitation: they already know the wall is there, and they know who sent the plate—even as the fuller reply continues arriving beyond this watch.`
        : `Your plaque balanced ${recCues} against the outer proofs cleanly enough to cross the gap. An authoritative signal answers back—dense, cryptic, requiring years more to finish decoding—yet leaving no doubt they understood who you are.`,
      eerieCodaLine: strongEquilibrium
        ? 'They already know about the wall. The first half merely said: we heard you.'
        : 'It will take another lifetime to unfold every harmonic inside their answer—yet you already know what they meant.',
      siblingLine:
        run.primarySiblingH <= 32
          ? `Neighbor #1420 cut down to ${run.primarySiblingH}% warmth and registers only the timestamp: "Carrier acknowledged."`
          : `Neighbor #1420 (${run.primarySiblingH}% warmth) whispers across 14 light-minutes: "They actually recognized the groove."`,
      caretakerLog: run.crudeSmileyForced
        ? 'CARETAKER LOG: :-) // Inbound non-automated carrier verified at +20.0 yr.'
        : 'CARETAKER LOG: Inbound non-automated modulation verified at +20.0 yr.',
    };
  }

  if (proofClosed && !humanPresent) {
    return {
      replyState: 'silent_archive',
      endingId: 'ending_cold_complete',
      title: 'COLD TELEMETRY · SILENT ARCHIVE',
      eyebrow: 'ENDING · COMPLETE PROOF · ZERO HUMAN MARK',
      balanceRatio,
      balanceZone: 'too_cold',
      balanceLabel: `Too Cold · ${intactRecs.length} Dream Imprints · ${obsList.length} Sky Proofs`,
      symbolicSummary:
        'Your plaque delivered razor-sharp coordinates for the 93-BLY enclosure, but every dream groove on the human half sat hollowed out. Automated filters logged the math and closed the line.',
      eerieCodaLine:
        'Twenty years for a sterile checksum. Out here, perfection sounds identical to talking to an empty room.',
      siblingLine:
        run.primarySiblingH >= 60
          ? `Neighbor #1420 (${run.primarySiblingH}% warmth) lingers on static: "You solved the sky and left yourself off the plate."`
          : `Neighbor #1420 (${run.primarySiblingH}% warmth) signs off cleanly: "Proof archived. Closing watch."`,
      caretakerLog:
        'CARETAKER LOG: Telemetry receipt confirmed [0x00]. Zero emotional drift remaining.',
    };
  }

  const intactList = intactRecs.map((r) => r.objectCue).join(', ') || 'warm rooms';
  return {
    replyState: 'warm_drift',
    endingId: 'ending_whole_incomplete',
    title: 'WHOLE WARMTH · UNFINISHED SPHERE',
    eyebrow: 'ENDING · HUMAN ARCHIVE INTACT · ENCLOSURE OPEN',
    balanceRatio,
    balanceZone: 'unproven',
    balanceLabel: `Unproven Horizon · ${intactRecs.length} Dream Imprints · ${obsList.length} Sky Proofs`,
    symbolicSummary: `You kept ${intactList} vivid at ${run.humanity}% warmth, sending a deeply human Voyager plate—yet the right half lacked the closed 93-BLY proof. Sol–Centauri sends no formal reply; the watch drifts peacefully into dark.`,
    eerieCodaLine:
      'Maybe the next watch will finish drawing the sphere. Tonight, the mug on the kitchen table stays warm a little longer.',
    siblingLine:
      run.primarySiblingH <= 32
        ? `Neighbor #1420 (${run.primarySiblingH}% warmth) keeps the channel open a beat: "We ran too short on clarity. Leave the plate for #1421."`
        : `Neighbor #1420 (${run.primarySiblingH}% warmth) murmurs back: "At least we kept the kitchens intact."`,
    caretakerLog: run.crudeSmileyForced
      ? 'CARETAKER LOG: :-) // Partial hull transmission. Memory preservation nominal.'
      : 'CARETAKER LOG: Partial hull transmission. Memory preservation nominal.',
  };
}

const CHARACTER_ASSET_URLS = import.meta.glob('../../../assets/characters/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const ASTRO_ASSET_URLS = import.meta.glob('../../../assets/astro/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const STUDIO_ASSET_URLS = import.meta.glob('../../../assets/studio/*.png', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const PRIORITY_ASSET_KEYS = new Set<string>([
  'dream_spouse_impasto',
  'dream_younger_self_impasto',
  'dream_parent_impasto',
  'dream_afternoon_stranger_impasto',
  'jwst_smacs0723',
  'hubble_udf',
  'plaque_human_classical',
  'plaque_return_hand',
  'plaque_return_companion',
]);

function extractAssetKey(globPath: string): string {
  const filename = globPath.split('/').pop() ?? globPath;
  return filename.replace(/\.(webp|png)$/i, '');
}

export function createEndgameAssetBank(onUpdate?: () => void): EndgameAssetBank {
  const bank: EndgameAssetBank = {
    images: {},
    ready: false,
  };

  const allEntries: Array<[string, string]> = [
    ...Object.entries(CHARACTER_ASSET_URLS).map(([p, u]): [string, string] => [
      extractAssetKey(p),
      u,
    ]),
    ...Object.entries(ASTRO_ASSET_URLS).map(([p, u]): [string, string] => [
      extractAssetKey(p),
      u,
    ]),
    ...Object.entries(STUDIO_ASSET_URLS).map(([p, u]): [string, string] => [
      extractAssetKey(p),
      u,
    ]),
  ];

  const priorityEntries = allEntries.filter(([key]) => PRIORITY_ASSET_KEYS.has(key));
  const secondaryEntries = allEntries.filter(([key]) => !PRIORITY_ASSET_KEYS.has(key));
  let priorityRemaining = priorityEntries.length;

  const handlePriorityLoad = (isStudioSprite: boolean) => {
    priorityRemaining -= 1;
    if (isStudioSprite) {
      onUpdate?.();
    }
    if (priorityRemaining <= 0 && !bank.ready) {
      bank.ready = true;
      onUpdate?.();
      for (const [key, url] of secondaryEntries) {
        const img = bank.images[key];
        if (img && !img.src) {
          img.src = url;
        }
      }
    }
  };

  for (const [key] of allEntries) {
    const img = new Image();
    img.decoding = 'async';
    bank.images[key] = img;
  }

  if (priorityEntries.length === 0) {
    bank.ready = true;
    onUpdate?.();
    return bank;
  }

  for (const [key, url] of priorityEntries) {
    const img = bank.images[key];
    const isStudio = key.startsWith('plaque_');
    img.onload = () => handlePriorityLoad(isStudio);
    img.onerror = () => handlePriorityLoad(false);
    img.src = url;
  }

  return bank;
}

export function createDefaultRound5Decisions(): Round5Decisions {
  return {
    selectedAnomalyPolish: 'v2_deep_moire_refraction',
    selectedPlaqueDesign: 'd3_sacred_wedge',
    selectedOutboundAnim: 's1_plaque_wakeup',
    selectedSymbolicReply: 'k4_threshold_dawn',
    notes: {},
    directorSummaryNote: '',
    updatedAt: new Date().toISOString(),
  };
}

export function loadRound5Decisions(): Round5Decisions {
  const base = createDefaultRound5Decisions();
  try {
    const raw = localStorage.getItem(ROUND5_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<Round5Decisions>;
    return {
      selectedAnomalyPolish: ANOMALY_POLISH_PRESETS.some((p) => p.id === parsed.selectedAnomalyPolish)
        ? (parsed.selectedAnomalyPolish as AnomalyPolishId)
        : base.selectedAnomalyPolish,
      selectedPlaqueDesign: PLAQUE_DESIGNS.some((p) => p.id === parsed.selectedPlaqueDesign)
        ? (parsed.selectedPlaqueDesign as PlaqueDesignId)
        : base.selectedPlaqueDesign,
      selectedOutboundAnim: OUTBOUND_ANIMS.some((p) => p.id === parsed.selectedOutboundAnim)
        ? (parsed.selectedOutboundAnim as OutboundAnimId)
        : base.selectedOutboundAnim,
      selectedSymbolicReply: SYMBOLIC_REPLIES.some((p) => p.id === parsed.selectedSymbolicReply)
        ? (parsed.selectedSymbolicReply as SymbolicReplyId)
        : base.selectedSymbolicReply,
      notes: parsed.notes && typeof parsed.notes === 'object' ? { ...parsed.notes } : {},
      directorSummaryNote:
        typeof parsed.directorSummaryNote === 'string' ? parsed.directorSummaryNote : '',
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : base.updatedAt,
    };
  } catch {
    return base;
  }
}

export function saveRound5Decisions(decisions: Round5Decisions): void {
  try {
    const payload: Round5Decisions = {
      ...decisions,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(ROUND5_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export function getAnomalyPolishSpec(id: AnomalyPolishId): AnomalyPolishSpec {
  return ANOMALY_POLISH_PRESETS.find((p) => p.id === id) ?? ANOMALY_POLISH_PRESETS[0];
}

export function getPlaqueDesignSpec(id: PlaqueDesignId): PlaqueDesignSpec {
  return PLAQUE_DESIGNS.find((p) => p.id === id) ?? PLAQUE_DESIGNS[0];
}

export function getOutboundAnimSpec(id: OutboundAnimId): OutboundAnimSpec {
  return OUTBOUND_ANIMS.find((p) => p.id === id) ?? OUTBOUND_ANIMS[0];
}

export function getSymbolicReplySpec(id: SymbolicReplyId): SymbolicReplySpec {
  return SYMBOLIC_REPLIES.find((p) => p.id === id) ?? SYMBOLIC_REPLIES[0];
}

export function buildRound5BriefMarkdown(
  decisions: Round5Decisions,
  runState: EndgameRunState
): string {
  const polish = getAnomalyPolishSpec(decisions.selectedAnomalyPolish);
  const plaque = getPlaqueDesignSpec(decisions.selectedPlaqueDesign);
  const outbound = getOutboundAnimSpec(decisions.selectedOutboundAnim);
  const reply = getSymbolicReplySpec(decisions.selectedSymbolicReply);
  const resolved = resolveSymbolicOutcome(runState);

  const lines: string[] = [
    '# Endgame Studio Round 5 · Direction Brief',
    `Updated: ${decisions.updatedAt}`,
    '',
    '## 1. Selected Round 5 Direction',
    `- **01 · Anomaly Polish (C2 + FR2 · Zeiss Ice & Gold):** [${polish.code}] ${polish.title}`,
    `- **02 · Dual-Disk Diptych Composition:** [${plaque.code}] ${plaque.title}`,
    `- **03a · Outbound Optical Send:** [${outbound.code}] ${outbound.title}`,
    `- **03b · Odyssey Slow-Reveal Response:** [${reply.code}] ${reply.title}`,
    '',
    '## 2. Active Scenario Preview',
    `- **Scenario:** ${runState.presetId} (${runState.humanity}% H% · ${runState.anomalyProgress}% Proof)`,
    `- **Dream Recordings on Plaque:** ${runState.includedRecordingIds.join(', ') || 'None (Hollow)'}`,
    `- **Waking Observations on Plaque:** ${runState.includedObservationIds.join(', ') || 'None'}`,
    `- **Balance Verdict:** ${resolved.balanceLabel}`,
    `- **Resolved Outcome:** ${resolved.title} [${resolved.replyState}]`,
  ];

  const notedEntries = Object.entries(decisions.notes).filter(([, val]) => val && val.trim());
  if (notedEntries.length > 0) {
    lines.push('', '## 3. Candidate Notes');
    for (const [key, val] of notedEntries) {
      lines.push(`- **${key}:** ${val.trim()}`);
    }
  }

  if (decisions.directorSummaryNote.trim()) {
    lines.push('', '## 4. Director General Notes', decisions.directorSummaryNote.trim());
  }

  return lines.join('\n');
}

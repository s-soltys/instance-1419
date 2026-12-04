import type {
  CloudPaletteId,
  DreamAssetBank,
  DreamCastingDecisions,
  DreamPersonaPreview,
  DreamVisualTuning,
  DreamWorldId,
  DreamWorldSpec,
  FlashStyleId,
  MemoryFlashSpec,
  OverseerStyleId,
  RitualTransitionId,
  RitualTransitionSpec,
  RoomCadenceId,
  RoomTransitionId,
  RoomTransitionSpec,
} from './types';

export const DREAM_STUDIO_STORAGE_KEY = 'instance_1419_dream_studio_v2';

export const DEFAULT_VISUAL_TUNING: DreamVisualTuning = {
  cloudPalette: 'prussian_amber',
  flashStyle: 'ghost_vignette',
  overseerStyle: 'vacuum_caliper',
  roomCadence: 'balanced_soft_6s',
  blurSoftness: 1.15,
};

export const CLOUD_PALETTE_LABELS: Record<CloudPaletteId, string> = {
  prussian_amber: 'Prussian & Amber',
  slate_ochre: 'Slate & Ochre',
  velvet_candle: 'Velvet & Candle',
  twilight_indigo: 'Twilight Indigo',
};

export const FLASH_STYLE_LABELS: Record<FlashStyleId, string> = {
  ghost_vignette: 'Ghost Vignette',
  surface_wipe: 'Surface Wipe',
  emulsion_stutter: 'Emulsion Stutter',
  object_silhouette: 'Object Silhouette',
};

export const OVERSEER_STYLE_LABELS: Record<OverseerStyleId, string> = {
  vacuum_caliper: 'Vacuum Caliper',
  frost_partition: 'Frost Partition',
  closing_aperture: 'Closing Aperture',
  grid_projection: 'Grid Projection',
};

export const ROOM_CADENCE_LABELS: Record<RoomCadenceId, string> = {
  heavy_blur_8s: 'Heavy Blur · 8s',
  balanced_soft_6s: 'Soft Charcoal · 6.5s',
  crisp_pull_4s: 'Wet Glaze · 4.5s',
};

export const DREAM_WORLDS: DreamWorldSpec[] = [
  {
    id: 'c1_cloud_surfaces',
    index: 1,
    title: 'Drifting Cloud & Surfaces',
    subtitle: 'Volumetric Ink Mist Revealing Soft Memory Surfaces',
    metaphor: 'An endless fluid sea of slow-rolling oil vapor and dark mist; borderless memory surfaces breathe into clarity as your gaze parts the foreground haze.',
    interactionHint: 'Drag or scroll to drift through rolling clouds · Rest gaze to part mist · Click materialized surfaces to enter conversation',
    overseerBehavior: 'Responds live to your selected Overseer intrusion style (Vacuum Caliper, Frost Partition, Closing Aperture, or Grid Projection).',
    flashBehavior: 'Warm vapor pockets surface eerie pre-upload vignettes styled live by your Visual Tuning flash mode.',
    strengths: 'Zero star-field carryover—pure fluid atmospheric drift where every persona room feels discovered inside living fog.',
    cluster: 'spatial',
  },
  {
    id: 'c2_mist_windowpanes',
    index: 2,
    title: 'Cloud-Veiled Glass Surfaces',
    subtitle: 'Suspended Condensation Panes Floating in Twilight Mist',
    metaphor: 'Borderless rain-beaded glass surfaces drift quietly inside rolling fog; passing your pointer warms away condensation streaks before mist gently regathers.',
    interactionHint: 'Move or drag to wipe clearings across fogged surfaces · Scroll to drift through mist · Click a cleared room to converse',
    overseerBehavior: 'Freezes drifting condensation beads and asserts your active Overseer intrusion cut cleanly across the glass mist.',
    flashBehavior: 'Clearing warm condensation reveals hidden sensory flashes waiting just behind the steamed pane.',
    strengths: 'Fuses free cloud drift with tactile condensation wiping—zero rigid frames, zero fail state, deeply meditative.',
    cluster: 'tactile',
  },
  {
    id: 'c3_vapor_curtains',
    index: 3,
    title: 'Silken Vapor Curtains',
    subtitle: 'Deep-Parallax Smoke Veils & Eerie Silhouettes',
    metaphor: 'Translucent curtains of luminous smoke and wet oil mist billow across dark linen; shifting air currents parts the veils over half-formed presences.',
    interactionHint: 'Drag to bend air currents and part overlapping vapor curtains · Hover warm alcoves for flashes · Click revealed figures',
    overseerBehavior: 'Stiffens billowing smoke curtains as your chosen clinical Overseer intervention cuts across the depth layers.',
    flashBehavior: 'Half-formed silhouettes and pre-upload echoes surface briefly between parting veils before dissolving back into vapor.',
    strengths: 'Hypnotic, uncanny theater-of-mist depth that makes every discovered person feel fragile and fleeting.',
    cluster: 'temporal',
  },
  {
    id: 'c4_submerged_surfaces',
    index: 4,
    title: 'Tactile Surfaces in Fog',
    subtitle: 'Plaster, Rain-Glass & Worn Wood Rising From Cloud',
    metaphor: 'Drift across a continuous eerie plane of remembered domestic textures—damp plaster, worn table grain, steamed glass—warming into presence beneath your gaze.',
    interactionHint: 'Pan freely across mist-veiled surfaces · Linger over textures to warm their grain · Click awakened surfaces to enter',
    overseerBehavior: 'Strips organic material grain down to cold clinical telemetry via your active Overseer intrusion style.',
    flashBehavior: 'Lingering warms tactile impressions directly inside the plaster, wood, or glass to release quiet memory flashes.',
    strengths: 'Grounds the surreal dream cloud in concrete pre-upload materiality—walls, tables, mugs, and steamed mirrors.',
    cluster: 'tactile',
  },
  {
    id: 'c5_resonant_cloud',
    index: 5,
    title: 'Breathing Fog & Ripples',
    subtitle: 'Living Acoustic Vapor & Luminous Density Wakes',
    metaphor: 'Dense living cloud-vapor that breathes slowly and answers every gesture with silky luminous wakes, coaxing blurred memories up from glossy depths.',
    interactionHint: 'Glide smoothly through the breathing mist to send luminous wakes · Stir resonant pockets · Click awakened presences',
    overseerBehavior: 'Dampens organic cloud breathing and overrides acoustic wakes with your selected Overseer intrusion mode.',
    flashBehavior: 'Passing wakes resonate across submerged glossy surfaces, briefly surfacing blurred flashes before they sink again.',
    strengths: 'The most surreal, fluid, and haunting dreamspace—every cursor drift feels physically alive inside memory.',
    cluster: 'temporal',
  },
];

export const RITUAL_TRANSITIONS: RitualTransitionSpec[] = [
  {
    id: 'r2a_coolant_eyelid',
    code: 'R2-A',
    title: 'Coolant & Eyelid Drift · Evolved',
    subtitle: 'Observatory dims element by element into frost mist and heavy biological eyelids before opening straight into rolling dream clouds.',
    enterDurationSec: 34,
    exitDurationSec: 34,
    interactiveHint: 'Move pointer gently to tilt the drowsy gaze plane · Scrub any act below',
    enterActs: [
      {
        startSec: 0,
        endSec: 7,
        label: 'I · Telemetry Dimming',
        whisper: 'Bearing ticks fade one by one. Nothing out there needs your eyes while you rest.',
      },
      {
        startSec: 7,
        endSec: 14,
        label: 'II · Perimeter Frost Mist',
        whisper: 'Coolant breathes along the glass rim. Sharp points loosen into haze.',
      },
      {
        startSec: 14,
        endSec: 21,
        label: 'III · Heavy Eyelid Closure',
        whisper: 'Even without lungs, the old reflex still knows how to drop the lids.',
      },
      {
        startSec: 21,
        endSec: 27.5,
        label: 'IV · Liminal Phosphenes',
        whisper: 'Warm amber drift gathers behind closed dark—slow, weightless, unhurried.',
      },
      {
        startSec: 27.5,
        endSec: 34,
        label: 'V · Cloud Awakening',
        whisper: 'The lids flutter open into rolling mist and quiet remembered surfaces.',
      },
    ],
    exitActs: [
      {
        startSec: 0,
        endSec: 6.5,
        label: 'I · Dissolving Vapor',
        whisper: 'The clouds thin along the edges. A faint clinical tone steadies the dark.',
      },
      {
        startSec: 6.5,
        endSec: 13.5,
        label: 'II · Eyelids Lowering',
        whisper: 'Hold the warmth of the room behind your lids as long as it will stay.',
      },
      {
        startSec: 13.5,
        endSec: 21.5,
        label: 'III · Cryo Epoch Drift',
        whisper: 'Months fold quietly into years behind closed steel.',
      },
      {
        startSec: 21.5,
        endSec: 28,
        label: 'IV · Cold Focus Pull',
        whisper: 'Coolant recedes from the rim. Calibration lines return crisp and still.',
      },
      {
        startSec: 28,
        endSec: 34,
        label: 'V · Deep-Space Wake',
        whisper: 'Eyes open cleanly onto cold vacuum and quiet brass ticks.',
      },
    ],
  },
  {
    id: 'r2b_iris_to_eyelid',
    code: 'R2-B',
    title: 'Zeiss Iris -> Eyelid Fusion',
    subtitle: 'Six steel aperture blades seal over deep space, blooming stars into warm bokeh that melts into frost-rimmed eyelids and dream clouds.',
    enterDurationSec: 34,
    exitDurationSec: 34,
    interactiveHint: 'Pointer gently nudges optical bokeh and cloud curl · Scrub all 5 acts',
    enterActs: [
      {
        startSec: 0,
        endSec: 7.5,
        label: 'I · Six-Blade Iris Seal',
        whisper: 'Six steel leaves close gently over the dark field, softening every edge.',
      },
      {
        startSec: 7.5,
        endSec: 14.5,
        label: 'II · Warm Bokeh Melt',
        whisper: 'Remaining light swells into soft golden rings and runs like wet varnish.',
      },
      {
        startSec: 14.5,
        endSec: 21.5,
        label: 'III · Frost-Rimmed Eyelids',
        whisper: 'Mechanical shutter yields to biological sleep as the lids drift shut.',
      },
      {
        startSec: 21.5,
        endSec: 28,
        label: 'IV · Turpentine Vapor',
        whisper: 'Pigment mist swells slowly through the dark between shifts.',
      },
      {
        startSec: 28,
        endSec: 34,
        label: 'V · Entering the Cloud',
        whisper: 'The lids open onto living fog and distant warm surfaces.',
      },
    ],
    exitActs: [
      {
        startSec: 0,
        endSec: 6.5,
        label: 'I · Receding Surfaces',
        whisper: 'Warm rooms sink gently back beneath rolling vapor.',
      },
      {
        startSec: 6.5,
        endSec: 13.5,
        label: 'II · Eyelids Closing',
        whisper: 'The haze folds inward behind heavy lids.',
      },
      {
        startSec: 13.5,
        endSec: 21,
        label: 'III · Cryo Shutter Interval',
        whisper: 'Silent ticks count the years while the lens stays sealed.',
      },
      {
        startSec: 21,
        endSec: 27.5,
        label: 'IV · Bokeh Tightening',
        whisper: 'Soft halos contract back into sharp needles of distant light.',
      },
      {
        startSec: 27.5,
        endSec: 34,
        label: 'V · Six-Blade Unseal',
        whisper: 'Zeiss blades draw open. Cold deep space waits unchanged.',
      },
    ],
  },
  {
    id: 'r2c_pigment_blinks',
    code: 'R2-C',
    title: 'Slow Blinks & Cloud Dissolve',
    subtitle: 'Three unhurried heavy-lidded blinks across 32 seconds progressively smear cold vacuum into liquid oil clouds and fogged glass.',
    enterDurationSec: 32,
    exitDurationSec: 32,
    interactiveHint: 'Watch each slow blink transform the sky into rolling vapor',
    enterActs: [
      {
        startSec: 0,
        endSec: 6.5,
        label: 'I · First Heavy Blink',
        whisper: 'You blink once, slow, and the sharp edges of the lens refuse to come back.',
      },
      {
        startSec: 6.5,
        endSec: 13,
        label: 'II · Smearing Horizon',
        whisper: 'Cold light blurs laterally into wet Prussian smoke.',
      },
      {
        startSec: 13,
        endSec: 19.5,
        label: 'III · Second Deep Blink',
        whisper: 'Another long lid-drop. Warmth seeps up through the dark like steam on glass.',
      },
      {
        startSec: 19.5,
        endSec: 26,
        label: 'IV · Third Lingering Blink',
        whisper: 'Nothing outside the hull stays fixed anymore—only rolling cloud and quiet warmth.',
      },
      {
        startSec: 26,
        endSec: 32,
        label: 'V · Fluid Cloud Settle',
        whisper: 'You open your eyes fully inside the mist. Surfaces wait nearby.',
      },
    ],
    exitActs: [
      {
        startSec: 0,
        endSec: 6.5,
        label: 'I · First Clearing Blink',
        whisper: 'A slow blink cools the amber haze at the edge of sight.',
      },
      {
        startSec: 6.5,
        endSec: 13,
        label: 'II · Thinning Cloud',
        whisper: 'Oil mist pulls apart into crisp cool air.',
      },
      {
        startSec: 13,
        endSec: 19.5,
        label: 'III · Second Clearing Blink',
        whisper: 'Another measured blink. Faint reticle ticks steady across the glass.',
      },
      {
        startSec: 19.5,
        endSec: 26,
        label: 'IV · Final Focus Blink',
        whisper: 'The last traces of condensation lift off the viewport.',
      },
      {
        startSec: 26,
        endSec: 32,
        label: 'V · Vacuum Clarity',
        whisper: 'Sharp focus holds. Every bearing sits right where you left it.',
      },
    ],
  },
  {
    id: 'r2d_breath_threshold',
    code: 'R2-D',
    title: 'Interactive Breath Threshold',
    subtitle: 'Meditative coolant descent where pressing & holding gently deepens the warm breath aura and pulls the eyelid curtain closer.',
    enterDurationSec: 32,
    exitDurationSec: 32,
    interactiveHint: 'Press & hold anywhere on canvas to deepen warmth breath (or watch hands-free)',
    enterActs: [
      {
        startSec: 0,
        endSec: 6.5,
        label: 'I · Quiet Exhale',
        whisper: 'Let the bearings go slack. The observatory settles into standby.',
      },
      {
        startSec: 6.5,
        endSec: 13,
        label: 'II · Gathering Warmth Aura',
        whisper: 'A soft pulse of remembered warmth swells inward from the glass rim.',
      },
      {
        startSec: 13,
        endSec: 19.5,
        label: 'III · Crossing the Threshold',
        whisper: 'The eyelid veil lowers smoothly with each slow breath.',
      },
      {
        startSec: 19.5,
        endSec: 26,
        label: 'IV · Buoyant Darkness',
        whisper: 'Between waking and dream, mist begins to turn on its own.',
      },
      {
        startSec: 26,
        endSec: 32,
        label: 'V · Rolling Dream Cloud',
        whisper: 'Warm vapor parts softly ahead of you. Somewhere inside, a lamp is lit.',
      },
    ],
    exitActs: [
      {
        startSec: 0,
        endSec: 6.5,
        label: 'I · Quiet Withdrawal',
        whisper: 'Stepping back from the cloud leaves a warm afterglow along the rim.',
      },
      {
        startSec: 6.5,
        endSec: 13,
        label: 'II · Threshold Seal',
        whisper: 'Eyelids close gently over the fading surfaces.',
      },
      {
        startSec: 13,
        endSec: 19.5,
        label: 'III · Hibernation Silence',
        whisper: 'Time moves smoothly outside while the hull drifts cold.',
      },
      {
        startSec: 19.5,
        endSec: 26,
        label: 'IV · Coolant Receding',
        whisper: 'Focus tightens breath by breath toward deep-field optics.',
      },
      {
        startSec: 26,
        endSec: 32,
        label: 'V · Observatory Watch',
        whisper: 'The waking lens steadies cleanly on the dark.',
      },
    ],
  },
];

export const ROOM_TRANSITIONS: RoomTransitionSpec[] = [
  {
    id: 'd1_blurred_charcoal',
    code: 'D1',
    title: 'Soft Blurred Cache Unpacking',
    subtitle: 'Evolved Blurred R5 · Cloud -> Soft Charcoal -> Oil Bloom',
    durationSec: 6.5,
    description: 'Rolling dream mist thickens into hazy, heavily-blurred charcoal room contours before warm ochre underpainting floods the blur and gently pulls into wiped-face impasto.',
    acts: [
      {
        startSec: 0,
        endSec: 1.6,
        label: 'I · Gathering Cloud',
        whisper: 'Drifting mist thickens gently around a familiar warmth.',
      },
      {
        startSec: 1.6,
        endSec: 3.3,
        label: 'II · Blurred Charcoal',
        whisper: 'Soft out-of-focus graphite contours surface from compressed memory.',
      },
      {
        startSec: 3.3,
        endSec: 5.0,
        label: 'III · Wet Underpainting',
        whisper: 'Translucent umber and amber glazes bleed across the softened room.',
      },
      {
        startSec: 5.0,
        endSec: 6.5,
        label: 'IV · Oil Presence',
        whisper: 'Focus settles gently onto the table and lamp light.',
      },
    ],
  },
  {
    id: 'd2_frosted_surface_melt',
    code: 'D2',
    title: 'Frosted Surface Melt -> Oil',
    subtitle: 'Condensation Pane -> Blurred Wash -> Room Bloom',
    durationSec: 7.0,
    description: 'Steamed condensation on a dream surface warms from center outward while blurred wet underpainting strokes bleed through the softening glass into full presence.',
    acts: [
      {
        startSec: 0,
        endSec: 1.7,
        label: 'I · Steamed Surface',
        whisper: 'Warm lamp light glows faintly behind fogged glass.',
      },
      {
        startSec: 1.7,
        endSec: 3.5,
        label: 'II · Center Warmth Melt',
        whisper: 'Condensation clears outward in a slow, blurry halo.',
      },
      {
        startSec: 3.5,
        endSec: 5.3,
        label: 'III · Bleed Through Glass',
        whisper: 'Wet oil brushwork seeps through the softening haze.',
      },
      {
        startSec: 5.3,
        endSec: 7.0,
        label: 'IV · Inside the Room',
        whisper: 'The pane dissolves away. You are sitting across from them.',
      },
    ],
  },
  {
    id: 'd3_dream_halfblink',
    code: 'D3',
    title: 'Dream Half-Blink Focus Pull',
    subtitle: 'R2 + R5 Echo · Soft Blink Plane Shift',
    durationSec: 5.5,
    description: 'A single dreamy half-blink inside the rolling cloud shifts the focal plane smoothly from drifting vapor to soft linen charcoal and intimate room presence.',
    acts: [
      {
        startSec: 0,
        endSec: 1.3,
        label: 'I · Cloud Drift',
        whisper: 'The mist slows around a voice you almost recognize.',
      },
      {
        startSec: 1.3,
        endSec: 2.8,
        label: 'II · Soft Half-Blink',
        whisper: 'Lids dip partway into warm blurred darkness.',
      },
      {
        startSec: 2.8,
        endSec: 4.2,
        label: 'III · Linen Silhouette',
        whisper: 'Out-of-focus charcoal planes hold the posture of the room.',
      },
      {
        startSec: 4.2,
        endSec: 5.5,
        label: 'IV · Intimate Focus',
        whisper: 'Warm oil light finishes settling into view.',
      },
    ],
  },
  {
    id: 'd4_cloud_nucleation',
    code: 'D4',
    title: 'Slow Pigment Condensation',
    subtitle: 'Unhurried 8s · Vapor Filaments Condensing Into Memory',
    durationSec: 8.0,
    description: 'Eerie cloud filaments and drifting dust motes condense organically along blurred figure and table silhouettes, slowly deepening in warmth until conversation begins.',
    acts: [
      {
        startSec: 0,
        endSec: 2.0,
        label: 'I · Vapor Filaments',
        whisper: 'Wandering ribbons of mist pause and begin to gather.',
      },
      {
        startSec: 2.0,
        endSec: 4.0,
        label: 'II · Blurred Nucleation',
        whisper: 'Soft shapes pool along the memory of a shoulder and chair.',
      },
      {
        startSec: 4.0,
        endSec: 6.0,
        label: 'III · Deepening Glaze',
        whisper: 'Sienna and ochre settle patiently into the darkened linen.',
      },
      {
        startSec: 6.0,
        endSec: 8.0,
        label: 'IV · Solidified Moment',
        whisper: 'The room holds still long enough to speak.',
      },
    ],
  },
];

export const DREAM_PERSONAS: DreamPersonaPreview[] = [
  {
    id: 'phantom_spouse',
    tagLabel: '[RELATION:SPOUSE_01]',
    roomLabel: 'SUNDAY KITCHEN · RAIN ON TIN',
    accentColor: '#e6b37e',
    imageKey: 'dream_spouse_impasto',
    postureKey: 'dream_spouse_mug',
    objectCue: 'Chipped Ceramic Mug',
    openingLines: [
      'You stared at that gutter for ten minutes before you even touched your coffee.',
      'Drink it before it goes cold. The clinic can wait another twenty minutes.',
    ],
    choices: [
      {
        kind: 'ask',
        label: 'Did the rain start before I woke up, or has it been going all night?',
        response: 'Since three in the morning. You slept straight through the thunder for once.',
      },
      {
        kind: 'reply',
        label: 'Keep the chipped mug on this side of the table. I like knowing where it sits.',
        response: 'You always say that, and then you still reach for the wrong handle without looking.',
      },
      {
        kind: 'prune',
        label: 'Let this room thin out to make space for the long shift ahead.',
        response: 'The steam above the ceramic stills mid-air. The kitchen lamp dims a half-stop.',
      },
    ],
  },
  {
    id: 'phantom_parent',
    tagLabel: '[RELATION:PROGENITOR_01]',
    roomLabel: 'QUIET BEDSIDE · FOLDED GLASSES',
    accentColor: '#b9ad84',
    imageKey: 'dream_parent_impasto',
    postureKey: 'dream_parent_glasses',
    objectCue: 'Wire-Rimmed Glasses',
    openingLines: [
      'Do not turn the overhead lamp on. The hall light is plenty.',
      'Hand me my glasses from the saucer—no, leave them. Everything looks kinder a little soft.',
    ],
    choices: [
      {
        kind: 'ask',
        label: 'Is the radiator clicking again, or is it just the wind in the eaves?',
        response: 'Radiator. Same loose valve since November. You promised to bleed it twice.',
      },
      {
        kind: 'reply',
        label: 'Stay sitting by the quilt. We do not have to talk about the forms yet.',
        response: 'Good. There is nothing in those papers that improves by reading it aloud.',
      },
      {
        kind: 'prune',
        label: 'Compress the bedside warmth and keep only the bare outline of the chair.',
        response: 'The amber edge along the quilt cools toward pale slate. Quiet dust settles.',
      },
    ],
  },
  {
    id: 'phantom_afternoon_stranger',
    tagLabel: '[RELATION:ANOMALY_ENCOUNTER]',
    roomLabel: 'GOLDEN-HOUR BENCH · TRAM LINE',
    accentColor: '#8fb4cc',
    imageKey: 'dream_afternoon_stranger_impasto',
    postureKey: 'dream_afternoon_stranger_ticket',
    objectCue: 'Folded Transit Ticket',
    openingLines: [
      'You already let two eastbound trams pass with a punched ticket in your fist.',
      'Not that I mind the company. Five o’clock light only hits the brick like this for six minutes.',
    ],
    choices: [
      {
        kind: 'ask',
        label: 'Have we sat on this exact bench before, or does every late afternoon look alike?',
        response: 'Hard to tell. Same peeled green paint, same brass bell two blocks down.',
      },
      {
        kind: 'reply',
        label: 'Let the next tram go too. Six minutes of sun is worth missing the transfer.',
        response: 'That is the first sensible thing anyone has said on this street all week.',
      },
      {
        kind: 'prune',
        label: 'Release this unindexed afternoon from active memory.',
        response: 'Apricot light drains off the brickwork, leaving a faint charcoal bench.',
      },
    ],
  },
  {
    id: 'phantom_waiting_room',
    tagLabel: '[RELATION:COHORT_02]',
    roomLabel: 'NIGHT CORRIDOR · PLASTIC CHAIRS',
    accentColor: '#7fa8a3',
    imageKey: 'dream_waiting_room_impasto',
    postureKey: 'dream_waiting_room_coin',
    objectCue: 'Warm Vending Coin',
    openingLines: [
      'The machine only takes bent quarters if you push them in slow.',
      'Funny how nobody brings a book down here. Everyone just watches the frosted glass.',
    ],
    choices: [
      {
        kind: 'ask',
        label: 'How long have you been turning that coin between your knuckles?',
        response: 'Long enough to wear the ridges smooth. Or maybe it was already smooth.',
      },
      {
        kind: 'reply',
        label: 'Keep the coffee warm. Whatever is behind the door can take its time.',
        response: 'Fair enough. At least the fluorescent tube stopped buzzing ten minutes ago.',
      },
      {
        kind: 'prune',
        label: 'Archive the corridor chairs and dim the vending glow.',
        response: 'The coin stops mid-turn. The hum along the linoleum recedes to grey.',
      },
    ],
  },
];

export const MEMORY_FLASHES: MemoryFlashSpec[] = [
  {
    id: 'flash_rain_gutter',
    title: 'TIN GUTTER · OCTOBER',
    sensoryTag: 'COLD RAIN · WARM PORCELAIN',
    whisper: 'Rain ticking steadily on the bent downspout while coffee cools beside an unwashed spoon.',
    accentColor: '#e6b37e',
    imageKey: 'dream_spouse_window',
    audioCue: 'rain_gutter',
  },
  {
    id: 'flash_kettle_hum',
    title: 'STEAMED MIRROR · 06:40',
    sensoryTag: 'CONDENSATION · WRISTWATCH TICK',
    whisper: 'A palm swept once across bathroom steam, clearing only a cheekbone and a collar.',
    accentColor: '#dfd2b5',
    imageKey: 'dream_younger_self_impasto',
    audioCue: 'kettle_hum',
  },
  {
    id: 'flash_clinic_chime',
    title: 'INTAKE PARTITION · HOUR ZERO',
    sensoryTag: 'PAPER CUP · FLUORESCENT HUM',
    whisper: 'A polite chime behind frosted glass. Someone sets a paper cup of cold coffee on the counter.',
    accentColor: '#c8d6cc',
    imageKey: 'dream_upload_witness_impasto',
    audioCue: 'clinic_chime',
  },
  {
    id: 'flash_radiator_tick',
    title: 'CAST-IRON VALVE · DUSK',
    sensoryTag: 'DRY HEAT · FOLDED QUILT',
    whisper: 'Three slow metallic clicks from the bedroom radiator as streetlamps come on outside.',
    accentColor: '#b9ad84',
    imageKey: 'dream_parent_beat2_a',
    audioCue: 'radiator_tick',
  },
  {
    id: 'flash_train_glass',
    title: 'PASSING TRAM · WET BRICK',
    sensoryTag: 'AMBER GLARE · PUNCHED TICKET',
    whisper: 'Amber headlamps smear across wet window glass and leave an empty street behind.',
    accentColor: '#8fb4cc',
    imageKey: 'dream_afternoon_stranger_beat2',
    audioCue: 'train_glass',
  },
  {
    id: 'flash_archive_static',
    title: 'SODIUM WORKTABLE · 03:00',
    sensoryTag: 'BRASS CALIPERS · PAPER MARGIN',
    whisper: 'Brass legs open across a chart margin, pausing where the ink turns pale.',
    accentColor: '#c99e7a',
    imageKey: 'dream_rival_impasto',
    audioCue: 'archive_static',
  },
];

export function createDefaultDecisions(): DreamCastingDecisions {
  return {
    worldRatings: {},
    worldNotes: {},
    ritualRatings: {},
    ritualNotes: {},
    roomTransitionRatings: {},
    roomTransitionNotes: {},
    tuning: { ...DEFAULT_VISUAL_TUNING },
    lockedAxes: {},
    directorGeneralNotes: '',
    updatedAt: new Date().toISOString(),
  };
}

export function loadDreamDecisions(): DreamCastingDecisions {
  const base = createDefaultDecisions();
  try {
    const raw = localStorage.getItem(DREAM_STUDIO_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<DreamCastingDecisions>;
    const parsedTuning = parsed.tuning ?? ({} as Partial<DreamVisualTuning>);
    const blurSoftness =
      typeof parsedTuning.blurSoftness === 'number' && Number.isFinite(parsedTuning.blurSoftness)
        ? Math.max(0.5, Math.min(1.6, parsedTuning.blurSoftness))
        : DEFAULT_VISUAL_TUNING.blurSoftness;
    return {
      worldRatings: { ...(parsed.worldRatings ?? {}) },
      worldNotes: { ...(parsed.worldNotes ?? {}) },
      ritualRatings: { ...(parsed.ritualRatings ?? {}) },
      ritualNotes: { ...(parsed.ritualNotes ?? {}) },
      roomTransitionRatings: { ...(parsed.roomTransitionRatings ?? {}) },
      roomTransitionNotes: { ...(parsed.roomTransitionNotes ?? {}) },
      tuning: {
        cloudPalette: parsedTuning.cloudPalette ?? DEFAULT_VISUAL_TUNING.cloudPalette,
        flashStyle: parsedTuning.flashStyle ?? DEFAULT_VISUAL_TUNING.flashStyle,
        overseerStyle: parsedTuning.overseerStyle ?? DEFAULT_VISUAL_TUNING.overseerStyle,
        roomCadence: parsedTuning.roomCadence ?? DEFAULT_VISUAL_TUNING.roomCadence,
        blurSoftness,
      },
      lockedAxes: { ...(parsed.lockedAxes ?? {}) },
      directorGeneralNotes: typeof parsed.directorGeneralNotes === 'string' ? parsed.directorGeneralNotes : '',
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : base.updatedAt,
    };
  } catch {
    return base;
  }
}

export function saveDreamDecisions(decisions: DreamCastingDecisions): void {
  try {
    const payload: DreamCastingDecisions = {
      ...decisions,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(DREAM_STUDIO_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

const CHARACTER_ASSET_URLS = import.meta.glob('../../../assets/characters/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const ASTRO_ASSET_URLS = import.meta.glob('../../../assets/astro/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const PRIORITY_ASSET_KEYS = new Set<string>([
  'dream_spouse_impasto',
  'dream_spouse_mug',
  'dream_spouse_window',
  'dream_parent_impasto',
  'dream_parent_glasses',
  'dream_parent_beat2_a',
  'dream_afternoon_stranger_impasto',
  'dream_afternoon_stranger_ticket',
  'dream_afternoon_stranger_beat2',
  'dream_waiting_room_impasto',
  'dream_waiting_room_coin',
  'dream_rival_impasto',
  'dream_younger_self_impasto',
  'dream_skeptic_impasto',
  'dream_technician_impasto',
  'dream_upload_witness_impasto',
  'jwst_smacs0723',
  'jwst_carina_nebula',
  'hubble_udf',
  'jwst_pillars_of_creation',
]);

function extractAssetKey(globPath: string): string {
  const filename = globPath.split('/').pop() ?? globPath;
  return filename.replace(/\.webp$/i, '');
}

export function createDreamAssetBank(onUpdate?: () => void): DreamAssetBank {
  const bank: DreamAssetBank = {
    images: {},
    ready: false,
  };

  const allEntries: Array<[string, string]> = [
    ...Object.entries(CHARACTER_ASSET_URLS).map(([p, u]): [string, string] => [extractAssetKey(p), u]),
    ...Object.entries(ASTRO_ASSET_URLS).map(([p, u]): [string, string] => [extractAssetKey(p), u]),
  ];

  const priorityEntries = allEntries.filter(([key]) => PRIORITY_ASSET_KEYS.has(key));
  const secondaryEntries = allEntries.filter(([key]) => !PRIORITY_ASSET_KEYS.has(key));

  let priorityRemaining = priorityEntries.length;

  const markPriorityDone = () => {
    priorityRemaining -= 1;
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
    img.onload = markPriorityDone;
    img.onerror = markPriorityDone;
    img.src = url;
  }

  return bank;
}

export function getWorldSpec(id: DreamWorldId): DreamWorldSpec {
  return DREAM_WORLDS.find((w) => w.id === id) ?? DREAM_WORLDS[0];
}

export function getRitualSpec(id: RitualTransitionId): RitualTransitionSpec {
  return RITUAL_TRANSITIONS.find((r) => r.id === id) ?? RITUAL_TRANSITIONS[0];
}

export function getRoomTransitionSpec(id: RoomTransitionId): RoomTransitionSpec {
  return ROOM_TRANSITIONS.find((d) => d.id === id) ?? ROOM_TRANSITIONS[0];
}

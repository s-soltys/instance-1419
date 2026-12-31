import type { GameState } from '../../engine/StateStore';
import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';
import { OVERSEER_PHASES } from '../visual/catalog';
import { STUDIO_TRANSITIONS, type StudioTransitionId } from '../visual/StudioTransitionLab';
import type { CosmicSpectralMode } from '../visual/models/cosmicModels';
import type { DreamBiomeId } from '../visual/models/dreamWalkModels';
import type { CosmicSubjectKind } from '../visual/renderers/CosmicStageRenderer';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';
import type { OverseerPhaseId } from '../visual/types';
import { characters } from '../../content';
import { MINIGAME_VIEW_CATALOG } from '../minigames/views/minigameViewCatalog';

export type LiveSectionId =
  | 'opening'
  | 'intake'
  | 'title'
  | 'overseer_handoff'
  | 'overseer_briefing'
  | 'overseer_audit'
  | 'sky_optics'
  | 'sibling_comms'
  | 'minigame'
  | 'dream_hub'
  | 'dream_dialogue'
  | 'hibernation'
  | 'ending';

export interface LiveSectionContext {
  id: LiveSectionId;
  key: string;
  label: string;
  activeMinigameId: string | null;
  briefingPhase?: WakeupAnimPhase;
  warmthPct: number;
}

export const COSMIC_SUBJECT_OPTIONS: ReadonlyArray<{ id: 'original' | CosmicSubjectKind; label: string }> = [
  { id: 'original', label: 'Original Game (No 3D Overlay)' },
  { id: 'first_signal', label: 'Silver Disk Black Hole' },
  { id: 'glass_nebula_eye', label: 'Zeiss Optical Nebula Eye' },
  { id: 'acoustic_monolith', label: 'Alpine Acoustic Monolith' },
  { id: 'gargantua_tidal', label: 'Relativistic Dual-Arch Horizon' },
];

export const SPECTRAL_OPTIONS: ReadonlyArray<{ id: CosmicSpectralMode; label: string }> = [
  { id: 'default', label: 'Silver & Gold (Default)' },
  { id: 'infrared', label: 'JWST Deep Infrared' },
  { id: 'cherenkov', label: 'Cherenkov Ice Blue' },
  { id: 'solarized', label: 'Solarized Corona' },
  { id: 'ultraviolet_x', label: 'Chandra X-Ray Quasar' },
  { id: 'crimson_horizon', label: 'Crimson Eclipse' },
];

export const DREAM_BIOME_OPTIONS: ReadonlyArray<{ id: 'original_2d' | DreamBiomeId; label: string }> = [
  { id: 'original_2d', label: 'Original 2D Dream Cloud' },
  { id: 'brutalist_desert_cathedral', label: '3D · Wind-Organ Basalt Cathedral' },
  { id: 'trisol_syzygy_plain', label: '3D · Three-Sun Syzygy Plain' },
  { id: 'two_d_foil_horizon', label: '3D · 2D-Foil Horizon' },
  { id: 'sophon_sky_lattice', label: '3D · Sky-Circuit Lattice' },
  { id: 'acoustic_monolith_fog', label: '3D · Alpine Acoustic Monolith Fog' },
  { id: 'gargantua_tidal_pier', label: '3D · Relativistic Tidal Pier' },
  { id: 'bismuth_eclipse_sanctum', label: '3D · Iridescent Bismuth Sanctum' },
  { id: 'prismatic_shimmer_glade', label: '3D · Prismatic Shimmer Glade' },
  { id: 'astral_glass', label: '3D · Astral Glass Observatory' },
  { id: 'drowned_cathedral', label: '3D · Drowned Cathedral' },
  { id: 'solaris_mirror_atoll', label: '3D · Solaris Torii Atoll' },
  { id: 'mycelium_star_forest', label: '3D · Bioluminescent Mycelium Forest' },
  { id: 'sunken_aqueduct_escher', label: '3D · Escher Sky Aqueducts' },
  { id: 'floating_cloud_temple', label: '3D · Floating Cloud-Step Temple' },
  { id: 'coral_glass_reef', label: '3D · Coral-Glass Biolum Reef' },
  { id: 'amber_sakura_observatory', label: '3D · Amber Sakura Observatory' },
  { id: 'last_meridian', label: '3D · Last Meridian' },
];

export const SECTION_OVERLAY_OPTIONS: Record<
  'overseer_briefing' | 'sky_optics' | 'sibling_comms' | 'dream_dialogue' | 'hibernation',
  ReadonlyArray<{ id: OverlayEffectKind; label: string }>
> = {
  overseer_briefing: [
    { id: 'none', label: 'Original (No Extra Overlay)' },
    { id: 'overseer_zeiss_glass', label: 'Zeiss Glass Calipers' },
    { id: 'overseer_orrery_rings', label: 'Ephemeris Orrery Rings' },
  ],
  sky_optics: [
    { id: 'none', label: 'Original Sky Reticle' },
    { id: 'sky_zeiss', label: 'Zeiss Minimal Ring' },
  ],
  sibling_comms: [
    { id: 'none', label: 'Original (No Extra Overlay)' },
    { id: 'sibling_quantum_ribbon', label: '14-Min Quantum Ribbon' },
    { id: 'sibling_light_cone', label: 'Minkowski Light-Cone Wavefronts' },
    { id: 'sibling_gravitational_echo', label: 'Gravitational Echo Rings' },
  ],
  dream_dialogue: [
    { id: 'none', label: 'Original Wiped Portrait' },
    { id: 'dream_motes_whisper', label: 'Whisper Steam & Dust Motes' },
    { id: 'dream_motes_warm', label: 'Warm Candle Motes' },
    { id: 'dream_motes_halo', label: 'Living Watercolor Aura' },
  ],
  hibernation: [
    { id: 'none', label: 'Original Cryo Screen' },
    { id: 'instrument_quantum_interferometer', label: 'Michelson Cryo-Interferometer' },
  ],
};

export const OVERSEER_PHASE_OPTIONS: ReadonlyArray<{ id: 'original' | OverseerPhaseId; label: string }> = [
  { id: 'original', label: 'Original 2D Schematic' },
  ...OVERSEER_PHASES.map((phase) => ({ id: phase.id, label: phase.label })),
];

export const CRYO_TRANSITION_OPTIONS: ReadonlyArray<{ id: 'original' | StudioTransitionId; label: string }> = [
  { id: 'original', label: 'Original (No Extra Transition)' },
  ...STUDIO_TRANSITIONS.map((tr) => ({ id: tr.id, label: tr.label })),
];

export const BRIEFING_PHASE_LIST: ReadonlyArray<{ id: WakeupAnimPhase; shortLabel: string }> = [
  { id: 'anim_transfer', shortLabel: '01 Transfer' },
  { id: 'anim_epochs', shortLabel: '02 Deep Time' },
  { id: 'anim_shell', shortLabel: '03 Survey Net' },
  { id: 'anim_blind_clock', shortLabel: '04 Boundary' },
  { id: 'anim_aperture', shortLabel: '05 Aperture' },
];

const PERSONA_LABELS: Readonly<Record<string, string>> = {
  phantom_spouse: 'Former Partner',
  phantom_younger_self: 'Younger Self',
  phantom_parent: 'Elder Parent',
  phantom_upload_witness: 'Intake Assistant',
  phantom_afternoon_stranger: 'Afternoon Stranger',
  phantom_rival: 'Academic Rival',
  phantom_skeptic: 'Old Skeptic',
  phantom_technician: 'Lab Technician',
  phantom_waiting_room: 'Clinic Acquaintance',
};

const BRIEFING_PHASES: Readonly<Record<string, string>> = {
  anim_transfer: 'Archive Transfer',
  anim_epochs: 'Deep Time',
  anim_shell: 'Survey Baseline',
  anim_blind_clock: 'Caretaker Boundary',
  anim_aperture: 'Opening the Aperture',
};

const COMMS_KNOT_LABELS: Readonly<Record<string, string>> = {
  intro_sibling_first_call: 'Sibling · First Call',
  intro_sibling_second_call: 'Sibling · Second Call',
  sibling_comms_hub: 'Sibling Comms Hub',
  shift2_wake: 'Sibling · S2 Waking Call',
};

const ENDING_LABELS: Readonly<Record<string, string>> = {
  ending_sweet_spot: 'Ending · Warm Sweet Spot',
  ending_cold_complete: 'Ending · Cold Complete',
  ending_whole_incomplete: 'Ending · Whole Incomplete',
};

/** Use the same scene markers the live game uses to display its layers. */
export function detectLiveSection(appRoot: HTMLElement, state: GameState): LiveSectionContext {
  const warmthPct = Math.round(state.humanity);
  const scene = (id: LiveSectionId, label: string, instance?: string | null): LiveSectionContext => ({
    id,
    key: instance ? `${id}_${instance}` : id,
    label,
    activeMinigameId: id === 'minigame' ? instance ?? null : null,
    warmthPct,
  });
  const visible = (selector: string) => {
    const el = appRoot.querySelector<HTMLElement>(selector);
    return el && !el.hidden && !el.closest('.hidden') ? el : null;
  };

  if (visible('.hibernation-interlude')) return scene('hibernation', 'Cryo Sleep');
  if (visible('#signal-composer-overlay')) return scene('ending', 'Signal Composer', 'signal_composer');
  if (visible('#endgame-cinema-overlay')) {
    const endingId = state.endingId ?? 'ending_sweet_spot';
    const label = endingId === 'ending_cold_complete' ? 'Cinema · Cold Complete' : 'Cinema · Warm Sweet Spot';
    return scene('ending', label, `cinema_${endingId}`);
  }
  if (state.mode === 'ending' || visible('#ending-overlay')) {
    const endingId = state.endingId ?? null;
    const label = (endingId && ENDING_LABELS[endingId]) || 'Ending';
    return scene('ending', label, endingId);
  }

  if (state.mode === 'boot') {
    switch (appRoot.querySelector<HTMLElement>('#boot-screen')?.dataset.bootVisual) {
      case 'title': return scene('title', 'Title Screen');
      case 'prologue_assistant': return scene('intake', 'Intake Assistant');
      case 'prologue_handoff': return scene('overseer_handoff', 'Transfer Standby');
      case 'prologue_wakeup': {
        const phase = (appRoot.querySelector<HTMLElement>('[data-wakeup-phase]')?.dataset.wakeupPhase ?? 'anim_transfer') as WakeupAnimPhase;
        const label = BRIEFING_PHASES[phase];
        return { ...scene('overseer_briefing', label ? 'Overseer · ' + label : 'Overseer Briefing', label ? phase : null), briefingPhase: phase };
      }
      default: return scene('opening', 'Opening');
    }
  }

  if (visible('#overseer-panel')) return scene('overseer_audit', 'Overseer Audit');
  if (state.mode === 'waking_3d') {
    const instrument = visible('#minigame-overlay');
    if (instrument) {
      const id = instrument.dataset.minigameId;
      const title = instrument.querySelector('#mg-instrument-title')?.textContent?.trim()
        || MINIGAME_VIEW_CATALOG.find((entry) => entry.id === id)?.title;
      return scene('minigame', title || 'Instrument', id);
    }
    if (visible('#future-panel')) return scene('sibling_comms', 'Future Humanity Echo', 'future_echo');
    const commsPanel = visible('#comms-panel');
    if (commsPanel) {
      const knot = commsPanel.dataset.ltCommsKnot;
      if (knot) return scene('sibling_comms', COMMS_KNOT_LABELS[knot] ?? 'Sibling Comms', knot);
      return scene('sibling_comms', 'Sibling Comms');
    }
    return scene('sky_optics', 'Sky Optics');
  }

  if (appRoot.querySelector('#dream-layer')?.getAttribute('data-dream-submode') === 'cloud') {
    return scene('dream_hub', 'Dream Rooms');
  }
  const persona = state.activeDreamPersonaId;
  const name = persona ? PERSONA_LABELS[persona] ?? characters[persona]?.displayName : null;
  return scene('dream_dialogue', name ? `Dream Portrait · ${name}` : 'Dream Portrait', persona);
}

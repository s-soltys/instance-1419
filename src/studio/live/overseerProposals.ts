import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';

export type OverseerProposalId =
  | 'original'
  // Phase 2: Deep Time (smooth zero-click matrix + optional slow radial breath)
  | 'epochs_matrix_breath'
  // Phase 3: Survey Baseline (slowly rotating outer-rim constellation reveal)
  | 'shell_rim_constellation'
  | 'shell_rim_steady_orbit'
  // Phase 4: Caretaker Boundary (3 Optical Baffle Bulkhead iterations)
  | 'boundary_baffle_wall'
  | 'boundary_baffle_vault'
  | 'boundary_baffle_hemisphere'
  // Phase 5: Opening the Aperture (3 Electronic Sweep + center zoom + radial blur iterations)
  | 'aperture_electronic_sweep'
  | 'aperture_sweep_magnifier'
  | 'aperture_sweep_luminous';

export interface OverseerProposalSpec {
  id: OverseerProposalId;
  label: string;
  hides2dCanvas: boolean;
  screenBlend: boolean;
  desc: string;
}

export const OVERSEER_PHASE_PROPOSALS: Readonly<Record<WakeupAnimPhase, ReadonlyArray<OverseerProposalSpec>>> = {
  anim_handoff_static: [
    {
      id: 'original',
      label: '0 · Original',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original transfer standby.',
    },
  ],
  anim_transfer: [
    {
      id: 'original',
      label: '0 · Applied · Tight Braided Harmonics',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Applied to game at 25% opacity and 2.0× speed. Add a note below if you want tweaks.',
    },
  ],
  anim_epochs: [
    {
      id: 'original',
      label: '0 · Applied · 1,417-Dot Matrix (Smooth)',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Applied to game with smooth deceleration, continuous dot cool-down, and zero-click settle.',
    },
    {
      id: 'epochs_matrix_breath',
      label: 'Proposal A · Smooth Matrix + Slow Radial Breath',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Same smooth zero-click 1,417-dot cascade plus a gentle outward shimmer wave after settling.',
    },
  ],
  anim_shell: [
    {
      id: 'original',
      label: '0 · Original 2D Schematic',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original 2D wireframe sphere with callout annotations.',
    },
    {
      id: 'shell_rim_constellation',
      label: 'Proposal A · Slow-Spinning Constellation Reveal',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Outer-rim constellation slowly rotating in 3D as other shell copies gradually awaken from 1419 outward.',
    },
    {
      id: 'shell_rim_steady_orbit',
      label: 'Proposal B · Orbiting Copies + Anchored 1419/1420',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Surrounding shell copies slowly orbit and gradually appear while 1419 & 1420 stay cleanly framed on the front rim.',
    },
  ],
  anim_blind_clock: [
    {
      id: 'original',
      label: '0 · Original',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original split Caretaker Boundary schematic.',
    },
    {
      id: 'boundary_baffle_wall',
      label: 'Proposal A · Machined Louvered Bulkhead',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Animated louver slats & brass-rimmed bulkhead extinguishing incoming starlight glints on the outside face.',
    },
    {
      id: 'boundary_baffle_vault',
      label: 'Proposal B · 3-Stage Optical Baffle Vault',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Three staggered stray-light baffle plates trapping outside rays before a calm inward brass core.',
    },
    {
      id: 'boundary_baffle_hemisphere',
      label: 'Proposal C · Concave Eclipse Bulkhead Shell',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Curved ribbed blackout hemisphere cupping the inward core while deflecting outside starlight.',
    },
  ],
  anim_aperture: [
    {
      id: 'original',
      label: '0 · Original 2D Shutter',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original 2D six-arc shutter dissolve over the starfield.',
    },
    {
      id: 'aperture_electronic_sweep',
      label: 'Proposal A · Electronic Sweep + Clear Zoom Lens',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Blurred darker outside, crisp lighter zoomed interior inside a rotating 48-tick electronic ring.',
    },
    {
      id: 'aperture_sweep_magnifier',
      label: 'Proposal B · Dual-Ring Optical Magnifier',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Stronger center zoom (1.26×), deeper outer blur, and twin counter-rotating diopter rings.',
    },
    {
      id: 'aperture_sweep_luminous',
      label: 'Proposal C · Feathered Iris + Luminous Lock',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Softer feathered radial blur edge with a luminous pearl-blue inner rim and segmented lock arcs.',
    },
  ],
};

export function proposalsForPhase(phase?: string): ReadonlyArray<OverseerProposalSpec> {
  if (!phase || !(phase in OVERSEER_PHASE_PROPOSALS)) {
    return OVERSEER_PHASE_PROPOSALS.anim_transfer;
  }
  return OVERSEER_PHASE_PROPOSALS[phase as WakeupAnimPhase];
}

export function findOverseerProposal(id: OverseerProposalId, phase?: string): OverseerProposalSpec {
  const list = proposalsForPhase(phase);
  const direct = list.find((item) => item.id === id);
  if (direct) return direct;
  for (const entries of Object.values(OVERSEER_PHASE_PROPOSALS)) {
    const match = entries.find((item) => item.id === id);
    if (match) return match;
  }
  return OVERSEER_PHASE_PROPOSALS.anim_transfer[0];
}

export function proposalHides2dCanvas(id: OverseerProposalId): boolean {
  return findOverseerProposal(id).hides2dCanvas;
}

export function proposalUsesScreenBlend(id: OverseerProposalId): boolean {
  return findOverseerProposal(id).screenBlend;
}

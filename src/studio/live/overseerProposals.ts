import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';

export type OverseerProposalId =
  | 'original'
  // Phase 1: Archive Transfer
  | 'transfer_sine_ribbon'
  | 'transfer_harmonic_echo'
  // Phase 2: Deep Time
  | 'epochs_matrix_dots'
  | 'epochs_radial_matrix'
  // Phase 3: Survey Baseline
  | 'shell_hybrid_net'
  | 'shell_rim_constellation'
  // Phase 4: Caretaker Boundary
  | 'boundary_baffle_wall'
  | 'boundary_oneway_prism'
  | 'boundary_eclipsed_cage'
  // Phase 5: Opening the Aperture (modern electronic + blur transition -> Title)
  | 'aperture_focus_pull'
  | 'aperture_electronic_sweep'
  | 'aperture_horizon_unfold';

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
      label: '0 · Original (Cleaned)',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Liked wave animation without NAMES COMPRESSED.',
    },
    {
      id: 'transfer_sine_ribbon',
      label: 'Proposal A · Tight Braided Harmonics',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Three smaller braided sine waves anchored from line start to the outer calibration circle.',
    },
    {
      id: 'transfer_harmonic_echo',
      label: 'Proposal B · Fine Harmonic Filament',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Two whisper-fine counter-oscillating filaments linking line start to the outer ring node.',
    },
  ],
  anim_epochs: [
    {
      id: 'original',
      label: '0 · Original',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original concentric tick ring.',
    },
    {
      id: 'epochs_matrix_dots',
      label: 'Proposal A · 1,417-Dot Matrix Cascade',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Accelerating 41,802-year counter with 1,417 popping dots filling an inner circular grid matrix.',
    },
    {
      id: 'epochs_radial_matrix',
      label: 'Proposal B · 1,417-Dot Ring Matrix',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Accelerating year counter with 1,417 dots rippling outward across tight chronological rings.',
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
      id: 'shell_hybrid_net',
      label: 'Proposal A · 3D Survey Net + Outer-Rim Probes',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Smaller Sol & α Centauri inside the 3D shell, with Probe 1419/1420 seated on outer-circle dots.',
    },
    {
      id: 'shell_rim_constellation',
      label: 'Proposal B · Outer-Rim Constellation Pulse',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Same outer-rim probes with a luminous perimeter ring and pulses rippling around outer dots.',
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
      label: 'Proposal A · 3D Optical Baffle Bulkhead',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Incoming starlight hits a solid 3D shuttered bulkhead, sealing off a quiet inward-only core.',
    },
    {
      id: 'boundary_oneway_prism',
      label: 'Proposal B · 3D One-Way Isolation Prism',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'A tilted 3D isolation lens deflects outside starlight away from the calm brass core inside.',
    },
    {
      id: 'boundary_eclipsed_cage',
      label: 'Proposal C · 3D Eclipsed Cage Vault',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Standalone 3D air-gapped hull cages ringed by severed starlight outside the barrier.',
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
      id: 'aperture_focus_pull',
      label: 'Proposal A · Focus Pull + 2D Calibration Arcs',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Soft defocus blur pulling into sharp stars with original 2D arcs and modern corner brackets.',
    },
    {
      id: 'aperture_electronic_sweep',
      label: 'Proposal B · Electronic Sweep + Signal Lock',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Frosted blur clearing through an expanding clarity ring with fine electronic gain ticks.',
    },
    {
      id: 'aperture_horizon_unfold',
      label: 'Proposal C · Breath Blur + Horizon Unfold',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Gentle optical blur lift paired with 2D arcs expanding along a sleek leveling hairline.',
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

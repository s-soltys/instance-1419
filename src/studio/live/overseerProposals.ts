import type { WakeupAnimPhase } from '../../ui/views/WakeupBriefingCanvas';

export type OverseerProposalId =
  | 'original'
  // Phase 1: Archive Transfer
  | 'transfer_sine_ribbon'
  | 'transfer_wave_field'
  // Phase 2: Deep Time
  | 'epochs_strata_glow'
  | 'epochs_3d_astrolabe'
  // Phase 3: Survey Baseline
  | 'shell_hybrid_net'
  | 'shell_expanded_net'
  // Phase 4: Caretaker Boundary
  | 'boundary_3d_hull'
  | 'boundary_3d_chrono'
  | 'boundary_3d_acoustic'
  // Phase 5: Opening the Aperture (Briefing -> Title transition)
  | 'aperture_calm_iris'
  | 'aperture_soft_veil';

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
      desc: 'Liked wave animation with NAMES COMPRESSED removed.',
    },
    {
      id: 'transfer_sine_ribbon',
      label: 'Proposal A · 3D Harmonic Sine Ribbon',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Three braided 3D sine-wave ribbons rotating gently around your transfer line.',
    },
    {
      id: 'transfer_wave_field',
      label: 'Proposal B · 3D Phase-Wave Lattice',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Seven receding 3D harmonic waves adding quiet depth behind the transfer line.',
    },
  ],
  anim_epochs: [
    {
      id: 'original',
      label: '0 · Original',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original 41,802-year deep-time dial.',
    },
    {
      id: 'epochs_strata_glow',
      label: 'Proposal A · Luminous Epoch Strata',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Soft glowing comet tail, expanding pulse echoes, and drifting time-strata rings.',
    },
    {
      id: 'epochs_3d_astrolabe',
      label: 'Proposal B · 3D Parallax Astrolabe',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Tilted counter-rotating 3D brass and glass rings framing the 41,802-year dial.',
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
      label: 'Proposal A · 3D Survey Net + Callouts',
      hides2dCanvas: true,
      screenBlend: false,
      desc: '3D geodesic survey net with smaller Sol & α Centauri and crisp callouts.',
    },
    {
      id: 'shell_expanded_net',
      label: 'Proposal B · Expanded Deep-Shell Net',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Deeper 3D shell with outer meridian rings, inner dust volume, and chord ticks.',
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
      id: 'boundary_3d_hull',
      label: 'Proposal A · 3D Air-Gapped Hull',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Translucent 3D air-gapped hull cages framing the split boundary.',
    },
    {
      id: 'boundary_3d_chrono',
      label: 'Proposal B · 3D Gyroscopic Clock',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Three tilted 3D vernier chronometer rings around the 24-month boundary.',
    },
    {
      id: 'boundary_3d_acoustic',
      label: 'Proposal C · 3D Acoustic Barrier Ring',
      hides2dCanvas: false,
      screenBlend: true,
      desc: 'Calibrated 3D acoustic ring separating silent hull space from live telemetry.',
    },
  ],
  anim_aperture: [
    {
      id: 'original',
      label: '0 · Original 2D Shutter',
      hides2dCanvas: false,
      screenBlend: false,
      desc: 'Original 2D six-arc shutter dissolve.',
    },
    {
      id: 'aperture_calm_iris',
      label: 'Proposal A · Quiet Zeiss Iris → Title',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Restrained 12-blade dark iris opening onto the starfield (zero black hole).',
    },
    {
      id: 'aperture_soft_veil',
      label: 'Proposal B · Soft Veil Iris → Title',
      hides2dCanvas: true,
      screenBlend: false,
      desc: 'Slower fading iris blades with a gentle optical veil dissolve to Title.',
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

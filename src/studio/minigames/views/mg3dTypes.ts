import type * as THREE from 'three';

export interface Minigame3DConceptParams {
  t: number;
  tune01: number;
  tuneB01: number;
  warmth01: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}

export interface Minigame3DConceptRig {
  readonly root: THREE.Group;
  readonly cameraPos: readonly [number, number, number];
  readonly cameraLookAt: readonly [number, number, number];
  readonly fov: number;
  readonly tuneLabel: string;
  readonly tuneBLabel: string;
  /** Updates animation & physics state; returns 0..1 alignment/lock resonance. */
  update(params: Minigame3DConceptParams): number;
  dispose(): void;
}

export type Minigame3DVariantSlot = 'b' | 'c';

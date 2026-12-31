import * as THREE from 'three';

export type Minigame3DBackdropId = 'dome';

export const MINIGAME_3D_BACKDROPS: ReadonlyArray<{ id: Minigame3DBackdropId; label: string }> = [
  { id: 'dome', label: '🏛️ Zeiss Brass Dome' },
];

/**
 * 3D ambient stage enclosure surrounding the 3D Minigame Concepts:
 * Zeiss Brass Observatory Dome ribs and horizon meridian ring.
 */
export class Minigame3DStageBackdrop {
  readonly root = new THREE.Group();
  private readonly domeGroup = new THREE.Group();
  private readonly domeMat: THREE.LineBasicMaterial;
  private mode: Minigame3DBackdropId = 'dome';
  private frozenTime = 0;

  constructor() {
    this.domeMat = new THREE.LineBasicMaterial({
      color: 0xd9a86c,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ribPts: number[] = [];
    const domeR = 11.5;
    for (let k = 0; k < 12; k++) {
      const az = (k / 12) * Math.PI * 2;
      for (let s = 0; s < 24; s++) {
        const el0 = -0.25 + (s / 24) * (Math.PI * 0.5 + 0.25);
        const el1 = -0.25 + ((s + 1) / 24) * (Math.PI * 0.5 + 0.25);
        ribPts.push(
          Math.cos(el0) * Math.cos(az) * domeR, Math.sin(el0) * domeR - 1.5, Math.cos(el0) * Math.sin(az) * domeR,
          Math.cos(el1) * Math.cos(az) * domeR, Math.sin(el1) * domeR - 1.5, Math.cos(el1) * Math.sin(az) * domeR
        );
      }
    }
    this.domeGroup.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3)),
        this.domeMat
      )
    );
    const horizon = new THREE.Mesh(
      new THREE.RingGeometry(domeR * 0.98, domeR * 1.0, 96),
      new THREE.MeshBasicMaterial({
        color: 0xf4bd78,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    horizon.rotation.x = Math.PI * 0.5;
    horizon.position.y = -3.4;
    this.domeGroup.add(horizon);
    this.domeGroup.visible = true;
    this.root.add(this.domeGroup);
  }

  setMode(mode: Minigame3DBackdropId): void {
    this.mode = mode;
    this.domeGroup.visible = mode === 'dome';
  }

  getMode(): Minigame3DBackdropId {
    return this.mode;
  }

  update(t: number, warmth01: number, reducedMotion = false): void {
    const animT = reducedMotion ? this.frozenTime : (this.frozenTime = t);
    const warm = Math.max(0, Math.min(1, (warmth01 - 0.18) / 0.72));
    this.domeMat.color.setHex(warm > 0.38 ? 0xd9a86c : 0x72c8f5);
    if (this.domeGroup.visible) this.domeGroup.rotation.y = animT * 0.025;
  }

  dispose(): void {
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points) {
        o.geometry.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    this.root.clear();
  }
}

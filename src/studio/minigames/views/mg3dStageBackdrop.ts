import * as THREE from 'three';

export type Minigame3DBackdropId = 'space' | 'dome' | 'dream_sea' | 'holo_grid';

export const MINIGAME_3D_BACKDROPS: ReadonlyArray<{ id: Minigame3DBackdropId; label: string }> = [
  { id: 'space', label: '🌌 Deep Space' },
  { id: 'dome', label: '🏛️ Zeiss Brass Dome' },
  { id: 'dream_sea', label: '🌊 Mirror Dream Sea' },
  { id: 'holo_grid', label: '📐 Celestial RA/Dec Grid' },
];

/**
 * Selectable 3D ambient stage enclosure surrounding all 42 3D Minigame Concepts.
 * Switches smoothly between pure starfield, curved Zeiss observatory dome ribs,
 * shimmering obsidian-amber dream reflection sea, and glowing celestial RA/Dec sphere grid.
 */
export class Minigame3DStageBackdrop {
  readonly root = new THREE.Group();
  private readonly domeGroup = new THREE.Group();
  private readonly seaMesh: THREE.Mesh;
  private readonly gridGroup = new THREE.Group();
  private readonly seaUniforms = {
    uTime: { value: 0 },
    uWarmth: { value: 0.85 },
  };
  private readonly domeMat: THREE.LineBasicMaterial;
  private readonly gridMat: THREE.LineBasicMaterial;
  private mode: Minigame3DBackdropId = 'space';

  constructor() {
    // 1. Zeiss Brass Observatory Dome ribs + horizon meridian ring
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
    this.domeGroup.add(new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3)),
      this.domeMat
    ));
    const horizonGeo = new THREE.RingGeometry(domeR * 0.98, domeR * 1.0, 96);
    const horizonMat = new THREE.MeshBasicMaterial({
      color: 0xf4bd78,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const horizon = new THREE.Mesh(horizonGeo, horizonMat);
    horizon.rotation.x = Math.PI * 0.5;
    horizon.position.y = -3.4;
    this.domeGroup.add(horizon);
    this.domeGroup.visible = false;
    this.root.add(this.domeGroup);

    // 2. Mirror Dream Sea: undulating obsidian-gold caustic reflection plane below the instrument
    const seaGeo = new THREE.PlaneGeometry(34, 34, 1, 1);
    const seaMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: this.seaUniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 18.0;
          float r = length(p);
          float w1 = sin(p.x * 1.8 + uTime * 0.7 + sin(p.y * 1.4 - uTime * 0.5));
          float w2 = cos(p.y * 2.2 - uTime * 0.6 + cos(p.x * 1.6 + uTime * 0.4));
          float caustic = pow(max(0.0, 0.5 + 0.5 * (w1 * w2)), 5.0);
          float rings = exp(-abs(fract(r * 0.35 - uTime * 0.08) - 0.5) * 26.0) * 0.35;
          float fade = (1.0 - smoothstep(2.2, 8.8, r));
          vec3 warmCol = mix(vec3(0.45, 0.24, 0.72), vec3(1.0, 0.66, 0.28), smoothstep(0.15, 0.85, caustic));
          vec3 coldCol = mix(vec3(0.14, 0.34, 0.72), vec3(0.48, 0.90, 1.0), smoothstep(0.15, 0.85, caustic));
          vec3 col = mix(coldCol, warmCol, uWarmth);
          gl_FragColor = vec4(col, fade * (0.08 + caustic * 0.48 + rings));
        }
      `,
    });
    this.seaMesh = new THREE.Mesh(seaGeo, seaMat);
    this.seaMesh.rotation.x = -Math.PI * 0.5;
    this.seaMesh.position.y = -3.15;
    this.seaMesh.visible = false;
    this.root.add(this.seaMesh);

    // 3. Celestial RA/Dec Holographic Sphere Cage
    this.gridMat = new THREE.LineBasicMaterial({
      color: 0x6ecbff,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sphereEdges = new THREE.WireframeGeometry(new THREE.SphereGeometry(10.2, 24, 14));
    this.gridGroup.add(new THREE.LineSegments(sphereEdges, this.gridMat));
    this.gridGroup.visible = false;
    this.root.add(this.gridGroup);
  }

  setMode(mode: Minigame3DBackdropId): void {
    this.mode = mode;
    this.domeGroup.visible = mode === 'dome';
    this.seaMesh.visible = mode === 'dream_sea';
    this.gridGroup.visible = mode === 'holo_grid';
  }

  getMode(): Minigame3DBackdropId {
    return this.mode;
  }

  update(t: number, warmth01: number): void {
    const warm = Math.max(0, Math.min(1, (warmth01 - 0.18) / 0.72));
    this.seaUniforms.uTime.value = t;
    this.seaUniforms.uWarmth.value = warm;
    this.domeMat.color.setHex(warm > 0.38 ? 0xd9a86c : 0x72c8f5);
    this.gridMat.color.setHex(warm > 0.38 ? 0x6ecbff : 0x94e8ff);
    if (this.domeGroup.visible) this.domeGroup.rotation.y = t * 0.025;
    if (this.gridGroup.visible) {
      this.gridGroup.rotation.y = t * 0.03;
      this.gridGroup.rotation.x = Math.sin(t * 0.1) * 0.08;
    }
  }

  dispose(): void {
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Line) {
        o.geometry.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    this.root.clear();
  }
}

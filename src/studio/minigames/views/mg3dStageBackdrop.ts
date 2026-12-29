import * as THREE from 'three';

export type Minigame3DBackdropId =
  | 'space'
  | 'dome'
  | 'dream_sea'
  | 'holo_grid'
  | 'spacetime_well'
  | 'sakura_sanctuary';

export const MINIGAME_3D_BACKDROPS: ReadonlyArray<{ id: Minigame3DBackdropId; label: string }> = [
  { id: 'space', label: '🌌 Deep Space' },
  { id: 'dome', label: '🏛️ Zeiss Brass Dome' },
  { id: 'dream_sea', label: '🌊 Mirror Dream Sea' },
  { id: 'holo_grid', label: '📐 Celestial RA/Dec Grid' },
  { id: 'spacetime_well', label: '🕸️ Curved Spacetime Web' },
  { id: 'sakura_sanctuary', label: '🌸 Dream Sakura Mist' },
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
  private readonly wellMesh: THREE.Mesh;
  private readonly sakuraGroup = new THREE.Group();
  private readonly seaUniforms = {
    uTime: { value: 0 },
    uWarmth: { value: 0.85 },
  };
  private readonly domeMat: THREE.LineBasicMaterial;
  private readonly gridMat: THREE.LineBasicMaterial;
  private readonly sakuraMat: THREE.ShaderMaterial;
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

    // 4. Curved Spacetime Gravity-Well Lattice: warped relativistic mesh underneath the instrument
    const wellGeo = new THREE.PlaneGeometry(26, 26, 44, 44);
    const wellPos = wellGeo.attributes.position;
    for (let i = 0; i < wellPos.count; i++) {
      const x = wellPos.getX(i), y = wellPos.getY(i);
      const r = Math.hypot(x, y);
      wellPos.setZ(i, -4.4 / (1 + r * r * 0.14));
    }
    wellGeo.computeVertexNormals();
    this.wellMesh = new THREE.Mesh(wellGeo, new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: this.seaUniforms,
      vertexShader: `
        varying vec2 vPos;
        varying float vDepth;
        void main() {
          vPos = position.xy;
          vDepth = -position.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vPos;
        varying float vDepth;
        uniform float uTime;
        uniform float uWarmth;
        void main() {
          float r = length(vPos);
          float gx = exp(-abs(fract(vPos.x * 0.85) - 0.5) * 34.0);
          float gy = exp(-abs(fract(vPos.y * 0.85) - 0.5) * 34.0);
          float pulse = exp(-abs(fract(r * 0.24 - uTime * 0.18) - 0.5) * 26.0);
          float fade = 1.0 - smoothstep(4.5, 12.5, r);
          vec3 lineCol = mix(vec3(0.32, 0.78, 1.0), vec3(1.0, 0.72, 0.36), smoothstep(0.4, 3.4, vDepth) * uWarmth);
          float a = fade * ((gx + gy) * 0.28 + pulse * 0.42);
          gl_FragColor = vec4(lineCol, clamp(a, 0.0, 0.85));
        }
      `,
    }));
    this.wellMesh.rotation.x = -Math.PI * 0.5;
    this.wellMesh.position.y = -2.35;
    this.wellMesh.visible = false;
    this.root.add(this.wellMesh);

    // 5. Dream Sakura Mist: drifting rose-gold sakura petals (frost crystals at low warmth) + twilight aura
    const pCount = 360;
    const pPos = new Float32Array(pCount * 3);
    const pSeed = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      const ang = (i * 2.39996) % (Math.PI * 2);
      const rad = 2.6 + ((i * 37) % 100) / 100 * 8.4;
      pPos[i * 3] = Math.cos(ang) * rad;
      pPos[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 9.0;
      pPos[i * 3 + 2] = Math.sin(ang) * rad - 1.2;
      pSeed[i] = (i * 0.61803) % 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1));
    this.sakuraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: this.seaUniforms,
      vertexShader: `
        attribute float aSeed;
        uniform float uTime;
        varying float vSeed;
        void main() {
          vSeed = aSeed;
          vec3 p = position;
          p.y = mod(p.y - uTime * (0.28 + aSeed * 0.25) + 4.5, 9.0) - 4.5;
          p.x += sin(uTime * 0.6 + aSeed * 18.0) * 0.45;
          p.z += cos(uTime * 0.5 + aSeed * 14.0) * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp((28.0 + 36.0 * aSeed) / max(1.0, -mv.z), 2.5, 18.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying float vSeed;
        uniform float uWarmth;
        void main() {
          vec2 q = gl_PointCoord - 0.5;
          float d = length(vec2(q.x * 1.45, q.y));
          float petal = smoothstep(0.48, 0.14, d);
          vec3 warmCol = mix(vec3(1.0, 0.68, 0.78), vec3(1.0, 0.84, 0.52), vSeed);
          vec3 coldCol = mix(vec3(0.68, 0.88, 1.0), vec3(0.84, 0.96, 1.0), vSeed);
          gl_FragColor = vec4(mix(coldCol, warmCol, uWarmth), petal * 0.72);
        }
      `,
    });
    this.sakuraGroup.add(new THREE.Points(pGeo, this.sakuraMat));
    const mist = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.seaUniforms,
        vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `
          precision highp float; varying vec2 vUv; uniform float uWarmth;
          void main() {
            float r = length(vUv - 0.5);
            vec3 col = mix(vec3(0.14, 0.32, 0.64), vec3(0.48, 0.24, 0.56), uWarmth);
            gl_FragColor = vec4(col, (1.0 - smoothstep(0.12, 0.5, r)) * 0.22);
          }
        `,
      })
    );
    mist.position.z = -9.5;
    this.sakuraGroup.add(mist);
    this.sakuraGroup.visible = false;
    this.root.add(this.sakuraGroup);
  }

  setMode(mode: Minigame3DBackdropId): void {
    this.mode = mode;
    this.domeGroup.visible = mode === 'dome';
    this.seaMesh.visible = mode === 'dream_sea';
    this.gridGroup.visible = mode === 'holo_grid';
    this.wellMesh.visible = mode === 'spacetime_well';
    this.sakuraGroup.visible = mode === 'sakura_sanctuary';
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
    if (this.wellMesh.visible) this.wellMesh.rotation.z = t * 0.04;
    if (this.sakuraGroup.visible) this.sakuraGroup.rotation.y = t * 0.03;
    if (this.gridGroup.visible) {
      this.gridGroup.rotation.y = t * 0.03;
      this.gridGroup.rotation.x = Math.sin(t * 0.1) * 0.08;
    }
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

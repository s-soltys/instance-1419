import * as THREE from 'three';
import { buildExtraStageBackdrops, type ExtraStageBackdrops } from './mg3dStageBackdropExtra';

export type Minigame3DBackdropId =
  | 'space' | 'dome' | 'dream_sea' | 'holo_grid' | 'spacetime_well'
  | 'sakura_sanctuary' | 'dune_sand_basin' | 'dimensional_foil_grid'
  | 'robed_vigil_sanctum' | 'arrival_mist_monoliths'
  | 'chrono_jade_sanctum' | 'mirror_hall_infinity';

export const MINIGAME_3D_BACKDROPS: ReadonlyArray<{ id: Minigame3DBackdropId; label: string }> = [
  { id: 'space', label: '🌌 Deep Space' },
  { id: 'dome', label: '🏛️ Zeiss Brass Dome' },
  { id: 'dream_sea', label: '🌊 Mirror Dream Sea' },
  { id: 'holo_grid', label: '📐 Celestial RA/Dec Grid' },
  { id: 'spacetime_well', label: '🕸️ Curved Spacetime Web' },
  { id: 'sakura_sanctuary', label: '🌸 Dream Sakura Mist' },
  { id: 'dune_sand_basin', label: '🏜️ Dune Amber Basin' },
  { id: 'dimensional_foil_grid', label: '💠 Dimensional Foil Plane' },
  { id: 'robed_vigil_sanctum', label: '🕯️ Robed Vigil Sanctum' },
  { id: 'arrival_mist_monoliths', label: '🪨 Arrival Alpine Monoliths' },
  { id: 'chrono_jade_sanctum', label: '⏳ Chronos Jade Sanctum' },
  { id: 'mirror_hall_infinity', label: '🪞 Infinite Mirror-Hall' },
];

const UV_VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

/**
 * Selectable 3D ambient stage enclosure surrounding all 42 3D Minigame Concepts.
 * Switches smoothly between 12 atmospheric enclosures including Zeiss dome ribs,
 * dream sea caustics, Robed Vigil Sanctum, Arrival Monoliths, Chronos Jade & Infinite Mirror-Hall.
 */
export class Minigame3DStageBackdrop {
  readonly root = new THREE.Group();
  private readonly domeGroup = new THREE.Group(); private readonly seaMesh: THREE.Mesh;
  private readonly gridGroup = new THREE.Group(); private readonly wellMesh: THREE.Mesh;
  private readonly sakuraGroup = new THREE.Group(); private readonly duneGroup = new THREE.Group();
  private readonly foilGroup = new THREE.Group(); private readonly vigilGroup = new THREE.Group();
  private readonly monolithGroup = new THREE.Group(); private readonly extra: ExtraStageBackdrops;
  private readonly vigilRobes: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
  private readonly monolithSlabs: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
  private readonly inkRings: Array<{ mesh: THREE.Mesh; speed: number; baseTiltX: number; baseTiltY: number }> = [];
  private readonly seaUniforms = { uTime: { value: 0 }, uWarmth: { value: 0.85 } };
  private readonly domeMat: THREE.LineBasicMaterial; private readonly gridMat: THREE.LineBasicMaterial;
  private readonly sakuraMat: THREE.ShaderMaterial; private mode: Minigame3DBackdropId = 'space'; private frozenTime = 0;

  constructor() {
    // 1. Zeiss Brass Observatory Dome ribs + horizon meridian ring
    this.domeMat = new THREE.LineBasicMaterial({
      color: 0xd9a86c, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false,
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
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3)), this.domeMat
    ));
    const horizon = new THREE.Mesh(
      new THREE.RingGeometry(domeR * 0.98, domeR * 1.0, 96),
      new THREE.MeshBasicMaterial({
        color: 0xf4bd78, transparent: true, opacity: 0.22, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false,
      })
    );
    horizon.rotation.x = Math.PI * 0.5; horizon.position.y = -3.4;
    this.domeGroup.add(horizon); this.domeGroup.visible = false; this.root.add(this.domeGroup);

    // 2. Mirror Dream Sea: undulating obsidian-gold caustic reflection plane below the instrument
    this.seaMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 34, 1, 1),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.seaUniforms, vertexShader: UV_VERT,
        fragmentShader: `
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 18.0; float r = length(p);
            float w1 = sin(p.x * 1.8 + uTime * 0.7 + sin(p.y * 1.4 - uTime * 0.5));
            float w2 = cos(p.y * 2.2 - uTime * 0.6 + cos(p.x * 1.6 + uTime * 0.4));
            float caustic = pow(max(0.0, 0.5 + 0.5 * (w1 * w2)), 5.0);
            float rings = exp(-abs(fract(r * 0.35 - uTime * 0.08) - 0.5) * 26.0) * 0.35;
            float fade = (1.0 - smoothstep(2.2, 8.8, r));
            vec3 warmCol = mix(vec3(0.45, 0.24, 0.72), vec3(1.0, 0.66, 0.28), smoothstep(0.15, 0.85, caustic));
            vec3 coldCol = mix(vec3(0.14, 0.34, 0.72), vec3(0.48, 0.90, 1.0), smoothstep(0.15, 0.85, caustic));
            gl_FragColor = vec4(mix(coldCol, warmCol, uWarmth), fade * (0.08 + caustic * 0.48 + rings));
          }
        `,
      })
    );
    this.seaMesh.rotation.x = -Math.PI * 0.5; this.seaMesh.position.y = -3.15; this.seaMesh.visible = false;
    this.root.add(this.seaMesh);

    // 3. Celestial RA/Dec Holographic Sphere Cage
    this.gridMat = new THREE.LineBasicMaterial({
      color: 0x6ecbff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.gridGroup.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(10.2, 24, 14)), this.gridMat));
    this.gridGroup.visible = false; this.root.add(this.gridGroup);

    // 4. Curved Spacetime Gravity-Well Lattice
    const wellGeo = new THREE.PlaneGeometry(26, 26, 44, 44);
    const wellPos = wellGeo.attributes.position;
    for (let i = 0; i < wellPos.count; i++) {
      const x = wellPos.getX(i), y = wellPos.getY(i), r = Math.hypot(x, y);
      wellPos.setZ(i, -4.4 / (1 + r * r * 0.14));
    }
    wellGeo.computeVertexNormals();
    this.wellMesh = new THREE.Mesh(wellGeo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: this.seaUniforms,
      vertexShader: `varying vec2 vPos; varying float vDepth; void main(){ vPos = position.xy; vDepth = -position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        precision highp float; varying vec2 vPos; varying float vDepth; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vPos);
          float gx = exp(-abs(fract(vPos.x * 0.85) - 0.5) * 34.0);
          float gy = exp(-abs(fract(vPos.y * 0.85) - 0.5) * 34.0);
          float pulse = exp(-abs(fract(r * 0.24 - uTime * 0.18) - 0.5) * 26.0);
          float fade = 1.0 - smoothstep(4.5, 12.5, r);
          vec3 lineCol = mix(vec3(0.32, 0.78, 1.0), vec3(1.0, 0.72, 0.36), smoothstep(0.4, 3.4, vDepth) * uWarmth);
          gl_FragColor = vec4(lineCol, clamp(fade * ((gx + gy) * 0.28 + pulse * 0.42), 0.0, 0.85));
        }
      `,
    }));
    this.wellMesh.rotation.x = -Math.PI * 0.5; this.wellMesh.position.y = -2.35; this.wellMesh.visible = false;
    this.root.add(this.wellMesh);

    // 5. Dream Sakura Mist
    const pCount = 360, pPos = new Float32Array(pCount * 3), pSeed = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      const ang = (i * 2.39996) % (Math.PI * 2), rad = 2.6 + ((i * 37) % 100) / 100 * 8.4;
      pPos[i * 3] = Math.cos(ang) * rad; pPos[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 9.0;
      pPos[i * 3 + 2] = Math.sin(ang) * rad - 1.2; pSeed[i] = (i * 0.61803) % 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1));
    this.sakuraMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.seaUniforms,
      vertexShader: `
        attribute float aSeed; uniform float uTime; varying float vSeed;
        void main() {
          vSeed = aSeed; vec3 p = position;
          p.y = mod(p.y - uTime * (0.28 + aSeed * 0.25) + 4.5, 9.0) - 4.5;
          p.x += sin(uTime * 0.6 + aSeed * 18.0) * 0.45; p.z += cos(uTime * 0.5 + aSeed * 14.0) * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp((28.0 + 36.0 * aSeed) / max(1.0, -mv.z), 2.5, 18.0);
        }
      `,
      fragmentShader: `
        precision highp float; varying float vSeed; uniform float uWarmth;
        void main() {
          vec2 q = gl_PointCoord - 0.5; float petal = smoothstep(0.48, 0.14, length(vec2(q.x * 1.45, q.y)));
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
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.seaUniforms, vertexShader: UV_VERT,
        fragmentShader: `precision highp float; varying vec2 vUv; uniform float uWarmth;
          void main(){ float r = length(vUv - 0.5); vec3 col = mix(vec3(0.14, 0.32, 0.64), vec3(0.48, 0.24, 0.56), uWarmth);
          gl_FragColor = vec4(col, (1.0 - smoothstep(0.12, 0.5, r)) * 0.22); }`,
      })
    );
    mist.position.z = -9.5; this.sakuraGroup.add(mist); this.sakuraGroup.visible = false; this.root.add(this.sakuraGroup);

    // 6. Dune Amber Basin
    const duneGeo = new THREE.PlaneGeometry(34, 34, 36, 36);
    const dunePos = duneGeo.attributes.position;
    for (let i = 0; i < dunePos.count; i++) {
      const dx = dunePos.getX(i), dy = dunePos.getY(i);
      dunePos.setZ(i, 0.55 * Math.sin(dx * 0.42 + dy * 0.28) + 0.24 * Math.cos(dy * 0.72));
    }
    duneGeo.computeVertexNormals();
    const duneFloor = new THREE.Mesh(duneGeo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.seaUniforms,
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        precision highp float; varying vec2 vP; uniform float uTime; uniform float uWarmth;
        void main() {
          float r = length(vP);
          float rip = 0.5 + 0.5 * sin(vP.x * 2.8 + vP.y * 1.4 - uTime * 0.45 + sin(vP.y * 0.7) * 1.6);
          float crest = pow(rip, 4.5); float fade = 1.0 - smoothstep(3.0, 15.5, r);
          gl_FragColor = vec4(mix(vec3(0.32, 0.62, 0.96), vec3(1.0, 0.60, 0.22), uWarmth), fade * (0.06 + crest * 0.42));
        }
      `,
    }));
    duneFloor.rotation.x = -Math.PI * 0.5; duneFloor.position.y = -3.1; this.duneGroup.add(duneFloor);
    const spiceGeo = new THREE.BufferGeometry(), sPos = new Float32Array(280 * 3);
    for (let i = 0; i < 280; i++) {
      const a = (i * 2.39996) % (Math.PI * 2), rad = 2.5 + ((i * 41) % 100) / 100 * 9.5;
      sPos[i * 3] = Math.cos(a) * rad; sPos[i * 3 + 1] = (((i * 29) % 100) / 100 - 0.45) * 6.5; sPos[i * 3 + 2] = Math.sin(a) * rad - 1.0;
    }
    spiceGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    this.duneGroup.add(new THREE.Points(spiceGeo, new THREE.PointsMaterial({
      color: 0xf4b96e, size: 0.14, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false,
    })));
    this.duneGroup.visible = false; this.root.add(this.duneGroup);

    // 7. Dimensional Foil Plane
    const foilPlane = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: this.seaUniforms, vertexShader: UV_VERT,
      fragmentShader: `
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0; float r = length(p);
          float rings = exp(-abs(fract(r * 7.0 - uTime * 0.08) - 0.5) * 34.0);
          float diag = exp(-abs(fract((p.x + p.y) * 9.0) - 0.5) * 38.0) * 0.4;
          vec3 irid = 0.55 + 0.45 * cos(6.283 * (r * 1.4 - uTime * 0.06 + vec3(0.0, 0.33, 0.67)));
          vec3 col = mix(vec3(0.32, 0.82, 1.0), irid, 0.55 + 0.35 * uWarmth);
          float fade = (1.0 - smoothstep(0.28, 0.96, r)) * smoothstep(0.08, 0.22, r);
          gl_FragColor = vec4(col, fade * (rings * 0.46 + diag));
        }
      `,
    }));
    foilPlane.position.z = -7.8; this.foilGroup.add(foilPlane);
    const foilRing = new THREE.Mesh(
      new THREE.RingGeometry(4.6, 4.66, 96),
      new THREE.MeshBasicMaterial({ color: 0x74e0ff, transparent: true, opacity: 0.34, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    foilRing.position.z = -6.5; this.foilGroup.add(foilRing); this.foilGroup.visible = false; this.root.add(this.foilGroup);

    // 8. Robed Vigil Sanctum: 10 legless hooded silhouettes over reflective obsidian basin + eclipse crescent halo
    this.buildRobedVigilSanctum();

    // 9. Arrival Alpine Monoliths: 7 levitating matte-obsidian slabs + alpine mist planes + 3 calligraphic ink rings
    this.buildArrivalMistMonoliths();

    // 10-11. Chronos Jade Sanctum & Infinite Mirror-Hall
    this.extra = buildExtraStageBackdrops(this.root);
  }

  private buildRobedVigilSanctum(): void {
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.64, 0.0), new THREE.Vector2(0.54, 0.55), new THREE.Vector2(0.41, 1.35),
      new THREE.Vector2(0.34, 2.35), new THREE.Vector2(0.43, 3.15), new THREE.Vector2(0.39, 3.52),
      new THREE.Vector2(0.23, 3.74), new THREE.Vector2(0.32, 4.08), new THREE.Vector2(0.26, 4.38),
      new THREE.Vector2(0.11, 4.60), new THREE.Vector2(0.0, 4.70),
    ];
    const robeGeo = new THREE.LatheGeometry(profile, 22);
    const robeMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.seaUniforms,
      vertexShader: `
        varying vec3 vNorm; varying vec3 vView; varying float vH; varying vec3 vW;
        void main() {
          vH = clamp(position.y / 4.70, 0.0, 1.0);
          vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
          vec4 mv = viewMatrix * wp; vView = normalize(-mv.xyz);
          vNorm = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        precision highp float; varying vec3 vNorm; varying vec3 vView; varying float vH; varying vec3 vW;
        uniform float uTime; uniform float uWarmth;
        void main() {
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float fres = pow(1.0 - ndv, 2.55);
          float cowl = smoothstep(0.55, 0.96, vH);
          float mist = sin(vW.x * 1.9 + vW.z * 1.3 + uTime * 0.55) * 0.06;
          float hemFade = smoothstep(0.02, 0.36, vH + mist);
          float pulse = 0.86 + 0.14 * sin(uTime * 0.85 + vW.x * 0.5);
          vec3 core = mix(vec3(0.02, 0.03, 0.055), vec3(0.04, 0.025, 0.035), uWarmth);
          vec3 rim = mix(vec3(0.44, 0.84, 1.0), vec3(1.0, 0.75, 0.38), uWarmth);
          vec3 col = core + rim * (fres * (0.95 + cowl * 0.55) * pulse);
          gl_FragColor = vec4(col, hemFade * (0.86 + fres * 0.14));
        }
      `,
    });
    const ringR = 9.4;
    for (let i = 0; i < 10; i++) {
      const frac = i / 9, az = -Math.PI * (0.92 - frac * 0.84), x = Math.cos(az) * ringR, z = Math.sin(az) * ringR;
      const scale = 0.93 + 0.15 * Math.sin(frac * Math.PI), mesh = new THREE.Mesh(robeGeo, robeMat), baseY = -3.25;
      mesh.position.set(x, baseY, z); mesh.scale.set(scale * 0.92, scale, scale * 0.92); mesh.rotation.y = Math.atan2(-x, -z);
      this.vigilGroup.add(mesh); this.vigilRobes.push({ mesh, baseY, phase: i * 0.63 });
    }
    const basin = new THREE.Mesh(
      new THREE.CircleGeometry(13.8, 64),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, uniforms: this.seaUniforms, vertexShader: UV_VERT,
        fragmentShader: `
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0; float r = length(p);
            float ripple = exp(-abs(fract(r * 5.2 - uTime * 0.06) - 0.5) * 22.0);
            float spec = smoothstep(0.68, 0.18, abs(p.x)) * smoothstep(0.95, 0.05, r) * (0.45 + 0.55 * sin(p.y * 16.0 - uTime * 0.8));
            vec3 base = vec3(0.015, 0.02, 0.036);
            vec3 glow = mix(vec3(0.36, 0.78, 1.0), vec3(1.0, 0.72, 0.36), uWarmth);
            float edge = 1.0 - smoothstep(0.66, 0.99, r);
            gl_FragColor = vec4(base + glow * (ripple * 0.24 + max(0.0, spec) * 0.18), edge * 0.9);
          }
        `,
      })
    );
    basin.rotation.x = -Math.PI * 0.5; basin.position.y = -3.32;
    this.vigilGroup.add(basin);
    const eclipse = new THREE.Mesh(
      new THREE.PlaneGeometry(19, 19),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.seaUniforms, vertexShader: UV_VERT,
        fragmentShader: `
          precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float r1 = length(p), r2 = length(p - vec2(0.065, 0.055));
            float outerRing = exp(-abs(r1 - 0.54) * 28.0);
            float crescent = smoothstep(0.57, 0.48, r1) * smoothstep(0.45, 0.54, r2);
            float corona = exp(-abs(r1 - 0.54) * 7.5) * (0.28 + 0.08 * sin(atan(p.y, p.x) * 4.0 + uTime * 0.45));
            vec3 col = mix(vec3(0.44, 0.84, 1.0), vec3(1.0, 0.74, 0.38), uWarmth);
            gl_FragColor = vec4(col, clamp(outerRing * 0.52 + crescent * 0.72 + corona, 0.0, 0.85));
          }
        `,
      })
    );
    eclipse.position.set(0, 0.65, -10.8);
    this.vigilGroup.add(eclipse);
    this.vigilGroup.visible = false; this.root.add(this.vigilGroup);
  }

  private buildArrivalMistMonoliths(): void {
    const slabProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.54, 0.14), new THREE.Vector2(0.76, 0.65),
      new THREE.Vector2(0.84, 2.2), new THREE.Vector2(0.80, 4.6), new THREE.Vector2(0.70, 6.4),
      new THREE.Vector2(0.46, 7.25), new THREE.Vector2(0.18, 7.55), new THREE.Vector2(0.0, 7.64),
    ];
    const slabGeo = new THREE.LatheGeometry(slabProfile, 20);
    const slabMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true, uniforms: this.seaUniforms,
      vertexShader: `
        varying vec3 vN; varying vec3 vV; varying float vH;
        void main() {
          vH = clamp(position.y / 7.64, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vV = normalize(-mv.xyz); vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        precision highp float; varying vec3 vN; varying vec3 vV; varying float vH; uniform float uWarmth;
        void main() {
          vec3 n = normalize(vN), v = normalize(vV);
          float rim = pow(1.0 - max(0.0, dot(n, v)), 3.1);
          float diff = max(0.0, dot(n, normalize(vec3(0.45, 0.72, 0.52)))) * 0.16;
          vec3 obsidian = vec3(0.035, 0.042, 0.056) + diff * vec3(0.16, 0.19, 0.24);
          vec3 mistTint = mix(vec3(0.56, 0.74, 0.90), vec3(0.84, 0.76, 0.66), uWarmth);
          float baseFog = smoothstep(0.0, 0.28, vH);
          vec3 col = mix(mistTint * 0.34, obsidian + mistTint * rim * 0.38, baseFog);
          gl_FragColor = vec4(col, 0.95);
        }
      `,
    });
    const slabSpecs: ReadonlyArray<[number, number, number, number, number]> = [
      [-8.6, -2.5, -5.2, 1.02, 0.42], [-5.8, -2.2, -8.4, 1.18, 0.24], [-2.5, -1.9, -10.2, 1.28, 0.08],
      [0.3, -2.1, -11.0, 1.34, -0.04], [3.4, -1.8, -9.8, 1.20, -0.18], [6.4, -2.3, -7.8, 1.10, -0.32],
      [8.9, -2.6, -4.8, 0.96, -0.46],
    ];
    slabSpecs.forEach(([x, baseY, z, sc, rotY], i) => {
      const m = new THREE.Mesh(slabGeo, slabMat);
      m.position.set(x, baseY, z); m.scale.set(1.38 * sc, sc, 0.36 * sc); m.rotation.y = rotY;
      this.monolithGroup.add(m); this.monolithSlabs.push({ mesh: m, baseY, phase: i * 0.92 });
    });

    const cloudMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.seaUniforms, vertexShader: UV_VERT,
      fragmentShader: `
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 6.0; float r = length(vUv - 0.5);
          float c1 = 0.5 + 0.5 * sin(p.x * 1.4 + uTime * 0.16 + sin(p.y * 1.1 - uTime * 0.11));
          float c2 = 0.5 + 0.5 * cos(p.y * 1.8 - uTime * 0.13 + cos(p.x * 1.2 + uTime * 0.09));
          float wisp = smoothstep(0.24, 0.84, c1 * c2);
          float edge = 1.0 - smoothstep(0.16, 0.5, r);
          vec3 col = mix(vec3(0.46, 0.62, 0.80), vec3(0.76, 0.72, 0.66), uWarmth);
          gl_FragColor = vec4(col, wisp * edge * 0.32);
        }
      `,
    });
    [-3.35, -2.55, -1.75].forEach((y, idx) => {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), cloudMat);
      plane.rotation.x = -Math.PI * 0.5; plane.position.set((idx - 1) * 1.2, y, -3.5 - idx * 1.4);
      this.monolithGroup.add(plane);
    });

    const inkMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: this.seaUniforms, vertexShader: UV_VERT,
      fragmentShader: `
        precision highp float; varying vec2 vUv; uniform float uTime; uniform float uWarmth;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0; float r = length(p), a = atan(p.y, p.x);
          float stroke = 0.032 + 0.024 * sin(a * 3.0 + 0.5) + 0.015 * cos(a * 7.0 - 1.1) + 0.01 * sin(a * 11.0 + uTime * 0.2);
          float wisp = 0.026 * sin(a * 5.0 - uTime * 0.14) * cos(a * 9.0 + 0.7);
          float d = abs(r - (0.64 + wisp));
          float ink = exp(-d / max(0.012, stroke)) * smoothstep(0.95, 0.72, r);
          float tendril = exp(-abs(r - (0.71 + 0.04 * sin(a * 6.0))) * 26.0) * (0.45 + 0.55 * sin(a * 4.0));
          vec3 col = mix(vec3(0.58, 0.76, 0.92), vec3(0.88, 0.80, 0.68), uWarmth);
          gl_FragColor = vec4(col, clamp(ink * 0.44 + max(0.0, tendril) * 0.22, 0.0, 0.65));
        }
      `,
    });
    const ringSpecs: ReadonlyArray<[number, number, number, number, number]> = [
      [11.4, -5.6, 0.055, 0.14, -0.10], [13.4, -6.9, -0.042, -0.11, 0.16], [15.4, -8.2, 0.032, 0.08, 0.12],
    ];
    ringSpecs.forEach(([size, z, speed, tiltX, tiltY]) => {
      const ring = new THREE.Mesh(new THREE.PlaneGeometry(size, size), inkMat);
      ring.position.set(0, 0.35, z); ring.rotation.set(tiltX, tiltY, 0);
      this.monolithGroup.add(ring); this.inkRings.push({ mesh: ring, speed, baseTiltX: tiltX, baseTiltY: tiltY });
    });
    this.monolithGroup.visible = false; this.root.add(this.monolithGroup);
  }

  setMode(mode: Minigame3DBackdropId): void {
    this.mode = mode;
    this.domeGroup.visible = mode === 'dome'; this.seaMesh.visible = mode === 'dream_sea';
    this.gridGroup.visible = mode === 'holo_grid'; this.wellMesh.visible = mode === 'spacetime_well';
    this.sakuraGroup.visible = mode === 'sakura_sanctuary'; this.duneGroup.visible = mode === 'dune_sand_basin';
    this.foilGroup.visible = mode === 'dimensional_foil_grid'; this.vigilGroup.visible = mode === 'robed_vigil_sanctum';
    this.monolithGroup.visible = mode === 'arrival_mist_monoliths';
    this.extra.jadeGroup.visible = mode === 'chrono_jade_sanctum';
    this.extra.mirrorGroup.visible = mode === 'mirror_hall_infinity';
  }

  getMode(): Minigame3DBackdropId { return this.mode; }

  update(t: number, warmth01: number, reducedMotion = false): void {
    const animT = reducedMotion ? this.frozenTime : (this.frozenTime = t);
    const warm = Math.max(0, Math.min(1, (warmth01 - 0.18) / 0.72));
    this.seaUniforms.uTime.value = animT;
    this.seaUniforms.uWarmth.value = warm;
    this.domeMat.color.setHex(warm > 0.38 ? 0xd9a86c : 0x72c8f5);
    this.gridMat.color.setHex(warm > 0.38 ? 0x6ecbff : 0x94e8ff);
    if (this.domeGroup.visible) this.domeGroup.rotation.y = animT * 0.025;
    if (this.wellMesh.visible) this.wellMesh.rotation.z = animT * 0.04;
    if (this.sakuraGroup.visible) this.sakuraGroup.rotation.y = animT * 0.03;
    if (this.duneGroup.visible) this.duneGroup.rotation.y = animT * 0.018;
    if (this.foilGroup.visible) this.foilGroup.rotation.z = animT * 0.032;
    if (this.gridGroup.visible) {
      this.gridGroup.rotation.y = animT * 0.03;
      this.gridGroup.rotation.x = Math.sin(animT * 0.1) * 0.08;
    }
    if (this.vigilGroup.visible) {
      for (const r of this.vigilRobes) {
        r.mesh.position.y = r.baseY + Math.sin(animT * 0.55 + r.phase) * 0.08;
        r.mesh.rotation.z = Math.sin(animT * 0.35 + r.phase) * 0.014;
      }
    }
    if (this.monolithGroup.visible) {
      for (const s of this.monolithSlabs) {
        s.mesh.position.y = s.baseY + Math.sin(animT * 0.42 + s.phase) * 0.24;
      }
      for (const k of this.inkRings) {
        k.mesh.rotation.z = animT * k.speed;
        k.mesh.rotation.x = k.baseTiltX + Math.sin(animT * 0.22 + k.speed * 10) * 0.04;
        k.mesh.rotation.y = k.baseTiltY + Math.cos(animT * 0.18 + k.speed * 10) * 0.04;
      }
    }
    this.extra.update(animT, warmth01);
  }

  dispose(): void {
    this.extra.dispose();
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points) {
        o.geometry.dispose();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
    this.vigilRobes.length = 0; this.monolithSlabs.length = 0; this.inkRings.length = 0; this.root.clear();
  }
}

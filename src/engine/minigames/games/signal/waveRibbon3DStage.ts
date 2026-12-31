import * as THREE from 'three';

export interface WaveRibbon3DState {
  width: number;
  height: number;
  elapsedSec: number;
  travel: number;
  stage: number;
  match: number;
  locked: boolean;
  warmth01: number;
  wobble: number;
  userCycles: number;
  userPhi: number;
  userAmp: number;
  userHarm: number;
  targetCycles: number;
  targetPhi: number;
  targetAmp: number;
  targetHarm: number;
  harmOrder: number;
  harmPhaseOffset: number;
  envelopeDepth: number;
  pointerX: number;
  pointerY: number;
}

const TAU = Math.PI * 2;
const ADDITIVE = {
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  toneMapped: false,
} as const;

const COMMON_GLSL = `
  uniform float uT, uL, uC, uTravel, uStage, uHarmOrder, uHarmOffset, uEnvelope, uWobble;
  uniform vec4 uUser, uTarget;
  varying vec2 st;
  varying vec3 P, N, V;
  const float pi = 3.14159265;
  vec3 hue() { return mix(vec3(1.0, 0.54, 0.16), vec3(0.16, 0.68, 1.0), uC); }
  vec3 spectrum(float x) { return 0.54 + 0.46 * cos(6.2831853 * (vec3(0.0, 0.68, 0.34) + x)); }
  vec3 unit(vec3 p) { return p / max(0.00001, length(p)); }
  float sq(float x) { return x * x; }
  float lineGlow(float x, float k) { return exp(-abs(x) * k); }
  float evalWave(float x, vec4 p, float wobbleAmt) {
    float centered = (x - 0.5) * 2.0;
    float env = 1.0 - uEnvelope * centered * centered;
    float arg = x * 6.2831853 * p.x - uTravel + p.y;
    float amp = mix(0.28, 0.92, p.z) * env;
    float val = amp * sin(arg);
    if (uStage >= 2.5 && p.w > 0.001) {
      val += p.w * 0.45 * env * sin(arg * uHarmOrder + uHarmOffset);
    }
    if (wobbleAmt > 0.005) {
      val += wobbleAmt * (0.085 * sin(x * 26.0 + uT * 9.2) + 0.045 * cos(x * 41.0 - uT * 12.6));
    }
    return clamp(val, -1.25, 1.25);
  }
`;

function seededRng(seed = 1419): () => number {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function attach<T extends THREE.Object3D>(parent: THREE.Object3D, child: T, x = 0, y = 0, z = 0): T {
  parent.add(child);
  child.position.set(x, y, z);
  return child;
}

function vernierTicks(parent: THREE.Object3D, radius: number, count: number, size: number, z: number): THREE.LineSegments {
  const verts: number[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i * TAU) / count;
    const len = size * (i % 10 === 0 ? 1 : i % 5 === 0 ? 0.62 : 0.28);
    verts.push(radius * Math.cos(a), radius * Math.sin(a), z, (radius - len) * Math.cos(a), (radius - len) * Math.sin(a), z);
  }
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  const mat = new THREE.LineBasicMaterial({ ...ADDITIVE, color: 0xffcd87, opacity: 0.78 });
  return attach(parent, new THREE.LineSegments(geo, mat));
}

function segmentedRing(
  parent: THREE.Object3D,
  mat: THREE.Material,
  count: number,
  inner: number,
  outer: number,
  depth: number,
  gap: number,
): THREE.Mesh {
  const seg = (TAU / count - gap) * 0.92;
  const geo = new THREE.RingGeometry(inner, outer, 6, 1, 0, seg);
  const group = new THREE.Mesh(new THREE.TorusGeometry((inner + outer) * 0.5, Math.min(depth * 0.5, (outer - inner) * 0.45), 10, count * 6), mat);
  geo.dispose();
  return attach(parent, group);
}

/**
 * Pure-engine Three.js stage for WaveShaperGame (WAV-01) '3d_hybrid' mode.
 * Renders the Carina dust canyon, twin Zeiss glass dial ports, and 3-layer volumetric
 * standing-wave silk ribbon driven 1:1 by the real game parameters. Safe no-op without WebGL.
 */
export class WaveRibbon3DStage {
  private readonly host: HTMLDivElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 120);
  private readonly root = new THREE.Group();
  private readonly dialColors: THREE.Color[] = [];
  private readonly resources: Array<{ dispose(): void }> = [];
  private readonly uniforms = {
    uT: { value: 0 },
    uL: { value: 0 },
    uC: { value: 0 },
    uTravel: { value: 0 },
    uStage: { value: 1 },
    uHarmOrder: { value: 2 },
    uHarmOffset: { value: 0 },
    uEnvelope: { value: 0 },
    uWobble: { value: 0 },
    uUser: { value: new THREE.Vector4(2.2, 0, 0.64, 0) },
    uTarget: { value: new THREE.Vector4(2.8, 1.2, 0.64, 0) },
  };
  private ready = false;
  private disposed = false;
  private lastW = 0;
  private lastH = 0;
  private ptrX = 0;
  private ptrY = 0;

  constructor(container: HTMLElement) {
    this.host = document.createElement('div');
    this.host.className = 'minigame-3d-stage';
    Object.assign(this.host.style, {
      position: 'absolute',
      inset: '0',
      zIndex: '0',
      pointerEvents: 'none',
      overflow: 'hidden',
    });
    container.prepend(this.host);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setClearColor(0x04070f, 1);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.15;
      Object.assign(this.renderer.domElement.style, {
        width: '100%',
        height: '100%',
        display: 'block',
      });
      this.host.appendChild(this.renderer.domElement);
      this.buildScene();
      this.ready = true;
    } catch {
      this.renderer = null;
      this.ready = false;
    }
  }

  isReady(): boolean {
    return this.ready && !this.disposed;
  }

  private shader(fragment: string, vertex = '', opaque = false): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      ...(opaque ? { toneMapped: false } : ADDITIVE),
      side: THREE.DoubleSide,
      forceSinglePass: true,
      uniforms: this.uniforms,
      vertexShader: `${COMMON_GLSL}
        void main() {
          st = uv; P = position; N = normalMatrix * normal;
          float x = uv.x, y = uv.y, d = 2.0 * y - 1.0;
          ${vertex}
          vec4 mv = modelViewMatrix * vec4(P, 1.0);
          V = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `${COMMON_GLSL}
        float rule(float w) {
          float dx = max(0.0001, fwidth(w));
          return (1.0 - smoothstep(0.07, 1.0, abs(fract(w + 0.5) - 0.5) / dx)) * (1.0 - smoothstep(0.38, 0.85, dx));
        }
        void main() {
          vec3 h = hue(), n = unit(N), v = unit(V);
          float x = st.x, y = st.y, d = 2.0 * y - 1.0;
          float rim = 1.0 - min(1.0, abs(dot(n, v)));
          ${fragment}
        }`,
    });
    this.resources.push(mat);
    return mat;
  }

  private dust(parent: THREE.Object3D, count: number, point: (i: number) => number[], size: number, power: string, tint: string): void {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const p = point(i);
      data[i * 3] = p[0];
      data[i * 3 + 1] = p[1];
      data[i * 3 + 2] = p[2];
    }
    const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(data, 3));
    this.resources.push(geo);
    const mat = this.shader(
      `vec2 q = gl_PointCoord - 0.5; float r = length(q);
       float spike = (lineGlow(q.x, 95.0) + lineGlow(abs(q.y) - 0.577 * abs(q.x), 110.0)) * exp(-r * 9.0);
       gl_FragColor = vec4(${tint}, (${power}) * (1.0 - smoothstep(0.38, 0.5, r)) * (exp(-r * r * 760.0) + spike + 0.27 * exp(-r * 10.0)));`,
      `gl_PointSize = max(
        1.0,
        ${size.toFixed(2)} / max(0.01, -(modelViewMatrix * vec4(P, 1.0)).z)
      );`,
    );
    attach(parent, new THREE.Points(geo, mat));
  }

  private sheet(parent: THREE.Object3D, nx: number, ny: number, vertex: string, fragment: string): THREE.Mesh {
    const geo = new THREE.PlaneGeometry(1, 1, nx, ny);
    this.resources.push(geo);
    const mesh = attach(parent, new THREE.Mesh(geo, this.shader(fragment, vertex)));
    mesh.frustumCulled = false;
    return mesh;
  }

  private buildMetal(dark: boolean): THREE.ShaderMaterial {
    return this.shader(
      `vec3 r = reflect(-v, n);
       float bands = pow(abs(dot(unit(vec3(P.xy, 0.0)), vec3(0.85, 0.526, 0.0))), 9.0);
       float key = lineGlow(r.y - 0.54 + 0.31 * r.x, 8.0) + 0.77 * lineGlow(r.x + 0.79, 17.0);
       float grain = 0.92 + 0.08 * sin(521.0 * length(P.xy) + 17.0 * P.z);
       vec3 alloy = mix(vec3(0.94, 0.59, 0.26), vec3(0.62, 0.78, 0.97), uC);
       vec3 base = ${dark ? 'vec3(0.09, 0.13, 0.18)' : 'alloy'};
       gl_FragColor = vec4(grain * (base * (0.19 + 0.23 * (1.0 - rim) + 0.89 * bands + key) + 0.44 * key * key + 0.21 * rim * rim * alloy), 1.0);`,
      '',
      true,
    );
  }

  private buildDial(parent: THREE.Object3D, r: number, brass: THREE.Material, black: THREE.Material, glass: THREE.Material): THREE.Group {
    const hub = attach(parent, new THREE.Group());
    const ringGeo = (rad: number, tube: number) => {
      const g = new THREE.TorusGeometry(rad, tube, 10, 128);
      this.resources.push(g);
      return g;
    };
    segmentedRing(hub, black, 12, r, r + 0.18, 0.105, 0.03);
    attach(hub, new THREE.Mesh(ringGeo(r, 0.028), brass));
    attach(hub, new THREE.Mesh(ringGeo(r + 0.18, 0.019), brass));
    for (const z of [-0.068, 0.068]) {
      attach(hub, new THREE.Mesh(ringGeo(r + 0.02, 0.012), brass), 0, 0, z);
    }
    const ticks = vernierTicks(hub, r + 0.155, 120, 0.125, 0.072);
    this.resources.push(ticks.geometry, ticks.material as THREE.Material);
    this.dialColors.push((ticks.material as THREE.LineBasicMaterial).color);

    const studGeo = new THREE.SphereGeometry(0.024, 10, 8);
    this.resources.push(studGeo);
    for (let i = 0; i < 12; i++) {
      const angle = ((i + 0.5) * Math.PI) / 6;
      attach(hub, new THREE.Mesh(studGeo, brass), (r + 0.095) * Math.cos(angle), (r + 0.095) * Math.sin(angle), -0.06);
    }
    const glassGeo = new THREE.CircleGeometry(r - 0.01, 72);
    this.resources.push(glassGeo);
    attach(hub, new THREE.Mesh(glassGeo, glass));
    this.dust(hub, 1, () => [0, 0, 0], 1150, '0.78 + 0.55 * uL', 'mix(h, vec3(1.0), 0.35)');
    return hub;
  }

  private buildScene(): void {
    const rand = seededRng(1419);
    this.camera.position.set(0, 0.04, 12.15);
    this.camera.lookAt(0, 0, 0);
    this.scene.add(this.root);

    // Background field stars
    this.dust(this.root, 1400, () => [rand() * 26 - 13, rand() * 17 - 8.5, -4 - rand() * 6], 68, '0.48', 'h');

    const brass = this.buildMetal(false);
    const black = this.buildMetal(true);
    const glass = this.shader(
      `vec3 r = reflect(-v, n), q = refract(-v, faceforward(n, -v, n), 0.656);
       float shine = lineGlow(r.y + 0.35 * r.x - 0.47, 19.0) + 0.64 * lineGlow(r.x + 0.66, 26.0);
       float path = q.x + 0.3 * q.y + 0.22 * P.x + 0.12 * P.y;
       vec3 film = mix(mix(h, vec3(0.29, 0.64, 1.0), 0.54), spectrum(0.54 + path * 0.26), 0.28);
       gl_FragColor = vec4(film * (0.055 + 0.6 * rim * rim + 0.26 * lineGlow(path + 0.24, 18.0)) + 0.56 * shine, 1.0);`,
    );

    const bed = attach(this.root, new THREE.Group());
    bed.rotation.set(0.12, -0.11, -0.025);
    bed.scale.setScalar(0.94);

    // Twin Zeiss dial ports and Carina dust canyon walls framing the ribbon
    for (const s of [-1, 1]) {
      const port = this.buildDial(bed, 1.46, brass, black, glass);
      port.position.x = s * 4.18;
      port.rotation.y = -Math.PI * 0.5;
      this.dust(
        bed,
        2400,
        () => {
          const x = rand() * 10 - 5;
          const r = rand();
          return [x, s * (2.05 + 0.24 * Math.sin(3 * x + s) + 0.2 * Math.cos(5 * x) + r * r * 1.65), rand() * 1.6 - 1.9];
        },
        138,
        '0.28',
        `mix(
          h,
          vec3(0.39, 0.55, 1.0),
          smoothstep(2.0, 3.1, abs(P.y))
        )`,
      );
      this.sheet(
        bed,
        120,
        14,
        `float q = 10.0 * x - 5.0;
         P = vec3(q, ${s}.0 * (1.92 + 1.55 * y + 0.24 * sin(q * 3.0 + y) + 0.14 * sin(8.0 * q + 3.0 * y)), y - 1.75);`,
        `gl_FragColor = vec4(
          h,
          (0.2 + 0.06 * sin(P.x * 42.0 + y * 4.0)) * exp(-4.1 * y)
        );`,
      );
    }

    // 3-layer volumetric wave driven directly by WaveShaperGame's real target & player parameters
    for (const layer of [-1, 0, 1]) {
      const ghost = layer === -1;
      const paramExpr = ghost ? 'uTarget' : 'uUser';
      const wobExpr = ghost ? '0.0' : 'uWobble';
      const sectionExpr = layer === 1 ? 'vec2(0.73 * cos(f), 0.46 * sin(f))' : 'vec2(d, 0.0)';
      const frag = ghost
        ? `gl_FragColor = vec4(
            vec3(0.68, 0.89, 1.0),
            (1.0 - uL * 0.82) * (0.09 + 0.92 * step(0.42, fract(x * 52.0)) * lineGlow(d, 17.0))
          );`
        : layer === 0
          ? `float f = 1.72 * lineGlow(d, 38.0) + 0.42 * lineGlow(d, 3.0) + 0.3 * lineGlow(abs(d) - 0.72, 85.0);
             gl_FragColor = vec4(mix(h, vec3(0.55, 0.95, 0.8), uL * 0.52) + 0.32 * uL, f * (1.0 + 0.36 * sq(cos(16.0 * x - 2.0 * uT))));`
          : `float edge = 1.0 - abs(dot(unit(cross(dFdx(V), dFdy(V))), v));
             float thread = rule(16.0 * y + 1.4 * sin(17.0 * x + uT));
             vec3 silk = mix(mix(h, spectrum(0.6 + 0.32 * edge + 0.09 * sin(11.0 * x - uT)), 0.28 + 0.17 * edge), vec3(0.6, 0.98, 0.84), uL * 0.35);
             gl_FragColor = vec4(silk, 0.06 + 0.36 * sq(edge) + (0.12 + 0.24 * edge) * thread + 0.05 * sq(sin(29.0 * x - uT)));`;

      this.sheet(
        bed,
        280,
        28,
        `vec4 wp = ${paramExpr};
         float yv = evalWave(x, wp, ${wobExpr});
         float pin = smoothstep(0.0, 0.07, x) * smoothstep(1.0, 0.93, x);
         float arg = x * 6.2831853 * wp.x - uTravel + wp.y;
         float twist = 0.8 * cos(arg) + 0.2 * uT;
         float w = (0.12 + 0.44 * pin) * (0.72 + 0.42 * wp.z);
         float f = pi * d;
         vec2 section = ${sectionExpr};
         P = vec3(8.36 * (x - 0.5), yv * pin * 1.18, 0.42 * pin * cos(arg));
         P.yz += w * mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * section;`,
        frag,
      );
    }
  }

  render(s: WaveRibbon3DState): void {
    if (!this.isReady() || !this.renderer) return;
    if (s.width !== this.lastW || s.height !== this.lastH) {
      this.lastW = s.width;
      this.lastH = s.height;
      this.renderer.setSize(Math.max(1, s.width), Math.max(1, s.height), false);
      this.camera.aspect = Math.max(0.2, s.width / Math.max(1, s.height));
      this.camera.updateProjectionMatrix();
    }

    this.uniforms.uT.value = s.elapsedSec;
    this.uniforms.uL.value = s.locked ? Math.max(s.match, 0.94) : Math.pow(s.match, 1.5);
    this.uniforms.uC.value = THREE.MathUtils.smoothstep(0.9 - s.warmth01, 0, 0.68);
    this.uniforms.uTravel.value = s.travel;
    this.uniforms.uStage.value = s.stage;
    this.uniforms.uHarmOrder.value = s.harmOrder;
    this.uniforms.uHarmOffset.value = s.harmPhaseOffset;
    this.uniforms.uEnvelope.value = s.envelopeDepth;
    this.uniforms.uWobble.value = s.wobble;
    this.uniforms.uUser.value.set(s.userCycles, s.userPhi, s.userAmp, s.userHarm);
    this.uniforms.uTarget.value.set(s.targetCycles, s.targetPhi, s.targetAmp, s.targetHarm);

    const warm = new THREE.Color(0xffcc88);
    const cold = new THREE.Color(0x8be4ff);
    for (const c of this.dialColors) c.lerpColors(warm, cold, this.uniforms.uC.value);

    this.ptrX += (s.pointerX - this.ptrX) * 0.08;
    this.ptrY += (s.pointerY - this.ptrY) * 0.08;
    this.root.rotation.set(this.ptrY * 0.055, this.ptrX * 0.08, 0);

    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.ready = false;
    for (const r of this.resources) r.dispose();
    this.resources.length = 0;
    this.dialColors.length = 0;
    this.root.clear();
    this.scene.clear();
    this.renderer?.dispose();
    this.renderer = null;
    this.host.remove();
  }
}

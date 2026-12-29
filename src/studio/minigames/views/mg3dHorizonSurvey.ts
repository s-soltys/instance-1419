import * as THREE from 'three';
import { diagramOptics, randomSequence, tintColor } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { additive, attach, cyan, ring, vernier } = diagramOptics;
const { PI, sin, cos, exp, abs } = Math;
const TAU = PI * 2;
type Parent = THREE.Object3D;
type Drive = (t: number, a: number, b: number, lock: number) => void;
const grp = (p: Parent, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);

const GLSL = `
  uniform float time, cold, a, b, lock;
  varying vec2 st;
  varying vec3 local, N, V;
  vec3 unit(vec3 p) { return p / max(0.00001, length(p)); }
  vec3 accent() { return mix(vec3(1.0, 0.56, 0.20), vec3(0.24, 0.78, 1.0), cold); }
  vec3 mint() { return mix(vec3(0.45, 0.94, 0.76), vec3(0.68, 0.88, 1.0), cold * 0.5); }
  float sq(float x) { return x * x; }
  float hash3(vec3 p) {
    p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    vec3 e = vec3(1.0, 0.0, 0.0);
    return mix(
      mix(mix(hash3(i), hash3(i + e), f.x), mix(hash3(i + e.yxz), hash3(i + e + e.yxz), f.x), f.y),
      mix(mix(hash3(i + e.zyx), hash3(i + e + e.zyx), f.x), mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + 1.0), f.x), f.y),
      f.z
    );
  }
`;

function buildKit() {
  const root = new THREE.Group();
  const rand = randomSequence();
  const grades: ((cold: number) => void)[] = [];
  const u = { time: { value: 0 }, cold: { value: 0 }, a: { value: 0 }, b: { value: 0 }, lock: { value: 0 } };

  function shader(frag: string, solid = false, vert = '', billboard = false): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      ...(solid ? {} : additive),
      side: THREE.DoubleSide,
      forceSinglePass: true,
      uniforms: u,
      vertexShader: `${GLSL} void main() {
        st = uv; vec3 p = position; ${vert}
        local = p; N = normalMatrix * normal;
        vec4 mv = ${billboard ? 'modelViewMatrix[3] + vec4(p.xy * length(modelViewMatrix[0].xyz), 0.0, 0.0)' : 'modelViewMatrix * vec4(p, 1.0)'};
        V = -mv.xyz; gl_Position = projectionMatrix * mv;
      }`,
      fragmentShader: `${GLSL} void main() {
        vec3 n = unit(N), v = unit(V), h = accent(), m = mint();
        float face = clamp(abs(dot(n, v)), 0.0, 1.0), rim = 1.0 - face;
        ${frag}
      }`,
    });
  }

  const brass = shader(`
    float r = length(local.xy), brush = 0.92 + 0.08 * sin(520.0 * r + local.z * 70.0);
    float spec = pow(abs(dot(n, normalize(vec3(-0.52, 0.54, 0.66)))), 14.0);
    gl_FragColor = vec4((0.18 + 0.56 * face + 0.34 * rim) * brush * mix(h, vec3(1.0), 0.16) + 0.62 * spec, 1.0);
  `, true);

  const glass = shader(`
    float gloss = pow(abs(dot(n, normalize(vec3(0.46, 0.44, 0.77)))), 18.0);
    gl_FragColor = vec4(mix(h, vec3(0.42, 0.76, 1.0), 0.58), 0.055 + 0.48 * pow(rim, 2.4) + 0.22 * gloss);
  `);

  function mesh(p: Parent, g: THREE.BufferGeometry, m: THREE.Material) {
    return attach(p, new THREE.Mesh(g, m));
  }
  function dial(p: THREE.Group, r: number, z = 0, ticks = 120) {
    const scale = vernier(p, r, ticks, 0.13, z);
    grades.push(tintColor(scale.material.color, cyan));
    ring(p, r + 0.036, 0.014, brass).position.z = z;
  }
  function halo(p: Parent, radius: number, tint = 'accent()', boost = 1.2) {
    const q = mesh(p, new THREE.PlaneGeometry(1, 1), shader(`
      vec2 q = st - 0.5; float d = length(q);
      float sp = exp(-abs(q.y) * 180.0 - d * 7.0) + 0.6 * exp(-abs(q.x) * 180.0 - d * 7.0);
      gl_FragColor = vec4(${tint}, (1.0 - smoothstep(0.32, 0.5, d)) * (${boost.toFixed(2)} * exp(-12.0 * d) + 0.45 * sp));
    `, false, '', true));
    q.scale.setScalar(radius);
    return q;
  }
  function points(p: Parent, coords: number[], size: number, colorExpr = 'mix(accent(), vec3(0.75, 0.88, 1.0), f)') {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    return attach(p, new THREE.Points(g, new THREE.ShaderMaterial({
      ...additive,
      uniforms: u,
      vertexShader: `${GLSL} varying float f; void main() {
        f = hash3(position * 1.9 + 0.4);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = ${size.toFixed(1)} * (0.28 + 0.72 * f) / max(0.25, gl_Position.w);
      }`,
      fragmentShader: `${GLSL} varying float f; void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(${colorExpr}, (1.0 - smoothstep(0.32, 0.5, d)) * (0.85 * exp(-36.0 * d * d) + 0.16 * exp(-10.0 * d * d)));
      }`,
    })));
  }

  const bg: number[] = [];
  for (let i = 0; i < 900; i++) bg.push((rand() - 0.5) * 20, (rand() - 0.5) * 13, -4 - rand() * 7);
  points(root, bg, 36);

  function frame(t: number, a: number, b: number, lock: number, cold: number) {
    u.time.value = t; u.a.value = a; u.b.value = b; u.lock.value = lock; u.cold.value = cold;
    for (const g of grades) g(cold);
  }
  return { root, rand, u, brass, glass, shader, mesh, dial, halo, points, frame };
}
type Kit = ReturnType<typeof buildKit>;

// 1B · 3D Pulsating Supergiant & Megaparsec Distance Corridor
function cepheidCorridor(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.16, -0.22, 0);
  const star = k.mesh(host, new THREE.SphereGeometry(0.76, 48, 36), k.shader(`
    vec3 q = local * 4.5 + time * 0.2;
    float c = noise3(q + noise3(q * 1.8));
    vec3 col = mix(h * vec3(1.0, 0.52, 0.26), vec3(1.0, 0.94, 0.78), c * 0.75 + 0.25);
    gl_FragColor = vec4(col * (0.55 + 0.7 * sqrt(face)) + 0.45 * pow(rim, 2.5) * h, 1.0);
  `, true));
  star.position.z = -2.6;
  const starGlow = k.halo(host, 3.2, 'accent()', 1.4);
  starGlow.position.z = -2.6;
  const pulseRings: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const z = -1.8 + i * 0.76;
    const r = 1.05 + i * 0.26;
    k.dial(host, r, z, 96);
    const pr = ring(host, r * 0.94, 0.022, k.shader(`
      gl_FragColor = vec4(mix(h, m, lock), 0.35 + 0.65 * lock);
    `));
    pr.position.z = z;
    pulseRings.push(pr);
  }
  return (t, a, b, lock) => {
    const freq = 2.6 + a * 3.8;
    const beat = 0.5 + 0.5 * sin(t * freq);
    const s = 0.88 + beat * 0.24;
    star.scale.setScalar(s);
    starGlow.scale.setScalar(2.6 + beat * 1.15);
    pulseRings.forEach((pr, idx) => {
      const wave = 0.5 + 0.5 * sin(t * freq - idx * (0.72 + b * 0.9));
      pr.scale.setScalar(0.92 + wave * 0.14);
      pr.rotation.z = t * 0.18 * (idx % 2 === 0 ? 1 : -1) + lock * 0.4;
    });
  };
}

// 1C · 3D Logarithmic Cosmic Distance Staircase
function distanceStaircase(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.24, -0.38, 0);
  k.dial(host, 2.95, -1.8, 160);
  const rungMat = k.shader(`
    vec2 q = st - 0.5; float r = length(q);
    float edge = smoothstep(0.45, 0.495, max(abs(q.x), abs(q.y)));
    float beat = exp(-abs(r - fract(time * 0.45) * 0.46) * 24.0);
    gl_FragColor = vec4(mix(h, m, lock), 0.1 + edge * 0.72 + beat * 0.65);
  `);
  const spinePts: THREE.Vector3[] = [];
  const rungs: THREE.Group[] = [];
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 1.38, y = (i - 2) * 0.56, z = (i - 2) * -0.82;
    spinePts.push(new THREE.Vector3(x, y, z));
    const rg = grp(host, x, y, z);
    k.mesh(rg, new THREE.PlaneGeometry(1.92, 1.38), rungMat);
    k.halo(rg, 0.76 + i * 0.12, i === 3 ? 'mix(accent(), mint(), lock)' : 'accent()', 1.7);
    rungs.push(rg);
  }
  attach(host, new THREE.Line(new THREE.BufferGeometry().setFromPoints(spinePts),
    new THREE.LineBasicMaterial({ ...additive, color: 0xffcf82, opacity: 0.72 })));
  const cursor = ring(host, 1.05, 0.032, k.shader(`gl_FragColor = vec4(m, 0.75 + 0.25 * lock);`));
  return (t, a, b, lock) => {
    host.rotation.y = -0.38 + sin(t * 0.25) * 0.08;
    const idxFloat = 3 + a * 3.5;
    cursor.position.set((idxFloat - 2) * 1.38, (idxFloat - 2) * 0.56, (idxFloat - 2) * -0.82 + 0.16);
    cursor.scale.setScalar(0.88 + b * 0.35 + lock * 0.18);
    rungs.forEach((rg, idx) => { rg.position.y = (idx - 2) * 0.56 + sin(t * 2.2 + idx * 0.8) * 0.07; });
  };
}

// 2B · 3D Paraboloidal Dust-Sheet Echo Chamber
function echoChamber(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.22, -0.36, 0);
  k.dial(host, 2.86, -1.35, 160);
  const coreFlash = k.halo(host, 2.45, 'vec3(1.0, 0.96, 0.86)', 1.9);
  const cone = k.mesh(host, new THREE.ConeGeometry(2.35, 3.6, 48, 1, true), k.shader(`
    gl_FragColor = vec4(mix(h, m, 0.35), (0.08 + 0.24 * rim) * (1.0 - st.y * 0.75));
  `));
  cone.rotation.x = -PI * 0.5;
  cone.position.z = 0.2;
  const sheets: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const z = -1.25 + i * 1.28;
    const m = k.mesh(host, new THREE.PlaneGeometry(5.4, 3.8), k.shader(`
      vec2 q = (st - 0.5) * vec2(5.4, 3.8);
      float r = length(q);
      float rewind = clamp(0.45 + abs(a) * 2.2 + (1.0 - lock) * 0.95, 0.35, 2.3);
      float echoR = rewind * ${(0.72 + i * 0.42).toFixed(2)};
      float ringHit = exp(-abs(r - echoR) * (6.5 + lock * 9.0));
      float dust = noise3(vec3(q * 1.2, ${(i * 3.1).toFixed(1)} + time * 0.08));
      float env = (1.0 - smoothstep(1.8, 2.65, r)) * (1.0 - smoothstep(1.3, 1.88, abs(q.y)));
      vec3 col = mix(h, m, ${i === 1 ? '0.58' : i === 2 ? '0.32' : '0.12'}) * (0.45 + 1.85 * ringHit) * (0.65 + 0.65 * dust);
      gl_FragColor = vec4(col, env * (0.14 * dust + ringHit * 0.95));
    `));
    m.position.z = z;
    sheets.push(m);
  }
  return (t, _a, b, lock) => {
    host.rotation.y = -0.36 + sin(t * 0.22) * 0.08;
    sheets.forEach((s, idx) => { s.rotation.x = b * 0.75 * (idx - 1); });
    coreFlash.scale.setScalar(1.35 + lock * 1.85 + sin(t * 3.0) * 0.08);
  };
}

// 2C · 3D Volumetric Remnant Blast Filament Shell
function remnantShell(k: Kit): Drive {
  const host = grp(k.root);
  k.dial(host, 2.75, 0, 160);
  const shell = k.mesh(host, new THREE.IcosahedronGeometry(2.25, 4), k.shader(`
    float n1 = noise3(local * 2.1 + time * 0.14);
    float fil = exp(-abs(n1 - 0.5) * 14.0);
    vec3 col = mix(vec3(1.0, 0.36, 0.24), mix(h, m, 0.62), n1);
    gl_FragColor = vec4(col * (0.55 + 1.65 * fil), (0.12 + 0.85 * fil) * (0.4 + 0.6 * rim));
  `));
  const synch = k.mesh(host, new THREE.SphereGeometry(1.45, 36, 28), k.shader(`
    float n2 = noise3(local * 3.2 - time * 0.18);
    gl_FragColor = vec4(mix(vec3(0.32, 0.84, 1.0), m, 0.5), (0.12 + 0.42 * n2) * (0.45 + 0.55 * face));
  `));
  const pulsar = k.halo(host, 1.65, 'mint()', 1.9);
  const rays: number[] = [];
  for (let i = 0; i < 84; i++) {
    const th = k.rand() * TAU, ph = Math.acos(2 * k.rand() - 1);
    const dx = Math.sin(ph) * cos(th), dy = cos(ph), dz = Math.sin(ph) * sin(th);
    rays.push(0, 0, 0, dx * 2.45, dy * 2.45, dz * 2.45);
  }
  const web = attach(host, new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(rays, 3)),
    new THREE.LineBasicMaterial({ ...additive, color: 0xffc87e, opacity: 0.58 })
  ));
  return (t, a, b, lock) => {
    const rad = Math.max(0.76, 1.24 - lock * 0.38 + abs(a) * 0.44);
    shell.scale.setScalar(rad); shell.rotation.y = t * 0.16 + b * 1.6;
    synch.scale.setScalar(rad * 0.92); synch.rotation.y = -t * 0.22;
    web.scale.setScalar(rad); web.rotation.y = shell.rotation.y;
    pulsar.scale.setScalar(1.05 + lock * 1.45);
  };
}

// 3B · 3D Closed 93-BLY Celestial Enclosure Sphere
function enclosureSphere(k: Kit): Drive {
  const host = grp(k.root);
  const eq = grp(host); eq.rotation.x = PI * 0.5; k.dial(eq, 2.66, 0, 180);
  k.mesh(host, new THREE.SphereGeometry(2.35, 48, 36), k.shader(`
    vec3 dir = normalize(local);
    float mer = exp(-abs(fract(atan(dir.z, dir.x) / 0.5236) - 0.5) * 42.0);
    float par = exp(-abs(fract(dir.y * 6.0) - 0.5) * 42.0);
    gl_FragColor = vec4(mix(h, vec3(0.45, 0.78, 1.0), 0.6), 0.04 + (mer + par) * 0.14 + pow(rim, 3.0) * 0.36);
  `));
  const patchGeo = new THREE.SphereGeometry(2.39, 36, 24, -0.58, 1.16, 1.05, 1.04);
  const makePatch = (tint: string) => k.mesh(host, patchGeo, k.shader(`
    vec2 q = st * 2.0 - 1.0;
    float edge = smoothstep(0.92, 0.99, max(abs(q.x), abs(q.y)));
    float k1 = exp(-sq(length(q - vec2(-0.32, 0.24))) * 24.0);
    float k2 = exp(-sq(length(q - vec2(0.28, -0.18))) * 22.0);
    float k3 = exp(-sq(length(q - vec2(0.04, 0.04))) * 28.0);
    float knots = k1 + k2 + k3;
    vec3 col = mix(${tint}, vec3(1.0, 0.98, 0.94), lock * 0.75);
    gl_FragColor = vec4(col, 0.1 + edge * 0.55 + knots * 1.1);
  `));
  const patchA = makePatch('vec3(0.32, 0.84, 1.0)');
  const patchB = makePatch('vec3(1.0, 0.66, 0.28)');
  const seam = ring(host, 2.43, 0.015, k.shader(`gl_FragColor = vec4(vec3(1.0), 0.2 + 0.8 * lock);`));
  seam.rotation.y = PI * 0.5;
  return (t, a, b) => {
    host.rotation.y = t * 0.12; patchA.rotation.y = -a * 0.85; patchB.rotation.y = a * 0.85; patchB.rotation.z = b * 0.95;
  };
}

// 3C · 3D Floating Dual-Glass Tile Comparator
function dualTileComparator(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.2, -0.42, 0);
  k.dial(host, 2.86, -1.2, 144);
  const tileGeo = new THREE.PlaneGeometry(3.25, 2.45);
  const makeTile = (colExpr: string) => k.mesh(host, tileGeo, k.shader(`
    vec2 q = st * 2.0 - 1.0;
    float edge = smoothstep(0.92, 0.99, max(abs(q.x), abs(q.y)));
    float grid = (exp(-abs(fract(st.x * 6.0) - 0.5) * 44.0) + exp(-abs(fract(st.y * 6.0) - 0.5) * 44.0)) * 0.18;
    float g = exp(-sq(length(q - vec2(-0.4, 0.3))) * 18.0) + exp(-sq(length(q - vec2(0.35, -0.25))) * 18.0) + exp(-sq(length(q)) * 16.0);
    gl_FragColor = vec4(${colExpr}, 0.12 + grid + edge * 0.72 + g * 1.45);
  `));
  const tileL = makeTile('vec3(0.38, 0.86, 1.0)');
  const tileR = makeTile('vec3(1.0, 0.70, 0.30)');
  tileL.position.z = -1.0;
  tileR.position.z = 1.0;
  const knots: [number, number][] = [[-0.65, 0.36], [0.56, -0.3], [0, 0], [-0.48, -0.42], [0.46, 0.4]];
  const threadGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(knots.length * 6), 3));
  const threadMat = new THREE.LineBasicMaterial({ ...additive, color: 0xffd288, opacity: 0.88 });
  attach(host, new THREE.LineSegments(threadGeo, threadMat));
  const pos = threadGeo.attributes.position;
  return (t, a, b, lock) => {
    host.rotation.y = -0.42 + sin(t * 0.25) * 0.1;
    tileR.position.x = a * 1.5;
    tileR.rotation.z = b * 0.75;
    const cR = cos(tileR.rotation.z), sR = sin(tileR.rotation.z);
    knots.forEach(([kx, ky], i) => {
      pos.setXYZ(i * 2, kx, ky, -1.0);
      pos.setXYZ(i * 2 + 1, kx * cR - ky * sR + tileR.position.x, kx * sR + ky * cR, 1.0);
    });
    pos.needsUpdate = true;
    threadMat.color.setHex(lock > 0.75 ? 0x8be9c0 : 0xffd288);
  };
}

// 4B · 3D Multi-Layer Depth-Peeling Microscope
function depthMicroscope(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.28, -0.36, 0);
  const opt = k.mesh(host, new THREE.PlaneGeometry(4.2, 2.95), k.shader(`
    vec2 q = st * 2.0 - 1.0; float n1 = noise3(vec3(q * 2.2, time * 0.1));
    float edge = smoothstep(0.94, 0.99, max(abs(q.x), abs(q.y)));
    float env = 1.0 - smoothstep(0.75, 0.99, max(abs(q.x), abs(q.y)));
    gl_FragColor = vec4(vec3(0.45, 0.74, 1.0), env * (0.16 + 0.56 * n1) + edge * 0.6);
  `));
  opt.position.z = 1.05;
  const ir = k.mesh(host, new THREE.PlaneGeometry(4.2, 2.95), k.shader(`
    vec2 q = st * 2.0 - 1.0;
    float edge = smoothstep(0.94, 0.99, max(abs(q.x), abs(q.y)));
    float c = exp(-sq(length(q - vec2(-0.26, 0.16))) * 15.0) + exp(-sq(length(q - vec2(0.3, -0.2))) * 14.0);
    gl_FragColor = vec4(vec3(1.0, 0.6, 0.24), 0.1 + c * 1.25 + edge * 0.6);
  `));
  ir.position.z = 0;
  const xray = k.mesh(host, new THREE.PlaneGeometry(4.2, 2.95), k.shader(`
    vec2 q = st * 2.0 - 1.0;
    float edge = smoothstep(0.94, 0.99, max(abs(q.x), abs(q.y)));
    float jet = exp(-abs(q.y - q.x * 0.38) * 26.0) * exp(-abs(q.x) * 1.2);
    float core = exp(-sq(length(q)) * 22.0);
    gl_FragColor = vec4(m, 0.1 + edge * 0.55 + (jet * 1.15 + core * 1.55) * (0.55 + 0.75 * lock));
  `));
  xray.position.z = -1.05;
  const loupe = grp(host, 0, 0, 2.0);
  k.dial(loupe, 1.08, 0, 120);
  k.mesh(loupe, new THREE.CircleGeometry(1.04, 48), k.glass);
  const cone = k.mesh(loupe, new THREE.ConeGeometry(1.04, 2.9, 36, 1, true), k.shader(`
    gl_FragColor = vec4(mix(h, m, lock), (0.09 + 0.3 * rim) * (1.0 - st.y * 0.7));
  `));
  cone.rotation.x = -PI * 0.5;
  cone.position.z = -1.45;
  return (t, a, b) => {
    host.rotation.y = -0.36 + sin(t * 0.24) * 0.08; loupe.position.z = 1.9 + a * 1.25; loupe.position.x = b * 1.15;
  };
}

// 4C · 3D Volumetric Pillar Tomographic Slicer
function pillarTomograph(k: Kit): Drive {
  const host = grp(k.root);
  const pillarGeo = new THREE.CylinderGeometry(0.68, 1.18, 4.2, 48, 36, true);
  const pillar = k.mesh(host, pillarGeo, k.shader(`
    float n1 = noise3(local * 2.2 + vec3(0.0, time * 0.08, 0.0));
    float sliceHit = exp(-abs(local.y - a * 2.8) * 9.0);
    vec3 optCol = mix(vec3(0.36, 0.54, 0.94), h, n1);
    vec3 scanCol = mix(h, m, smoothstep(-0.3, 0.4, b));
    vec3 col = mix(optCol, scanCol * 1.45, sliceHit);
    gl_FragColor = vec4(col, (0.14 + 0.34 * n1 + 0.65 * sliceHit) * (0.4 + 0.6 * rim));
  `, false, 'float d = noise3(p * 1.8) * 0.26; p.xz += normalize(p.xz + 0.001) * d;'));
  const scanRing = grp(host);
  k.dial(scanRing, 1.54, 0, 120);
  scanRing.rotation.x = PI * 0.5;
  const topCap = grp(host, 0, 2.1, 0); topCap.rotation.x = PI * 0.5; k.dial(topCap, 0.95, 0, 72);
  const botCap = grp(host, 0, -2.1, 0); botCap.rotation.x = PI * 0.5; k.dial(botCap, 1.42, 0, 96);
  const protostar = k.halo(host, 1.05, 'mint()', 1.85);
  protostar.position.set(0.08, 0.2, 0.12);
  return (t, a, _b, lock) => {
    pillar.rotation.y = t * 0.14;
    scanRing.position.y = a * 2.8;
    protostar.scale.setScalar(0.25 + lock * 0.95);
  };
}

// 5B · 3D True Depth-Field Orbital Camera Swing
function parallaxOrbit(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.x = 0.26;
  const track = grp(host, 0, -1.55, 0.8);
  track.rotation.x = PI * 0.5;
  k.dial(track, 2.25, 0, 144);
  ring(track, 2.25, 0.025, k.shader(`gl_FragColor = vec4(h, 0.68);`));
  // Subtle Z-depth stratum frames so depth separation reads immediately
  [-2.0, -0.6, 0.8].forEach((z, idx) => {
    const f = ring(host, 2.55 - idx * 0.28, 0.012, k.shader(`gl_FragColor = vec4(mix(h, m, 0.4), 0.22);`));
    f.position.z = z;
  });
  const probe = k.halo(host, 0.95, 'mint()', 1.8);
  const stars: [number, number, number][] = [
    [-1.4, 0.85, 1.0], [1.15, 0.65, 0.35], [-0.55, -0.15, -0.7], [1.45, -0.35, -1.6], [-1.65, 0.22, -2.0],
  ];
  stars.forEach((p, idx) => k.halo(host, idx === 0 ? 1.05 : 0.78, idx === 0 ? 'accent()' : 'vec3(0.76,0.92,1.0)', 1.65).position.set(...p));
  const rogue = k.halo(host, 1.05, 'vec3(1.0, 0.36, 0.48)', 1.85);
  const sightGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(stars.length * 6), 3));
  attach(host, new THREE.LineSegments(sightGeo, new THREE.LineBasicMaterial({ ...additive, color: 0xffd088, opacity: 0.72 })));
  const pos = sightGeo.attributes.position;
  return (t, a, b, lock) => {
    const ang = a * TAU + t * 0.45;
    const px = cos(ang) * 2.25, py = -1.55, pz = 0.8 + sin(ang) * 2.25;
    probe.position.set(px, py, pz);
    stars.forEach((p, i) => {
      pos.setXYZ(i * 2, px, py, pz);
      pos.setXYZ(i * 2 + 1, p[0], p[1], p[2]);
    });
    pos.needsUpdate = true;
    const rf = (t * 0.14 + b + 0.5) % 1;
    rogue.position.set(-2.2 + rf * 4.4, -0.65 + rf * 1.55, 0.3);
    rogue.scale.setScalar(0.85 + lock * 0.65);
  };
}

// 5C · 3D Stereoscopic Parallax Tunnel
function parallaxTunnel(k: Kit): Drive {
  const host = grp(k.root);
  for (let i = 0; i < 6; i++) {
    k.dial(host, 0.95 + i * 0.36, -2.6 + i * 0.9, 96);
  }
  const loopStars = [
    { x: -0.9, y: 0.5, z: 1.0, amp: 0.42 },
    { x: 0.85, y: 0.4, z: 0.1, amp: 0.28 },
    { x: -0.65, y: -0.45, z: -0.9, amp: 0.16 },
    { x: 0.72, y: -0.5, z: -1.8, amp: 0.08 },
  ].map((s) => ({ ...s, node: k.halo(host, 0.5, 'accent()', 1.35) }));
  const rogue = k.halo(host, 0.65, 'vec3(1.0, 0.34, 0.46)', 1.5);
  const trackLine = attach(host, new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.9, -1.0, 0.8), new THREE.Vector3(1.9, 1.1, -1.2)]),
    new THREE.LineBasicMaterial({ ...additive, color: 0xff5e72, opacity: 0.7 })
  ));
  return (t, a, b, lock) => {
    const ph = t * 1.1 + a * TAU;
    loopStars.forEach((s) => s.node.position.set(s.x + cos(ph) * s.amp, s.y + sin(ph * 2) * s.amp * 0.52, s.z));
    const rf = (t * 0.16 + b + 0.5) % 1;
    rogue.position.set(-1.9 + rf * 3.8, -1.0 + rf * 2.1, 0.8 - rf * 2.0); rogue.scale.setScalar(0.5 + lock * 0.55); trackLine.rotation.z = b * 0.2;
  };
}

type Spec = [string, string, number, number, (k: Kit) => Drive];
const SPECS = new Map<string, [Spec, Spec]>([
  ['cepheid_ladder', [['Pulse Period', 'Dust Extinction', 0.56, 0.48, cepheidCorridor], ['Distance Rung', 'Leavitt Scale', 0.62, 0.44, distanceStaircase]]],
  ['supernova_echoes', [['Time Rewind', 'Dust Tilt', 0.72, 0.50, echoChamber], ['Collapse Time', 'Filament Yaw', 0.68, 0.46, remnantShell]]],
  ['horizon_seam_stitcher', [['Seam Shift', 'Parity Angle', 0.50, 0.50, enclosureSphere], ['Tile Align', 'Parity Rotation', 0.58, 0.44, dualTileComparator]]],
  ['multiband_loupe', [['Focal Depth', 'Lateral Scan', 0.52, 0.50, depthMicroscope], ['Tomogram Height', 'Spectral Band', 0.54, 0.62, pillarTomograph]]],
  ['parallax_depth', [['Orbital Phase', 'Rogue Track', 0.60, 0.48, parallaxOrbit], ['Baseline Sweep', 'Depth Lock', 0.46, 0.56, parallaxTunnel]]],
]);

export function createHorizonSurvey3DConcept(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig | null {
  const spec = SPECS.get(minigameId)?.[slot === 'b' ? 0 : 1];
  if (!spec) return null;
  const [tuneLabel, tuneBLabel, targetA, targetB, build] = spec;
  const k = buildKit();
  const drive = build(k);
  return {
    root: k.root,
    cameraPos: [0, 0.3, 8.8],
    cameraLookAt: [0, 0, 0],
    fov: 40,
    tuneLabel,
    tuneBLabel,
    update(p) {
      const a = p.tune01 - targetA;
      const b = p.tuneB01 - targetB;
      const t = p.reducedMotion ? 0 : p.t;
      const lock = exp(-14 * (a * a + b * b));
      k.frame(t, a, b, lock, 1 - THREE.MathUtils.smoothstep(p.warmth01, 0.22, 0.9));
      k.root.rotation.set(-p.pointerY * 0.05, p.pointerX * 0.08, 0);
      drive(t, a, b, lock);
      return lock;
    },
    dispose() {
      const res = new Set<THREE.BufferGeometry | THREE.Material>();
      k.root.traverse((o) => {
        if (!(o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line)) return;
        res.add(o.geometry);
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => res.add(m));
      });
      res.forEach((r) => r.dispose()); k.root.clear();
    },
  };
}

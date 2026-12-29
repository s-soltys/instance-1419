import * as THREE from 'three';
import { diagramOptics, randomSequence, tintColor } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { additive, attach, cyan, ring, vernier } = diagramOptics;
const { PI, sin, cos, exp, abs } = Math;
const TAU = PI * 2;
type Parent = THREE.Object3D;
type Drive = (t: number, a: number, b: number, lock: number) => void;
const grp = (p: Parent, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);

const GLSL_HEAD = `
  uniform float time, cold, a, b, lock;
  varying vec2 st;
  varying vec3 local, N, V;
  vec3 unit(vec3 p) { return p / max(0.00001, length(p)); }
  vec3 accent() { return mix(vec3(1.0, 0.58, 0.22), vec3(0.26, 0.78, 1.0), cold); }
  vec3 mint() { return mix(vec3(0.46, 0.94, 0.76), vec3(0.68, 0.88, 1.0), cold * 0.5); }
  float sq(float x) { return x * x; }
  float hash3(vec3 p) {
    p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z);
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
      vertexShader: `${GLSL_HEAD} void main() {
        st = uv; vec3 p = position; ${vert}
        local = p; N = normalMatrix * normal;
        vec4 mv = ${billboard ? 'modelViewMatrix[3] + vec4(p.xy * length(modelViewMatrix[0].xyz), 0.0, 0.0)' : 'modelViewMatrix * vec4(p, 1.0)'};
        V = -mv.xyz; gl_Position = projectionMatrix * mv;
      }`,
      fragmentShader: `${GLSL_HEAD} void main() {
        vec3 n = unit(N), v = unit(V), h = accent(), m = mint();
        float face = clamp(abs(dot(n, v)), 0.0, 1.0), rim = 1.0 - face;
        ${frag}
      }`,
    });
  }

  const brass = shader(`
    float r = length(local.xy), brush = 0.92 + 0.08 * sin(540.0 * r + local.z * 72.0);
    float spec = pow(abs(dot(n, normalize(vec3(-0.55, 0.52, 0.65)))), 14.0);
    gl_FragColor = vec4((0.18 + 0.58 * face + 0.35 * rim) * brush * mix(h, vec3(1.0), 0.16) + 0.65 * spec, 1.0);
  `, true);

  const obsidian = shader(`
    gl_FragColor = vec4(vec3(0.025, 0.04, 0.065) + h * (0.08 * rim + 0.45 * pow(rim, 4.0)), 1.0);
  `, true);

  const glass = shader(`
    float gloss = pow(abs(dot(n, normalize(vec3(0.48, 0.42, 0.77)))), 18.0);
    gl_FragColor = vec4(mix(h, vec3(0.42, 0.76, 1.0), 0.58), 0.06 + 0.52 * pow(rim, 2.5) + 0.24 * gloss);
  `);

  function mesh(p: Parent, g: THREE.BufferGeometry, m: THREE.Material) {
    return attach(p, new THREE.Mesh(g, m));
  }
  function dial(p: THREE.Group, r: number, z = 0, ticks = 120) {
    const scale = vernier(p, r, ticks, 0.14, z);
    grades.push(tintColor(scale.material.color, cyan));
    ring(p, r + 0.036, 0.014, brass).position.z = z;
  }
  function starHalo(p: Parent, radius: number, tint = 'accent()', boost = 1.0) {
    const quad = mesh(p, new THREE.PlaneGeometry(1, 1), shader(`
      vec2 q = st - 0.5; float d = length(q);
      float spike = exp(-abs(q.y) * 180.0 - d * 7.0) + 0.65 * exp(-abs(q.x) * 180.0 - d * 7.0);
      float env = (1.0 - smoothstep(0.32, 0.5, d));
      gl_FragColor = vec4(${tint}, env * (${boost.toFixed(2)} * exp(-12.0 * d) + 0.55 * spike));
    `, false, '', true));
    quad.scale.setScalar(radius);
    return quad;
  }
  function points(p: Parent, coords: number[], size: number, colorExpr = 'mix(accent(), vec3(0.75, 0.88, 1.0), f)') {
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    return attach(p, new THREE.Points(g, new THREE.ShaderMaterial({
      ...additive,
      uniforms: u,
      vertexShader: `${GLSL_HEAD} varying float f; void main() {
        f = hash3(position * 1.7 + 0.3);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = ${size.toFixed(1)} * (0.28 + 0.72 * f) / max(0.25, gl_Position.w);
      }`,
      fragmentShader: `${GLSL_HEAD} varying float f; void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(${colorExpr}, (1.0 - smoothstep(0.32, 0.5, d)) * (0.85 * exp(-36.0 * d * d) + 0.16 * exp(-10.0 * d * d)));
      }`,
    })));
  }

  // Subtle backdrop stars
  const bg: number[] = [];
  for (let i = 0; i < 900; i++) bg.push((rand() - 0.5) * 20, (rand() - 0.5) * 13, -4 - rand() * 7);
  points(root, bg, 36);

  function frame(t: number, a: number, b: number, lock: number, cold: number) {
    u.time.value = t; u.a.value = a; u.b.value = b; u.lock.value = lock; u.cold.value = cold;
    for (const g of grades) g(cold);
  }
  return { root, rand, u, brass, obsidian, glass, shader, mesh, dial, starHalo, points, frame };
}
type Kit = ReturnType<typeof buildKit>;

// 1B · 3D Parallax Constellation Depth Cube
function constellationCube(k: Kit): Drive {
  const pivot = grp(k.root);
  const s = 1.98;
  const boxEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(s * 2, s * 2, s * 2));
  attach(pivot, new THREE.LineSegments(boxEdges, new THREE.LineBasicMaterial({ ...additive, color: 0x9cd8ff, opacity: 0.62 })));
  k.mesh(pivot, new THREE.BoxGeometry(s * 1.98, s * 1.98, s * 1.98), k.glass);
  k.dial(pivot, 2.78, 0, 144);
  const eq = grp(pivot); eq.rotation.x = PI * 0.5; k.dial(eq, 2.62, 0, 120);
  const neb = k.starHalo(pivot, 4.4, 'mix(vec3(0.32, 0.58, 0.96), accent(), 0.45)', 0.55);
  neb.position.z = -0.35;
  const asterism: [number, number, number][] = [
    [-1.18, 0.68, -0.85], [-0.45, 0.96, 0.72], [0.22, 0.44, -0.45],
    [1.02, 0.80, 0.85], [0.78, -0.38, -0.75], [-0.08, -0.72, 0.55], [-0.95, -0.44, 0.18],
  ];
  const linePts: number[] = [];
  for (let i = 0; i < asterism.length; i++) {
    const p1 = asterism[i], p2 = asterism[(i + 1) % asterism.length];
    linePts.push(...p1, ...p2);
    k.starHalo(pivot, 0.88, 'mix(accent(), mint(), lock)', 1.75).position.set(...p1);
  }
  const edgeMat = new THREE.LineBasicMaterial({ ...additive, color: 0xf4c77e, opacity: 0.72 });
  attach(pivot, new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3)), edgeMat));
  const decoys: number[] = [];
  for (let i = 0; i < 48; i++) decoys.push((k.rand() - 0.5) * 3.6, (k.rand() - 0.5) * 3.6, (k.rand() - 0.5) * 3.6);
  k.points(pivot, decoys, 62, 'mix(vec3(0.58, 0.84, 1.0), accent(), f * 0.45)');
  return (t, a, b, lock) => {
    pivot.rotation.y = a * 2.1 + sin(t * 0.25) * 0.04;
    pivot.rotation.x = b * 1.65;
    edgeMat.opacity = 0.48 + lock * 0.52;
    edgeMat.color.setHex(lock > 0.72 ? 0x8be9c0 : 0xffd288);
  };
}

// 1C · 3D Celestial Armillary Star-Globe
function armillaryGlobe(k: Kit): Drive {
  const host = grp(k.root);
  k.mesh(host, new THREE.SphereGeometry(1.72, 48, 36), k.glass);
  const outer = grp(host), mid = grp(host), inner = grp(host);
  k.dial(outer, 2.25, 0, 180);
  k.dial(mid, 1.98, 0, 144);
  ring(inner, 1.82, 0.018, k.brass).rotation.x = PI * 0.5;
  const nodes: [number, number, number][] = [
    [-0.85, 0.55, 0.55], [-0.25, 0.85, 0.42], [0.48, 0.52, 0.65],
    [0.82, -0.25, 0.48], [0.18, -0.78, 0.58], [-0.62, -0.45, 0.68],
  ];
  const pts: number[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const p1 = nodes[i], p2 = nodes[(i + 1) % nodes.length];
    pts.push(...p1, ...p2);
    k.starHalo(inner, 0.5, 'mix(accent(), mint(), lock)', 1.25).position.set(...p1);
  }
  const webMat = new THREE.LineBasicMaterial({ ...additive, color: 0xffd088, opacity: 0.6 });
  attach(inner, new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), webMat));
  return (t, a, b, lock) => {
    outer.rotation.y = t * 0.14 + a * 1.9;
    mid.rotation.x = 0.52 + b * 1.8;
    mid.rotation.z = t * 0.1;
    inner.rotation.y = a * 1.4;
    inner.rotation.x = b * 1.1;
    webMat.opacity = 0.35 + lock * 0.65;
  };
}

// 2B · 3D Stacked Glass Epoch Plates (Time-Slice)
function epochPlates(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.24, -0.44, 0);
  k.dial(host, 2.85, -2.25, 144);
  const zs = [-2.0, -0.68, 0.68, 2.0];
  const plateMat = k.shader(`
    vec2 edge = abs(st - 0.5), q = st * 2.0 - 1.0;
    float border = smoothstep(0.455, 0.495, max(edge.x, edge.y));
    float grid = (exp(-abs(fract(st.x * 8.0) - 0.5) * 44.0) + exp(-abs(fract(st.y * 8.0) - 0.5) * 44.0)) * 0.22;
    float neb = exp(-sq(length(q - vec2(-0.18, 0.1))) * 3.6) * 0.24 + exp(-sq(length(q + vec2(0.28, 0.18))) * 5.2) * 0.2;
    vec3 col = mix(vec3(0.48, 0.84, 1.0), h, 0.42);
    gl_FragColor = vec4(col, 0.09 + grid + neb + border * 0.78);
  `);
  zs.forEach((z, idx) => {
    k.mesh(host, new THREE.PlaneGeometry(3.5, 2.48), plateMat).position.z = z;
    if (idx < 3) {
      const s = idx / 3;
      const sx = -1.1 + s * 2.1;
      const sy = -0.35 + s * 0.68 - (s - 0.35) * (s - 0.35) * 0.85;
      k.starHalo(host, 0.68, 'accent()', 1.65).position.set(sx, sy, z);
    }
  });
  const gate = ring(host, 0.32, 0.026, k.shader(`gl_FragColor = vec4(m, 0.75 + 0.25 * sin(time * 4.5));`));
  gate.position.set(1.0, -0.04, 2.0);
  const steps = 90;
  const ribbonGeo = new THREE.PlaneGeometry(1, 1, steps, 1);
  const ribbon = k.mesh(host, ribbonGeo, k.shader(`
    float d = abs(st.y - 0.5);
    gl_FragColor = vec4(mix(h, m, lock), (0.48 * exp(-6.0 * d) + 1.65 * exp(-28.0 * d)) * (0.85 + 0.35 * lock));
  `));
  ribbon.frustumCulled = false;
  const pos = ribbonGeo.attributes.position;
  return (t, a, b) => {
    host.rotation.y = -0.44 + sin(t * 0.3) * 0.08;
    for (let i = 0; i <= steps; i++) {
      const s = i / steps;
      const x = -1.1 + s * (2.1 + b * 0.9);
      const y = -0.35 + s * 0.68 - (s - 0.35) * (s - 0.35) * (0.85 + a * 1.3);
      const z = -2.0 + s * 4.0;
      pos.setXYZ(i, x, y + 0.1, z);
      pos.setXYZ(i + steps + 1, x, y - 0.1, z);
    }
    pos.needsUpdate = true;
  };
}

// 2C · 3D Proper-Motion Curvature Ribbon Field
function curvatureField(k: Kit): Drive {
  const host = grp(k.root);
  k.dial(host, 2.82, -0.75, 160);
  for (let i = 0; i < 8; i++) {
    const pts: THREE.Vector3[] = [];
    const y0 = (i - 3.5) * 0.56;
    const z0 = (k.rand() - 0.5) * 2.2;
    for (let j = 0; j <= 36; j++) {
      const s = j / 36;
      pts.push(new THREE.Vector3(-3.2 + s * 6.4, y0 + sin(s * 2.4 + i) * 0.32, z0));
    }
    attach(host, new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ ...additive, color: 0x76b8ec, opacity: 0.54 })));
  }
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.0, -1.0, -0.5), new THREE.Vector3(-0.85, 0.3, 0.1),
    new THREE.Vector3(1.15, 0.72, 0.35), new THREE.Vector3(2.65, 0.22, 0.55),
  ]);
  k.mesh(host, new THREE.TubeGeometry(curve, 64, 0.036, 8, false), k.shader(`
    float flow = 0.65 + 0.35 * sin(st.x * 26.0 - time * 4.5);
    gl_FragColor = vec4(mix(h, m, lock * 0.5), (0.65 + 0.35 * rim) * flow);
  `));
  const rover = k.starHalo(host, 1.05, 'accent()', 1.85);
  const cone = k.mesh(host, new THREE.ConeGeometry(0.95, 3.1, 40, 1, true), k.shader(`
    float scan = 0.55 + 0.45 * sin(st.y * 42.0 - time * 5.0);
    gl_FragColor = vec4(mix(h, m, lock), (0.14 + 0.42 * rim + 0.22 * scan) * (1.0 - st.y * 0.85));
  `));
  cone.rotation.z = PI * 0.5;
  return (t, a, b, lock) => {
    const s = (t * 0.16) % 1; curve.getPoint(s, rover.position);
    cone.position.set(1.35 + a * 1.4, 0.24 + b * 1.4, 0.45); cone.rotation.y = a * 0.7; cone.scale.setScalar(0.92 + lock * 0.26);
  };
}

// 3B · 3D Orbital Radio-Dish Ring & Signal Cones
function radioDishArray(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.x = 0.44;
  k.dial(host, 2.75, 0, 180);
  const dishProfile = [0, 0.12, 0.28, 0.44].map((r) => new THREE.Vector2(r, r * r * 0.85));
  const dishGeo = new THREE.LatheGeometry(dishProfile, 24);
  const coneGeo = new THREE.ConeGeometry(0.32, 3.3, 24, 1, true);
  coneGeo.translate(0, 1.65, 0);
  const beamMat = k.shader(`
    float pulse = 0.55 + 0.45 * sin(st.y * 28.0 - time * 6.0);
    gl_FragColor = vec4(mix(h, m, lock), (0.1 + 0.28 * rim) * pulse * (1.0 - st.y * 0.72));
  `);
  const ghostMat = k.shader(`
    gl_FragColor = vec4(vec3(1.0, 0.34, 0.44), (1.0 - lock) * 0.28 * (1.0 - st.y * 0.7));
  `);
  const dishes: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * TAU;
    const mount = grp(host, cos(ang) * 2.52, sin(ang) * 2.52, 0);
    mount.rotation.z = ang + PI * 0.5;
    const pivot = grp(mount);
    k.mesh(pivot, dishGeo, k.brass);
    k.mesh(pivot, coneGeo, beamMat);
    if (i % 3 === 0) {
      const ghost = k.mesh(pivot, coneGeo, ghostMat);
      ghost.rotation.z = 0.38;
    }
    dishes.push(pivot);
  }
  const beacon = k.starHalo(host, 0.9, 'mix(accent(), mint(), lock)', 1.5);
  beacon.position.set(0, 0, 1.25);
  return (t, a, b, lock) => {
    host.rotation.z = t * 0.08;
    dishes.forEach((d, idx) => { d.rotation.x = 0.52 + b * 0.95; d.rotation.z = a * 1.2 * (idx % 2 === 0 ? 1 : -1); });
    beacon.scale.setScalar(0.65 + lock * 0.75);
  };
}

// 3C · 3D Celestial Hemisphere Phase Heatmap
function phaseHemisphere(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.x = 0.35;
  k.dial(host, 2.58, 0, 180);
  const dome = k.mesh(host, new THREE.SphereGeometry(2.5, 56, 32, 0, TAU, 0, PI * 0.52), k.shader(`
    vec3 dir = normalize(local);
    vec3 target = normalize(vec3(0.28, 0.88, 0.36));
    float d1 = dot(dir, normalize(vec3(1.0, 0.2, 0.0)));
    float d2 = dot(dir, normalize(vec3(-0.5, 0.2, 0.86)));
    float d3 = dot(dir, normalize(vec3(-0.5, 0.2, -0.86)));
    float lobes = (cos(14.0 * d1 + a * 18.0 - time * 1.8) + cos(14.0 * d2 + b * 18.0 - time * 1.8) + cos(14.0 * d3 - (a + b) * 14.0)) / 3.0;
    float spot = exp(-sq(length(dir - target)) * (7.0 + lock * 28.0));
    float grid = exp(-abs(fract(dir.y * 8.0) - 0.5) * 44.0) * 0.14;
    vec3 col = mix(vec3(0.24, 0.62, 1.0), h, smoothstep(-0.2, 0.85, lobes)) + m * spot * (0.9 + 1.4 * lock);
    gl_FragColor = vec4(col, 0.12 + 0.34 * max(0.0, lobes) * (1.0 - lock * 0.55) + spot * 0.85 + grid);
  `));
  dome.rotation.x = PI * 0.5;
  return (t) => { host.rotation.z = t * 0.07; };
}

// 4B · 3D Volumetric Star Corona & Floating Occulter
function solarCoronagraph(k: Kit): Drive {
  const host = grp(k.root);
  k.dial(host, 2.82, 0.35, 180);
  const corona = k.mesh(host, new THREE.PlaneGeometry(6.4, 6.4), k.shader(`
    vec2 q = st - 0.5; float r = length(q), ang = atan(q.y, q.x);
    float rays = 0.58 + 0.42 * sin(ang * 14.0 + time * 1.6) * cos(ang * 7.0 - time * 1.1);
    float streamers = pow(max(0.0, 0.5 + 0.5 * cos(ang * 6.0 - r * 5.0 + time * 0.5)), 2.5);
    float spikes = exp(-abs(q.x) * 120.0 - r * 4.0) + exp(-abs(q.y) * 120.0 - r * 4.0);
    float diamond = exp(-abs(r - 0.105) * 42.0) * (0.95 + 0.45 * sin(ang * 3.0 + time));
    float glare = mix(2.1, 0.92, lock);
    float env = 1.0 - smoothstep(0.34, 0.5, r);
    vec3 col = mix(h, vec3(1.0, 0.96, 0.86), exp(-r * 6.5) + diamond * 0.65);
    gl_FragColor = vec4(col, env * glare * (exp(-r * 4.6) * (0.95 + 0.75 * rays + 0.6 * streamers) + 0.8 * spikes + diamond));
  `));
  corona.position.z = -0.35;
  const occ = grp(host, 0, 0, 0.45);
  k.mesh(occ, new THREE.CylinderGeometry(0.56, 0.56, 0.08, 48), k.obsidian).rotation.x = PI * 0.5;
  ring(occ, 0.58, 0.022, k.brass);
  const vaneGeo = new THREE.BoxGeometry(5.1, 0.018, 0.018);
  k.mesh(occ, vaneGeo, k.brass);
  k.mesh(occ, vaneGeo, k.brass).rotation.z = PI * 0.5;
  const planets = [1.08, 1.62, 2.15].map((r, i) => {
    ring(host, r, 0.008, k.shader(`gl_FragColor = vec4(m, 0.16 + 0.24 * lock);`)).position.z = -0.14;
    return { r, speed: 0.45 - i * 0.11, phase: i * 2.1, halo: k.starHalo(host, 0.58, 'mint()', 1.85) };
  });
  return (t, a, b, lock) => {
    occ.position.x = a * 2.1;
    occ.position.y = b * 2.1;
    planets.forEach((p) => {
      const ang = t * p.speed + p.phase;
      p.halo.position.set(cos(ang) * p.r, sin(ang) * p.r * 0.88, -0.1);
      p.halo.scale.setScalar(0.32 + lock * 0.55);
    });
  };
}

// 4C · 3D Tilted Fomalhaut Debris-Disk Belt
function fomalhautBelt(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.x = 0.58;
  k.dial(host, 2.75, 0, 160);
  k.starHalo(host, 2.15, 'accent()', 1.25).position.z = -0.18;
  k.mesh(host, new THREE.SphereGeometry(0.46, 32, 24), k.obsidian);
  ring(host, 0.52, 0.02, k.brass);
  const beltPts: number[] = [];
  for (let i = 0; i < 2400; i++) {
    const ang = k.rand() * TAU;
    const rad = 1.85 + (k.rand() - 0.5) * 0.82;
    beltPts.push(cos(ang) * rad, sin(ang) * rad, (k.rand() - 0.5) * 0.22);
  }
  k.points(host, beltPts, 46, 'mix(accent(), mint(), 0.28 + 0.55 * lock)');
  k.mesh(host, new THREE.TorusGeometry(1.88, 0.28, 18, 128), k.shader(`
    gl_FragColor = vec4(mix(h, m, 0.38), (0.14 + 0.3 * lock) * (0.55 + 0.45 * face));
  `));
  const fomb = k.starHalo(host, 0.82, 'mint()', 1.9);
  return (t, a, b, lock) => {
    host.rotation.z = t * 0.11 + a * 1.4;
    host.rotation.x = 0.58 + b * 0.75;
    const ang = t * 0.35 + 1.2;
    fomb.position.set(cos(ang) * 1.52, sin(ang) * 1.52, 0.1);
    fomb.scale.setScalar(0.38 + lock * 0.65);
  };
}

// 5B · 3D Mechanical 12-Blade Shutter & Photon Rain
function mechanicalShutter(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.x = 0.36;
  k.dial(host, 2.55, 0.42, 160);
  ring(host, 2.38, 0.045, k.brass).position.z = 0.42;
  const plate = k.mesh(host, new THREE.CircleGeometry(2.26, 64), k.shader(`
    vec2 q = st * 2.0 - 1.0; float r = length(q), ang = atan(q.y, q.x);
    float arm = exp(-sq(sin(ang * 2.0 - r * 7.5)) * 9.0) * exp(-r * 2.0) + 0.7 * exp(-r * 6.5);
    float ray = exp(-abs(q.y - q.x * 0.65 - 0.18) * 110.0) * (1.0 - lock);
    vec3 gal = mix(vec3(1.0, 0.86, 0.58), vec3(0.45, 0.88, 1.0), r) * arm * (1.05 + 1.35 * lock);
    gl_FragColor = vec4(gal + vec3(1.0, 0.25, 0.36) * ray * 1.1, 0.96 * (1.0 - smoothstep(0.84, 1.0, r)));
  `));
  plate.position.z = -0.48;
  const bladeMat = k.shader(`
    vec2 edge = abs(st - 0.5);
    float bevel = smoothstep(0.38, 0.49, max(edge.x, edge.y));
    float spec = pow(abs(dot(n, normalize(vec3(-0.4, 0.55, 0.7)))), 10.0);
    gl_FragColor = vec4(vec3(0.08, 0.12, 0.19) + h * (0.18 * face + 0.72 * bevel) + vec3(0.85, 0.92, 1.0) * spec * 0.45, 1.0);
  `, true);
  const leafGeo = new THREE.BoxGeometry(1.24, 0.48, 0.045);
  leafGeo.translate(0.56, 0, 0);
  const blades: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) {
    const piv = grp(host, cos((i / 12) * TAU) * 2.06, sin((i / 12) * TAU) * 2.06, 0.42);
    piv.rotation.z = (i / 12) * TAU + PI * 0.72;
    blades.push(k.mesh(piv, leafGeo, bladeMat));
  }
  const rainCoords: number[] = [];
  for (let i = 0; i < 520; i++) rainCoords.push((k.rand() - 0.5) * 3.4, (k.rand() - 0.5) * 3.4, (k.rand() - 0.5) * 3.4);
  const rain = k.points(host, rainCoords, 44, 'mix(accent(), mint(), f)');
  return (t, a, b, lock) => {
    const open = 0.42 + (0.5 - a) * 0.78 + lock * 0.25;
    blades.forEach((bl) => { bl.rotation.z = open; });
    rain.position.z = -((t * 0.9 + b * 2.0) % 1.4) + 0.7;
  };
}

// 5C · 3D Layered Glass Sub-Frame Exposure Stack
function subframeStack(k: Kit): Drive {
  const host = grp(k.root);
  host.rotation.set(0.22, -0.48, 0);
  k.dial(host, 2.75, -1.65, 144);
  const makePlate = (bad: boolean) => k.mesh(host, new THREE.PlaneGeometry(3.45, 2.52), k.shader(`
    vec2 q = st * 2.0 - 1.0; float r = length(q), ang = atan(q.y, q.x);
    float edge = smoothstep(0.93, 0.99, max(abs(q.x), abs(q.y)));
    float gal = exp(-sq(sin(ang * 2.0 - r * 7.2)) * 8.0) * exp(-r * 1.9) + 0.85 * exp(-r * 6.5);
    float streak = ${bad ? 'exp(-abs(q.y - q.x * 0.72 + 0.1) * 105.0) * 1.85' : '0.0'};
    vec3 col = mix(h, m, 0.38) * (gal * 1.65 + edge * 0.72) + vec3(1.0, 0.28, 0.38) * streak;
    gl_FragColor = vec4(col, 0.14 + gal * 0.88 + edge * 0.68 + streak * 0.98);
  `));
  const plates = [makePlate(false), makePlate(false), makePlate(true), makePlate(false)];
  return (t, a, b, lock) => {
    host.rotation.y = -0.48 + sin(t * 0.26) * 0.08;
    const spacing = 0.92 - lock * 0.48 + abs(a) * 0.55;
    plates.forEach((pl, idx) => {
      pl.position.z = (idx - 1.5) * spacing;
      if (idx === 2) { pl.position.x = 2.4 * (0.55 - b); pl.rotation.z = (0.55 - b) * 0.45; }
      else pl.position.x = (idx - 1) * a * 0.95;
    });
  };
}

type Spec = [string, string, number, number, (k: Kit) => Drive];
const SPECS = new Map<string, [Spec, Spec]>([
  ['constellation_recall', [['Viewing Azimuth', 'Depth Focus', 0.58, 0.46, constellationCube], ['Meridian Yaw', 'Ecliptic Tilt', 0.44, 0.64, armillaryGlobe]]],
  ['blink_spotter', [['Curvature Fit', 'Target Aim', 0.64, 0.50, epochPlates], ['Intercept X', 'Intercept Y', 0.42, 0.58, curvatureField]]],
  ['radio_triangulation', [['Array Azimuth', 'Beam Elevation', 0.62, 0.48, radioDishArray], ['Phase Delay A', 'Phase Delay B', 0.52, 0.60, phaseHemisphere]]],
  ['coronagraph_mask', [['Occulter X', 'Occulter Y', 0.50, 0.50, solarCoronagraph], ['Null Phase', 'Disk Tilt', 0.60, 0.44, fomalhautBelt]]],
  ['exposure_stacker', [['Shutter Aperture', 'Sigma Clip', 0.66, 0.52, mechanicalShutter], ['Stack Align', 'Eject Bad Frame', 0.54, 0.22, subframeStack]]],
]);

export function createDeepSkyOptics3DConcept(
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
    cameraPos: [0, 0.35, 8.8],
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
        if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line) {
          res.add(o.geometry);
          if (Array.isArray(o.material)) o.material.forEach((m) => res.add(m));
          else res.add(o.material);
        }
      });
      res.forEach((r) => r.dispose());
      k.root.clear();
    },
  };
}

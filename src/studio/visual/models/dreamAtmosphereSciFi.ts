import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type SciFiAtmosphereFxId = 'droplet_fleet' | 'spice_sand_ribbons';

export interface SciFiAtmosphereContext {
  g: THREE.Group;
  uTime: { value: number };
  uWarmth: { value: number };
  glow?: (varyings: string, vertex: string, fragment: string, attributes?: string) => THREE.ShaderMaterial;
  instances?: (geo: THREE.BufferGeometry, mat: THREE.Material, count: number) => THREE.InstancedMesh;
  animate?: (mesh: THREE.InstancedMesh, place: (pose: THREE.Object3D, i: number, t: number) => void) => void;
  setUpdater?: (fn: (t: number, cam: THREE.Vector3) => void) => void;
}

function seededRand(seed0 = 28141) {
  let s = seed0 >>> 0;
  return () => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296);
}

function makeGlow(uTime: { value: number }, uWarmth: { value: number }) {
  return (varyings: string, vertex: string, fragment: string, attributes = '') => {
    const header = 'uniform float uTime, uWarmth; varying vec2 vUv; ' + varyings;
    return new THREE.ShaderMaterial({
      uniforms: { uTime, uWarmth }, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.AdditiveBlending,
      vertexShader: `${header} ${attributes} void main(){ vUv = uv; ${vertex} }`,
      fragmentShader: `${header} void main(){ ${fragment} }`,
    });
  };
}

function makeInstances(g: THREE.Group) {
  return (geo: THREE.BufferGeometry, mat: THREE.Material, count: number) => {
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    g.add(mesh);
    return mesh;
  };
}

/** Relativistic Mirror-Teardrop Fleet: 11 mirror-chrome teardrop probes + Cherenkov wake ribbons. */
function buildDropletFleet(ctx: SciFiAtmosphereContext): (t: number, cam: THREE.Vector3) => void {
  const glow = ctx.glow ?? makeGlow(ctx.uTime, ctx.uWarmth);
  const instances = ctx.instances ?? makeInstances(ctx.g);
  const count = 11;

  // Seamless teardrop LatheGeometry oriented with rounded mirror nose at +Z and needle tip at -Z.
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 32; i++) {
    const theta = (i / 32) * Math.PI;
    const y = Math.cos(theta) * 1.68;
    const r = Math.max(0.0004, 0.58 * Math.sin(theta) * Math.pow(0.5 * (1 + Math.cos(theta)), 0.56));
    pts.push(new THREE.Vector2(i === 0 || i === 32 ? 0 : r, y));
  }
  const hullGeo = new THREE.LatheGeometry(pts, 44);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.computeVertexNormals();

  // Opaque metallic sky-reflecting Fresnel GLSL shader (accurate in both primary & Reflector passes).
  const hullMat = glow('varying vec3 vWorldPos, vWorldNorm; varying float vLocalZ, vId;', /* glsl */ `
    vLocalZ = clamp(position.z / 1.68, -1.0, 1.0);
    vId = float(gl_InstanceID);
    mat4 wm = modelMatrix * instanceMatrix;
    vec4 wp = wm * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(wm) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  `, /* glsl */ `
    float warm = smoothstep(0.28, 0.90, uWarmth);
    vec3 N = normalize(vWorldNorm), V = normalize(cameraPosition - vWorldPos);
    vec3 R = reflect(-V, N);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 3.0);

    // Procedural vault reflection: twilight sky, horizon band, solar corona ring & dark mirror sea.
    vec3 sunDir = normalize(vec3(0.18, 0.345, -1.0));
    float skyY = clamp(R.y, -1.0, 1.0);
    vec3 zenith = mix(vec3(0.04, 0.08, 0.22), vec3(0.08, 0.07, 0.16), warm);
    vec3 horizon = mix(vec3(0.46, 0.86, 1.24), vec3(1.42, 0.88, 0.42), warm);
    vec3 sea = mix(vec3(0.02, 0.05, 0.11), vec3(0.06, 0.04, 0.07), warm);
    vec3 env = skyY >= 0.0
      ? mix(horizon, zenith, pow(skyY, 0.55))
      : mix(horizon * 0.65, sea, pow(-skyY, 0.48));
    env += horizon * exp(-abs(skyY - 0.04) * 5.8) * 0.85;

    float sunDot = max(0.0, dot(R, sunDir));
    float spec = pow(sunDot, 42.0) * 2.4 + pow(sunDot, 7.0) * 0.55;
    float glint = exp(-abs(length(R - sunDir) - 0.11) * 48.0) * 1.15;
    vec3 chrome = mix(vec3(0.84, 0.94, 1.06), vec3(1.04, 0.96, 0.88), warm);
    vec3 col = env * chrome * (0.45 + 0.95 * fresnel) + mix(vec3(0.68, 0.94, 1.28), vec3(1.55, 1.26, 0.82), warm) * (spec + glint);

    vec3 shift = mix(vec3(0.24, 0.96, 1.48), vec3(1.46, 0.96, 0.44), 0.35 + 0.45 * warm * smoothstep(-0.2, 0.9, vLocalZ));
    float tailFire = smoothstep(-0.52, -0.98, vLocalZ) * (0.72 + 0.28 * sin(uTime * 5.4 + vId * 2.1));
    col += shift * fresnel * 0.72 + vec3(0.28, 0.96, 1.45) * tailFire * 1.35;
    gl_FragColor = vec4(col, 1.0);
  `);
  hullMat.transparent = false;
  hullMat.depthWrite = true;
  hullMat.side = THREE.FrontSide;
  hullMat.blending = THREE.NoBlending;

  // Crossed-fin volumetric Cherenkov wake ribbons trailing cleanly behind each teardrop's tail (-Z).
  const finH = new THREE.PlaneGeometry(1, 1, 40, 1);
  const finV = new THREE.PlaneGeometry(1, 1, 40, 1);
  finV.rotateX(Math.PI / 2);
  const wakeGeo = mergeGeometries([finH, finV]);
  finH.dispose();
  finV.dispose();
  if (!wakeGeo) throw new Error('Failed to merge wake geometry');

  const wakeMat = glow('varying float vId;', /* glsl */ `
    vId = float(gl_InstanceID);
    float u = uv.x;
    float w = (uv.y - 0.5) * (0.14 + 0.95 * pow(u, 0.75)) * (1.0 - 0.32 * u);
    float sway = sin(u * 5.2 - uTime * 4.2 + vId * 1.9) * u * u * 0.42;
    float lift = cos(u * 3.8 - uTime * 3.1 + vId * 2.7) * u * u * 0.24;
    vec3 p = vec3((abs(position.y) > 0.1 ? w : 0.0) + sway, (abs(position.z) > 0.1 ? w : 0.0) + lift, -1.56 - u * 11.4);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  `, /* glsl */ `
    float warm = smoothstep(0.28, 0.90, uWarmth);
    float u = vUv.x, across = abs(vUv.y - 0.5) * 2.0;
    float core = exp(-across * across * 16.0), sheath = exp(-across * across * 3.4) * 0.52;
    float pulse = 0.65 + 0.35 * cos(u * 26.0 - uTime * 7.2 + vId * 2.3);
    float lengthFade = smoothstep(0.0, 0.045, u) * pow(max(0.0, 1.0 - u), 1.65);
    float ignition = exp(-u * 8.5) * exp(-across * across * 10.0);

    vec3 cyan = vec3(0.20, 0.96, 1.52);
    vec3 gold = mix(vec3(0.68, 1.12, 1.54), vec3(1.56, 0.92, 0.32), warm);
    vec3 col = mix(cyan, gold, smoothstep(0.14, 0.82, u)) * (core * 1.25 + sheath) * pulse;
    col += mix(vec3(0.95, 1.35, 1.65), vec3(1.65, 1.38, 0.88), warm * 0.45) * ignition * 1.5;
    float alpha = clamp((core + sheath * 0.85) * lengthFade * (0.68 + 0.32 * pulse) + ignition * 0.8, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha * 0.84);
  `);

  const hulls = instances(hullGeo, hullMat, count);
  const wakes = instances(wakeGeo, wakeMat, count);

  // Elevated 3-echelon curved 3D formation: 5-probe lead chevron + 6 flanking high orbital scouts.
  const rand = seededRand(41802);
  const fleet = Array.from({ length: count }, (_, i) => {
    const echelon = i < 5 ? 0 : i < 8 ? 1 : 2;
    const rank = echelon === 0 ? i - 2 : (echelon === 1 ? i - 5 : i - 8) - 1;
    return {
      rx: echelon === 0 ? 18.5 + Math.abs(rank) * 3.4 : 23.5 + echelon * 3.2 + rand() * 3.0,
      rz: echelon === 0 ? 22.0 + Math.abs(rank) * 2.6 : 19.0 + Math.abs(rank) * 4.5,
      cx: echelon === 0 ? 0 : (echelon === 1 ? -4.5 : 4.5),
      cz: -8.5 - echelon * 2.5,
      y0: echelon === 0 ? 7.8 + Math.abs(rank) * 1.35 : 11.4 + echelon * 1.6 + rank * 1.1,
      ampY: 1.1 + rand() * 0.85,
      phase: echelon === 0 ? -1.45 - Math.abs(rank) * 0.16 + rank * 0.06 : -2.1 + echelon * 2.1 + rank * 0.42,
      speed: (echelon === 2 ? -1 : 1) * (0.14 + (echelon === 0 ? 0.03 : 0.025 * (i % 3))),
      scale: echelon === 0 ? 1.12 - Math.abs(rank) * 0.08 : 0.78 + rand() * 0.28,
    };
  });

  const pose = new THREE.Object3D();
  const ahead = new THREE.Vector3();
  const posAt = (f: (typeof fleet)[number], t: number, out: THREE.Vector3) => {
    const a = f.phase + t * f.speed;
    return out.set(f.cx + Math.cos(a) * f.rx, f.y0 + Math.sin(a * 2.0 + f.phase) * f.ampY, f.cz + Math.sin(a) * f.rz);
  };

  const update = (t: number) => {
    for (let i = 0; i < count; i++) {
      const f = fleet[i];
      posAt(f, t, pose.position);
      posAt(f, t + 0.06, ahead);
      pose.lookAt(ahead);
      pose.rotateZ(Math.sin(f.phase + t * f.speed) * (f.speed > 0 ? -0.26 : 0.26));
      pose.scale.setScalar(f.scale);
      pose.updateMatrix();
      hulls.setMatrixAt(i, pose.matrix);
      wakes.setMatrixAt(i, pose.matrix);
    }
    hulls.instanceMatrix.needsUpdate = true;
    wakes.instanceMatrix.needsUpdate = true;
  };
  update(ctx.uTime.value);
  return update;
}

/** Monumental Amber Spice-Wind Ribbons: 14 sweeping translucent curved banners + 900 sparkling motes. */
function buildSpiceSandRibbons(ctx: SciFiAtmosphereContext): (t: number, cam: THREE.Vector3) => void {
  const glow = ctx.glow ?? makeGlow(ctx.uTime, ctx.uWarmth);
  const instances = ctx.instances ?? makeInstances(ctx.g);
  const rand = seededRand(91419);

  // 14 curved desert wind-ribbon banners swirling around the sanctuary in 1 instanced draw call.
  const ribbonCount = 14;
  const ribbonGeo = new THREE.PlaneGeometry(1, 1, 72, 10);
  const specs = new Float32Array(ribbonCount * 4);
  const anchors = new Float32Array(ribbonCount * 4);
  for (let i = 0; i < ribbonCount; i++) {
    const radius = 10.5 + (i % 3) * 6.8 + rand() * 5.2;
    const phase = (i / ribbonCount) * Math.PI * 2 + rand() * 0.45;
    specs.set([radius, 1.05 + rand() * 0.95, 1.45 + rand() * 1.65, phase], i * 4);
    anchors.set([(rand() - 0.5) * 6.0, 2.2 + (i / ribbonCount) * 12.2 + rand() * 1.2, -7.0 + (rand() - 0.5) * 8.0, 0.16 + rand() * 0.14], i * 4);
  }
  ribbonGeo.setAttribute('aSpec', new THREE.InstancedBufferAttribute(specs, 4));
  ribbonGeo.setAttribute('aAnchor', new THREE.InstancedBufferAttribute(anchors, 4));

  const ribbonMat = glow('varying float vPhase, vCrest, vDist;', /* glsl */ `
    float radius = aSpec.x, arcSpan = aSpec.y, h = aSpec.z, phase = aSpec.w, spd = aAnchor.w;
    float ang = phase + (uv.x - 0.5) * arcSpan + uTime * spd * 0.42;
    float billow = sin(uv.x * 7.5 - uTime * (1.15 + spd * 2.0) + phase * 3.0);
    float swell = cos(uv.x * 4.2 + uv.y * 2.6 - uTime * 0.72 + phase);
    float r = radius + billow * (1.05 + 0.55 * uv.y);
    float yOff = (uv.y - 0.5) * h + sin(uv.x * 5.4 - uTime * 0.85 + phase) * 0.95 + billow * 0.28;
    vec3 p = vec3(aAnchor.x + cos(ang) * r, aAnchor.y + yOff, aAnchor.z + sin(ang) * r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vPhase = phase;
    vCrest = 0.5 + 0.5 * (billow * 0.65 + swell * 0.35);
    vDist = max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  `, /* glsl */ `
    float warm = smoothstep(0.28, 0.90, uWarmth);
    float edgeX = smoothstep(0.0, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
    float edgeY = smoothstep(0.0, 0.26, vUv.y) * (1.0 - smoothstep(0.74, 1.0, vUv.y));
    float flow = vUv.x * 16.0 - uTime * 1.45 + vPhase * 2.0;
    float streamA = 0.5 + 0.5 * sin(vUv.y * 22.0 + sin(flow * 0.55) * 2.4 + flow * 0.25);
    float streamB = 0.5 + 0.5 * cos(vUv.y * 41.0 - flow * 0.42 + vPhase * 5.0);
    float threads = pow(streamA, 2.6) * 0.78 + pow(streamB, 4.0) * 0.52;

    // Embedded sparkling micro-grains dancing inside the translucent ribbon veil.
    vec2 cell = vec2(vUv.x * 78.0 - uTime * 4.2 + vPhase * 11.0, vUv.y * 14.0);
    vec2 id = floor(cell), f = fract(cell) - 0.5;
    float rnd = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
    float grain = step(0.82, rnd) * exp(-dot(f, f) * 32.0) * (0.45 + 0.55 * sin(uTime * 5.5 + rnd * 40.0));

    vec3 cDeep = mix(vec3(0.18, 0.64, 1.18), vec3(1.18, 0.44, 0.11), warm);
    vec3 cBright = mix(vec3(0.72, 1.12, 1.48), vec3(1.58, 1.08, 0.36), warm);
    vec3 cGlint = mix(vec3(1.38, 1.56, 1.76), vec3(1.75, 1.44, 0.86), warm);
    float nearFade = smoothstep(2.2, 5.2, vDist) * (1.0 - smoothstep(32.0, 48.0, vDist));
    vec3 col = mix(cDeep, cBright, 0.35 + 0.65 * vCrest) * (0.28 + 0.92 * threads) + cGlint * grain * 1.65;
    gl_FragColor = vec4(col, clamp(edgeX * edgeY * nearFade * (0.14 + 0.32 * threads + 0.45 * grain), 0.0, 0.92));
  `, 'attribute vec4 aSpec; attribute vec4 aAnchor;');
  const ribbons = instances(ribbonGeo, ribbonMat, ribbonCount);
  const identity = new THREE.Matrix4();
  for (let i = 0; i < ribbonCount; i++) ribbons.setMatrixAt(i, identity);
  ribbons.instanceMatrix.needsUpdate = true;

  // 900 sparkling golden-amber motes cooling into silver-cyan diamond-dust ice crystals at 28% Warmth.
  const moteCount = 900;
  const positions: number[] = [], seeds: number[] = [];
  for (let i = 0; i < moteCount; i++) {
    positions.push(rand() * Math.PI * 2, 0.65 + rand() * 14.8, 3.8 + Math.sqrt(rand()) * 29.0);
    seeds.push(0.14 + rand() * 0.24, rand() * Math.PI * 2, rand());
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  moteGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 3));

  const moteMat = glow('varying float vTwinkle, vHue, vFade;', /* glsl */ `
    float a = position.x + uTime * aSeed.x;
    float r = position.z + sin(uTime * 0.48 + aSeed.y * 2.0) * 1.45;
    float y = 0.55 + mod(position.y + uTime * (0.28 + 0.42 * aSeed.z) + sin(a * 2.0 + aSeed.y) * 0.65, 15.2);
    vec3 p = vec3(cos(a) * r, y, -6.5 + sin(a) * r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = max(1.0, -mv.z);
    vTwinkle = 0.30 + 0.70 * pow(0.5 + 0.5 * sin(uTime * (2.6 + 2.8 * aSeed.z) + aSeed.y * 9.0), 3.0);
    vHue = aSeed.z;
    vFade = smoothstep(0.55, 1.8, y) * (1.0 - smoothstep(13.2, 15.7, y)) * smoothstep(2.0, 4.4, dist) * (1.0 - smoothstep(24.0, 38.0, dist));
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((58.0 + 78.0 * aSeed.z) / dist, 2.5, 22.0);
  `, /* glsl */ `
    vec2 q = gl_PointCoord - 0.5;
    float r2 = dot(q, q);
    if (r2 > 0.25) discard;
    float core = exp(-r2 * 44.0);
    float star = exp(-abs(q.x) * 28.0 - abs(q.y) * 6.5) + exp(-abs(q.y) * 28.0 - abs(q.x) * 6.5);
    float spark = core * 1.2 + star * 0.55 * vTwinkle;
    float warm = smoothstep(0.28, 0.90, uWarmth);
    vec3 col = mix(mix(vec3(0.42, 0.96, 1.52), vec3(1.36, 1.56, 1.78), vHue), mix(vec3(1.52, 0.72, 0.16), vec3(1.76, 1.32, 0.62), vHue), warm);
    gl_FragColor = vec4(col * spark * (0.75 + 0.95 * vTwinkle), clamp(spark * vFade * 0.92, 0.0, 1.0));
  `, 'attribute vec3 aSeed;');
  const motes = new THREE.Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  ctx.g.add(motes);

  return (t) => { ctx.g.rotation.y = Math.sin(t * 0.065) * 0.12; };
}

/** Build one of the two sci-fi 3D Dream Atmosphere modes and register/return its deterministic updater. */
export function buildSciFiAtmosphereFx(
  mode: SciFiAtmosphereFxId,
  ctx: SciFiAtmosphereContext,
): ((t: number, cam: THREE.Vector3) => void) | null {
  let updater: ((t: number, cam: THREE.Vector3) => void) | null = null;
  if (mode === 'droplet_fleet') updater = buildDropletFleet(ctx);
  else if (mode === 'spice_sand_ribbons') updater = buildSpiceSandRibbons(ctx);
  if (updater) ctx.setUpdater?.(updater);
  return updater;
}

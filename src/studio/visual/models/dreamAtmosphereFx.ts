import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildSciFiAtmosphereFx } from './dreamAtmosphereSciFi';
import { createHyperAtmosphereRig, type HyperAtmosphereFxId } from './dreamAtmosphereHyper';
import { buildRobedAtmospherePhenomenon, type RobedSilhouetteRig } from './dreamRobedFigures';
import { createSurrealAtmosphereFx, type SurrealAtmosphereFxId } from './dreamAtmosphereSurreal';

export type DreamAtmosphereFxId =
  | 'none'
  | 'inverted_rain'
  | 'starlight_spores'
  | 'eclipse_shards'
  | 'aurora_ribbons'
  | 'celestial_rings'
  | 'ember_lanterns'
  | 'memory_frames'
  | 'biolum_jellyfish'
  | 'portal_vortex'
  | 'crystal_chimes'
  | 'nebula_whales'
  | 'prism_butterflies'
  | 'gravity_fountains'
  | 'stained_rose_petals'
  | 'foucault_pendulums'
  | 'droplet_fleet'
  | 'spice_sand_ribbons'
  | 'robed_vigil_choir'
  | 'robed_drifting_echoes'
  | HyperAtmosphereFxId
  | SurrealAtmosphereFxId;

export interface DreamAtmosphereFxRig {
  root: THREE.Group;
  setMode(mode: DreamAtmosphereFxId): void;
  getMode(): DreamAtmosphereFxId;
  setWarmth(warmth01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

function seededRand(seed0 = 14191) {
  let s = seed0 >>> 0;
  return () => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296);
}

/**
 * Optional surreal 3D atmospheric phenomenon layer mounted inside DreamWalkEngine.
 * Renders cleanly into both the primary camera AND the real-time planar water Reflector,
 * supports live Warmth H% color grading, and disposes 100% of GPU resources.
 */
export function createDreamAtmosphereFx(): DreamAtmosphereFxRig {
  const root = new THREE.Group();
  let mode: DreamAtmosphereFxId = 'none';
  const g = new THREE.Group();
  const uTime = { value: 0 };
  const uWarmth = { value: 0.9 };
  const hyperRig = createHyperAtmosphereRig();
  let robedRig: RobedSilhouetteRig | null = null;
  let surrealRig: ReturnType<typeof createSurrealAtmosphereFx> | null = null;
  let updater: ((t: number, cam: THREE.Vector3) => void) | null = null;

  function disposeActive(): void {
    hyperRig.setMode(null);
    root.remove(hyperRig.root);
    if (robedRig) {
      root.remove(robedRig.root);
      robedRig.dispose();
      robedRig = null;
    }
    if (surrealRig) {
      root.remove(surrealRig.root);
      surrealRig.dispose();
      surrealRig = null;
    }
    const resources = new Set<THREE.BufferGeometry | THREE.Material>();
    g.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        resources.add(obj.geometry);
        if (Array.isArray(obj.material)) obj.material.forEach((m) => resources.add(m));
        else resources.add(obj.material);
      }
      if (obj instanceof THREE.InstancedMesh) obj.dispose();
    });
    resources.forEach((r) => r.dispose());
    root.remove(g);
    g.clear();
    g.rotation.set(0, 0, 0);
    g.scale.setScalar(1);
    g.position.set(0, 0, 0);
    updater = null;
  }

  function glow(varyings: string, vertex: string, fragment: string, attributes = '') {
    const header = 'uniform float uTime, uWarmth; varying vec2 vUv; ' + varyings;
    return new THREE.ShaderMaterial({
      uniforms: { uTime, uWarmth }, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.AdditiveBlending,
      vertexShader: `${header} ${attributes} void main(){ vUv = uv; ${vertex} }`,
      fragmentShader: `${header} void main(){ ${fragment} }`,
    });
  }

  function instances(geo: THREE.BufferGeometry, mat: THREE.Material, count: number) {
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    g.add(mesh);
    return mesh;
  }

  function animate(mesh: THREE.InstancedMesh, place: (pose: THREE.Object3D, i: number, t: number) => void) {
    const pose = new THREE.Object3D();
    updater = t => {
      for (let i = 0; i < mesh.count; i++) {
        place(pose, i, t);
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }

  function buildDrift(rain: boolean): void {
    const rand = seededRand(rain ? 9041 : 17389), count = rain ? 1800 : 820;
    const positions: number[] = [], seeds: number[] = [];
    for (let i = 0; i < count; i++) {
      const ang = rand() * Math.PI * 2, rad = 2 + Math.sqrt(rand()) * (rain ? 26 : 22);
      positions.push(Math.cos(ang) * rad, rain ? rand() * 18 : 0.45 + rand() * 7.2, Math.sin(ang) * rad);
      if (rain) seeds.push(0.65 + rand() * 1.15, rand());
      else seeds.push(rand() * Math.PI * 2, 0.45 + rand() * 1.35, rand());
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, rain ? 2 : 3));
    const mat = rain ? glow('varying float vAlpha; varying float vHue;', /* glsl */ `
      vec3 p = position;
      // Rain rises UPWARD out of the black mirror water into the eclipse sky
      float h = mod(p.y + uTime * (2.4 + 2.2 * aSeed.x), 18.0);
      p.y = h;
      p.x += sin(uTime * 0.45 + aSeed.y * 12.0 + h * 0.14) * 0.24;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float dist = max(1.2, -mv.z);
      vAlpha = smoothstep(0.0, 1.4, h) * (1.0 - smoothstep(13.0, 18.0, h)) * (1.0 - smoothstep(20.0, 34.0, dist));
      vHue = aSeed.y;
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp((78.0 + 68.0 * aSeed.y) / dist, 4.0, 34.0);
    `, /* glsl */ `
      vec2 q = gl_PointCoord - 0.5;
      float streak = exp(-q.x * q.x * 92.0 - q.y * q.y * 4.2);
      float head = exp(-dot(q - vec2(0.0, -0.28), q - vec2(0.0, -0.28)) * 42.0);
      float glow = streak * 0.95 + head * 1.65;
      if (glow < 0.015) discard;
      vec3 warmCol = mix(vec3(1.65, 1.05, 0.36), vec3(1.45, 0.78, 1.15), vHue * 0.28);
      vec3 coldCol = mix(vec3(0.72, 1.18, 1.65), vec3(1.12, 1.32, 1.65), vHue);
      vec3 col = mix(coldCol, warmCol, uWarmth);
      gl_FragColor = vec4(col * glow * 1.45, clamp(glow * vAlpha, 0.0, 1.0));
    `, 'attribute vec2 aSeed;') : glow('varying float vPulse; varying float vHue;', /* glsl */ `
      vec3 p = position;
      float ph = aSeed.x + uTime * (0.28 + 0.25 * aSeed.y);
      p.x += sin(ph) * 0.72;
      p.y += cos(ph * 0.82 + aSeed.z * 5.0) * 0.58;
      p.z += cos(ph * 0.67) * 0.72;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float dist = max(1.0, -mv.z);
      vPulse = (0.52 + 0.48 * sin(uTime * (0.9 + aSeed.y) + aSeed.x * 3.0)) * (1.0 - smoothstep(18.0, 30.0, dist));
      vHue = aSeed.z;
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp((105.0 + 165.0 * aSeed.y * aSeed.z) / dist, 4.5, 44.0);
    `, /* glsl */ `
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float core = exp(-r2 * 5.2);
      float ring = exp(-pow(abs(sqrt(r2) - 0.68), 2.0) * 24.0) * 0.68;
      vec3 warmPal = vHue < 0.33
        ? vec3(1.65, 1.08, 0.44)
        : (vHue < 0.66 ? vec3(1.38, 0.58, 1.45) : vec3(0.52, 1.38, 1.34));
      vec3 coldPal = mix(vec3(0.56, 1.15, 1.62), vec3(1.04, 0.72, 1.56), vHue);
      vec3 col = mix(coldPal, warmPal, uWarmth);
      float alpha = (core * 0.92 + ring) * vPulse;
      gl_FragColor = vec4(col * (core * 1.45 + ring * 1.25), clamp(alpha, 0.0, 1.0));
    `, 'attribute vec3 aSeed;');
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    g.add(pts);
    const follow = rain ? 0.35 : 0.25;
    updater = (_, cam) => g.position.set(cam.x * follow, 0, cam.z * follow);
  }

  function buildEclipseShards(): void {
    const rand = seededRand(31419), count = 48, amber = new THREE.Color(0xb4692c);
    const geo = new THREE.OctahedronGeometry(0.62, 0).scale(0.62, 2.25, 0.62);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x161422, roughness: 0.18, metalness: 0.92,
      emissive: new THREE.Color(0xc47b36), emissiveIntensity: 1.15,
    });
    const orbits = Array.from({ length: count }, () => ({
      radius: 6.2 + rand() * 19, angle0: rand() * Math.PI * 2, speed: (0.045 + rand() * 0.095) * (rand() < 0.5 ? 1 : -1),
      yBase: 1.8 + rand() * 9.5, yAmp: 0.35 + rand() * 0.95, spinX: (rand() - 0.5) * 0.55,
      spinY: (rand() - 0.5) * 0.72, scale: 0.55 + rand() * 1.35, phase: rand() * Math.PI * 2,
    }));

    animate(instances(geo, mat, count), (pose, i, t) => {
      if (i === 0) {
        mat.emissive.setHex(0x3a7cb8).lerp(amber, uWarmth.value);
        mat.emissiveIntensity = 0.42 + 0.35 * uWarmth.value;
      }
      const o = orbits[i];
      const a = o.angle0 + t * o.speed;
      pose.position.set(Math.cos(a) * o.radius, o.yBase + Math.sin(t * 0.55 + o.phase) * o.yAmp, Math.sin(a) * o.radius);
      pose.rotation.set(o.phase + t * o.spinX, a + t * o.spinY, Math.sin(t * 0.3 + o.phase) * 0.25);
      pose.scale.setScalar(o.scale);
    });
  }

  function buildAuroraRibbons(): void {
    const mat = glow('varying float vWave;', /* glsl */ `
      vec3 p = position;
      p.z -= 11.5 * (p.x/33.0) * (p.x/33.0);
      float wave = sin(uv.x * 12.566 + uTime * 0.36 + p.z * 0.08) * 2.2
                 + cos(uv.x * 6.283 - uTime * 0.24) * 1.3;
      p.z += wave;
      p.y += sin(uv.x * 9.42 + uTime * 0.28) * 1.4;
      vWave = 0.5 + 0.5 * sin(uv.x * 18.85 - uTime * 0.52 + uv.y * 3.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    `, /* glsl */ `
      // Vertical curtain folds fading cleanly at top, bottom, and horizontal tips
      float vFade = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.32, 1.0, vUv.y));
      float hFade = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
      float rays = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(vUv.x * 58.0 + uTime * 0.42 + sin(vUv.x * 13.0) * 2.4), 2.2);
      float shimmer = 0.65 + 0.35 * vWave;
      vec3 cLow = mix(vec3(0.18, 0.88, 0.92), vec3(1.08, 0.62, 0.26), uWarmth * 0.65);
      vec3 cMid = mix(vec3(0.46, 0.36, 1.12), vec3(0.92, 0.34, 0.94), uWarmth * 0.72);
      vec3 cTop = vec3(0.24, 0.58, 1.05);
      vec3 col = mix(cLow, cMid, smoothstep(0.12, 0.58, vUv.y));
      col = mix(col, cTop, smoothstep(0.55, 0.95, vUv.y));
      float alpha = vFade * hFade * rays * shimmer * 0.44;
      gl_FragColor = vec4(col * (0.85 + 0.48 * rays), clamp(alpha, 0.0, 1.0));
    `);
    const configs = [[0, 12.8, -26, 0.08], [-16, 14.2, -16, 0.72], [16, 13.6, -14, -0.68]];
    for (const [x, y, z, rotY] of configs) {
      const plane = new THREE.PlaneGeometry(58, 11, 72, 12);
      const mesh = new THREE.Mesh(plane, mat);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rotY;
      mesh.frustumCulled = false;
      g.add(mesh);
    }

    updater = t => { g.rotation.y = Math.sin(t * 0.045) * 0.14; };
  }

  function buildCelestialRings(): void {
    const ringMat = glow('', /* glsl */ `
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    `, /* glsl */ `
      float ticks = exp(-pow(abs(fract(vUv.x * 72.0) - 0.5), 2.0) * 180.0);
      float major = exp(-pow(abs(fract(vUv.x * 12.0) - 0.5), 2.0) * 120.0);
      float pulse = 0.55 + 0.45 * sin(vUv.x * 18.85 - uTime * 1.1);
      float rim = 1.0 - abs(vUv.y - 0.5) * 2.0;
      vec3 warm = mix(vec3(1.25, 0.82, 0.34), vec3(0.92, 0.52, 1.12), 0.32 * pulse);
      vec3 cold = vec3(0.46, 0.92, 1.25);
      vec3 col = mix(cold, warm, uWarmth);
      float glow = (0.28 + 0.45 * ticks + 0.72 * major) * smoothstep(0.0, 0.4, rim);
      gl_FragColor = vec4(col * glow, clamp(glow * 0.65, 0.0, 1.0));
    `);
    const rings: THREE.Mesh[] = [];
    const specs: Array<[number, number, number, number, number]> = [
      [19.5, 0.12, 0.42, 0.25, 11.5],
      [24.0, 0.14, -0.58, 0.48, 12.5],
      [14.8, 0.09, 0.82, -0.35, 10.2],
    ];
    for (const [r, tube, rx, rz, y] of specs) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 160), ringMat);
      m.position.set(0, y, -10);
      m.rotation.set(rx, 0, rz);
      m.frustumCulled = false;
      g.add(m);
      rings.push(m);
    }

    updater = (t) => {
      rings[0].rotation.y = t * 0.14;
      rings[1].rotation.y = -t * 0.11;
      rings[1].rotation.x = -0.58 + Math.sin(t * 0.22) * 0.12;
      rings[2].rotation.y = t * 0.19;
      rings[2].rotation.z = -0.35 + Math.cos(t * 0.18) * 0.16;
    };
  }

  function buildEmberLanterns(): void {
    const rand = seededRand(44119), count = 88, amber = new THREE.Color(0xffbe68);
    const geo = new THREE.CylinderGeometry(0.18, 0.13, 0.46, 8, 1, false);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffc676, transparent: true, opacity: 0.86,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const lanterns = Array.from({ length: count }, () => ({
      x: (rand() - 0.5) * 44, y0: rand() * 16, z: (rand() - 0.5) * 44 - 6,
      speed: 0.35 + rand() * 0.65, swayAmp: 0.4 + rand() * 0.9, phase: rand() * Math.PI * 2,
      scale: 0.65 + rand() * 1.15,
    }));
    animate(instances(geo, mat, count), (pose, i, t) => {
      if (i === 0) mat.color.setHex(0x88d4ff).lerp(amber, uWarmth.value);
      const l = lanterns[i];
      const y = 0.6 + ((l.y0 + t * l.speed) % 16.5);
      pose.position.set(l.x + Math.sin(t * 0.52 + l.phase) * l.swayAmp, y, l.z + Math.cos(t * 0.41 + l.phase) * l.swayAmp);
      pose.rotation.set(Math.sin(t * 0.7 + l.phase) * 0.08, t * 0.25 + l.phase, Math.cos(t * 0.6 + l.phase) * 0.08);
      pose.scale.setScalar(l.scale * (0.9 + 0.12 * Math.sin(t * 2.1 + l.phase)));
    });
  }

  function buildMemoryFrames(): void {
    const rand = seededRand(14179), count = 36;
    const geo = new THREE.PlaneGeometry(1.75, 1.18);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = rand();
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    const mat = glow('varying float vSeed;', /* glsl */ `
      vSeed = aSeed;
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    `, /* glsl */ `
      vec2 d = min(vUv, 1.0 - vUv);
      float edge = min(d.x * 1.48, d.y);
      float frame = 1.0 - smoothstep(0.025, 0.055, edge);
      float innerGlass = smoothstep(0.04, 0.08, edge);

      // Soft memory exposure horizon + drifting photographic grain inside each floating glass slide
      float horizon = exp(-pow(abs(vUv.y - (0.36 + 0.22 * vSeed)) * 4.5, 2.0));
      float cloud = 0.5 + 0.5 * sin(vUv.x * 7.5 + vSeed * 19.0 + uTime * 0.45) * cos(vUv.y * 5.2 - uTime * 0.32);
      float orb = exp(-length(vUv - vec2(0.32 + 0.36 * fract(vSeed * 7.3), 0.58)) * 5.2);
      float exposure = (0.14 + 0.36 * horizon + 0.24 * cloud + 0.55 * orb) * innerGlass;
      vec3 warmCol = mix(vec3(0.88, 0.48, 0.32), vec3(1.18, 0.88, 0.52), clamp(horizon + orb, 0.0, 1.0));
      vec3 coldCol = mix(vec3(0.36, 0.68, 1.08), vec3(0.76, 0.94, 1.18), clamp(horizon + orb, 0.0, 1.0));
      vec3 tint = mix(coldCol, warmCol, uWarmth);
      vec3 borderCol = mix(vec3(0.62, 0.90, 1.15), vec3(1.22, 0.92, 0.54), uWarmth);
      vec3 col = tint * exposure * 0.62 + borderCol * frame * 0.85;
      float alpha = clamp(exposure * 0.42 + frame * 0.68, 0.0, 0.92);
      gl_FragColor = vec4(col, alpha);
    `, 'attribute float aSeed;');
    const slides = Array.from({ length: count }, (_, idx) => ({
      a0: (idx / count) * Math.PI * 2 + rand() * 0.35, radius: 9.5 + rand() * 14.5, y0: rand() * 11.5,
      speedA: (rand() < 0.5 ? 1 : -1) * (0.045 + rand() * 0.055), speedY: 0.16 + rand() * 0.24, phase: rand() * Math.PI * 2,
      scale: 0.72 + rand() * 0.78,
    }));
    animate(instances(geo, mat, count), (pose, i, t) => {
      const s = slides[i];
      const a = s.a0 + t * s.speedA;
      const y = 1.6 + ((s.y0 + t * s.speedY) % 12.2);
      pose.position.set(Math.cos(a) * s.radius, y, Math.sin(a) * s.radius - 6);
      pose.rotation.set(Math.sin(t * 0.38 + s.phase) * 0.12, -a + Math.PI * 0.5 + Math.sin(t * 0.25 + s.phase) * 0.28, Math.cos(t * 0.31 + s.phase) * 0.09);
      pose.scale.setScalar(s.scale);
    });
  }

  // Astral Medusae. Each bell and its twelve streamers share one swimming phase.
  function buildMedusae(): void {
    const swim = /* glsl */ `
      float seed = instanceMatrix[3].z;
      float beat = seed + uTime * (1.34 + 0.19 * sin(seed));
      float squeeze = 0.5 + 0.5 * sin(beat);
      vec3 drift = vec3(0.52*sin(seed + uTime*0.21), 0.42*cos(seed + uTime*0.35) + 0.12*squeeze,
                        0.53*cos(seed + uTime*0.17));
    `;
    const palette = /* glsl */ `
      float warm = smoothstep(0.28, 0.9, uWarmth);
      vec3 pearl = mix(vec3(0.24,1.42,1.82), vec3(1.72,0.87,0.35), warm);
      vec3 silk = mix(vec3(0.12,0.45,1.22), vec3(1.1,0.26,0.83), warm);
    `;
    const bell = glow('varying float facing, pulse;', swim + /* glsl */ `
      vec3 p = position;
      float hem = 1.0 - smoothstep(0.0,0.48,uv.y);
      float scallop = cos(75.39822 * uv.x);
      p.xz *= 1.0 - (0.08 + 0.16*hem)*squeeze + 0.037*scallop*hem;
      p.y += 0.13*squeeze*uv.y + hem*0.064*scallop;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p + drift,1.0);
      facing = dot(normalMatrix * normal, view.xyz / max(length(view.xyz),0.001));
      pulse = 0.5 + 0.5*sin(beat - uv.y*4.0);
      gl_Position = projectionMatrix * view;
    `, palette + /* glsl */ `
      float rim = pow(max(0.0,1.0-abs(facing)),2.4);
      float rib = vUv.x*75.39822 + sin(vUv.y*11.0 + pulse)*0.63;
      float vein = exp(-7.0*abs(sin(rib*0.5))) * (1.0-smoothstep(0.55,0.96,vUv.y));
      float light = 0.075 + rim*0.59 + vein*(0.14+0.38*pulse) + 0.62*exp(-vUv.y*39.0);
      vec3 hue = mix(silk,pearl,0.5+0.5*cos(vUv.y*6.2 + rim*3.0 - pulse));
      gl_FragColor = vec4(hue + rim*0.32, min(light,1.0));
    `);
    const tails = glow('varying float wave;', swim + /* glsl */ `
      float id = float(gl_InstanceID % 12), a = id*0.523599, d = 1.0-uv.y;
      float lag = beat - d*5.2, reach = 2.45 + 0.65*cos(id*2.7 + seed);
      vec2 ring = vec2(sin(a),cos(a)) * (0.89 - 0.20*squeeze) * (1.0-0.64*d);
      vec2 sway = d * (0.47*vec2(sin(lag),cos(lag)) + 0.22*vec2(cos(2.0*lag+a),sin(lag-a)));
      vec3 p = vec3(ring.x+sway.x, 0.09-d*reach, ring.y+sway.y);
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p + drift,1.0);
      wave = 0.5+0.5*cos(2.2*lag+a);
      float width = instanceMatrix[0].x * (0.082-0.059*d+0.027*wave+0.047*exp(-uv.y*42.0));
      view.x += position.x * max(width, -view.z * (0.0045-0.0015*d));
      gl_Position = projectionMatrix * view;
    `, palette + /* glsl */ `
      float tip = exp(-vUv.y*52.0), thread = 1.0-smoothstep(0.03,0.5,abs(vUv.x-0.5));
      gl_FragColor = vec4(mix(silk,pearl,wave)+tip, thread*(0.22+0.22*wave+0.55*tip));
    `);
    const profile = [[0.81,0],[0.93,0.06],[1,0.2],[0.98,0.34],[0.9,0.51],[0.76,0.66],[0.54,0.77],[0.28,0.84],[0,0.86]];
    // Stagger silhouettes between the colonnades. Even at full drift and
    // extension the nearest bell and streamers stay outside |x| = 5.5.
    const shoal = [
      [-13.9,10.5,29,1.65], [11.3,6.5,27.7,1.03], [-10,8.4,22,1.68], [12.9,11,21.4,1.59],
      [-14,7.3,11.7,0.95], [9.4,10.8,11.9,1.67], [-14.4,4.2,4.7,0.83], [14,4.8,5.9,1.1],
      [-9.5,9.6,-0.8,1.26], [10.2,4.9,-0.7,1.08], [-11.3,10.5,-9.1,1.6], [9.3,7.3,-11.6,1.59],
      [-12.2,6.1,-18.3,1.35], [15.3,10.9,-17.8,1.3], [-9.5,9.4,-24.6,1.88], [14,6,-27.9,1.23],
      [-9,5.1,-34.8,1.12], [10.3,6.8,-33,1.72],
    ];
    const bells = instances(new THREE.LatheGeometry(profile.map(([r,y]) => new THREE.Vector2(r,y)), 72), bell, shoal.length);
    const ribbons = instances(new THREE.PlaneGeometry(1,1,1,32), tails, shoal.length * 12);
    const pose = new THREE.Matrix4();
    shoal.forEach(([x, y, z, size], i) => {
      pose.makeScale(size, size, size).setPosition(x, y, z);
      bells.setMatrixAt(i, pose);
      for (let j = 0; j < 12; j++) ribbons.setMatrixAt(i*12+j, pose);
    });
  }

  // Horizon Wormhole. Polar UVs follow two flared annuli into the throat, with no angle singularity.
  function buildVortex(): void {
    g.position.set(0,14.5,-28);
    g.rotation.x = 0.29;
    // Attenuate even a bright fogged sky behind the caustics before adding light.
    const shadow = glow('', /* glsl */ `
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    `, /* glsl */ `
      float r = length(vUv-0.5)*2.0;
      gl_FragColor = vec4(0.002,0.001,0.008,1.0-smoothstep(0.36,1.0,r));
    `);
    shadow.blending = THREE.NormalBlending;
    const disk = new THREE.Mesh(new THREE.CircleGeometry(12.4,128), shadow);
    disk.renderOrder = -1;
    g.add(disk);
    const veil = glow('varying float layer;', /* glsl */ `
      layer = float(gl_InstanceID);
      float a = uv.x * 6.2831853, d = uv.y;
      float r = 4.12 + d*(8.3-2.8*layer);
      float z = 0.04 + d*(1.9-3.1*layer) + d*0.45*sin(a*3.0+d*8.0-uTime*0.38);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(r*cos(a),r*sin(a),z,1.0);
    `, /* glsl */ `
      float a = vUv.x*6.2831853, d = vUv.y, t = uTime*(0.32-0.47*layer);
      float flow = 3.0*a + 12.0*log(1.0+4.0*d) - t + 0.7*sin(a*5.0-t+d*9.0);
      float folds = d + d*0.074*sin(flow) + 0.008*sin(a*6.0+t);
      float arc = abs(folds-0.047), rim = exp(-arc*165.0) + 0.31*exp(-arc*24.0);
      float ripple = exp(-32.0*abs(folds-0.22)) + 0.63*exp(-78.0*abs(folds-0.47));
      float silk = 0.5+0.5*cos(flow+0.45*sin(2.0*flow+t));
      float hair = 0.5+0.5*cos(172.0*folds + 1.5*sin(3.0*flow));
      float light = 1.56*rim + (0.045+0.25*silk*silk)*(0.35+hair+1.46*ripple);
      float glint = 0.5+0.5*cos(flow+2.0*folds);
      vec3 gold = mix(vec3(0.65,0.16,0.93),vec3(1.74,0.88,0.24),glint);
      vec3 ice = mix(vec3(0.08,0.26,1.24),vec3(0.88,1.24,1.55),glint);
      vec3 hue = mix(ice,gold,smoothstep(0.28,0.9,uWarmth)) + rim*0.36;
      gl_FragColor = vec4(hue*light,smoothstep(0.0,0.032,d)*(1.0-smoothstep(0.34,1.0,d)));
    `);
    instances(new THREE.PlaneGeometry(1,1,144,24), veil, 2);
    const dust = glow('varying float hue;', /* glsl */ `
      float r = max(position.x, 0.001), a = position.y + uTime*2.6/r;
      hue = position.z;
      vec4 view = modelViewMatrix * vec4(r*cos(a),r*sin(a),0.5+1.1*sin(3.0*a+hue*12.0),1.0);
      gl_Position = projectionMatrix * view;
      gl_PointSize = clamp((95.0+144.0*hue)/max(1.0,-view.z),2.0,9.0);
    `, /* glsl */ `
      vec2 q = gl_PointCoord-0.5;
      vec3 prism = 1.0+0.66*cos(hue*6.28+vec3(0.0,2.1,4.2));
      gl_FragColor = vec4(prism*1.6,exp(-dot(q,q)*32.0));
    `);
    const rand = seededRand(1537), points = new THREE.BufferGeometry();
    points.setFromPoints(Array.from({ length: 420 }, () => new THREE.Vector3(4.8+6*rand()**2, rand()*6.283, rand())));
    g.add(new THREE.Points(points, dust));
    updater = t => g.scale.setScalar(1+0.024*Math.sin(t*0.55));
  }

  function buildChimes(): void {
    // Pivot at the crown. The second UV band identifies the brushed metal.
    const parts: THREE.BufferGeometry[] = [];
    function brass(part: THREE.BufferGeometry) {
      const uv = part.getAttribute('uv');
      for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) + 2);
      parts.push(part.toNonIndexed());
    }
    brass(new THREE.TorusGeometry(0.23, 0.024, 6, 32));
    brass(new THREE.TorusGeometry(0.76, 0.028, 6, 48).rotateX(Math.PI / 2).translate(0, -0.83, 0));
    brass(new THREE.TorusGeometry(0.60, 0.014, 6, 48).rotateX(Math.PI / 2).translate(0, -0.7, 0));
    const cut = [[0, 0], [0.132, 0.14], [0.132, 0.9], [0.079, 0.977], [0, 1]];
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3, x = 0.76 * Math.sin(a), z = 0.76 * Math.cos(a);
      const drop = 0.24 + i * 0.085, length = 1.16 + i * 0.21;
      if (i % 2 === 0) {
        brass(new THREE.CylinderGeometry(0.011, 0.011, 0.97, 5)
          .rotateX(-0.9).rotateY(a).translate(x / 2, -0.53, z / 2));
      }
      brass(new THREE.CylinderGeometry(0.012, 0.012, drop, 5).translate(x, -0.83 - drop / 2, z));
      const rod = new THREE.LatheGeometry(cut.map(([r, h]) => new THREE.Vector2(r, h * length)), 6)
        .translate(x, -0.83 - drop - length, z).toNonIndexed();
      rod.computeVertexNormals();
      parts.push(rod);
    }
    const mat = glow('varying float incidence, phase;', /* glsl */ `
      vec4 view = modelViewMatrix * instanceMatrix * vec4(position,1.0);
      vec3 n = normalize(normalMatrix * mat3(instanceMatrix) * normal);
      incidence = abs(dot(n,normalize(view.xyz)));
      phase = 0.52 * dot(instanceMatrix[3].xz,vec2(0.6,0.8)) + position.y*3.1 - uTime*1.35;
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth);
      float wave = phase + 0.42*sin(phase*2.0 + uTime*0.52);
      float focus = pow(0.5+0.5*cos(wave),9.0);
      vec3 gold = mix(vec3(0.58,0.86,1.25),vec3(1.48,0.84,0.27),warm);
      if (vUv.y > 1.5) {
        float brush = 0.76 + 0.08*cos(94.25*vUv.y) + 0.64*pow(incidence,8.0);
        gl_FragColor = vec4(gold*brush,0.38 + 0.24*focus);
      } else {
        float edge = exp(-24.0*abs(fract(vUv.x*6.0+0.5)-0.5));
        float rim = pow(max(1.0-incidence,0.0),3.0);
        vec3 film = 0.55+0.45*cos((incidence+0.09*sin(wave))*vec3(13.0,16.0,19.0));
        vec3 prism = mix(vec3(0.08,0.91,1.32),gold,0.5+0.5*sin(wave*0.62+incidence*4.0));
        gl_FragColor = vec4(prism*(0.46+film)+0.34*edge,0.13+0.32*rim+0.36*edge+0.46*focus);
      }
    `);
    const geo = mergeGeometries(parts), rand = seededRand(1914);
    parts.forEach(part => part.dispose());
    const canopy = Array.from({ length: 36 }, (_, i) => ({
      a: (i + 0.5*rand()) * Math.PI / 18, radius: 10 + 6*(i%3) + 6*rand(),
      y: 9.7 + 4.7*rand(), scale: 0.78 + 0.42*rand(),
    }));
    animate(instances(geo, mat, canopy.length), (pose, i, t) => {
      const { a, radius, y, scale } = canopy[i], breeze = t*0.58 - a*3;
      pose.position.set(radius*Math.cos(a), y+0.18*Math.sin(breeze), radius*Math.sin(a));
      pose.rotation.set(0.09*Math.sin(breeze), a+0.28*Math.cos(breeze*0.65), 0.12*Math.cos(breeze));
      pose.scale.setScalar(scale);
    });
  }

  function buildWhales(): void {
    // Four parametric surfaces share a spine along local +Z. Position.z tags
    // each patch so all five swimmers and their wakes fit in one draw.
    const patches = [[72,48], [20,64], [16,48], [48,12]].map(([u, v], part) =>
      new THREE.PlaneGeometry(1, 1, u, v).translate(0, 0, part));
    const geo = mergeGeometries(patches);
    patches.forEach(part => part.dispose());
    const mat = glow('varying vec3 vView; varying float part, beat;', /* glsl */ `
      part = position.z;
      beat = 0.71*uTime + float(gl_InstanceID)*2.4;
      float u = uv.x, side = 2.0*uv.y-1.0, s = abs(side);
      vec3 p;
      if (part < 0.5) {
        float a = uv.y*6.2831853;
        float girth = sqrt(max(0.0,1.0-pow(2.0*abs(u-0.5),2.0))) * (0.32+4.4*(1.0-u)*(1.0-u));
        p = vec3(girth*cos(a)*1.24, girth*sin(a), 10.0-19.0*u);
      } else if (part < 1.5) {
        float chord = 8.6*pow(1.0-s,0.68);
        p = vec3(10.4*side, 0.5*sin(3.14159*u)*(1.0-s), 6.4-10.2*s*s-u*chord);
        p.y += 3.2*s*s*sin(beat-3.1*s-u*0.68*(1.0-s));
      } else if (part < 2.5) {
        float chord = (1.0-s)*(1.7+8.8*s);
        p = vec3(5.2*side, 0.68*s*s, -7.6-4.1*s*s-u*chord);
      } else {
        p = vec3(side*(4.4+1.8*u), 0.55*side+u*sin(beat-7.0*u), -9.0-15.0*u);
      }
      float spine = (10.0-p.z)/19.0;
      p.y += 0.54*cos(5.2*spine) + min(1.0,spine*spine)*1.65*sin(beat-5.8*spine);
      p.x -= 0.011*p.z*p.z;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth);
      vec3 deep = mix(vec3(0.11,0.16,0.92),vec3(0.92,0.19,1.18),warm);
      vec3 sea = mix(vec3(0.06,0.83,1.59),vec3(0.08,1.08,0.92),warm);
      vec3 star = mix(vec3(0.58,1.56,1.84),vec3(1.86,1.24,0.59),warm);
      float u = vUv.x, s = abs(2.0*vUv.y-1.0);
      float pulse = 0.5+0.5*cos(beat-8.0*u-3.0*s);
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float fresnel = pow(max(0.0,1.0-abs(dot(normalize(vView),n))),2.4);
      if (part > 2.5) {
        float d = s-0.56-0.13*sin(9.0*u-beat);
        float mist = exp(-24.0*d*d) + 0.45*exp(-16.0*s*s);
        vec2 cell = vec2(u*46.0-uTime*2.7,vUv.y*23.0);
        float seed = fract(sin(dot(floor(cell),vec2(12.98,78.23)))*4375.5);
        float dust = step(0.78,seed)*exp(-23.0*pow(length(fract(cell)-0.5),2.0));
        float fade = smoothstep(0.0,0.13,u)*(1.0-smoothstep(0.12,1.0,u));
        gl_FragColor = vec4(mix(deep,sea,pulse)*0.22+star*(dust+0.3*exp(-70.0*abs(d))),mist*fade);
      } else {
        bool body = part < 0.5;
        float arc = body ? cos(6.2831853*vUv.y) : s;
        float rib = body ? u*17.0-0.65*arc*arc : (u+0.18*sin(s*3.14))*9.0;
        float line = abs(fract(rib+0.5)-0.5);
        float thread = exp(-line*20.0);
        float knots = exp(-15.0*abs(sin(arc*12.56+sin(floor(rib+0.5)*7.0))));
        float border = body ? 0.0 : exp(-48.0*min(u,1.0-u));
        float rim = fresnel + 0.64*border;
        vec3 hue = mix(deep,sea,0.43+0.43*sin(5.4*u+arc*2.1+beat*0.48));
        vec3 light = hue*(0.14+0.09*pulse) + mix(sea,star,0.32*warm*pulse)*rim*0.52;
        light += star*(thread*(0.15+0.37*pulse+1.42*knots)+0.29*rim*rim);
        // A paired beacon just above the throat. Fade the fins inside the rib cage.
        float eye = length(vec2((u-0.132)*2.8,abs(vUv.y-0.75)-0.21));
        if (body) light += star*(exp(-eye*58.0)+1.4*exp(-eye*eye*18000.0));
        float opacity = body ? 0.81 : (part < 1.5 ? smoothstep(0.09,0.34,s) : 0.96);
        gl_FragColor = vec4(light,opacity);
      }
    `);
    const pod = [[39,44,20.5,1.12], [34,40,26,0.86], [45,39,27.5,1.03], [39,35,21,0.92], [40,44,24,1.08]];
    const target = new THREE.Vector3();
    animate(instances(geo, mat, pod.length), (pose, i, t) => {
      const [rx, rz, y, size] = pod[i], a = -1.73 + i*2*Math.PI/pod.length + t*0.034;
      const rise = 2*a + i;
      pose.position.set(rx*Math.cos(a), y+1.4*Math.sin(rise), rz*Math.sin(a));
      // Analytic tangent, including the vertical component of the glide.
      target.set(-rx*Math.sin(a), 2.8*Math.cos(rise), rz*Math.cos(a)).add(pose.position);
      pose.lookAt(target);
      pose.scale.setScalar(size);
    });
  }

  function buildStarMoths(): void {
    // Each fan runs from the leading edge down to a long lunar swallowtail.
    // The last radial band carries dust beyond the cut-glass edge.
    const outline = [
      [0.04,0.26], [0.38,0.58], [0.73,0.74], [1,0.76], [0.96,0.53], [1.01,0.39],
      [0.92,0.28], [0.94,0.16], [0.79,0.09], [0.55,0.02], [0.78,-0.09],
      [0.82,-0.24], [0.73,-0.32], [0.69,-0.46], [0.64,-0.98], [0.43,-0.49],
      [0.29,-0.52], [0.16,-0.4], [0.04,-0.27],
    ];
    const vertices: number[] = [], coords: number[] = [], indices: number[] = [];
    function strip(x: number, y: number, u: number, v: number, stride: number) {
      const i = vertices.length / 3;
      vertices.push(x, y, 0);
      coords.push(u, v);
      if (stride) indices.push(i-stride-1, i-stride, i, i, i-1, i-stride-1);
    }
    for (const sign of [-1, 1]) {
      const spans = [0, 0.35, 0.72, 1, 1.36];
      outline.forEach(([x, y], j) => spans.forEach((v, k) =>
        strip(sign*x*v, y*v, j, v, j && k ? spans.length : 0)));
      // Half of the tapered abdomen and a filament curling out from the head.
      [[0,-0.45],[0.036,-0.09],[0.058,0.12],[0.032,0.24],[0,0.28]].forEach(([w,y], j) => {
        strip(0, y, -1, 0, 0);
        strip(sign*w, y, -1, 1, j ? 2 : 0);
      });
      [[0,0.2],[0.06,0.39],[0.18,0.51]].forEach(([x,y], j) => {
        strip(sign*x, y, -1, 0, 0);
        strip(sign*(x+0.013), y, -1, 1, j ? 2 : 0);
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setIndex(indices);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(coords, 2));
    const mat = glow('varying vec3 vView; varying float phase, fade;', /* glsl */ `
      phase = float(gl_InstanceID)*2.39996;
      float beat = phase + uTime*(10.2+3.1*sin(3.2*phase)) - 0.48*abs(position.x);
      float flap = 0.34 + 0.79*sin(beat) + 0.16*sin(2.0*beat+0.6);
      vec3 p = vec3(position.x*cos(flap),position.y,abs(position.x)*sin(flap));
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      // Fade the entire animal before even the dust band can touch the near plane.
      fade = smoothstep(1.7,3.0,length((modelViewMatrix * instanceMatrix[3]).xyz));
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth), u = vUv.x, r = vUv.y;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float angle = abs(dot(n,normalize(vView)));
      float film = 0.5+0.5*cos(8.0*angle+5.0*r+phase+0.36*u);
      vec3 blue = mix(vec3(0.09,0.28,1.35),vec3(0.64,0.15,1.38),warm);
      vec3 silk = mix(blue,vec3(0.08,1.32,1.45),film);
      vec3 gold = mix(vec3(0.88,1.39,1.86),vec3(1.96,0.98,0.21),warm);
      float edge = exp(-24.0*abs(r-1.0));
      float rib = u+0.37*sin(4.0*r+0.55*u);
      float vein = exp(-14.0*abs(fract(rib+0.5)-0.5));
      float eye = length(vec2((u-12.5)*0.12,r-0.64));
      float crescent = exp(-66.0*abs(eye-0.135));
      vec2 grain = vec2(u*3.0,r*21.0);
      float seed = fract(sin(dot(floor(grain),vec2(31.7,57.1)))*157.3);
      float spark = pow(0.5+0.5*cos(phase+seed*62.8+uTime*3.7),12.0);
      float dust = spark*exp(-21.0*pow(length(fract(grain)-0.5),2.0));
      vec3 light = silk*(0.39+0.35*film) + gold*(0.44*vein+0.85*crescent);
      if (r > 1.0) light = silk*0.16*exp(-9.0*(r-1.0));
      light += gold*(0.64*edge + 1.6*dust*(1.0-smoothstep(1.0,1.36,r)));
      if (u < 0.0) light = gold*(1.6-r);
      gl_FragColor = vec4(light,fade*(0.61+0.29*warm));
    `);
    const rand = seededRand(3172);
    const swarm = Array.from({ length: 72 }, (_, i) => ({
      a: i*2.39996, radius: 5.65+21.2*rand(), speed: (rand()<0.5 ? -1 : 1)*(0.55+0.84*rand()),
      y: 2.3+8*rand()**1.6, phase: rand()*6.283, size: 0.34+0.43*rand(),
    }));
    animate(instances(geo, mat, swarm.length), (pose, i, t) => {
      const m = swarm[i], drift = m.phase+t*0.67;
      const a = m.a+(t*m.speed+0.48*Math.sin(drift))/m.radius, r = m.radius+1.15*Math.cos(drift);
      pose.position.set(Math.sin(a)*r, m.y+0.53*Math.sin(1.6*drift)+0.17*Math.sin(3.8*drift), Math.cos(a)*r);
      pose.rotation.set(-0.49+0.36*Math.cos(drift), a+0.53*Math.sin(drift), -m.speed*0.78, 'YXZ');
      pose.scale.setScalar(m.size);
    });
  }

  function buildFountains(): void {
    // Both surfaces sample the same tapered spiral. Height is stored in the
    // vertical scale so the crown and stream can breathe together on the GPU.
    const spiral = /* glsl */ `
      vec3 base = instanceMatrix[3].xyz;
      float seed = dot(base.xz,vec2(1.7,2.4));
      float clock = (0.53+0.12*cos(seed))*uTime;
      float height = instanceMatrix[1].y + 0.19*sin(clock+seed);
      float a = seed + sign(base.x)*((8.4+1.6*sin(seed))*h-clock);
      vec2 radial = vec2(cos(a),sin(a));
      float waist = sin(3.14159*h);
      vec2 axis = (0.26+0.82*waist)*radial;
      vec3 p = base + vec3(axis.x,h*height,axis.y);
    `;
    const palette = /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth);
      vec3 water = mix(vec3(0.06,0.29,1.08),vec3(0.06,0.89,0.92),warm);
      vec3 pearl = mix(vec3(0.65,1.23,1.86),vec3(1.77,0.94,0.31),warm);
    `;
    const stream = glow('varying float flow; varying vec3 vView;', /* glsl */ `
      float h = uv.y, x = uv.x*2.0-1.0;
    ` + spiral + /* glsl */ `
      flow = h*23.0-clock*4.3+seed;
      float width = 0.11+0.35*waist+0.29*exp(-h*24.0)+0.05*sin(flow);
      float curl = 2.8*h+0.43*sin(flow*0.49)+0.48*x;
      p.xz += x*width*vec2(cos(a+curl),sin(a+curl));
      vec4 view = modelViewMatrix * vec4(p,1.0);
      vView = view.xyz;
      gl_Position = projectionMatrix * view;
    `, palette + /* glsl */ `
      float x = 2.0*vUv.x-1.0;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float rim = pow(max(0.0,1.0-abs(dot(normalize(vView),n))),3.0);
      float wave = flow+0.8*x*x+0.28*sin(flow*2.0+x);
      float pulse = pow(0.5+0.5*cos(wave),8.0);
      float ripple = sin(5.0*wave+4.0*x);
      float meniscus = exp(-17.0*abs(abs(x)-0.9-0.045*ripple));
      float streak = exp(-15.0*abs(x-0.38*sin(wave*0.64)-0.07*ripple));
      vec3 light = water*(0.21+0.41*rim+0.14*ripple+0.33*pulse);
      light += pearl*(0.13+0.68*meniscus+0.45*streak+0.32*rim)*(0.58+1.14*pulse);
      gl_FragColor = vec4(light,0.86);
    `);
    const droplets = 12, beadsPerSite = droplets + 1;
    const drops = glow('varying vec3 vNormal, vView; varying float flash;', /* glsl */ `
      float id = float(gl_InstanceID % ${beadsPerSite});
      bool crown = id == 0.0;
      float h = crown ? 1.0 : fract(id/${droplets}.0+uTime*0.074+instanceMatrix[3].x);
    ` + spiral + /* glsl */ `
      float orbit = id*2.4+clock+h*4.0;
      float size = crown ? 0.38+0.05*sin(orbit) : (0.045+0.066*fract(id*0.62))*smoothstep(0.0,0.16,waist);
      if (!crown) p.xz += (0.43+0.33*waist)*vec2(sin(orbit),cos(orbit));
      float stretch = crown ? 1.0+0.08*cos(orbit) : 1.38;
      p += position*size*vec3(1.0,stretch,1.0);
      vNormal = normalMatrix * vec3(normal.x,normal.y/stretch,normal.z);
      flash = 0.5+0.5*cos(orbit*2.0+seed);
      vec4 view = modelViewMatrix * vec4(p,1.0);
      vView = view.xyz;
      gl_Position = projectionMatrix * view;
    `, palette + /* glsl */ `
      vec3 n = normalize(vNormal);
      vec3 ray = reflect(normalize(vView),n);
      float rim = pow(max(0.0,1.0-abs(dot(n,normalize(vView)))),2.0);
      float horizon = exp(-7.0*abs(ray.y+0.17*sin(5.0*ray.x+flash)));
      float glint = pow(max(0.0,dot(ray,normalize(vec3(-0.4,0.7,0.5)))),16.0);
      vec3 light = mix(water,pearl,0.5+0.5*ray.y)*(0.28+0.32*flash);
      gl_FragColor = vec4(light+pearl*(1.3*rim+horizon)+2.4*glint,0.96);
    `);
    drops.side = THREE.FrontSide;
    // Reserve a 2 m spray radius around each site, clear of the 8.5 m plaza,
    // both hub axes and the winding pilgrimage path (|x| <= 5.15 m).
    const sites = [[9,6.8],[8.2,15],[10.7,22.6],[15.2,9.3],[17.6,18.1],[23.6,6.7]];
    const ribbons = instances(new THREE.PlaneGeometry(1,1,6,96), stream, sites.length*4);
    const beads = instances(new THREE.SphereGeometry(1,20,12), drops, ribbons.count*beadsPerSite);
    const pose = new THREE.Matrix4(), rand = seededRand(6541);
    for (let i = 0; i < ribbons.count; i++) {
      const quadrant = Math.floor(i/sites.length), [x,z] = sites[i%sites.length];
      // The tallest crown just grazes 14 m at full extension.
      const height = z > 22 ? 13.29 : 6.5+6.7*rand();
      pose.makeScale(1,height,1).setPosition(quadrant%2 ? -x : x, 0.05, quadrant < 2 ? z : -z);
      ribbons.setMatrixAt(i,pose);
      for (let j = 0; j < beadsPerSite; j++) beads.setMatrixAt(i*beadsPerSite+j,pose);
    }
  }

  function buildRosePetals(): void {
    // Radial cuts follow a rose's folded lip. The last two cuts turn back
    // through the light, forming a narrow bevel around the cupped glass.
    const cuts = [0, 0.26, 0.51, 0.74, 0.91, 0.96, 1];
    const geo = new THREE.PlaneGeometry(1, 1, 32, cuts.length-1);
    const uv = geo.getAttribute('uv'), pos = geo.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const a = uv.getX(i)*2*Math.PI, r = cuts[Math.round(uv.getY(i)*(cuts.length-1))];
      const tip = Math.cos(a), x = r*Math.sin(a)*(0.56+0.22*tip);
      const y = r*(0.78*tip-0.13*Math.max(0,tip)**24+0.035*Math.sin(3*a));
      const cup = 0.53*x*x + 0.21*y*y + 0.18*x*y + 0.05*r*r*Math.cos(5*a);
      pos.setXYZ(i, x, y, cup-0.95*Math.max(0,r-0.96));
      uv.setY(i, r);
    }
    const mat = glow('varying vec3 vView; varying vec2 petal; varying float phase, fade;', /* glsl */ `
      vec4 view = modelViewMatrix * instanceMatrix * vec4(position,1.0);
      vView = view.xyz;
      petal = position.xy;
      phase = float(gl_InstanceID)*2.39996;
      float y = instanceMatrix[3].y;
      fade = smoothstep(0.9,2.4,y)*(1.0-smoothstep(14.0,18.0,y));
      fade *= smoothstep(2.4,4.2,length((modelViewMatrix * instanceMatrix[3]).xyz));
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth), r = vUv.y;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      vec3 eye = normalize(vView), ray = reflect(eye,n);
      float incidence = abs(dot(eye,n));
      float rib = atan(petal.x,petal.y+0.83)*6.0+0.32*petal.y;
      float vein = exp(-24.0*abs(fract(rib+0.5)-0.5))*smoothstep(0.0,0.45,0.72-petal.y);
      float thickness = 1.0+0.07*sin(phase+petal.y*5.0)+0.04*cos(6.283*floor(rib+0.5)*0.37);
      vec3 film = 0.5+0.5*cos(vec3(16.0,19.5,23.0)*thickness*sqrt(0.55+0.45*incidence*incidence));
      float tint = 0.5+0.5*sin(phase+2.6*incidence+petal.y*1.6);
      vec3 rose = mix(vec3(0.74,0.06,1.04),vec3(1.37,0.035,0.16),smoothstep(0.0,0.55,tint));
      rose = mix(rose,vec3(1.48,0.61,0.045),smoothstep(0.78,1.0,tint));
      vec3 ice = mix(vec3(0.05,0.28,1.35),vec3(0.71,1.12,1.36),tint);
      vec3 glass = mix(ice,rose,warm)*(0.68+0.54*film);
      vec3 rim = mix(vec3(0.11,0.31,1.68),vec3(0.06,1.48,0.93),film.g);
      glass = mix(glass,rim,0.8*smoothstep(0.66,0.95,r)*(1.0-0.6*incidence));
      vec3 lead = mix(vec3(0.87,1.18,1.5),vec3(1.64,0.91,0.23),warm);
      float bevel = smoothstep(0.95-fwidth(r)*0.5,0.98,r);
      float flash = pow(max(0.0,dot(ray,normalize(vec3(-0.45,0.74,0.51)))),48.0);
      vec3 light = mix(glass,lead*(0.63+0.57*film.r),bevel)+0.28*lead*vein+2.6*flash;
      gl_FragColor = vec4(light,fade*(0.53+0.18*warm+0.27*bevel));
    `);
    mat.blending = THREE.NormalBlending;
    // Keep even the lowest spiral outside both arms, the plaza and the pilgrim path.
    const rand = seededRand(15491);
    const petals = Array.from({ length: 96 }, (_, i) => ({
      x: (i%2 ? -1 : 1)*(10.6+11*rand()), z: (i%4 < 2 ? -1 : 1)*(10.6+21*rand()),
      height: 17.1*rand(), lift: 0.24+0.29*rand(), phase: 6.283*rand(),
      radius: 1.2+1.55*rand(), spin: (rand()<0.5 ? -1 : 1)*(0.16+0.17*rand()), size: 0.56+0.92*rand(),
    }));
    animate(instances(geo, mat, petals.length), (pose, i, t) => {
      const p = petals[i], a = p.phase+p.spin*t;
      const y = 0.9+(p.height+t*p.lift)%17.1;
      pose.position.set(p.x+p.radius*Math.cos(a), y, p.z+p.radius*Math.sin(a));
      pose.rotation.set(0.78*Math.sin(a*1.4)+p.phase, a*1.17, a+0.44*Math.sin(y));
      pose.scale.setScalar(p.size);
    });
  }

  function buildPendulums(): void {
    // Scale a 21 m reference pendulum uniformly about the pivot. Even with
    // full precession the 24 m swing plus bob stays within 8 m of its pivot.
    const sites = [
      [-15,-22,21], [15,-22,19], [-29,-15,23], [29,-15,20],
      [-15,17,18], [15,17,22], [15,34,24],
    ];
    const swing = /* glsl */ `
      float id = float(gl_InstanceID);
      float lengthM = 21.0*instanceMatrix[1].y;
      float phase = uTime*sqrt(9.81/lengthM)+id*3.141593;
      const float amplitude = 0.255;
      float angle = amplitude*sin(phase);
      float yaw = 0.018*uTime;
      mat2 plane = mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
      mat2 tilt = mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    `;
    // A diamond-cut quartz core, stepped brass crown and paired vernier rails.
    const profile = [[0,-1.47],[0.24,-1.12],[0.79,-0.36],[0.86,0],[0.79,0.36],[0.24,1.12],[0,1.47]];
    const quartz = new THREE.LatheGeometry(profile.map(([r,y]) => new THREE.Vector2(r,y)),16).toNonIndexed();
    quartz.computeVertexNormals();
    const parts = [quartz];
    function metal(part: THREE.BufferGeometry, band = 2) {
      const uv = part.getAttribute('uv');
      for (let i = 0; i < uv.count; i++) uv.setY(i,uv.getY(i)+band);
      parts.push(part.toNonIndexed());
    }
    metal(new THREE.CylinderGeometry(0.94,0.94,0.3,64,1,true),4);
    for (const sign of [-1,1]) {
      metal(new THREE.TorusGeometry(0.94,0.044,8,64).rotateX(Math.PI/2).translate(0,sign*0.15,0));
      metal(new THREE.TorusGeometry(0.62,0.029,8,48).rotateX(Math.PI/2).translate(0,sign*0.68,0));
      metal(new THREE.CylinderGeometry(0.25-0.15*sign,0.25+0.15*sign,0.54,24).translate(0,sign*1.23,0));
      metal(new THREE.TorusGeometry(1.13,0.021,6,64).rotateX(Math.PI/2+sign*0.36));
    }
    const bob = glow('varying vec3 vView, vNormal;', swing + /* glsl */ `
      vec3 p = position-vec3(0.0,21.0,0.0), n = normal;
      p.xy = tilt*p.xy; n.xy = tilt*n.xy;
      p.xz = plane*p.xz; n.xz = plane*n.xz;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      vNormal = normalMatrix * mat3(instanceMatrix) * n;
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth);
      vec3 n = normalize(vNormal), eye = normalize(vView), ray = reflect(eye,n);
      float edge = pow(max(0.0,1.0-abs(dot(eye,n))),2.0);
      float sky = 0.5+0.5*ray.y;
      float line = exp(-12.0*abs(ray.y+0.14*ray.x));
      float sun = pow(max(0.0,dot(ray,normalize(vec3(-0.35,0.61,0.71)))),24.0);
      vec3 brass = mix(vec3(0.68,0.82,1.0),vec3(1.0,0.59,0.19),warm);
      vec3 crystal = mix(vec3(0.12,0.83,1.36),vec3(1.54,0.87,0.34),warm);
      vec3 light = brass*(0.16+0.84*sky*sky+line+0.45*edge);
      if (vUv.y < 1.5) {
        float facet = 0.5+0.5*cos(31.0*ray.y+4.0*ray.x);
        float heart = exp(-4.2*abs(vUv.y-0.5));
        light = crystal*(0.14+0.39*facet+0.56*edge+0.78*heart)+vec3(0.63*heart*heart);
      } else if (vUv.y > 3.5) {
        float h = vUv.y-4.0;
        float major = step(0.92,cos(vUv.x*75.398));
        float tick = smoothstep(0.45,0.98,cos(vUv.x*301.593))*step(h,0.43+0.43*major);
        light = light*0.48+brass*tick*1.5;
      }
      gl_FragColor = vec4(light+2.4*sun,1.0);
    `);
    bob.transparent = false;
    bob.depthWrite = true;
    bob.side = THREE.FrontSide;
    bob.blending = THREE.NoBlending;
    const bodies = instances(mergeGeometries(parts),bob,sites.length);
    parts.forEach(part => part.dispose());

    // A ribbon follows the lower finial. Its brightest point lags the bob.
    const trace = glow('varying float strength;', swing + /* glsl */ `
      float x = 2.0*uv.x-1.0;
      mat4 frame = modelViewMatrix * instanceMatrix;
      vec4 view;
      if (position.z > 0.5) {
        float a = amplitude*x, radius = 22.56+0.36*(uv.y-0.5);
        vec3 p = vec3(sin(a)*radius,-cos(a)*radius,0.0);
        p.xz = plane*p.xz;
        view = frame * vec4(p,1.0);
        float wake = exp(-3.4*abs(x-sin(phase-0.26)));
        strength = (0.32+0.78*wake)*(1.0-smoothstep(0.91,1.0,abs(x)));
      } else {
        // Face the filament toward the active camera, including the water pass.
        vec3 axis = vec3(tilt*vec2(0.0,-1.0),0.0);
        axis.xz = plane*axis.xz;
        vec3 down = mat3(frame)*axis;
        view = frame[3]+vec4(down*19.55*(1.0-uv.y),0.0);
        vec3 across = cross(down,frame[3].xyz);
        view.xyz += across/max(length(across),0.001)*x*max(0.012,-view.z*0.00094);
        strength = (0.71+0.21*cos(uv.y*26.0-phase*3.0))*(1.0-smoothstep(0.63,1.0,uv.y));
        vUv.y = -1.0;
      }
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      vec3 hue = mix(vec3(0.44,0.87,1.36),vec3(1.56,0.85,0.25),smoothstep(0.28,0.9,uWarmth));
      float d = abs(vUv.y-0.5);
      float line = vUv.y < 0.0 ? 1.0 : exp(-24.0*d)+0.21*exp(-7.0*d);
      gl_FragColor = vec4(hue,strength*line);
    `);
    const sheets = [new THREE.PlaneGeometry(1,1,1,48),new THREE.PlaneGeometry(1,1,80,1).translate(0,0,1)];
    const traces = instances(mergeGeometries(sheets),trace,sites.length);
    sheets.forEach(sheet => sheet.dispose());
    const pose = new THREE.Matrix4();
    sites.forEach(([x,z,length],i) => {
      pose.makeRotationY(Math.atan2(x,z)).scale(new THREE.Vector3().setScalar(length/21));
      pose.setPosition(x,length+8+(i%3)*0.8,z);
      bodies.setMatrixAt(i,pose);
      traces.setMatrixAt(i,pose);
    });
  }

  return {
    root,
    setMode(next) {
      if (mode === next) return;
      disposeActive();
      mode = next;
      if (next === 'none') return;
      root.add(g);
      if (next === 'inverted_rain') buildDrift(true);
      else if (next === 'starlight_spores') buildDrift(false);
      else if (next === 'eclipse_shards') buildEclipseShards();
      else if (next === 'aurora_ribbons') buildAuroraRibbons();
      else if (next === 'celestial_rings') buildCelestialRings();
      else if (next === 'ember_lanterns') buildEmberLanterns();
      else if (next === 'memory_frames') buildMemoryFrames();
      else if (next === 'biolum_jellyfish') buildMedusae();
      else if (next === 'portal_vortex') buildVortex();
      else if (next === 'crystal_chimes') buildChimes();
      else if (next === 'nebula_whales') buildWhales();
      else if (next === 'prism_butterflies') buildStarMoths();
      else if (next === 'gravity_fountains') buildFountains();
      else if (next === 'stained_rose_petals') buildRosePetals();
      else if (next === 'foucault_pendulums') buildPendulums();
      else if (next === 'droplet_fleet' || next === 'spice_sand_ribbons') {
        buildSciFiAtmosphereFx(next, {
          g, uTime, uWarmth, glow, instances, animate,
          setUpdater: (fn) => { updater = fn; },
        });
      } else if (next === 'calligraphic_ink_rings' || next === 'chrono_sand_vortex') {
        root.remove(g);
        hyperRig.setWarmth(uWarmth.value);
        hyperRig.setMode(next);
        root.add(hyperRig.root);
      } else if (next === 'robed_vigil_choir' || next === 'robed_drifting_echoes') {
        root.remove(g);
        robedRig = buildRobedAtmospherePhenomenon(next);
        robedRig.setWarmth(uWarmth.value);
        root.add(robedRig.root);
      } else if (next === 'celestial_glass_monoliths' || next === 'solar_crown_seraph_rings') {
        root.remove(g);
        surrealRig = createSurrealAtmosphereFx(next);
        surrealRig.setWarmth(uWarmth.value);
        root.add(surrealRig.root);
      }
    },
    getMode: () => mode,
    setWarmth(w) {
      uWarmth.value = THREE.MathUtils.clamp(w, 0, 1);
      hyperRig.setWarmth(uWarmth.value);
      robedRig?.setWarmth(uWarmth.value);
      surrealRig?.setWarmth(uWarmth.value);
    },
    update(t, cameraPos, reducedMotion) {
      if (mode === 'none') return;
      if (mode === 'calligraphic_ink_rings' || mode === 'chrono_sand_vortex') {
        hyperRig.update(t, cameraPos, reducedMotion);
        return;
      }
      if (robedRig) {
        robedRig.update(t, cameraPos, reducedMotion);
        return;
      }
      if (surrealRig) {
        surrealRig.update(t, cameraPos, reducedMotion);
        return;
      }
      if (!reducedMotion) uTime.value = t;
      updater?.(uTime.value, cameraPos);
    },
    dispose() {
      mode = 'none';
      hyperRig.dispose();
      disposeActive();
    },
  };
}

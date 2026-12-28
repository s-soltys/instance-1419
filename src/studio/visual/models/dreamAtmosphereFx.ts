import * as THREE from 'three';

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
  | 'portal_vortex';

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
  let updater: ((t: number, cam: THREE.Vector3) => void) | null = null;

  function disposeActive(): void {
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
    },
    getMode: () => mode,
    setWarmth(w) { uWarmth.value = THREE.MathUtils.clamp(w, 0, 1); },
    update(t, cameraPos, reducedMotion) {
      if (mode === 'none') return;
      if (!reducedMotion) uTime.value = t;
      updater?.(uTime.value, cameraPos);
    },
    dispose() {
      mode = 'none';
      disposeActive();
    },
  };
}

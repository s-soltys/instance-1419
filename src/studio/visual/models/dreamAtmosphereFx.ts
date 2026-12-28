import * as THREE from 'three';

export type DreamAtmosphereFxId =
  | 'none'
  | 'inverted_rain'
  | 'starlight_spores'
  | 'eclipse_shards'
  | 'aurora_ribbons'
  | 'celestial_rings'
  | 'ember_lanterns'
  | 'memory_frames';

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
  let activeGroup: THREE.Group | null = null;
  const uTime = { value: 0 };
  const uWarmth = { value: 0.9 };
  let updater: ((t: number, cam: THREE.Vector3) => void) | null = null;

  function disposeActive(): void {
    if (!activeGroup) return;
    const resources = new Set<THREE.BufferGeometry | THREE.Material>();
    activeGroup.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.InstancedMesh) {
        resources.add(obj.geometry);
        if (Array.isArray(obj.material)) obj.material.forEach((m) => resources.add(m));
        else resources.add(obj.material);
      }
      if (obj instanceof THREE.InstancedMesh) obj.dispose();
    });
    resources.forEach((r) => r.dispose());
    root.remove(activeGroup);
    activeGroup.clear();
    activeGroup = null;
    updater = null;
  }

  function buildInvertedRain(): void {
    const g = new THREE.Group();
    const rand = seededRand(9041);
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 2.0 + Math.sqrt(rand()) * 26;
      positions[i * 3] = Math.cos(ang) * rad;
      positions[i * 3 + 1] = rand() * 18;
      positions[i * 3 + 2] = Math.sin(ang) * rad;
      seeds[i * 2] = 0.65 + rand() * 1.15;
      seeds[i * 2 + 1] = rand();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 2));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime, uWarmth },
      vertexShader: /* glsl */ `
        attribute vec2 aSeed;
        uniform float uTime;
        varying float vAlpha;
        varying float vHue;
        void main() {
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
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uWarmth;
        varying float vAlpha;
        varying float vHue;
        void main() {
          vec2 q = gl_PointCoord - 0.5;
          float streak = exp(-q.x * q.x * 92.0 - q.y * q.y * 4.2);
          float head = exp(-dot(q - vec2(0.0, -0.28), q - vec2(0.0, -0.28)) * 42.0);
          float glow = streak * 0.95 + head * 1.65;
          if (glow < 0.015) discard;
          vec3 warmCol = mix(vec3(1.65, 1.05, 0.36), vec3(1.45, 0.78, 1.15), vHue * 0.28);
          vec3 coldCol = mix(vec3(0.72, 1.18, 1.65), vec3(1.12, 1.32, 1.65), vHue);
          vec3 col = mix(coldCol, warmCol, uWarmth);
          gl_FragColor = vec4(col * glow * 1.45, clamp(glow * vAlpha, 0.0, 1.0));
        }
      `,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    g.add(pts);
    activeGroup = g;
    root.add(g);
    updater = (_t, cam) => {
      g.position.set(cam.x * 0.35, 0, cam.z * 0.35);
    };
  }

  function buildStarlightSpores(): void {
    const g = new THREE.Group();
    const rand = seededRand(17389);
    const count = 820;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 2.0 + Math.sqrt(rand()) * 22;
      positions[i * 3] = Math.cos(ang) * rad;
      positions[i * 3 + 1] = 0.45 + rand() * 7.2;
      positions[i * 3 + 2] = Math.sin(ang) * rad;
      seeds[i * 3] = rand() * Math.PI * 2;
      seeds[i * 3 + 1] = 0.45 + rand() * 1.35;
      seeds[i * 3 + 2] = rand();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime, uWarmth },
      vertexShader: /* glsl */ `
        attribute vec3 aSeed;
        uniform float uTime;
        varying float vPulse;
        varying float vHue;
        void main() {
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
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uWarmth;
        varying float vPulse;
        varying float vHue;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(q, q);
          if (r2 > 1.0) discard;
          float core = exp(-r2 * 5.2);
          float ring = exp(-pow(sqrt(r2) - 0.68, 2.0) * 24.0) * 0.68;
          vec3 warmPal = vHue < 0.33
            ? vec3(1.65, 1.08, 0.44)
            : (vHue < 0.66 ? vec3(1.38, 0.58, 1.45) : vec3(0.52, 1.38, 1.34));
          vec3 coldPal = mix(vec3(0.56, 1.15, 1.62), vec3(1.04, 0.72, 1.56), vHue);
          vec3 col = mix(coldPal, warmPal, uWarmth);
          float alpha = (core * 0.92 + ring) * vPulse;
          gl_FragColor = vec4(col * (core * 1.45 + ring * 1.25), clamp(alpha, 0.0, 1.0));
        }
      `,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    g.add(pts);
    activeGroup = g;
    root.add(g);
    updater = (_t, cam) => {
      g.position.set(cam.x * 0.25, 0, cam.z * 0.25);
    };
  }

  function buildEclipseShards(): void {
    const g = new THREE.Group();
    const rand = seededRand(31419);
    const count = 48;
    const geo = new THREE.OctahedronGeometry(0.62, 0);
    geo.scale(0.62, 2.25, 0.62);

    const mat = new THREE.MeshStandardMaterial({
      color: 0x161422,
      roughness: 0.18,
      metalness: 0.92,
      emissive: new THREE.Color(0xc47b36),
      emissiveIntensity: 1.15,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;

    const orbits = Array.from({ length: count }, () => ({
      radius: 6.2 + rand() * 19,
      angle0: rand() * Math.PI * 2,
      speed: (0.045 + rand() * 0.095) * (rand() < 0.5 ? 1 : -1),
      yBase: 1.8 + rand() * 9.5,
      yAmp: 0.35 + rand() * 0.95,
      spinX: (rand() - 0.5) * 0.55,
      spinY: (rand() - 0.5) * 0.72,
      scale: 0.55 + rand() * 1.35,
      phase: rand() * Math.PI * 2,
    }));

    const pose = new THREE.Object3D();
    g.add(mesh);
    activeGroup = g;
    root.add(g);

    updater = (t) => {
      mat.emissive.setHex(0x3a7cb8).lerp(new THREE.Color(0xb4692c), uWarmth.value);
      mat.emissiveIntensity = 0.42 + 0.35 * uWarmth.value;
      for (let i = 0; i < count; i++) {
        const o = orbits[i];
        const a = o.angle0 + t * o.speed;
        pose.position.set(
          Math.cos(a) * o.radius,
          o.yBase + Math.sin(t * 0.55 + o.phase) * o.yAmp,
          Math.sin(a) * o.radius
        );
        pose.rotation.set(o.phase + t * o.spinX, a + t * o.spinY, Math.sin(t * 0.3 + o.phase) * 0.25);
        pose.scale.setScalar(o.scale);
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }

  function buildAuroraRibbons(): void {
    const g = new THREE.Group();
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime, uWarmth },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 p = position;
          float wave = sin(uv.x * 12.566 + uTime * 0.36 + p.z * 0.08) * 2.2
                     + cos(uv.x * 6.283 - uTime * 0.24) * 1.3;
          p.z += wave;
          p.y += sin(uv.x * 9.42 + uTime * 0.28) * 1.4;
          vWave = 0.5 + 0.5 * sin(uv.x * 18.85 - uTime * 0.52 + uv.y * 3.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform float uWarmth;
        varying vec2 vUv;
        varying float vWave;
        void main() {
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
        }
      `,
    });

    const configs: Array<[number, number, number, number]> = [
      [0, 12.8, -26, 0.08],
      [-16, 14.2, -16, 0.72],
      [16, 13.6, -14, -0.68],
    ];
    for (const [x, y, z, rotY] of configs) {
      const plane = new THREE.PlaneGeometry(58, 11, 72, 12);
      // Curve each ribbon into a sweeping celestial arc overhead
      const pos = plane.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i);
        const normX = px / 33;
        pos.setZ(i, pos.getZ(i) - normX * normX * 11.5);
      }
      plane.computeVertexNormals();
      const mesh = new THREE.Mesh(plane, mat);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rotY;
      mesh.frustumCulled = false;
      g.add(mesh);
    }

    activeGroup = g;
    root.add(g);
    updater = (t) => {
      g.rotation.y = Math.sin(t * 0.045) * 0.14;
    };
  }

  function buildCelestialRings(): void {
    const g = new THREE.Group();
    const ringMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime, uWarmth },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform float uWarmth;
        varying vec2 vUv;
        void main() {
          float ticks = exp(-pow(abs(fract(vUv.x * 72.0) - 0.5), 2.0) * 180.0);
          float major = exp(-pow(abs(fract(vUv.x * 12.0) - 0.5), 2.0) * 120.0);
          float pulse = 0.55 + 0.45 * sin(vUv.x * 18.85 - uTime * 1.1);
          float rim = 1.0 - abs(vUv.y - 0.5) * 2.0;
          vec3 warm = mix(vec3(1.25, 0.82, 0.34), vec3(0.92, 0.52, 1.12), 0.32 * pulse);
          vec3 cold = vec3(0.46, 0.92, 1.25);
          vec3 col = mix(cold, warm, uWarmth);
          float glow = (0.28 + 0.45 * ticks + 0.72 * major) * smoothstep(0.0, 0.4, rim);
          gl_FragColor = vec4(col * glow, clamp(glow * 0.65, 0.0, 1.0));
        }
      `,
    });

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

    activeGroup = g;
    root.add(g);
    updater = (t) => {
      rings[0].rotation.y = t * 0.14;
      rings[1].rotation.y = -t * 0.11;
      rings[1].rotation.x = -0.58 + Math.sin(t * 0.22) * 0.12;
      rings[2].rotation.y = t * 0.19;
      rings[2].rotation.z = -0.35 + Math.cos(t * 0.18) * 0.16;
    };
  }

  function buildEmberLanterns(): void {
    const g = new THREE.Group();
    const rand = seededRand(44119);
    const count = 88;
    const geo = new THREE.CylinderGeometry(0.18, 0.13, 0.46, 8, 1, false);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffc676,
      transparent: true,
      opacity: 0.86,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;

    const lanterns = Array.from({ length: count }, () => ({
      x: (rand() - 0.5) * 44,
      y0: rand() * 16,
      z: (rand() - 0.5) * 44 - 6,
      speed: 0.35 + rand() * 0.65,
      swayAmp: 0.4 + rand() * 0.9,
      phase: rand() * Math.PI * 2,
      scale: 0.65 + rand() * 1.15,
    }));
    const pose = new THREE.Object3D();
    g.add(mesh);
    activeGroup = g;
    root.add(g);

    updater = (t) => {
      mat.color.setHex(0x88d4ff).lerp(new THREE.Color(0xffbe68), uWarmth.value);
      for (let i = 0; i < count; i++) {
        const l = lanterns[i];
        const y = 0.6 + ((l.y0 + t * l.speed) % 16.5);
        pose.position.set(
          l.x + Math.sin(t * 0.52 + l.phase) * l.swayAmp,
          y,
          l.z + Math.cos(t * 0.41 + l.phase) * l.swayAmp
        );
        pose.rotation.set(
          Math.sin(t * 0.7 + l.phase) * 0.08,
          t * 0.25 + l.phase,
          Math.cos(t * 0.6 + l.phase) * 0.08
        );
        pose.scale.setScalar(l.scale * (0.9 + 0.12 * Math.sin(t * 2.1 + l.phase)));
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }

  function buildMemoryFrames(): void {
    const g = new THREE.Group();
    const rand = seededRand(14179);
    const count = 36;
    const geo = new THREE.PlaneGeometry(1.75, 1.18);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = rand();
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime, uWarmth },
      vertexShader: /* glsl */ `
        attribute float aSeed;
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          vUv = uv;
          vSeed = aSeed;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform float uWarmth;
        varying vec2 vUv;
        varying float vSeed;
        void main() {
          vec2 d = min(vUv, 1.0 - vUv);
          float edge = min(d.x * 1.48, d.y);
          float frame = 1.0 - smoothstep(0.025, 0.055, edge);
          float innerGlass = smoothstep(0.04, 0.08, edge);

          // Soft memory exposure horizon + drifting photographic grain inside each floating glass slide
          float horizon = exp(-pow((vUv.y - (0.36 + 0.22 * vSeed)) * 4.5, 2.0));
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
        }
      `,
    });

    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;

    const slides = Array.from({ length: count }, (_, idx) => {
      const a0 = (idx / count) * Math.PI * 2 + rand() * 0.35;
      return {
        a0,
        radius: 9.5 + rand() * 14.5,
        y0: rand() * 11.5,
        speedA: (rand() < 0.5 ? 1 : -1) * (0.045 + rand() * 0.055),
        speedY: 0.16 + rand() * 0.24,
        phase: rand() * Math.PI * 2,
        scale: 0.72 + rand() * 0.78,
      };
    });
    const pose = new THREE.Object3D();
    g.add(mesh);
    activeGroup = g;
    root.add(g);

    updater = (t) => {
      for (let i = 0; i < count; i++) {
        const s = slides[i];
        const a = s.a0 + t * s.speedA;
        const y = 1.6 + ((s.y0 + t * s.speedY) % 12.2);
        pose.position.set(Math.cos(a) * s.radius, y, Math.sin(a) * s.radius - 6);
        pose.rotation.set(
          Math.sin(t * 0.38 + s.phase) * 0.12,
          -a + Math.PI * 0.5 + Math.sin(t * 0.25 + s.phase) * 0.28,
          Math.cos(t * 0.31 + s.phase) * 0.09
        );
        pose.scale.setScalar(s.scale);
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }

  return {
    root,
    setMode(next) {
      if (mode === next) return;
      mode = next;
      disposeActive();
      if (next === 'inverted_rain') buildInvertedRain();
      else if (next === 'starlight_spores') buildStarlightSpores();
      else if (next === 'eclipse_shards') buildEclipseShards();
      else if (next === 'aurora_ribbons') buildAuroraRibbons();
      else if (next === 'celestial_rings') buildCelestialRings();
      else if (next === 'ember_lanterns') buildEmberLanterns();
      else if (next === 'memory_frames') buildMemoryFrames();
    },
    getMode() {
      return mode;
    },
    setWarmth(w) {
      uWarmth.value = THREE.MathUtils.clamp(w, 0, 1);
    },
    update(t, cameraPos, reducedMotion) {
      if (!activeGroup) return;
      if (!reducedMotion) uTime.value = t;
      updater?.(uTime.value, cameraPos);
    },
    dispose() {
      mode = 'none';
      disposeActive();
    },
  };
}

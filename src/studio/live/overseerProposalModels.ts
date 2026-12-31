import * as THREE from 'three';
import { diagramOptics, tintColor, vernierGeometry } from '../visual/models/overseerExtraShots';

const TAU = Math.PI * 2;
const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };

export function createGlowSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  [1, 0.52, 0.22, 0.09, 0.03, 0].forEach((a, i) => grad.addColorStop(i / 5, `rgba(255,255,255,${a})`));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export interface SineRibbonRig {
  root: THREE.Group;
  update(t: number, mode: 'ribbon' | 'lattice'): void;
}

export function createSineTransferRig(glowMap: THREE.CanvasTexture): SineRibbonRig {
  const root = new THREE.Group();
  const ribbonGroup = new THREE.Group();
  const latticeGroup = new THREE.Group();
  root.add(ribbonGroup, latticeGroup);

  const strandCount = 3;
  const segs = 120;
  const strandGeos: THREE.BufferGeometry[] = [];
  const strandPhases = [0, (TAU / 3), (TAU * 2) / 3];
  const strandColors = [0xffc473, 0x7ec8e8, 0xffe8bf];
  for (let s = 0; s < strandCount; s++) {
    const arr = new Float32Array((segs + 1) * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    strandGeos.push(geo);
    const mat = new THREE.LineBasicMaterial({
      ...additive,
      color: strandColors[s],
      opacity: s === 0 ? 0.72 : s === 1 ? 0.54 : 0.34,
    });
    ribbonGroup.add(new THREE.Line(geo, mat));
  }

  const beads = Array.from({ length: 5 }, (_, i) => {
    const mat = new THREE.SpriteMaterial({
      ...additive,
      map: glowMap,
      color: i % 2 === 0 ? 0xffe1ad : 0x8be2ff,
      opacity: 0.72,
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.setScalar(0.28 + (i % 2) * 0.08);
    ribbonGroup.add(sp);
    return sp;
  });

  const ringGroup = new THREE.Group();
  ringGroup.position.x = -1.65;
  [0.52, 0.86].forEach((r, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({ ...additive, color: idx === 0 ? 0xffc87e : 0x7ec8e8, opacity: idx === 0 ? 0.38 : 0.24 }),
    );
    ringGroup.add(ring);
  });
  ribbonGroup.add(ringGroup);

  const latticeRows = 7;
  const latticeGeos: THREE.BufferGeometry[] = [];
  for (let row = 0; row < latticeRows; row++) {
    const arr = new Float32Array((segs + 1) * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    latticeGeos.push(geo);
    const f = row / (latticeRows - 1);
    const col = new THREE.Color(0xf4bc72).lerp(new THREE.Color(0x74cbef), f);
    latticeGroup.add(new THREE.Line(geo, new THREE.LineBasicMaterial({
      ...additive,
      color: col,
      opacity: 0.16 + 0.38 * Math.sin(f * Math.PI),
    })));
  }
  const dustPts = new Float32Array(120 * 3);
  for (let i = 0; i < 120; i++) {
    const u = (i * 0.6180339887) % 1;
    const v = ((i * 0.3819660113) % 1) - 0.5;
    dustPts[i * 3] = -1.8 + u * 4.5;
    dustPts[i * 3 + 1] = v * 1.45;
    dustPts[i * 3 + 2] = Math.sin(i * 1.9) * 1.2 - 0.6;
  }
  const dustGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dustPts, 3));
  latticeGroup.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({
    ...additive,
    map: glowMap,
    size: 0.11,
    color: 0xbde6ff,
    opacity: 0.38,
  })));
  latticeGroup.rotation.set(0.38, -0.14, 0.04);

  return {
    root,
    update(t, mode) {
      ribbonGroup.visible = mode === 'ribbon';
      latticeGroup.visible = mode === 'lattice';
      if (ribbonGroup.visible) {
        for (let s = 0; s < strandCount; s++) {
          const pos = strandGeos[s].attributes.position as THREE.BufferAttribute;
          const phase = strandPhases[s];
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const env = Math.sin(u * Math.PI);
            const x = -1.45 + u * 3.95;
            const theta = u * 9.5 - t * 1.35 + phase;
            const amp = (0.38 + 0.06 * Math.sin(t * 0.8 + s)) * env;
            pos.setXYZ(i, x, Math.sin(theta) * amp, Math.cos(theta) * amp * 0.9);
          }
          pos.needsUpdate = true;
        }
        beads.forEach((sp, i) => {
          const u = ((t * 0.19 + i / beads.length) % 1);
          const env = Math.sin(u * Math.PI);
          const theta = u * 9.5 - t * 1.35 + strandPhases[i % strandCount];
          sp.position.set(-1.45 + u * 3.95, Math.sin(theta) * 0.38 * env, Math.cos(theta) * 0.34 * env);
          sp.material.opacity = 0.25 + 0.6 * env;
        });
        ringGroup.rotation.set(Math.sin(t * 0.4) * 0.25, t * 0.28, t * 0.12);
      }
      if (latticeGroup.visible) {
        for (let row = 0; row < latticeRows; row++) {
          const f = row / (latticeRows - 1) - 0.5;
          const pos = latticeGeos[row].attributes.position as THREE.BufferAttribute;
          const z = f * 2.15;
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const env = Math.sin(u * Math.PI);
            const x = -1.65 + u * 4.35;
            const y = (Math.sin(u * 11.0 - t * 1.2 + row * 0.55) * 0.38 + Math.cos(u * 5.0 + t * 0.7 - row * 0.4) * 0.16) * env + f * 0.36;
            pos.setXYZ(i, x, y, z);
          }
          pos.needsUpdate = true;
        }
        latticeGroup.rotation.x = 0.38 + Math.sin(t * 0.24) * 0.06;
        latticeGroup.rotation.y = -0.14 + Math.cos(t * 0.19) * 0.08;
      }
    },
  };
}

export interface AstrolabeRig {
  root: THREE.Group;
  update(t: number): void;
}

export function createAstrolabeRig(glowMap: THREE.CanvasTexture): AstrolabeRig {
  const root = new THREE.Group();
  const specs = [
    { r: 2.55, tube: 0.012, color: 0x7ec8e8, op: 0.42, rx: 0.62, ry: 0.25, sx: 0.09, sy: -0.16, ticks: 180 },
    { r: 2.95, tube: 0.015, color: 0xf4be74, op: 0.48, rx: -0.45, ry: 0.42, sx: -0.07, sy: 0.12, ticks: 120 },
    { r: 3.35, tube: 0.009, color: 0x9bd6f2, op: 0.28, rx: 0.92, ry: -0.22, sx: 0.05, sy: 0.08, ticks: 90 },
  ];
  const pivots = specs.map((s) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(
      new THREE.TorusGeometry(s.r, s.tube, 8, 160),
      new THREE.MeshBasicMaterial({ ...additive, color: s.color, opacity: s.op }),
    ));
    const v = new THREE.LineSegments(
      vernierGeometry(s.r + 0.09, s.ticks, 0.12, 0),
      new THREE.LineBasicMaterial({ ...additive, color: s.color, opacity: s.op * 0.72 }),
    );
    g.add(v);
    root.add(g);
    return { g, ...s };
  });

  const pts = new Float32Array(240 * 3);
  let seed = 41802;
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 240; i++) {
    const a = rand() * TAU;
    const r = 1.9 + rand() * 1.9;
    const z = (rand() - 0.5) * 1.6;
    pts[i * 3] = Math.cos(a) * r;
    pts[i * 3 + 1] = Math.sin(a) * r;
    pts[i * 3 + 2] = z;
  }
  const dust = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pts, 3)),
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.11, color: 0xffe0ad, opacity: 0.42 }),
  );
  root.add(dust);

  return {
    root,
    update(t) {
      pivots.forEach((p, i) => {
        p.g.rotation.set(p.rx + Math.sin(t * 0.25 + i) * 0.08, p.ry + t * p.sy, t * p.sx);
      });
      dust.rotation.z = t * 0.035;
      dust.rotation.x = Math.sin(t * 0.14) * 0.08;
    },
  };
}

export interface SurveyAnchors {
  sol: THREE.Vector3;
  probe1419: THREE.Vector3;
  probe1420: THREE.Vector3;
  otherCopy: THREE.Vector3;
  chordMid: THREE.Vector3;
  arcMid: THREE.Vector3;
}

export interface HybridSurveyRig {
  root: THREE.Group;
  anchors: SurveyAnchors;
  update(t: number, expanded: boolean, az: number, el: number): void;
}

export function createHybridSurveyRig(glowMap: THREE.CanvasTexture): HybridSurveyRig {
  const root = new THREE.Group();
  const net = new THREE.Group();
  const extraGroup = new THREE.Group();
  root.add(net, extraGroup);

  const shellR = 3.55;
  const ico = new THREE.IcosahedronGeometry(shellR);
  const positions = ico.getAttribute('position');
  const sites: THREE.Vector3[] = [];
  const vertices: number[] = [];
  const travel: number[] = [];
  const source = new THREE.Vector3().fromBufferAttribute(positions, 0);
  const hops = (v: THREE.Vector3) => Math.round((6 * source.angleTo(v)) / Math.PI);

  for (let i = 0; i < positions.count; i += 3) {
    const corners = [0, 1, 2].map((j) => new THREE.Vector3().fromBufferAttribute(positions, i + j));
    const hub = corners[0].clone().add(corners[1]).add(corners[2]).setLength(shellR);
    sites.push(hub);
    for (const corner of corners) {
      if (!sites.some((v) => v.distanceTo(corner) < 0.05)) sites.push(corner);
      const start = hops(hub);
      const end = hops(corner);
      for (let k = 0; k < 12; k++) {
        for (const f of [k / 12, (k + 1) / 12]) {
          vertices.push(...hub.clone().lerp(corner, f).setLength(shellR).toArray());
          travel.push(start + (end - start) * f);
        }
      }
    }
  }
  ico.dispose();

  const uTime = { value: 0 };
  const makeNetMat = (isPoints: boolean) => new THREE.ShaderMaterial({
    ...additive,
    uniforms: { time: uTime },
    vertexShader: `attribute float hop; varying vec2 arc; void main() {
      arc = vec2(hop, 0.5 + 0.5 * (normalMatrix * normalize(position)).z);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 185.0 / gl_Position.w;
    }`,
    fragmentShader: `varying vec2 arc; uniform float time; void main() {
      float d = mod(time * 0.95 - arc.x + 1.0, 4.0) - 1.0;
      float pulse = exp(-d * d * (d < 0.0 ? 180.0 : 18.0));
      vec3 hue = vec3(0.42, 0.80, 0.96);
      vec3 c = hue * (0.09 + 0.25 * arc.y * arc.y) + mix(hue, vec3(1.0, 0.94, 0.82), 0.58) * pulse * (0.28 + 0.72 * arc.y);
      ${isPoints
        ? 'float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(c + mix(hue, vec3(1.0), 0.42), exp(-130.0 * r * r) + (0.28 + pulse * 0.7) * exp(-22.0 * r * r));'
        : 'gl_FragColor = vec4(c, 1.0);'}
    }`,
  });
  const routeGeo = new THREE.BufferGeometry()
    .setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    .setAttribute('hop', new THREE.Float32BufferAttribute(travel, 1));
  const probeGeo = new THREE.BufferGeometry()
    .setFromPoints(sites)
    .setAttribute('hop', new THREE.Float32BufferAttribute(sites.map(hops), 1));
  net.add(new THREE.LineSegments(routeGeo, makeNetMat(false)));
  net.add(new THREE.Points(probeGeo, makeNetMat(true)));

  // Soft translucent rim sphere enclosing the 10-LY net
  net.add(new THREE.Mesh(
    new THREE.SphereGeometry(shellR + 0.03, 64, 48),
    new THREE.ShaderMaterial({
      ...additive,
      vertexShader: `varying vec3 n, v; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); v = -q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }`,
      fragmentShader: `varying vec3 n, v; void main() {
        float rim = 1.0 - clamp(dot(normalize(n), normalize(v)), 0.0, 1.0);
        gl_FragColor = vec4(vec3(0.45, 0.78, 0.96), 0.015 + 0.14 * rim * rim + 0.42 * pow(rim, 7.0));
      }`,
    }),
  ));

  // Compact, clear central Sol & α Centauri twin stars (much smaller than legacy createCharts)
  const home = new THREE.Group();
  const makeStar = (r: number, x: number, y: number, color: number, halo: number) => {
    const core = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color }));
    core.position.set(x, y, 0);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: halo, opacity: 0.75 }));
    sp.scale.setScalar(r * 6.5);
    core.add(sp);
    home.add(core);
    return core;
  };
  makeStar(0.085, -0.18, 0.02, 0xffefbb, 0xffae4a);
  makeStar(0.065, 0.18, -0.02, 0xffd896, 0xff8d42);
  [0.42, 0.58].forEach((r, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.0045, 6, 96),
      new THREE.MeshBasicMaterial({ ...additive, color: 0xffd28c, opacity: idx === 0 ? 0.34 : 0.2 }),
    );
    ring.rotation.set(1.12, idx * 0.25, 0.18);
    home.add(ring);
  });
  root.add(home);

  // Dedicated front-hemisphere local sector: Probe 1419 (You) <-> Probe 1420 (Neighbor)
  const local1419 = new THREE.Vector3(1.15, 1.48, 3.02).setLength(shellR);
  const local1420 = new THREE.Vector3(2.12, -0.25, 2.84).setLength(shellR);
  const localOther = new THREE.Vector3(-2.35, 1.62, 2.08).setLength(shellR);

  const makeBeacon = (pos: THREE.Vector3, color: number, ringColor: number) => {
    const g = new THREE.Group();
    g.position.copy(pos);
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshBasicMaterial({ color })));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: ringColor, opacity: 0.9 }));
    halo.scale.setScalar(0.75);
    g.add(halo);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.011, 8, 64),
      new THREE.MeshBasicMaterial({ ...additive, color: ringColor, opacity: 0.8 }),
    );
    g.add(ring);
    root.add(g);
    return { g, ring };
  };
  const b1419 = makeBeacon(local1419, 0xfff0cc, 0xffc670);
  const b1420 = makeBeacon(local1420, 0xc9fff0, 0x72e2bf);

  // Dashed 10.0 LY radial tether from Sol–α Centauri to Probe 1419
  const tetherGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), local1419.clone()]);
  const tether = new THREE.Line(
    tetherGeo,
    new THREE.LineDashedMaterial({ ...additive, color: 0xf4c47a, opacity: 0.56, dashSize: 0.14, gapSize: 0.1 }),
  );
  tether.computeLineDistances();
  root.add(tether);

  // Luminous 14 light-minute baseline arc between 1419 and 1420 + traveling ping
  const arcCtrl = local1419.clone().add(local1420).multiplyScalar(0.5).setLength(shellR + 0.32);
  const baselineCurve = new THREE.QuadraticBezierCurve3(local1419, arcCtrl, local1420);
  root.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(baselineCurve.getPoints(48)),
    new THREE.LineBasicMaterial({ ...additive, color: 0x7ee6c4, opacity: 0.9 }),
  ));
  const ping = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xd8fff2, opacity: 0.95 }));
  ping.scale.setScalar(0.42);
  root.add(ping);

  // Expanded Deep-Shell extras (outer meridians, inner starlight volume, chord scale ticks)
  [0, Math.PI / 3, (Math.PI * 2) / 3].forEach((ang) => {
    const mer = new THREE.Mesh(
      new THREE.TorusGeometry(4.02, 0.006, 6, 128),
      new THREE.MeshBasicMaterial({ ...additive, color: 0x86c8e8, opacity: 0.22 }),
    );
    mer.rotation.y = ang;
    extraGroup.add(mer);
  });
  const eq = new THREE.Mesh(
    new THREE.TorusGeometry(4.02, 0.007, 6, 128),
    new THREE.MeshBasicMaterial({ ...additive, color: 0xeeb972, opacity: 0.2 }),
  );
  eq.rotation.x = Math.PI / 2;
  extraGroup.add(eq);

  const volPts = new Float32Array(220 * 3);
  let seed = 101420;
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 220; i++) {
    const r = Math.cbrt(rand()) * 3.35;
    const th = rand() * TAU;
    const ph = Math.acos(2 * rand() - 1);
    volPts[i * 3] = r * Math.sin(ph) * Math.cos(th);
    volPts[i * 3 + 1] = r * Math.cos(ph);
    volPts[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  extraGroup.add(new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(volPts, 3)),
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.085, color: 0xc2e2fa, opacity: 0.4 }),
  ));

  // Fine radial ticks along the 10.0 LY chord
  const tickVerts: number[] = [];
  const perp = new THREE.Vector3().crossVectors(local1419, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(0.08);
  for (let i = 1; i <= 9; i++) {
    const p = local1419.clone().multiplyScalar(i / 10);
    const s = i === 5 ? 1.8 : 1.0;
    tickVerts.push(p.x - perp.x * s, p.y - perp.y * s, p.z - perp.z * s, p.x + perp.x * s, p.y + perp.y * s, p.z + perp.z * s);
  }
  extraGroup.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(tickVerts, 3)),
    new THREE.LineBasicMaterial({ ...additive, color: 0xf4c882, opacity: 0.52 }),
  ));

  const anchors: SurveyAnchors = {
    sol: new THREE.Vector3(),
    probe1419: new THREE.Vector3(),
    probe1420: new THREE.Vector3(),
    otherCopy: new THREE.Vector3(),
    chordMid: new THREE.Vector3(),
    arcMid: new THREE.Vector3(),
  };
  const arcMidLocal = baselineCurve.getPoint(0.5);
  const chordMidLocal = local1419.clone().multiplyScalar(0.5);

  return {
    root,
    anchors,
    update(t, expanded, az, el) {
      uTime.value = t * (expanded ? 1.15 : 0.9);
      extraGroup.visible = expanded;
      const swayY = az * 0.6 + Math.sin(t * 0.22) * 0.14;
      const swayX = el * 0.5 + 0.18 + Math.cos(t * 0.17) * 0.05;
      root.rotation.set(swayX, swayY, 0);
      net.rotation.set(0.14, t * 0.028, 0.02 * Math.sin(t * 0.15));
      extraGroup.rotation.y = -t * 0.018;
      home.rotation.y = t * 0.15;

      b1419.ring.rotation.set(t * 0.5, t * 0.35, 0);
      b1420.ring.rotation.set(-t * 0.42, t * 0.4, 0.2);

      const u = (t * 0.42) % 1;
      baselineCurve.getPoint(u, ping.position);
      ping.material.opacity = 0.2 + 0.8 * Math.sin(u * Math.PI);

      root.updateMatrixWorld(true);
      anchors.sol.set(0, 0, 0).applyMatrix4(root.matrixWorld);
      anchors.probe1419.copy(local1419).applyMatrix4(root.matrixWorld);
      anchors.probe1420.copy(local1420).applyMatrix4(root.matrixWorld);
      anchors.otherCopy.copy(localOther).applyMatrix4(root.matrixWorld);
      anchors.chordMid.copy(chordMidLocal).applyMatrix4(root.matrixWorld);
      anchors.arcMid.copy(arcMidLocal).applyMatrix4(root.matrixWorld);
    },
  };
}

export interface BoundaryExtrasRig {
  root: THREE.Group;
  update(t: number, mode: 'chrono' | 'acoustic'): void;
}

export function createBoundaryExtrasRig(glowMap: THREE.CanvasTexture): BoundaryExtrasRig {
  const root = new THREE.Group();
  const chrono = new THREE.Group();
  const acoustic = new THREE.Group();
  root.add(chrono, acoustic);

  const cRings = [
    { r: 2.35, color: 0xf4c074, op: 0.42, rx: 0.55, ry: 0.28, sp: 0.14 },
    { r: 2.75, color: 0x7ec8e8, op: 0.36, rx: -0.35, ry: 0.62, sp: -0.1 },
    { r: 3.12, color: 0xe6d2ad, op: 0.25, rx: 0.92, ry: -0.18, sp: 0.08 },
  ].map((s) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(
      new THREE.TorusGeometry(s.r, 0.011, 8, 128),
      new THREE.MeshBasicMaterial({ ...additive, color: s.color, opacity: s.op }),
    ));
    g.add(new THREE.LineSegments(
      vernierGeometry(s.r + 0.09, 120, 0.11, 0),
      new THREE.LineBasicMaterial({ ...additive, color: s.color, opacity: s.op * 0.72 }),
    ));
    chrono.add(g);
    return { g, ...s };
  });

  const acRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.68, 0.018, 12, 160),
    new THREE.MeshBasicMaterial({ ...additive, color: 0x86c8e8, opacity: 0.44 }),
  );
  acoustic.add(acRing);
  acoustic.add(new THREE.Mesh(
    new THREE.TorusGeometry(2.96, 0.008, 8, 160),
    new THREE.MeshBasicMaterial({ ...additive, color: 0xf2bf74, opacity: 0.3 }),
  ));

  const motesPos = new Float32Array(180 * 3);
  let seed = 91802;
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 180; i++) {
    const a = (rand() - 0.5) * Math.PI; // Right monitored hemisphere only
    const r = 1.6 + rand() * 1.6;
    motesPos[i * 3] = Math.cos(a) * r;
    motesPos[i * 3 + 1] = Math.sin(a) * r;
    motesPos[i * 3 + 2] = (rand() - 0.5) * 1.2;
  }
  const acMotes = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(motesPos, 3)),
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.13, color: 0xffd796, opacity: 0.52 }),
  );
  acoustic.add(acMotes);

  return {
    root,
    update(t, mode) {
      chrono.visible = mode === 'chrono';
      acoustic.visible = mode === 'acoustic';
      if (chrono.visible) {
        cRings.forEach((p, i) => {
          p.g.rotation.set(p.rx + Math.sin(t * 0.22 + i) * 0.1, p.ry + t * p.sp, t * (p.sp * 0.6));
        });
      }
      if (acoustic.visible) {
        acRing.rotation.set(0.24 * Math.sin(t * 0.22), 0.18 * Math.cos(t * 0.19), t * 0.08);
        acMotes.position.y = Math.sin(t * 0.35) * 0.08;
      }
    },
  };
}

export interface CalmApertureRig {
  root: THREE.Group;
  update(ageSec: number, softVeil: boolean): number;
}

export function createCalmApertureRig(): CalmApertureRig {
  const root = new THREE.Group();
  const bezel = new THREE.Group();
  root.add(bezel);
  bezel.position.z = 0.26;

  const u = { opacity: { value: 1 }, flash: { value: 0 } };
  const shape = new THREE.Shape();
  shape.absarc(-4.2, 0, 4.2, -0.21, 1.18, false);
  shape.absarc(-4.2, 0, 6.5, 1.18, -0.21, true);
  shape.closePath();
  const leafGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018, bevelSize: 0.016, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 32,
  });
  leafGeo.applyMatrix4(new THREE.Matrix4().makeShear(0, -0.024, 0, 0.026, 0, 0));

  const leafMat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    vertexShader: `varying vec2 p, q; varying float bevel; void main() {
      vec4 v = modelViewMatrix * vec4(position, 1.0);
      p = position.xy; q = v.xy; bevel = 1.0 - normal.z;
      gl_Position = projectionMatrix * v;
    }`,
    fragmentShader: `varying vec2 p, q; varying float bevel; uniform float opacity, flash; void main() {
      float d = length(p + vec2(4.2, 0.0)) - 4.2;
      vec2 dir = q / max(0.0001, length(q));
      float shine = pow(abs(dot(dir, vec2(-0.8, 0.6))), 8.0);
      vec3 metal = vec3(0.86, 0.72, 0.48);
      vec3 c = vec3(0.032, 0.038, 0.052) + metal * (0.03 + 0.07 * shine) * exp(-d * 3.0);
      c += metal * (0.14 + 0.22 * shine) * (1.0 - smoothstep(0.012, 0.028, d));
      c += vec3(0.95, 0.72, 0.4) * flash * exp(-abs(d) * 20.0) + metal * bevel * 0.18;
      gl_FragColor = vec4(c, opacity);
    }`,
  });

  const bezelMat = new THREE.MeshBasicMaterial({ color: 0x05080f, transparent: true, opacity: 1 });
  bezel.add(new THREE.Mesh(new THREE.RingGeometry(3.26, 26, 128), bezelMat));
  const rimMat = new THREE.MeshBasicMaterial({ ...additive, color: 0xe6be84, opacity: 0.42 });
  bezel.add(new THREE.Mesh(new THREE.TorusGeometry(3.26, 0.018, 8, 128), rimMat));
  const tickMat = new THREE.LineBasicMaterial({ ...additive, color: 0xdab882, opacity: 0.34 });
  bezel.add(new THREE.LineSegments(vernierGeometry(3.68, 240, 0.22, 0.04), tickMat));

  const blades = Array.from({ length: 12 }, () => {
    const m = new THREE.Mesh(leafGeo, leafMat);
    root.add(m);
    return m;
  });

  return {
    root,
    update(ageSec, softVeil) {
      const dur = softVeil ? 3.0 : 2.6;
      const open = THREE.MathUtils.smootherstep(ageSec, 0.12, dur);
      const fade = softVeil
        ? 1 - THREE.MathUtils.smootherstep(open, 0.5, 1.0)
        : 1 - THREE.MathUtils.smootherstep(open, 0.78, 1.0);
      const peak = (open - 0.38) / 0.25;
      u.flash.value = 0.12 * Math.exp(-peak * peak);
      u.opacity.value = fade;
      bezelMat.opacity = fade;
      rimMat.opacity = 0.42 * fade;
      tickMat.opacity = 0.34 * fade;
      bezel.rotation.z = -0.14 * open;
      blades.forEach((leaf, i) => {
        const a = (TAU * i) / blades.length + 0.65 * open;
        const radius = 0.04 + 2.45 * open;
        leaf.rotation.z = a;
        leaf.position.set(radius * Math.cos(a), radius * Math.sin(a), 0);
      });
      return open;
    },
  };
}

export { diagramOptics, tintColor };

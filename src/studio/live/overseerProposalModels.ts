import * as THREE from 'three';
import { createHull, diagramOptics, tintColor, vernierGeometry } from '../visual/models/overseerExtraShots';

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
  update(t: number, rimConstellation: boolean, az: number, el: number): void;
}

/**
 * Phase 3 (anim_shell): 10-LY 3D Survey Net with extra-small Sol & α Centauri inside,
 * and Probe 1419, Probe 1420, and Other Shell Copies seated DIRECTLY on outer-circle dots!
 */
export function createHybridSurveyRig(glowMap: THREE.CanvasTexture): HybridSurveyRig {
  const root = new THREE.Group();
  const net = new THREE.Group();
  const rimExtras = new THREE.Group();
  root.add(net, rimExtras);

  const shellR = 3.55;
  // Exact outer-rim positions lying strictly on the outer circle silhouette (length === shellR)
  const local1419 = new THREE.Vector3(3.16, 1.56, 0.36).setLength(shellR);
  const local1420 = new THREE.Vector3(3.46, -0.66, 0.42).setLength(shellR);
  const localOther = new THREE.Vector3(-3.08, 1.72, 0.28).setLength(shellR);

  const ico = new THREE.IcosahedronGeometry(shellR);
  const positions = ico.getAttribute('position');
  const sites: THREE.Vector3[] = [local1419.clone(), local1420.clone(), localOther.clone()];
  const vertices: number[] = [];
  const travel: number[] = [];
  const source = local1419.clone();
  const hops = (v: THREE.Vector3) => Math.round((6 * source.angleTo(v)) / Math.PI);

  for (let i = 0; i < positions.count; i += 3) {
    const corners = [0, 1, 2].map((j) => new THREE.Vector3().fromBufferAttribute(positions, i + j));
    const hub = corners[0].clone().add(corners[1]).add(corners[2]).setLength(shellR);
    sites.push(hub);
    for (const corner of corners) {
      if (!sites.some((v) => v.distanceTo(corner) < 0.08)) sites.push(corner);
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

  // Connect each outer-rim anchor dot cleanly into its 3 nearest geodesic neighbors
  for (const rimPt of [local1419, local1420, localOther]) {
    const nearest = sites
      .filter((s) => s.distanceTo(rimPt) > 0.2)
      .sort((a, b) => a.distanceTo(rimPt) - b.distanceTo(rimPt))
      .slice(0, 3);
    for (const peer of nearest) {
      const start = hops(rimPt);
      const end = hops(peer);
      for (let k = 0; k < 10; k++) {
        for (const f of [k / 10, (k + 1) / 10]) {
          vertices.push(...rimPt.clone().lerp(peer, f).setLength(shellR).toArray());
          travel.push(start + (end - start) * f);
        }
      }
    }
  }

  const uTime = { value: 0 };
  const makeNetMat = (isPoints: boolean) => new THREE.ShaderMaterial({
    ...additive,
    uniforms: { time: uTime },
    vertexShader: `attribute float hop; varying vec2 arc; void main() {
      arc = vec2(hop, 0.5 + 0.5 * (normalMatrix * normalize(position)).z);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 195.0 / gl_Position.w;
    }`,
    fragmentShader: `varying vec2 arc; uniform float time; void main() {
      float d = mod(time * 0.95 - arc.x + 1.0, 4.0) - 1.0;
      float pulse = exp(-d * d * (d < 0.0 ? 180.0 : 18.0));
      vec3 hue = vec3(0.42, 0.80, 0.96);
      vec3 c = hue * (0.10 + 0.24 * arc.y * arc.y) + mix(hue, vec3(1.0, 0.94, 0.82), 0.58) * pulse * (0.32 + 0.72 * arc.y);
      ${isPoints
        ? 'float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(c + mix(hue, vec3(1.0), 0.48), exp(-120.0 * r * r) + (0.34 + pulse * 0.75) * exp(-20.0 * r * r));'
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
        gl_FragColor = vec4(vec3(0.45, 0.78, 0.96), 0.014 + 0.14 * rim * rim + 0.42 * pow(rim, 7.0));
      }`,
    }),
  ));

  // Extra-small central Sol & α Centauri twin stars inside the 10-LY shell
  const home = new THREE.Group();
  const makeStar = (r: number, x: number, y: number, color: number, halo: number) => {
    const core = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshBasicMaterial({ color }));
    core.position.set(x, y, 0);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: halo, opacity: 0.7 }));
    sp.scale.setScalar(r * 5.0);
    core.add(sp);
    home.add(core);
  };
  makeStar(0.048, -0.11, 0.01, 0xffefbb, 0xffae4a);
  makeStar(0.036, 0.11, -0.01, 0xffd896, 0xff8d42);
  [0.22, 0.30].forEach((r, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.0038, 6, 72),
      new THREE.MeshBasicMaterial({ ...additive, color: 0xffd28c, opacity: idx === 0 ? 0.34 : 0.2 }),
    );
    ring.rotation.set(1.12, idx * 0.25, 0.18);
    home.add(ring);
  });
  root.add(home);

  // Outer-rim glowing beacon dots for Probe 1419 (You), Probe 1420 (Neighbor), and highlighted shell copy
  const makeBeacon = (pos: THREE.Vector3, color: number, ringColor: number, ringR = 0.22) => {
    const g = new THREE.Group();
    g.position.copy(pos);
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 14), new THREE.MeshBasicMaterial({ color })));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: ringColor, opacity: 0.9 }));
    halo.scale.setScalar(0.68);
    g.add(halo);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(ringR, 0.01, 8, 64),
      new THREE.MeshBasicMaterial({ ...additive, color: ringColor, opacity: 0.85 }),
    );
    g.add(ring);
    net.add(g);
    return { ring };
  };
  const b1419 = makeBeacon(local1419, 0xfff0cc, 0xffc670);
  const b1420 = makeBeacon(local1420, 0xc9fff0, 0x72e2bf);
  makeBeacon(localOther, 0xdcf0ff, 0x86c8e8, 0.17);

  // Dashed 10.0 LY radial tether from Sol–α Centauri to outer-rim Probe 1419
  const tether = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), local1419.clone()]),
    new THREE.LineDashedMaterial({ ...additive, color: 0xf4c47a, opacity: 0.56, dashSize: 0.14, gapSize: 0.1 }),
  );
  tether.computeLineDistances();
  net.add(tether);

  // Luminous 14 light-minute baseline arc hugging the outer circle between 1419 and 1420
  const arcCtrl = local1419.clone().add(local1420).multiplyScalar(0.5).setLength(shellR + 0.24);
  const baselineCurve = new THREE.QuadraticBezierCurve3(local1419, arcCtrl, local1420);
  net.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(baselineCurve.getPoints(48)),
    new THREE.LineBasicMaterial({ ...additive, color: 0x7ee6c4, opacity: 0.92 }),
  ));
  const ping = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xd8fff2, opacity: 0.95 }));
  ping.scale.setScalar(0.36);
  net.add(ping);

  // Proposal B extras: crisp outer perimeter ring + evenly spaced luminous rim nodes pulsing around outer circle
  const rimRing = new THREE.Mesh(
    new THREE.TorusGeometry(shellR + 0.04, 0.0085, 8, 160),
    new THREE.MeshBasicMaterial({ ...additive, color: 0x8ed4f2, opacity: 0.45 }),
  );
  rimExtras.add(rimRing);
  const rimDotCount = 24;
  const rimDotPts = new Float32Array(rimDotCount * 3);
  for (let i = 0; i < rimDotCount; i++) {
    const a = (i / rimDotCount) * TAU;
    rimDotPts[i * 3] = Math.cos(a) * (shellR + 0.04);
    rimDotPts[i * 3 + 1] = Math.sin(a) * (shellR + 0.04);
    rimDotPts[i * 3 + 2] = 0.02;
  }
  const rimDots = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(rimDotPts, 3)),
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.24, color: 0xbde8ff, opacity: 0.68 }),
  );
  rimExtras.add(rimDots);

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
    update(t, rimConstellation, az, el) {
      uTime.value = t * (rimConstellation ? 1.25 : 0.9);
      rimExtras.visible = rimConstellation;
      const swayY = az * 0.5 + Math.sin(t * 0.2) * 0.08;
      const swayX = el * 0.4 + 0.08 + Math.cos(t * 0.17) * 0.035;
      net.rotation.set(swayX, swayY, Math.sin(t * 0.11) * 0.02);
      rimExtras.rotation.set(swayX * 0.4, swayY * 0.3, t * 0.025);
      home.rotation.y = t * 0.18;

      b1419.ring.rotation.set(t * 0.5, t * 0.35, 0);
      b1420.ring.rotation.set(-t * 0.42, t * 0.4, 0.2);

      const u = (t * 0.42) % 1;
      baselineCurve.getPoint(u, ping.position);
      ping.material.opacity = 0.25 + 0.75 * Math.sin(u * Math.PI);

      root.updateMatrixWorld(true);
      anchors.sol.set(0, 0, 0).applyMatrix4(root.matrixWorld);
      anchors.probe1419.copy(local1419).applyMatrix4(net.matrixWorld);
      anchors.probe1420.copy(local1420).applyMatrix4(net.matrixWorld);
      anchors.otherCopy.copy(localOther).applyMatrix4(net.matrixWorld);
      anchors.chordMid.copy(chordMidLocal).applyMatrix4(net.matrixWorld);
      anchors.arcMid.copy(arcMidLocal).applyMatrix4(net.matrixWorld);
    },
  };
}

export interface BoundaryCutawayAnchors {
  left: THREE.Vector3;
  barrier: THREE.Vector3;
  core: THREE.Vector3;
}

export interface BoundaryCutawayRig {
  root: THREE.Group;
  anchors: BoundaryCutawayAnchors;
  update(t: number, mode: 'baffle' | 'prism' | 'cage', az: number, el: number): void;
}

/**
 * Phase 4 (anim_blind_clock): Three creative standalone 3D instruments showing unmistakably
 * that the external sky is severed/blocked from the Caretaker's inward-only view.
 */
export function createBoundaryProposalsRig(glowMap: THREE.CanvasTexture): BoundaryCutawayRig {
  const root = new THREE.Group();
  const baffleGroup = new THREE.Group();
  const prismGroup = new THREE.Group();
  const cageGroup = new THREE.Group();
  root.add(baffleGroup, prismGroup, cageGroup);

  // --- Proposal A: 3D Optical Baffle Bulkhead ---
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1a2230, metalness: 0.72, roughness: 0.34 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6b46c, metalness: 0.74, roughness: 0.28 });
  const bulkhead = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 0.26, 48), wallMat);
  bulkhead.rotation.z = Math.PI / 2;
  bulkhead.position.x = -0.15;
  baffleGroup.add(bulkhead);

  const bulkheadRim = new THREE.Mesh(new THREE.TorusGeometry(2.18, 0.045, 10, 96), brassMat);
  bulkheadRim.rotation.y = Math.PI / 2;
  bulkheadRim.position.x = -0.15;
  baffleGroup.add(bulkheadRim);

  // Horizontal louvered shutter slats on outside face
  for (let i = -5; i <= 5; i++) {
    const y = i * 0.34;
    const len = 2 * Math.sqrt(Math.max(0.05, 1.98 * 1.98 - y * y));
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, len), wallMat);
    slat.position.set(-0.32, y, 0);
    slat.rotation.z = 0.28;
    baffleGroup.add(slat);
  }

  // Incoming blue-white starlight streaks blocked abruptly at x = -0.45
  const raysVerts: number[] = [];
  for (let i = 0; i < 16; i++) {
    const y = -1.7 + (i / 15) * 3.4;
    const z = Math.sin(i * 2.1) * 1.1;
    raysVerts.push(-3.6, y, z, -0.48, y * 0.85, z * 0.85);
  }
  const incomingRays = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(raysVerts, 3)),
    new THREE.LineBasicMaterial({ ...additive, color: 0x8cd2f8, opacity: 0.42 }),
  );
  baffleGroup.add(incomingRays);

  // Warm quiet shielded chamber on the right (inward watch only)
  const innerCore = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 20), new THREE.MeshBasicMaterial({ color: 0xffe4b0 }));
  innerCore.position.x = 1.65;
  const innerGlow = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xffb85e, opacity: 0.82 }));
  innerGlow.scale.setScalar(2.4);
  innerCore.add(innerGlow);
  baffleGroup.add(innerCore);
  const sensorArc = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.02, 8, 96, Math.PI * 1.4),
    new THREE.MeshBasicMaterial({ ...additive, color: 0xf4c074, opacity: 0.72 }),
  );
  sensorArc.position.x = 1.65;
  baffleGroup.add(sensorArc);
  const sensorTicks = new THREE.LineSegments(
    vernierGeometry(1.14, 72, 0.1, 0),
    new THREE.LineBasicMaterial({ ...additive, color: 0x7ec8e8, opacity: 0.5 }),
  );
  sensorTicks.position.x = 1.65;
  baffleGroup.add(sensorTicks);
  baffleGroup.rotation.set(0.18, -0.42, 0.05);

  // --- Proposal B: 3D One-Way Isolation Prism ---
  const prismGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.85, 0.14, 6),
    new THREE.MeshBasicMaterial({ ...additive, color: 0x62cbf2, opacity: 0.22, side: THREE.DoubleSide }),
  );
  prismGlass.rotation.z = Math.PI / 2;
  prismGlass.position.x = -0.1;
  prismGroup.add(prismGlass);
  const prismFrame = new THREE.Mesh(
    new THREE.TorusGeometry(1.9, 0.045, 8, 6),
    new THREE.MeshBasicMaterial({ ...additive, color: 0x8ad8f8, opacity: 0.78 }),
  );
  prismFrame.rotation.y = Math.PI / 2;
  prismFrame.position.x = -0.1;
  prismGroup.add(prismFrame);

  // Starlight rays deflecting UP & DOWN off the one-way barrier
  const deflVerts: number[] = [];
  for (let i = 0; i < 10; i++) {
    const y = -1.2 + (i / 9) * 2.4;
    const z = Math.cos(i * 1.7) * 0.9;
    const dir = y >= 0 ? 1 : -1;
    deflVerts.push(-3.4, y * 0.7, z, -0.22, y * 0.7, z, -0.22, y * 0.7, z, -1.65, y * 0.7 + dir * 1.65, z * 1.2);
  }
  prismGroup.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(deflVerts, 3)),
    new THREE.LineBasicMaterial({ ...additive, color: 0x92dcfa, opacity: 0.52 }),
  ));

  const prismCore = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe4b2 }));
  prismCore.position.x = 1.55;
  const pGlow = new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xffbc68, opacity: 0.85 }));
  pGlow.scale.setScalar(2.1);
  prismCore.add(pGlow);
  prismGroup.add(prismCore);
  const pCaliper1 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.018, 8, 96), brassMat);
  pCaliper1.position.x = 1.55;
  const pCaliper2 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.012, 8, 96), new THREE.MeshBasicMaterial({ ...additive, color: 0x7ec8e8, opacity: 0.48 }));
  pCaliper2.position.x = 1.55;
  prismGroup.add(pCaliper1, pCaliper2);
  prismGroup.rotation.set(0.22, -0.34, 0.04);

  // --- Proposal C: 3D Eclipsed Cage Vault (standalone hull + severed outer starlight ring) ---
  const hullRig = createHull(new THREE.Group(), diagramOptics);
  hullRig.root.scale.setScalar(0.76);
  cageGroup.add(hullRig.root);
  const outerStarPts = new Float32Array(110 * 3);
  let seed = 71420;
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 110; i++) {
    const a = rand() * TAU;
    const rr = 3.15 + rand() * 0.95;
    outerStarPts[i * 3] = Math.cos(a) * rr;
    outerStarPts[i * 3 + 1] = Math.sin(a) * rr;
    outerStarPts[i * 3 + 2] = (rand() - 0.5) * 1.4;
  }
  const outerStars = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(outerStarPts, 3)),
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.14, color: 0x9bd6f8, opacity: 0.56 }),
  );
  cageGroup.add(outerStars);

  const anchors: BoundaryCutawayAnchors = {
    left: new THREE.Vector3(),
    barrier: new THREE.Vector3(),
    core: new THREE.Vector3(),
  };

  return {
    root,
    anchors,
    update(t, mode, az, el) {
      baffleGroup.visible = mode === 'baffle';
      prismGroup.visible = mode === 'prism';
      cageGroup.visible = mode === 'cage';
      if (baffleGroup.visible) {
        baffleGroup.rotation.set(0.18 + el * 0.3, -0.42 + az * 0.4 + Math.sin(t * 0.24) * 0.08, 0.04);
        sensorArc.rotation.set(t * 0.25, t * 0.18, t * 0.42);
        sensorTicks.rotation.z = -t * 0.16;
        innerGlow.scale.setScalar(2.3 + Math.sin(t * 2.1) * 0.24);
        baffleGroup.updateMatrixWorld(true);
        anchors.left.set(-2.5, -1.1, 0).applyMatrix4(baffleGroup.matrixWorld);
        anchors.barrier.set(-0.15, 2.35, 0).applyMatrix4(baffleGroup.matrixWorld);
        anchors.core.set(1.65, -1.4, 0).applyMatrix4(baffleGroup.matrixWorld);
      } else if (prismGroup.visible) {
        prismGroup.rotation.set(0.22 + el * 0.3, -0.34 + az * 0.4 + Math.sin(t * 0.2) * 0.08, 0.03);
        pCaliper1.rotation.set(t * 0.32, t * 0.22, 0.4);
        pCaliper2.rotation.set(-t * 0.24, t * 0.36, -0.2);
        prismGroup.updateMatrixWorld(true);
        anchors.left.set(-2.4, -1.0, 0).applyMatrix4(prismGroup.matrixWorld);
        anchors.barrier.set(-0.1, 2.15, 0).applyMatrix4(prismGroup.matrixWorld);
        anchors.core.set(1.55, -1.35, 0).applyMatrix4(prismGroup.matrixWorld);
      } else {
        hullRig.update({
          shot: 'hull',
          t,
          age: 2.5,
          az: az * 0.3,
          el: el * 0.3,
          voiceLevel: 0.16,
          zeissTint: 0.35,
        }, 0.35);
        outerStars.rotation.z = t * 0.035;
        cageGroup.updateMatrixWorld(true);
        anchors.left.set(-3.2, 1.5, 0).applyMatrix4(cageGroup.matrixWorld);
        anchors.barrier.set(0, 2.75, 0).applyMatrix4(cageGroup.matrixWorld);
        anchors.core.set(0, -2.1, 0).applyMatrix4(cageGroup.matrixWorld);
      }
    },
  };
}

export { tintColor };

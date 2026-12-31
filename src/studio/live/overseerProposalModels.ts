import * as THREE from 'three';
import { tintColor, vernierGeometry } from '../visual/models/overseerExtraShots';

const TAU = Math.PI * 2;
const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smootherstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / Math.max(0.0001, e1 - e0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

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
  center: THREE.Vector3;
  otherReveal01: number;
  probe1420Reveal01: number;
  probe1419Depth: number;
  probe1420Depth: number;
  otherDepth: number;
}

export interface HybridSurveyRig {
  root: THREE.Group;
  anchors: SurveyAnchors;
  update(t: number, runAgeSec: number, steadyLocal: boolean, az: number, el: number): void;
}

/**
 * Phase 3 (anim_shell): Slowly rotating 10-LY 3D Survey Net with extra-small Sol & α Centauri,
 * Probe 1419/1420 seated on outer-circle dots, and other shell copies gradually awakening outward.
 */
export function createHybridSurveyRig(glowMap: THREE.CanvasTexture): HybridSurveyRig {
  const root = new THREE.Group();
  const constellationGroup = new THREE.Group();
  const localGroup = new THREE.Group();
  root.add(constellationGroup, localGroup);

  const shellR = 3.55;
  const local1419 = new THREE.Vector3(3.16, 1.56, 0.36).setLength(shellR);
  const local1420 = new THREE.Vector3(3.46, -0.66, 0.42).setLength(shellR);
  const localOther = new THREE.Vector3(-3.08, 1.72, 0.28).setLength(shellR);

  const ico = new THREE.IcosahedronGeometry(shellR);
  const positions = ico.getAttribute('position');
  const sites: THREE.Vector3[] = [local1419.clone(), local1420.clone(), localOther.clone()];
  const vertices: number[] = [];
  const travel: number[] = [];
  const source = local1419.clone();
  const hops = (v: THREE.Vector3) => (6 * source.angleTo(v)) / Math.PI;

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
  const uReveal = { value: 0 };
  const makeNetMat = (isPoints: boolean) => new THREE.ShaderMaterial({
    ...additive,
    uniforms: { time: uTime, reveal: uReveal },
    vertexShader: `attribute float hop; varying vec2 arc; void main() {
      arc = vec2(hop, 0.5 + 0.5 * (normalMatrix * normalize(position)).z);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 195.0 / gl_Position.w;
    }`,
    fragmentShader: `varying vec2 arc; uniform float time; uniform float reveal; void main() {
      float vis = smoothstep(arc.x * 0.72 - 0.55, arc.x * 0.72 + 0.35, reveal * 5.2);
      if (vis < 0.005) discard;
      float d = mod(time * 0.9 - arc.x + 1.0, 4.0) - 1.0;
      float pulse = exp(-d * d * (d < 0.0 ? 180.0 : 18.0));
      vec3 hue = vec3(0.42, 0.80, 0.96);
      vec3 c = hue * (0.12 + 0.25 * arc.y * arc.y) + mix(hue, vec3(1.0, 0.94, 0.82), 0.58) * pulse * (0.35 + 0.72 * arc.y);
      ${isPoints
        ? 'float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4((c + mix(hue, vec3(1.0), 0.45)) * vis, (exp(-120.0 * r * r) + (0.34 + pulse * 0.78) * exp(-20.0 * r * r)) * vis);'
        : 'gl_FragColor = vec4(c * vis, vis);'}
    }`,
  });

  const routeGeo = new THREE.BufferGeometry()
    .setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    .setAttribute('hop', new THREE.Float32BufferAttribute(travel, 1));
  const probeGeo = new THREE.BufferGeometry()
    .setFromPoints(sites)
    .setAttribute('hop', new THREE.Float32BufferAttribute(sites.map(hops), 1));
  constellationGroup.add(new THREE.LineSegments(routeGeo, makeNetMat(false)));
  constellationGroup.add(new THREE.Points(probeGeo, makeNetMat(true)));

  // Soft translucent rim sphere enclosing the 10-LY net
  constellationGroup.add(new THREE.Mesh(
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

  // Luminous outer-rim perimeter ring + 24 sequentially awakening constellation nodes
  const rimRingMat = new THREE.MeshBasicMaterial({ ...additive, color: 0x8ed4f2, opacity: 0.42 });
  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(shellR + 0.04, 0.0085, 8, 160), rimRingMat);
  constellationGroup.add(rimRing);

  const rimDotCount = 24;
  const rimDotPts = new Float32Array(rimDotCount * 3);
  const rimOrders = new Float32Array(rimDotCount);
  const refAng = Math.atan2(local1419.y, local1419.x);
  for (let i = 0; i < rimDotCount; i++) {
    const a = (i / rimDotCount) * TAU;
    rimDotPts[i * 3] = Math.cos(a) * (shellR + 0.04);
    rimDotPts[i * 3 + 1] = Math.sin(a) * (shellR + 0.04);
    rimDotPts[i * 3 + 2] = 0.02;
    let diff = Math.abs(a - refAng);
    if (diff > Math.PI) diff = TAU - diff;
    rimOrders[i] = diff / Math.PI; // 0 near Probe 1419 -> 1 on opposite side
  }
  const rimDots = new THREE.Points(
    new THREE.BufferGeometry()
      .setAttribute('position', new THREE.BufferAttribute(rimDotPts, 3))
      .setAttribute('aOrder', new THREE.BufferAttribute(rimOrders, 1)),
    new THREE.ShaderMaterial({
      ...additive,
      uniforms: { time: uTime, reveal: uReveal },
      vertexShader: `attribute float aOrder; varying float vOrder; void main() {
        vOrder = aOrder;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = 185.0 / gl_Position.w;
      }`,
      fragmentShader: `varying float vOrder; uniform float time; uniform float reveal; void main() {
        float vis = smoothstep(vOrder - 0.14, vOrder + 0.06, reveal * 1.16);
        if (vis < 0.01) discard;
        float r = length(gl_PointCoord - 0.5);
        float pulse = 0.72 + 0.28 * sin(time * 2.2 - vOrder * 6.0);
        float halo = exp(-28.0 * r * r) * 0.75 + exp(-110.0 * r * r) * 0.9;
        gl_FragColor = vec4(vec3(0.74, 0.91, 1.0) * pulse, halo * vis);
      }`,
    }),
  );
  constellationGroup.add(rimDots);

  // Extra-small central Sol & α Centauri twin stars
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

  // Glowing beacons for Probe 1419 (You), Probe 1420 (Neighbor), and highlighted shell copy
  const makeBeacon = (parent: THREE.Group, pos: THREE.Vector3, color: number, ringColor: number, ringR = 0.22) => {
    const g = new THREE.Group();
    g.position.copy(pos);
    const dotMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 });
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 14), dotMat));
    const haloMat = new THREE.SpriteMaterial({ ...additive, map: glowMap, color: ringColor, opacity: 0.9 });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.setScalar(0.68);
    g.add(halo);
    const ringMat = new THREE.MeshBasicMaterial({ ...additive, color: ringColor, opacity: 0.85 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.01, 8, 64), ringMat);
    g.add(ring);
    parent.add(g);
    return {
      group: g,
      ring,
      setOpacity(a: number) {
        dotMat.opacity = a;
        haloMat.opacity = a * 0.9;
        ringMat.opacity = a * 0.85;
      },
    };
  };

  const b1419 = makeBeacon(localGroup, local1419, 0xfff0cc, 0xffc670);
  const b1420 = makeBeacon(localGroup, local1420, 0xc9fff0, 0x72e2bf);
  const bOther = makeBeacon(constellationGroup, localOther, 0xdcf0ff, 0x86c8e8, 0.17);

  // Dashed 10.0 LY radial tether from Sol–α Centauri to Probe 1419
  const tetherMat = new THREE.LineDashedMaterial({ ...additive, color: 0xf4c47a, opacity: 0.56, dashSize: 0.14, gapSize: 0.1 });
  const tether = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), local1419.clone()]),
    tetherMat,
  );
  tether.computeLineDistances();
  localGroup.add(tether);

  // Luminous 14 light-minute baseline arc hugging the outer circle between 1419 and 1420
  const arcCtrl = local1419.clone().add(local1420).multiplyScalar(0.5).setLength(shellR + 0.24);
  const baselineCurve = new THREE.QuadraticBezierCurve3(local1419, arcCtrl, local1420);
  const baselinePts = baselineCurve.getPoints(48);
  const baselineGeo = new THREE.BufferGeometry().setFromPoints(baselinePts);
  const baselineLine = new THREE.Line(
    baselineGeo,
    new THREE.LineBasicMaterial({ ...additive, color: 0x7ee6c4, opacity: 0.92 }),
  );
  localGroup.add(baselineLine);
  const pingMat = new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xd8fff2, opacity: 0.95 });
  const ping = new THREE.Sprite(pingMat);
  ping.scale.setScalar(0.36);
  localGroup.add(ping);

  const anchors: SurveyAnchors = {
    sol: new THREE.Vector3(),
    probe1419: new THREE.Vector3(),
    probe1420: new THREE.Vector3(),
    otherCopy: new THREE.Vector3(),
    chordMid: new THREE.Vector3(),
    arcMid: new THREE.Vector3(),
    center: new THREE.Vector3(),
    otherReveal01: 0,
    probe1420Reveal01: 0,
    probe1419Depth: 1,
    probe1420Depth: 1,
    otherDepth: 1,
  };
  const arcMidLocal = baselineCurve.getPoint(0.5);
  const chordMidLocal = local1419.clone().multiplyScalar(0.5);

  return {
    root,
    anchors,
    update(t, runAgeSec, steadyLocal, az, el) {
      const wake1419 = smootherstep(0.0, 0.85, runAgeSec);
      const arcDraw01 = smootherstep(0.75, 1.75, runAgeSec);
      const wake1420 = smootherstep(1.35, 1.95, runAgeSec);
      const revealCopies01 = smootherstep(1.6, 5.2, runAgeSec);
      const otherWake = smootherstep(2.6, 4.1, runAgeSec);

      uTime.value = t;
      uReveal.value = revealCopies01;
      rimRingMat.opacity = 0.08 + 0.34 * revealCopies01;

      b1419.setOpacity(wake1419);
      b1420.setOpacity(wake1420);
      bOther.setOpacity(otherWake);
      tetherMat.opacity = 0.56 * wake1419;
      baselineGeo.setDrawRange(0, Math.round(arcDraw01 * baselinePts.length));

      // Continuous slow 3D orbital rotation
      if (steadyLocal) {
        // Proposal B: Surrounding copies orbit slowly in 3D while 1419 & 1420 stay cleanly anchored front-right
        constellationGroup.rotation.set(0.11 + el * 0.4, t * 0.095 + az * 0.5, Math.sin(t * 0.08) * 0.025);
        localGroup.rotation.set(0.08 + el * 0.16, Math.sin(t * 0.18) * 0.075 + az * 0.25, 0);
      } else {
        // Proposal A: Entire outer-rim constellation slowly turns in 3D together
        const spinY = t * 0.085 + az * 0.55;
        const pitchX = 0.12 + el * 0.4 + Math.cos(t * 0.14) * 0.035;
        const rollZ = Math.sin(t * 0.09) * 0.025;
        constellationGroup.rotation.set(pitchX, spinY, rollZ);
        localGroup.rotation.set(pitchX, spinY, rollZ);
      }
      home.rotation.y = t * 0.18;

      b1419.ring.rotation.set(t * 0.5, t * 0.35, 0);
      b1420.ring.rotation.set(-t * 0.42, t * 0.4, 0.2);
      bOther.ring.rotation.set(t * 0.3, -t * 0.45, 0.1);

      const u = (t * 0.42) % 1;
      baselineCurve.getPoint(u, ping.position);
      pingMat.opacity = arcDraw01 > 0.92 ? (0.25 + 0.75 * Math.sin(u * Math.PI)) : 0;

      root.updateMatrixWorld(true);
      anchors.center.set(0, 0, 0).applyMatrix4(root.matrixWorld);
      anchors.sol.set(0, 0, 0).applyMatrix4(root.matrixWorld);
      anchors.probe1419.copy(local1419).applyMatrix4(localGroup.matrixWorld);
      anchors.probe1420.copy(local1420).applyMatrix4(localGroup.matrixWorld);
      anchors.otherCopy.copy(localOther).applyMatrix4(constellationGroup.matrixWorld);
      anchors.chordMid.copy(chordMidLocal).applyMatrix4(localGroup.matrixWorld);
      anchors.arcMid.copy(arcMidLocal).applyMatrix4(localGroup.matrixWorld);
      anchors.otherReveal01 = otherWake;
      anchors.probe1420Reveal01 = wake1420;
      anchors.probe1419Depth = anchors.probe1419.z;
      anchors.probe1420Depth = anchors.probe1420.z;
      anchors.otherDepth = anchors.otherCopy.z;
    },
  };
}

export interface BoundaryCutawayAnchors {
  left: THREE.Vector3;
  barrier: THREE.Vector3;
  core: THREE.Vector3;
}

export type BoundaryBulkheadMode = 'baffle' | 'vault' | 'hemisphere';

export interface BoundaryCutawayRig {
  root: THREE.Group;
  anchors: BoundaryCutawayAnchors;
  update(t: number, mode: BoundaryBulkheadMode, az: number, el: number): void;
}

function buildInnerCoreAssembly(glowMap: THREE.CanvasTexture, brassMat: THREE.MeshStandardMaterial, xPos: number) {
  const group = new THREE.Group();
  group.position.x = xPos;
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 20), new THREE.MeshBasicMaterial({ color: 0xffe4b0 }));
  const glowMat = new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xffb85e, opacity: 0.85 });
  const glow = new THREE.Sprite(glowMat);
  glow.scale.setScalar(2.25);
  core.add(glow);
  group.add(core);

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.02, 8, 96, Math.PI * 1.45), brassMat);
  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.014, 8, 96, Math.PI * 1.65),
    new THREE.MeshBasicMaterial({ ...additive, color: 0xf4c074, opacity: 0.72 }),
  );
  const ticks = new THREE.LineSegments(
    vernierGeometry(1.22, 72, 0.1, 0),
    new THREE.LineBasicMaterial({ ...additive, color: 0x7ec8e8, opacity: 0.5 }),
  );
  group.add(ringA, ringB, ticks);

  return {
    group,
    glow,
    update(t: number) {
      ringA.rotation.set(t * 0.24, t * 0.18, t * 0.32);
      ringB.rotation.set(-t * 0.19, t * 0.28, -t * 0.16);
      ticks.rotation.z = -t * 0.12;
      glow.scale.setScalar(2.2 + Math.sin(t * 2.1) * 0.22);
    },
  };
}

/**
 * Phase 4 (anim_blind_clock): Three refined Optical Baffle Bulkhead iterations showing
 * incoming starlight blocked cleanly outside the Caretaker's sheltered inward-only core.
 */
export function createBoundaryProposalsRig(glowMap: THREE.CanvasTexture): BoundaryCutawayRig {
  const root = new THREE.Group();
  const baffleGroup = new THREE.Group();
  const vaultGroup = new THREE.Group();
  const hemiGroup = new THREE.Group();
  root.add(baffleGroup, vaultGroup, hemiGroup);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1a2333, metalness: 0.76, roughness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x101724, metalness: 0.82, roughness: 0.36 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6b46c, metalness: 0.78, roughness: 0.25 });

  // --- Proposal A: Machined Louvered Bulkhead + Animated Incoming Starlight Glints ---
  const bulkhead = new THREE.Mesh(new THREE.CylinderGeometry(2.14, 2.14, 0.24, 56), wallMat);
  bulkhead.rotation.z = Math.PI / 2;
  bulkhead.position.x = -0.15;
  baffleGroup.add(bulkhead);

  const outerRimA = new THREE.Mesh(new THREE.TorusGeometry(2.18, 0.052, 12, 96), brassMat);
  outerRimA.rotation.y = Math.PI / 2;
  outerRimA.position.x = -0.15;
  const innerRimA = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.025, 8, 96), brassMat);
  innerRimA.rotation.y = Math.PI / 2;
  innerRimA.position.x = -0.28;
  baffleGroup.add(outerRimA, innerRimA);

  // 12 circumferential brass mounting bolts
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 6), brassMat);
    bolt.rotation.z = Math.PI / 2;
    bolt.position.set(-0.29, Math.sin(a) * 2.06, Math.cos(a) * 2.06);
    baffleGroup.add(bolt);
  }

  // 11 animated louver slats shutting tightly on outside face
  const slats: THREE.Mesh[] = [];
  for (let i = -5; i <= 5; i++) {
    const y = i * 0.34;
    const len = 2 * Math.sqrt(Math.max(0.08, 1.9 * 1.9 - y * y));
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.075, len), darkMat);
    slat.position.set(-0.34, y, 0);
    slat.rotation.z = 0.34;
    baffleGroup.add(slat);
    slats.push(slat);
  }

  // Static guide streaks + animated starlight photon packets extinguishing at x = -0.46
  const raysVerts: number[] = [];
  const packetCount = 22;
  const packetSeeds: Array<{ y: number; z: number; phase: number; speed: number }> = [];
  for (let i = 0; i < packetCount; i++) {
    const u = i / (packetCount - 1);
    const y = -1.68 + u * 3.36;
    const z = Math.sin(i * 2.35) * 1.08;
    packetSeeds.push({ y, z, phase: (i * 0.37) % 1, speed: 0.45 + (i % 4) * 0.08 });
    if (i % 2 === 0) raysVerts.push(-3.7, y, z, -0.46, y * 0.92, z * 0.92);
  }
  baffleGroup.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(raysVerts, 3)),
    new THREE.LineBasicMaterial({ ...additive, color: 0x8cd2f8, opacity: 0.34 }),
  ));

  const packetPos = new Float32Array(packetCount * 3);
  const packetGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(packetPos, 3));
  baffleGroup.add(new THREE.Points(
    packetGeo,
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.24, color: 0xbdeaff, opacity: 0.9 }),
  ));

  // Impact glint sprites flaring & dying strictly on outside bulkhead face (x = -0.44)
  const glints: Array<{ sp: THREE.Sprite; mat: THREE.SpriteMaterial; phase: number }> = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.SpriteMaterial({ ...additive, map: glowMap, color: 0xc2ecff, opacity: 0.5 });
    const sp = new THREE.Sprite(mat);
    const ang = i * 1.04 + 0.3;
    const rad = 0.65 + (i % 3) * 0.45;
    sp.position.set(-0.44, Math.sin(ang) * rad, Math.cos(ang) * rad);
    sp.scale.setScalar(0.35);
    baffleGroup.add(sp);
    glints.push({ sp, mat, phase: i * 1.1 });
  }

  const coreA = buildInnerCoreAssembly(glowMap, brassMat, 1.92);
  baffleGroup.add(coreA.group);

  // --- Proposal B: 3-Stage Optical Baffle Vault (deep stray-light trap) ---
  const plateXs = [-0.95, -0.22, 0.5];
  const plateRadii = [2.1, 1.98, 1.88];
  plateXs.forEach((px, idx) => {
    const plate = new THREE.Mesh(
      idx === 0
        ? new THREE.TorusGeometry(plateRadii[idx] * 0.72, 0.46, 10, 48)
        : new THREE.CylinderGeometry(plateRadii[idx], plateRadii[idx], 0.14, 48),
      idx === 2 ? darkMat : wallMat,
    );
    if (idx === 0) plate.rotation.y = Math.PI / 2;
    else plate.rotation.z = Math.PI / 2;
    plate.position.x = px;
    vaultGroup.add(plate);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(plateRadii[idx], idx === 1 ? 0.04 : 0.03, 10, 96), brassMat);
    rim.rotation.y = Math.PI / 2;
    rim.position.x = px;
    vaultGroup.add(rim);
  });

  // 4 sleek titanium spacer rods joining the 3 baffle stages
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + Math.PI * 0.25;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.65, 10), brassMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(-0.22, Math.sin(a) * 1.86, Math.cos(a) * 1.86);
    vaultGroup.add(rod);
  }

  // Incoming rays penetrate Stage 1 and terminate dead inside Stage 2 (-0.29)
  const vaultRays: number[] = [];
  const vaultPacketCount = 16;
  const vaultSeeds: Array<{ y: number; z: number; phase: number }> = [];
  for (let i = 0; i < vaultPacketCount; i++) {
    const y = -0.82 + (i / (vaultPacketCount - 1)) * 1.64;
    const z = Math.sin(i * 1.9) * 0.62;
    vaultSeeds.push({ y, z, phase: (i * 0.29) % 1 });
    vaultRays.push(-3.6, y * 1.15, z * 1.15, -0.32, y * 0.72, z * 0.72);
  }
  vaultGroup.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(vaultRays, 3)),
    new THREE.LineBasicMaterial({ ...additive, color: 0x8ad4fa, opacity: 0.4 }),
  ));
  const vaultPacketPos = new Float32Array(vaultPacketCount * 3);
  const vaultPacketGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(vaultPacketPos, 3));
  vaultGroup.add(new THREE.Points(
    vaultPacketGeo,
    new THREE.PointsMaterial({ ...additive, map: glowMap, size: 0.22, color: 0xbde8ff, opacity: 0.88 }),
  ));

  const coreB = buildInnerCoreAssembly(glowMap, brassMat, 1.98);
  vaultGroup.add(coreB.group);

  // --- Proposal C: Concave Eclipse Bulkhead Shell ---
  // Hemispherical blackout shield with armored convex back facing left toward outside sky
  const hemiShell = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 48, 32, Math.PI * 0.5, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x161f2e, metalness: 0.78, roughness: 0.32, side: THREE.DoubleSide }),
  );
  hemiShell.rotation.y = Math.PI; // Convex back points -X (outside sky); concave hollow opens +X (inner core)
  hemiShell.position.x = 0.75;
  hemiGroup.add(hemiShell);

  const hemiRim = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.055, 12, 96), brassMat);
  hemiRim.rotation.y = Math.PI / 2;
  hemiRim.position.x = 0.75;
  hemiGroup.add(hemiRim);

  // Structural brass meridian ribs across the armored back
  for (let i = -2; i <= 2; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.018, 6, 48, Math.PI), brassMat);
    rib.rotation.set(i * 0.42, Math.PI * 0.5, 0);
    rib.rotation.order = 'XYZ';
    rib.position.x = 0.75;
    hemiGroup.add(rib);
  }

  // Curved deflecting outside starlight arcs wrapping cleanly away from the shell
  for (let i = 0; i < 9; i++) {
    const y0 = -1.55 + (i / 8) * 3.1;
    const sign = y0 >= 0 ? 1 : -1;
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-3.7, y0 * 0.8, Math.sin(i * 1.4) * 0.8),
      new THREE.Vector3(-1.35, y0 * 0.85, Math.sin(i * 1.4) * 0.8),
      new THREE.Vector3(-0.35, y0 * 1.1 + sign * 1.25, Math.sin(i * 1.4) * 1.1),
    );
    hemiGroup.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(28)),
      new THREE.LineBasicMaterial({ ...additive, color: 0x90d6fa, opacity: 0.42 }),
    ));
  }

  const coreC = buildInnerCoreAssembly(glowMap, brassMat, 1.32);
  hemiGroup.add(coreC.group);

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
      vaultGroup.visible = mode === 'vault';
      hemiGroup.visible = mode === 'hemisphere';

      if (baffleGroup.visible) {
        // Turn +Y toward camera so the 11 animated louver slats, brass bolts & impact glints are clearly visible
        baffleGroup.rotation.set(0.16 + el * 0.3, 0.46 + az * 0.4 + Math.sin(t * 0.24) * 0.08, 0.03);
        slats.forEach((slat, i) => {
          slat.rotation.z = 0.34 + Math.sin(t * 1.1 + i * 0.18) * 0.075;
        });
        for (let i = 0; i < packetCount; i++) {
          const s = packetSeeds[i];
          const u = (t * s.speed + s.phase) % 1;
          packetPos[i * 3] = -3.7 + u * 3.24;
          packetPos[i * 3 + 1] = s.y * (1 - u * 0.08);
          packetPos[i * 3 + 2] = s.z * (1 - u * 0.08);
        }
        packetGeo.attributes.position.needsUpdate = true;
        for (const g of glints) {
          const f = Math.pow(Math.max(0, Math.sin(t * 2.6 + g.phase)), 4);
          g.mat.opacity = 0.12 + f * 0.78;
          g.sp.scale.setScalar(0.24 + f * 0.34);
        }
        coreA.update(t);
        baffleGroup.updateMatrixWorld(true);
        anchors.left.set(-2.5, -1.1, 0).applyMatrix4(baffleGroup.matrixWorld);
        anchors.barrier.set(-0.15, 2.35, 0).applyMatrix4(baffleGroup.matrixWorld);
        anchors.core.set(1.92, -1.45, 0).applyMatrix4(baffleGroup.matrixWorld);
      } else if (vaultGroup.visible) {
        vaultGroup.rotation.set(0.16 + el * 0.3, -0.42 + az * 0.4 + Math.sin(t * 0.22) * 0.08, 0.03);
        for (let i = 0; i < vaultPacketCount; i++) {
          const s = vaultSeeds[i];
          const u = (t * 0.5 + s.phase) % 1;
          vaultPacketPos[i * 3] = -3.6 + u * 3.28;
          vaultPacketPos[i * 3 + 1] = s.y * (1.15 - u * 0.43);
          vaultPacketPos[i * 3 + 2] = s.z * (1.15 - u * 0.43);
        }
        vaultPacketGeo.attributes.position.needsUpdate = true;
        coreB.update(t);
        vaultGroup.updateMatrixWorld(true);
        anchors.left.set(-2.55, -1.15, 0).applyMatrix4(vaultGroup.matrixWorld);
        anchors.barrier.set(-0.22, 2.25, 0).applyMatrix4(vaultGroup.matrixWorld);
        anchors.core.set(1.98, -1.45, 0).applyMatrix4(vaultGroup.matrixWorld);
      } else {
        hemiGroup.rotation.set(0.18 + el * 0.3, -0.42 + az * 0.4 + Math.sin(t * 0.2) * 0.08, 0.04);
        coreC.update(t);
        hemiGroup.updateMatrixWorld(true);
        anchors.left.set(-2.6, 1.35, 0).applyMatrix4(hemiGroup.matrixWorld);
        anchors.barrier.set(-0.2, 2.2, 0).applyMatrix4(hemiGroup.matrixWorld);
        anchors.core.set(1.32, -1.5, 0).applyMatrix4(hemiGroup.matrixWorld);
      }
    },
  };
}

export { tintColor };

import * as THREE from 'three';
import { vernierGeometry } from '../visual/models/overseerExtraShots';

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

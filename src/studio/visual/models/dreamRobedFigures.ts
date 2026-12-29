import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { DreamLayoutMode } from './dreamWalkModels';

export interface RobedFigurePlacement {
  x: number;
  y: number;
  z: number;
  yaw: number;
  height: number;
  /** Subtle horizontal sway phase offset. */
  phase: number;
  /** 0 = dark velvet sentinel, 1 = luminous veil apparition. */
  ethereal: number;
  /** Include a delicate brass/light crescent halo behind the cowl. */
  halo?: boolean;
  /** Gently incline cowl toward the camera when at mid-range. */
  attentive?: boolean;
  /** Dissolve with the Steamed Mirror when the player prunes. */
  mirrorBound?: boolean;
}

export interface RobedSilhouetteRig {
  root: THREE.Group;
  setVisible(visible: boolean): void;
  isVisible(): boolean;
  setWarmth(warmth01: number): void;
  setPruneProgress(loss01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

const { sin, cos, PI } = Math;

/**
 * Builds a single sculptural, faceless robed silhouette geometry with NO legs and NO feet:
 * - Fluted outer flowing robe/cloak that tapers softly at the shoulders and flares gently to a misty hem
 * - Draped asymmetric shoulder mantle/shawl
 * - Sculptural overhanging cowl/hood framing a deep wiped-memory void (zero facial features)
 * Stores normalized height (0..1) in `uv.y` and part tag in `uv.x` (0.15 = robe, 0.55 = mantle, 0.88 = hood void).
 */
export function buildRobedSilhouetteGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // 1. Main elongated flowing robe/cloak (y: 0.0 -> 1.82), slender human proportions, zero legs, deep vertical drapery pleats
  const robeProfile: Array<[number, number]> = [
    [0.37, 0.0],
    [0.33, 0.18],
    [0.27, 0.48],
    [0.22, 0.84],
    [0.195, 1.16],
    [0.245, 1.46],
    [0.255, 1.62],
    [0.165, 1.74],
    [0.105, 1.81],
  ];
  const robeGeo = new THREE.LatheGeometry(
    robeProfile.map(([r, y]) => new THREE.Vector2(r, y)),
    32
  );
  const rPos = robeGeo.attributes.position;
  const rUv = robeGeo.attributes.uv;
  for (let i = 0; i < rPos.count; i++) {
    const x = rPos.getX(i);
    const y = rPos.getY(i);
    const z = rPos.getZ(i);
    const ang = Math.atan2(z, x);
    const hNorm = THREE.MathUtils.clamp(y / 2.20, 0, 1);
    const lowerWeight = Math.pow(1 - Math.min(1, y / 1.66), 1.35);
    const flute = 1 + (0.098 * sin(ang * 6 + y * 1.15) + 0.052 * sin(ang * 10 - y * 1.8)) * (0.25 + 0.75 * lowerWeight);
    // Slender human oval torso cross-section + sweeping back cloak train at misty hem
    const zScale = 0.74 + 0.28 * lowerWeight;
    const trainZ = z < 0 ? -0.22 * lowerWeight * lowerWeight : 0;
    rPos.setXYZ(i, x * flute, y, z * flute * zScale + trainZ);
    rUv.setXY(i, 0.15, hNorm);
  }
  robeGeo.computeVertexNormals();
  parts.push(robeGeo.index ? robeGeo.toNonIndexed() : robeGeo);
  if (robeGeo.index) robeGeo.dispose();

  // 2. Draped shoulder shawl / asymmetric monastic capelet (y: 1.16 -> 1.79)
  const mantleProfile: Array<[number, number]> = [
    [0.31, 1.16],
    [0.30, 1.34],
    [0.29, 1.50],
    [0.275, 1.64],
    [0.165, 1.75],
    [0.105, 1.79],
  ];
  const mantleGeo = new THREE.LatheGeometry(
    mantleProfile.map(([r, y]) => new THREE.Vector2(r, y)),
    26
  );
  const mPos = mantleGeo.attributes.position;
  const mUv = mantleGeo.attributes.uv;
  for (let i = 0; i < mPos.count; i++) {
    const x = mPos.getX(i);
    const y = mPos.getY(i);
    const z = mPos.getZ(i);
    const ang = Math.atan2(z, x);
    const dip = -0.15 * cos(ang - 0.28) * (1 - THREE.MathUtils.clamp((y - 1.16) / 0.62, 0, 1));
    const wave = 1 + 0.068 * sin(ang * 7 + 0.7);
    mPos.setXYZ(i, x * wave * 1.04, y + dip, z * wave * 0.76);
    mUv.setXY(i, 0.55, THREE.MathUtils.clamp((y + dip) / 2.20, 0, 1));
  }
  mantleGeo.computeVertexNormals();
  parts.push(mantleGeo.index ? mantleGeo.toNonIndexed() : mantleGeo);
  if (mantleGeo.index) mantleGeo.dispose();

  // 3. Elongated overhanging hooded cowl (y: 1.73 -> 2.20) framing a recessed wiped-memory void
  const hoodProfile: Array<[number, number]> = [
    [0.115, 1.73],
    [0.158, 1.84],
    [0.162, 1.98],
    [0.125, 2.09],
    [0.068, 2.16],
    [0.004, 2.20],
  ];
  const hoodGeo = new THREE.LatheGeometry(
    hoodProfile.map(([r, y]) => new THREE.Vector2(r, y)),
    24
  );
  const hPos = hoodGeo.attributes.position;
  const hUv = hoodGeo.attributes.uv;
  for (let i = 0; i < hPos.count; i++) {
    const x = hPos.getX(i);
    const y = hPos.getY(i);
    const z = hPos.getZ(i);
    const crown = THREE.MathUtils.clamp((y - 1.73) / 0.47, 0, 1);
    const zShift = 0.055 * sin(crown * PI) - 0.042 * crown * crown;
    const isFrontVoid = z > 0.045 && y > 1.80 && y < 2.06 && Math.abs(x) < 0.115;
    hPos.setXYZ(i, x * 0.88, y, (isFrontVoid ? z * 0.52 : z * 1.12) + zShift);
    hUv.setXY(i, isFrontVoid ? 0.90 : 0.42, THREE.MathUtils.clamp(y / 2.20, 0, 1));
  }
  hoodGeo.computeVertexNormals();
  parts.push(hoodGeo.index ? hoodGeo.toNonIndexed() : hoodGeo);
  if (hoodGeo.index) hoodGeo.dispose();

  for (const g of parts) {
    for (const key of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(key)) g.deleteAttribute(key);
    }
  }
  const merged = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  if (!merged) throw new Error('Failed to merge robed silhouette geometry');
  return merged;
}

const ROBE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uWarmth;
  uniform vec3 uCamPos;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec2 vMeta;
  varying float vFade;
  varying float vEthereal;
  varying float vLocalY;

  attribute vec4 aInfo; // x = phase, y = ethereal, z = mirrorBound, w = unused
  uniform float uPruneLoss;

  void main() {
    float h = clamp(uv.y, 0.0, 1.0);
    float hemWeight = pow(1.0 - min(1.0, h * 1.35), 2.1);
    float phase = aInfo.x;
    vec3 p = position;
    // Gentle liquid wind ripple along the lower robe hem (never robotic walking!)
    float gust = sin(uTime * 1.15 + phase + p.y * 3.4) * 0.055 + cos(uTime * 0.72 + phase * 1.7 + p.x * 4.0) * 0.032;
    p.x += gust * hemWeight;
    p.z += cos(uTime * 0.94 + phase * 1.3 + p.y * 2.8) * 0.048 * hemWeight;
    // Barely perceptible breathing lift in upper mantle
    p.y += sin(uTime * 0.85 + phase) * 0.018 * smoothstep(0.18, 0.92, h);

    vec4 worldPos = modelMatrix * instanceMatrix * vec4(p, 1.0);
    // Gentle levitation drift when ethereal > 0.5
    worldPos.y += sin(uTime * 0.68 + phase) * (0.04 + 0.14 * aInfo.y);

    vec3 nWorld = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
    vNormalW = nWorld;
    vViewDir = normalize(uCamPos - worldPos.xyz);
    vMeta = uv;
    vLocalY = h;
    vEthereal = aInfo.y;

    float camDist = length(uCamPos.xz - worldPos.xz);
    // Proximity shyness: figure softens gracefully if player walks right up to it
    float shy = mix(0.28, 1.0, smoothstep(1.35, 3.6, camDist));
    // Distant horizon fog softness
    float farFade = 1.0 - smoothstep(42.0, 74.0, camDist);
    float pruneFade = 1.0 - aInfo.z * uPruneLoss;
    vFade = shy * farFade * pruneFade;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ROBE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uWarmth;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec2 vMeta;
  varying float vFade;
  varying float vEthereal;
  varying float vLocalY;

  void main() {
    if (vFade < 0.015) discard;
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, 3.05);
    float warm = smoothstep(0.26, 0.90, uWarmth);

    // Deep chiaroscuro velvet silhouette core (warm dark-umber -> deep indigo shadow)
    vec3 coldCore = vec3(0.015, 0.026, 0.052);
    vec3 warmCore = vec3(0.034, 0.021, 0.018);
    vec3 baseCore = mix(coldCore, warmCore, warm);

    // Subtle directional rim light & top zenith sheen
    vec3 lightDir = normalize(vec3(-0.35, 0.72, -0.58));
    float wrapLight = max(0.0, dot(N, lightDir) * 0.55 + 0.45);
    vec3 rimCol = mix(vec3(0.58, 0.88, 1.18), vec3(1.32, 0.84, 0.40), warm);
    vec3 ghostTint = mix(vec3(0.32, 0.62, 0.90), vec3(0.88, 0.64, 0.42), warm);

    // Mantle trim shimmer near shawl lower edge
    float isMantle = smoothstep(0.46, 0.54, vMeta.x) * (1.0 - smoothstep(0.62, 0.72, vMeta.x));
    float shawlEdge = isMantle * exp(-abs(vLocalY - 0.54) * 38.0);

    // Wiped-memory void inside the hood (vMeta.x > 0.82): deep velvety shadow with faint oil-chalk breath
    float isFaceVoid = smoothstep(0.82, 0.89, vMeta.x);
    float wipeBreath = 0.5 + 0.5 * sin(uTime * 0.95 + vLocalY * 8.0);
    vec3 voidColor = mix(vec3(0.008, 0.014, 0.026), vec3(0.015, 0.010, 0.009), warm)
      + rimCol * (0.12 + 0.08 * wipeBreath) * pow(1.0 - ndv, 1.6);

    vec3 col = baseCore * (0.45 + 0.65 * wrapLight);
    col = mix(col, ghostTint * 0.24, vEthereal * 0.48);
    col += rimCol * (fresnel * (1.28 + 0.72 * vEthereal) + shawlEdge * 0.68);
    col = mix(col, voidColor, isFaceVoid);

    // Soft misty hem dissolution (zero feet, zero hard floor line!)
    float hemDissolve = smoothstep(0.01, 0.23, vLocalY);
    float mistRibbon = (1.0 - smoothstep(0.02, 0.26, vLocalY)) * (0.32 + 0.30 * sin(uTime * 1.2 + vLocalY * 22.0));
    col += rimCol * mistRibbon * 0.32;

    float baseAlpha = mix(0.95, 0.62, vEthereal) * (0.72 + 0.28 * fresnel);
    float alpha = clamp(baseAlpha * hemDissolve * vFade, 0.0, 0.96);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Creates a GPU-instanced group of sculptural, faceless robed silhouettes with optional
 * luminous halo crescents, soft ember wisps, warmth grading, and 100% GPU cleanup.
 */
export function createRobedSilhouetteGroup(placements: readonly RobedFigurePlacement[]): RobedSilhouetteRig {
  const root = new THREE.Group();
  const count = placements.length;
  const uTime = { value: 0 };
  const uWarmth = { value: 0.9 };
  const uPruneLoss = { value: 0 };
  const uCamPos = { value: new THREE.Vector3(0, 1.7, 12) };

  const baseGeo = buildRobedSilhouetteGeometry();
  const infoArr = new Float32Array(count * 4);
  placements.forEach((pl, i) => {
    infoArr[i * 4 + 0] = pl.phase;
    infoArr[i * 4 + 1] = pl.ethereal;
    infoArr[i * 4 + 2] = pl.mirrorBound ? 1 : 0;
    infoArr[i * 4 + 3] = 0;
  });
  baseGeo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(infoArr, 4));

  const robeMat = new THREE.ShaderMaterial({
    uniforms: { uTime, uWarmth, uPruneLoss, uCamPos },
    vertexShader: ROBE_VERT,
    fragmentShader: ROBE_FRAG,
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });

  const bodies = new THREE.InstancedMesh(baseGeo, robeMat, Math.max(1, count));
  bodies.frustumCulled = false;
  bodies.renderOrder = 3;
  if (count > 0) root.add(bodies);

  // Delicate crescent halo arcs behind ceremonial / vigil silhouettes
  const haloPlacements = placements.filter((p) => p.halo);
  let haloMesh: THREE.InstancedMesh | null = null;
  let haloGeo: THREE.TorusGeometry | null = null;
  let haloMat: THREE.ShaderMaterial | null = null;
  if (haloPlacements.length > 0) {
    haloGeo = new THREE.TorusGeometry(0.32, 0.0085, 8, 42, PI * 1.35);
    haloMat = new THREE.ShaderMaterial({
      uniforms: { uTime, uWarmth, uPruneLoss },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uWarmth;
        varying vec2 vUv;
        void main() {
          float warm = smoothstep(0.28, 0.90, uWarmth);
          vec3 c = mix(vec3(0.55, 0.86, 1.15), vec3(1.25, 0.84, 0.36), warm);
          float taper = sin(vUv.x * 3.14159);
          float shimmer = 0.72 + 0.28 * sin(uTime * 1.4 + vUv.x * 9.0);
          gl_FragColor = vec4(c * shimmer, taper * 0.62);
        }
      `,
    });
    haloMesh = new THREE.InstancedMesh(haloGeo, haloMat, haloPlacements.length);
    haloMesh.frustumCulled = false;
    root.add(haloMesh);
  }

  // Rising shoulder memory embers around each figure
  const embersPerFigure = 8;
  const emberCount = count * embersPerFigure;
  let emberPoints: THREE.Points | null = null;
  let emberGeo: THREE.BufferGeometry | null = null;
  let emberMat: THREE.ShaderMaterial | null = null;
  if (emberCount > 0) {
    const pos = new Float32Array(emberCount * 3);
    const seed = new Float32Array(emberCount * 3);
    placements.forEach((pl, idx) => {
      const s = pl.height / 2.04;
      for (let k = 0; k < embersPerFigure; k++) {
        const j = idx * embersPerFigure + k;
        const a = (k / embersPerFigure) * PI * 2 + pl.phase;
        const r = (0.28 + (k % 3) * 0.14) * s;
        pos[j * 3 + 0] = pl.x + cos(a) * r;
        pos[j * 3 + 1] = pl.y + (0.25 + (k / embersPerFigure) * 1.65) * s;
        pos[j * 3 + 2] = pl.z + sin(a) * r;
        seed[j * 3 + 0] = pl.phase + k * 0.91;
        seed[j * 3 + 1] = pl.height;
        seed[j * 3 + 2] = pl.mirrorBound ? 1 : 0;
      }
    });
    emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    emberGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
    emberMat = new THREE.ShaderMaterial({
      uniforms: { uTime, uWarmth, uPruneLoss },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPruneLoss;
        attribute vec3 aSeed;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          float cyc = fract(uTime * 0.11 + aSeed.x * 0.37);
          p.y += cyc * 0.95;
          p.x += sin(uTime * 0.7 + aSeed.x) * 0.11;
          p.z += cos(uTime * 0.65 + aSeed.x * 1.3) * 0.11;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = clamp(18.0 / max(1.2, -mv.z), 1.6, 5.2);
          vAlpha = sin(cyc * 3.14159) * (1.0 - aSeed.z * uPruneLoss) * 0.58;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uWarmth;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float warm = smoothstep(0.28, 0.90, uWarmth);
          vec3 c = mix(vec3(0.62, 0.90, 1.15), vec3(1.25, 0.85, 0.42), warm);
          gl_FragColor = vec4(c, smoothstep(0.5, 0.05, d) * vAlpha);
        }
      `,
    });
    emberPoints = new THREE.Points(emberGeo, emberMat);
    emberPoints.frustumCulled = false;
    root.add(emberPoints);
  }

  const dummy = new THREE.Object3D();
  const yaws = placements.map((p) => p.yaw);

  function syncTransforms(t: number, cam: THREE.Vector3, reducedMotion: boolean): void {
    let haloIdx = 0;
    for (let i = 0; i < count; i++) {
      const pl = placements[i];
      const scale = pl.height / 2.20;
      let yaw = pl.yaw;
      if (pl.attentive && !reducedMotion) {
        const dx = cam.x - pl.x;
        const dz = cam.z - pl.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 2.2 && dist < 24) {
          const desired = Math.atan2(dx, dz);
          const diff = Math.atan2(sin(desired - pl.yaw), cos(desired - pl.yaw));
          const targetYaw = pl.yaw + THREE.MathUtils.clamp(diff, -0.58, 0.58);
          yaws[i] = yaws[i] + (targetYaw - yaws[i]) * 0.04;
          yaw = yaws[i];
        }
      }
      const sway = reducedMotion ? 0 : sin(t * 0.55 + pl.phase) * 0.022;
      dummy.position.set(pl.x, pl.y, pl.z);
      dummy.rotation.set(0, yaw, sway);
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);

      if (pl.halo && haloMesh) {
        dummy.position.set(pl.x - sin(yaw) * 0.12 * scale, pl.y + 2.02 * scale, pl.z - cos(yaw) * 0.12 * scale);
        dummy.rotation.set(0, yaw, -PI * 0.18 + (reducedMotion ? 0 : sin(t * 0.35 + pl.phase) * 0.05));
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        haloMesh.setMatrixAt(haloIdx++, dummy.matrix);
      }
    }
    if (count > 0) bodies.instanceMatrix.needsUpdate = true;
    if (haloMesh) haloMesh.instanceMatrix.needsUpdate = true;
  }

  syncTransforms(0, uCamPos.value, true);

  return {
    root,
    setVisible(visible: boolean) {
      root.visible = visible;
    },
    isVisible: () => root.visible,
    setWarmth(w: number) {
      uWarmth.value = THREE.MathUtils.clamp(w, 0, 1);
    },
    setPruneProgress(loss01: number) {
      uPruneLoss.value = THREE.MathUtils.clamp(loss01, 0, 1);
    },
    update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean) {
      if (!root.visible) return;
      uCamPos.value.copy(cameraPos);
      if (!reducedMotion) uTime.value = t;
      syncTransforms(uTime.value, cameraPos, reducedMotion);
    },
    dispose() {
      baseGeo.dispose();
      robeMat.dispose();
      bodies.dispose();
      haloGeo?.dispose();
      haloMat?.dispose();
      haloMesh?.dispose();
      emberGeo?.dispose();
      emberMat?.dispose();
      root.clear();
    },
  };
}

/**
 * Curated, clearance-safe ambient robed silhouette placements woven naturally into
 * every 3D dream layout (beside the kitchen table, beside the steamed mirror, near the threshold,
 * and distant Friedrich/Villeneuve-scale vigil figures flanking the outer architecture).
 */
export function buildAmbientSceneRobedFigures(layout: DreamLayoutMode, isSilhouetteBiome: boolean): RobedSilhouetteRig {
  const list: RobedFigurePlacement[] = [];
  if (layout === 'open_hub') {
    // Solitary companion beside Kitchen shrine (West arm, off-axis, attentive)
    list.push({ x: -16.8, y: 0.14, z: -2.4, yaw: 1.05, height: 1.92, phase: 0.4, ethereal: 0.25, attentive: true });
    // Pale figure lingering beside Steamed Mirror (East arm — dissolves when Mirror is pruned!)
    list.push({ x: 17.4, y: 0.14, z: -2.6, yaw: -1.12, height: 1.96, phase: 1.9, ethereal: 0.52, attentive: true, mirrorBound: true });
    // Quiet watcher beside the Bedside lamp (South arm)
    list.push({ x: 2.8, y: 0.14, z: 16.4, yaw: -2.4, height: 1.90, phase: 3.1, ethereal: 0.35, attentive: true });
    // Sentinel flanking the Infinity Threshold (North arm)
    list.push({ x: -2.9, y: 0.14, z: -17.2, yaw: 0.38, height: 2.18, phase: 4.5, ethereal: 0.42, halo: true, attentive: true });
    if (!isSilhouetteBiome) {
      // Four distant monumental vigil silhouettes on the diagonals for immense human scale
      list.push(
        { x: -13.5, y: 0.08, z: -13.5, yaw: 0.78, height: 2.55, phase: 1.1, ethereal: 0.62, halo: true },
        { x: 13.5, y: 0.08, z: -13.5, yaw: -0.78, height: 2.55, phase: 2.7, ethereal: 0.62, halo: true },
        { x: -15.5, y: 0.08, z: 14.5, yaw: 2.35, height: 2.35, phase: 4.2, ethereal: 0.68 },
        { x: 15.5, y: 0.08, z: 14.5, yaw: -2.35, height: 2.35, phase: 5.4, ethereal: 0.68 }
      );
    }
  } else if (layout === 'pilgrimage_kitchen') {
    // Figure waiting quietly beside the warm kitchen table
    list.push(
      { x: -2.45, y: 0.14, z: 4.6, yaw: 0.85, height: 1.94, phase: 0.6, ethereal: 0.22, attentive: true },
      { x: 5.8, y: 0.08, z: 16.0, yaw: -1.15, height: 2.35, phase: 2.3, ethereal: 0.58, halo: true },
      { x: -6.4, y: 0.08, z: 24.5, yaw: 1.1, height: 2.48, phase: 3.9, ethereal: 0.66 },
      { x: 5.4, y: 0.08, z: -4.8, yaw: -0.55, height: 2.65, phase: 5.1, ethereal: 0.55, halo: true }
    );
  } else if (layout === 'pilgrimage_mirror') {
    // Figure gazing toward the steamed mirror (dissolves when Mirror is pruned)
    list.push(
      { x: -2.55, y: 0.14, z: 4.4, yaw: 0.92, height: 1.98, phase: 1.3, ethereal: 0.48, attentive: true, mirrorBound: true },
      { x: 5.9, y: 0.08, z: 14.8, yaw: -1.2, height: 2.42, phase: 2.8, ethereal: 0.62, halo: true },
      { x: -6.2, y: 0.08, z: 22.4, yaw: 1.25, height: 2.52, phase: 4.4, ethereal: 0.72 },
      { x: 0.0, y: 0.06, z: -9.5, yaw: 0.0, height: 2.95, phase: 0.2, ethereal: 0.52, halo: true }
    );
  } else {
    // pilgrimage_threshold — silent figures watching along the path to the white door
    list.push(
      { x: -2.75, y: 0.14, z: 4.2, yaw: 0.72, height: 2.08, phase: 0.9, ethereal: 0.38, halo: true, attentive: true },
      { x: 2.85, y: 0.14, z: 4.8, yaw: -0.78, height: 2.04, phase: 2.4, ethereal: 0.45, attentive: true },
      { x: -6.1, y: 0.08, z: 15.5, yaw: 1.15, height: 2.45, phase: 3.7, ethereal: 0.64 },
      { x: 6.1, y: 0.08, z: 15.5, yaw: -1.15, height: 2.45, phase: 5.0, ethereal: 0.64 }
    );
  }
  return createRobedSilhouetteGroup(list);
}

/**
 * Builds the 2 toggleable 3D Phenomenon modes for DreamAtmosphereFx:
 * - `robed_vigil_choir`: 14 tall hooded vigil silhouettes in a solemn surrounding sanctuary ring
 * - `robed_drifting_echoes`: 18 translucent floating robed silhouettes drifting gently at tiered heights (1,417 echoes)
 */
export function buildRobedAtmospherePhenomenon(kind: 'robed_vigil_choir' | 'robed_drifting_echoes'): RobedSilhouetteRig {
  const list: RobedFigurePlacement[] = [];
  if (kind === 'robed_vigil_choir') {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * PI * 2 + 0.22;
      const rad = 11.2 + (i % 2) * 3.8;
      list.push({
        x: cos(ang) * rad,
        y: 0.08 + (i % 3) * 0.06,
        z: sin(ang) * rad,
        yaw: Math.atan2(-cos(ang), -sin(ang)),
        height: 2.25 + (i % 3) * 0.42,
        phase: i * 0.67,
        ethereal: 0.34 + (i % 2) * 0.22,
        halo: i % 2 === 0,
        attentive: true,
      });
    }
  } else {
    const n = 18;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * PI * 2;
      const rad = 8.5 + (i % 4) * 4.4;
      list.push({
        x: cos(ang) * rad,
        y: 0.6 + (i % 5) * 1.45,
        z: sin(ang) * rad,
        yaw: Math.atan2(-cos(ang), -sin(ang)),
        height: 2.1 + (i % 4) * 0.45,
        phase: i * 0.91,
        ethereal: 0.78,
        halo: i % 3 === 0,
        attentive: false,
      });
    }
  }
  return createRobedSilhouetteGroup(list);
}

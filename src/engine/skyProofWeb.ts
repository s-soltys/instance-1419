import * as THREE from 'three';

export interface ProofWebEdgeDef {
  from: string;
  to: string;
  tier: 'baseline' | 'bleed' | 'enclosure';
}

export type RadioBeaconKind = 'home' | 'sibling_1420' | 'sibling_1418' | 'predecessor';

export interface RadioBeaconSpec {
  id: string;
  kind: RadioBeaconKind;
  raDeg: number;
  decDeg: number;
  minShift: number;
  freqMhz: number;
  accentHex: string;
}

export interface SignalscopeTelemetry {
  active: boolean;
  nearestBeaconId: string | null;
  nearestBeaconKind: RadioBeaconKind | null;
  freqMhz: number;
  strength: number; // 0..1 directional carrier gain
  pan: number; // -1 (left) .. +1 (right)
  screenAngleRad: number; // direction from center reticle toward nearest beacon
  angularDistDeg: number;
  lockProgress: number; // 0..1 while centered within lock cone
}

/**
 * Curated great-circle proof threads linking related targets across Shifts 1–6
 * until they close into a global antipodal meridian cage by Shifts 5–6.
 */
export const PROOF_WEB_EDGES: readonly ProofWebEdgeDef[] = [
  // Shift 1 baseline & first lensing triangulation
  { from: 'sol_centauri_bearing', to: 'fraunhofer_prism_knot', tier: 'baseline' },
  { from: 'fraunhofer_prism_knot', to: 'cluster_j1419_a', tier: 'bleed' },
  { from: 'sol_centauri_bearing', to: 'cluster_j1419_a', tier: 'bleed' },
  { from: 'cluster_j1419_a', to: 'carina_rift_nebula', tier: 'baseline' },
  // Shift 2 polarization & deep exposure weave
  { from: 'cluster_j1419_a', to: 'dust_polarized_veil', tier: 'bleed' },
  { from: 'sol_centauri_bearing', to: 'deep_exposure_window', tier: 'baseline' },
  { from: 'deep_exposure_window', to: 'dust_polarized_veil', tier: 'bleed' },
  { from: 'cluster_j1419_a', to: 'fomalhaut_glare_well', tier: 'baseline' },
  { from: 'fomalhaut_glare_well', to: 'kepler_transit_arc', tier: 'baseline' },
  // Shift 3–4 cross-sky triangulation ribs
  { from: 'dust_polarized_veil', to: 'sector_s04_seam', tier: 'bleed' },
  { from: 'fomalhaut_glare_well', to: 'vlbi_quad_beacon', tier: 'bleed' },
  { from: 'vlbi_quad_beacon', to: 'kepler_transit_arc', tier: 'bleed' },
  { from: 'cluster_j1419_a', to: 'tycho_echo_shell', tier: 'bleed' },
  { from: 'asterism_drift_01', to: 'kepler_transit_arc', tier: 'baseline' },
  { from: 'compact_binary_scale', to: 'cepheid_candle_field', tier: 'baseline' },
  { from: 'cepheid_candle_field', to: 'gravity_slingshot_pass', tier: 'bleed' },
  { from: 'sector_s04_seam', to: 'tycho_echo_shell', tier: 'bleed' },
  // Shift 5–6 antipodal enclosure meridian cage
  { from: 'cluster_j1419_a', to: 'antipodal_poles_seam', tier: 'enclosure' },
  { from: 'sol_centauri_bearing', to: 'horizon_facet_stitch', tier: 'enclosure' },
  { from: 'antipodal_poles_seam', to: 'horizon_facet_stitch', tier: 'enclosure' },
  { from: 'antipodal_poles_seam', to: 'epoch_trajectory_seam', tier: 'enclosure' },
  { from: 'horizon_facet_stitch', to: 'epoch_trajectory_seam', tier: 'enclosure' },
  { from: 'michelson_delay_node', to: 'einstein_cross_quasar', tier: 'enclosure' },
  { from: 'einstein_cross_quasar', to: 'vlbi_quad_beacon', tier: 'enclosure' },
  { from: 'epoch_trajectory_seam', to: 'asterism_drift_01', tier: 'enclosure' },
  { from: 'orbital_parallax_drift', to: 'deep_exposure_window', tier: 'enclosure' },
];

/**
 * Passive 3D Sky Radio Signalscope beacons (coordinates & physical frequencies only;
 * player-facing callsigns and intercept whispers live in src/content/ui_copy.json).
 */
export const RADIO_BEACONS: readonly RadioBeaconSpec[] = [
  {
    id: 'beacon_sol_carrier',
    kind: 'home',
    raDeg: 46.0,
    decDeg: -16.0,
    minShift: 1,
    freqMhz: 1420.4,
    accentHex: '#ffd88a',
  },
  {
    id: 'beacon_probe_1420',
    kind: 'sibling_1420',
    raDeg: 28.0,
    decDeg: -6.0,
    minShift: 1,
    freqMhz: 8414.2,
    accentHex: '#8be9c0',
  },
  {
    id: 'beacon_predecessor_1406',
    kind: 'predecessor',
    raDeg: -4.0,
    decDeg: 24.0,
    minShift: 1,
    freqMhz: 2290.6,
    accentHex: '#9ec5ff',
  },
  {
    id: 'beacon_predecessor_1411',
    kind: 'predecessor',
    raDeg: 312.0,
    decDeg: -18.0,
    minShift: 2,
    freqMhz: 2291.1,
    accentHex: '#b7c8ff',
  },
  {
    id: 'beacon_probe_1418',
    kind: 'sibling_1418',
    raDeg: 118.0,
    decDeg: 12.0,
    minShift: 3,
    freqMhz: 8414.0,
    accentHex: '#7de8d4',
  },
  {
    id: 'beacon_predecessor_0812',
    kind: 'predecessor',
    raDeg: 176.0,
    decDeg: 28.0,
    minShift: 4,
    freqMhz: 2289.8,
    accentHex: '#d4b8ff',
  },
];

export function raDecToUnitVec(raDeg: number, decDeg: number, out = new THREE.Vector3()): THREE.Vector3 {
  const ra = THREE.MathUtils.degToRad(raDeg);
  const dec = THREE.MathUtils.degToRad(decDeg);
  return out
    .set(Math.cos(dec) * Math.sin(ra), Math.sin(dec), -Math.cos(dec) * Math.cos(ra))
    .normalize();
}

/**
 * Resolves the active proof web edges for the currently decoded target set.
 * Uses canonical proof-thread edges first, then links any isolated decoded node to its
 * closest decoded neighbor so the constellation visibly grows from target #2 onward.
 */
export function resolveActiveProofWebEdges(
  decodedIds: ReadonlySet<string>,
  dirMap: ReadonlyMap<string, THREE.Vector3>
): ProofWebEdgeDef[] {
  const active: ProofWebEdgeDef[] = [];
  const connectedNodes = new Set<string>();
  const pairKeys = new Set<string>();

  for (const edge of PROOF_WEB_EDGES) {
    if (decodedIds.has(edge.from) && decodedIds.has(edge.to) && dirMap.has(edge.from) && dirMap.has(edge.to)) {
      const key = edge.from < edge.to ? `${edge.from}|${edge.to}` : `${edge.to}|${edge.from}`;
      if (!pairKeys.has(key)) {
        pairKeys.add(key);
        active.push(edge);
        connectedNodes.add(edge.from);
        connectedNodes.add(edge.to);
      }
    }
  }

  const decodedList = [...decodedIds].filter((id) => dirMap.has(id));
  if (decodedList.length >= 2) {
    for (const id of decodedList) {
      if (connectedNodes.has(id)) continue;
      const dirA = dirMap.get(id)!;
      let bestId: string | null = null;
      let bestDot = -2;
      for (const other of decodedList) {
        if (other === id) continue;
        const dot = dirA.dot(dirMap.get(other)!);
        if (dot > bestDot) {
          bestDot = dot;
          bestId = other;
        }
      }
      if (bestId) {
        const key = id < bestId ? `${id}|${bestId}` : `${bestId}|${id}`;
        if (!pairKeys.has(key)) {
          pairKeys.add(key);
          active.push({ from: id, to: bestId, tier: 'baseline' });
          connectedNodes.add(id);
          connectedNodes.add(bestId);
        }
      }
    }
  }

  return active;
}

/**
 * Generates smooth spherical great-circle geodesic points between two unit vectors.
 * Handles exact antipodal pairs (e.g., Sol–Centauri <-> Horizon Facet Stitch) safely via an orthogonal meridian axis.
 */
export function buildGreatCircleArcPoints(
  dirA: THREE.Vector3,
  dirB: THREE.Vector3,
  radius: number,
  segments = 24,
  progress = 1.0
): THREE.Vector3[] {
  const a = dirA.clone().normalize();
  const b = dirB.clone().normalize();
  const dot = THREE.MathUtils.clamp(a.dot(b), -1, 1);
  const clampedProg = THREE.MathUtils.clamp(progress, 0.02, 1.0);
  const pts: THREE.Vector3[] = [];

  if (dot < -0.999) {
    // Antipodal meridian: sweep cleanly along an orthogonal great-circle plane
    const ref = Math.abs(a.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const ortho = new THREE.Vector3().crossVectors(a, ref).normalize();
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * clampedProg;
      const theta = Math.PI * t;
      pts.push(
        new THREE.Vector3()
          .addScaledVector(a, Math.cos(theta) * radius)
          .addScaledVector(ortho, Math.sin(theta) * radius)
      );
    }
    return pts;
  }

  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * clampedProg;
    if (sinOmega < 1e-4) {
      pts.push(a.clone().lerp(b, t).normalize().multiplyScalar(radius));
    } else {
      const s0 = Math.sin((1 - t) * omega) / sinOmega;
      const s1 = Math.sin(t * omega) / sinOmega;
      pts.push(
        new THREE.Vector3()
          .addScaledVector(a, s0 * radius)
          .addScaledVector(b, s1 * radius)
      );
    }
  }
  return pts;
}

/**
 * Evaluates directional radio strength, stereo pan, and screen bearing toward
 * the strongest active sky beacon for the current shift.
 */
export function evaluateSignalscope(
  camForward: THREE.Vector3,
  camRight: THREE.Vector3,
  camUp: THREE.Vector3,
  shift: number,
  beacons: readonly RadioBeaconSpec[] = RADIO_BEACONS
): Omit<SignalscopeTelemetry, 'active' | 'lockProgress'> {
  let bestBeacon: RadioBeaconSpec | null = null;
  let bestStrength = 0;
  let bestAngleDeg = 180;
  let bestPan = 0;
  let bestScreenAngle = 0;

  const tmpDir = new THREE.Vector3();
  for (const beacon of beacons) {
    if (shift < beacon.minShift) continue;
    raDecToUnitVec(beacon.raDeg, beacon.decDeg, tmpDir);
    const dot = THREE.MathUtils.clamp(camForward.dot(tmpDir), -1, 1);
    const angleDeg = THREE.MathUtils.radToDeg(Math.acos(dot));
    // Smooth wide-lobe antenna reception pattern: audible from ~75°, sharp peak inside 12°
    const lobe = THREE.MathUtils.clamp(1 - angleDeg / 78, 0, 1);
    const strength = Math.pow(lobe, 1.45);
    if (strength > bestStrength || bestBeacon === null) {
      bestStrength = strength;
      bestBeacon = beacon;
      bestAngleDeg = angleDeg;
      const rx = tmpDir.dot(camRight);
      const ry = tmpDir.dot(camUp);
      bestPan = THREE.MathUtils.clamp(rx * 1.4, -1, 1);
      // Screen coordinates: +x right, +y down -> negate ry
      bestScreenAngle = Math.atan2(-ry, rx);
    }
  }

  return {
    nearestBeaconId: bestBeacon?.id ?? null,
    nearestBeaconKind: bestBeacon?.kind ?? null,
    freqMhz: bestBeacon?.freqMhz ?? 1420.4,
    strength: bestStrength,
    pan: bestPan,
    screenAngleRad: bestScreenAngle,
    angularDistDeg: bestAngleDeg,
  };
}

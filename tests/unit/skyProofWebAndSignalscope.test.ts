import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import anomaliesData from '../../src/content/anomalies.json';
import uiCopy from '../../src/content/ui_copy.json';
import {
  buildGreatCircleArcPoints,
  evaluateSignalscope,
  PROOF_WEB_EDGES,
  RADIO_BEACONS,
  raDecToUnitVec,
  resolveActiveProofWebEdges,
} from '../../src/engine/skyProofWeb';

function buildAnomalyDirMap(): Map<string, THREE.Vector3> {
  const map = new Map<string, THREE.Vector3>();
  for (const a of anomaliesData.anomalies) {
    map.set(a.id, raDecToUnitVec(a.raDeg, a.decDeg));
  }
  return map;
}

describe('Tier S Observatory: 3D Great-Circle Proof Web & Passive Radio Signalscope', () => {
  it('connects decoded targets along curated proof threads and antipodal enclosure meridians', () => {
    const dirMap = buildAnomalyDirMap();

    const s1 = resolveActiveProofWebEdges(
      new Set(['sol_centauri_bearing', 'fraunhofer_prism_knot', 'cluster_j1419_a']),
      dirMap
    );
    expect(s1.length).toBeGreaterThanOrEqual(3);
    expect(s1.some((e) => e.from === 'sol_centauri_bearing' && e.to === 'cluster_j1419_a')).toBe(true);

    const late = resolveActiveProofWebEdges(
      new Set([
        'sol_centauri_bearing',
        'cluster_j1419_a',
        'antipodal_poles_seam',
        'horizon_facet_stitch',
        'epoch_trajectory_seam',
      ]),
      dirMap
    );
    expect(late.some((e) => e.tier === 'enclosure')).toBe(true);
    expect(late.some((e) => e.from === 'sol_centauri_bearing' && e.to === 'horizon_facet_stitch')).toBe(true);

    // Every curated proof edge must reference valid anomalies in anomalies.json
    for (const edge of PROOF_WEB_EDGES) {
      expect(dirMap.has(edge.from)).toBe(true);
      expect(dirMap.has(edge.to)).toBe(true);
    }
  });

  it('builds constant-radius great-circle geodesic arcs including exact antipodal pairs without NaN', () => {
    const sol = raDecToUnitVec(46, -16);
    const antipode = sol.clone().negate();
    const fullArc = buildGreatCircleArcPoints(sol, antipode, 136, 20, 1.0);
    expect(fullArc).toHaveLength(21);
    for (const pt of fullArc) {
      expect(Number.isFinite(pt.x)).toBe(true);
      expect(Number.isFinite(pt.y)).toBe(true);
      expect(Number.isFinite(pt.z)).toBe(true);
      expect(pt.length()).toBeCloseTo(136, 2);
    }

    const halfArc = buildGreatCircleArcPoints(sol, raDecToUnitVec(14, 6), 136, 16, 0.5);
    expect(halfArc).toHaveLength(17);
    expect(halfArc[16].distanceTo(halfArc[0])).toBeGreaterThan(10);
  });

  it('evaluates directional radio signalscope reception, stereo pan, shift gating, and ui_copy parity', () => {
    const p1418 = RADIO_BEACONS.find((b) => b.id === 'beacon_probe_1418')!;
    const forward = raDecToUnitVec(p1418.raDeg, p1418.decDeg);
    const worldUp = new THREE.Vector3(0, 1, 0);
    const right = new THREE.Vector3().crossVectors(forward, worldUp).normalize();
    const up = new THREE.Vector3().crossVectors(right, forward).normalize();

    // Shift 1: Probe 1418 (minShift 3) must NOT be receivable yet
    const s1Eval = evaluateSignalscope(forward, right, up, 1);
    expect(s1Eval.nearestBeaconId).not.toBe('beacon_probe_1418');

    // Shift 3+: aiming straight at Probe 1418 locks at strength ~1.0 and centered pan ~0
    const s3Eval = evaluateSignalscope(forward, right, up, 3);
    expect(s3Eval.nearestBeaconId).toBe('beacon_probe_1418');
    expect(s3Eval.strength).toBeGreaterThan(0.98);
    expect(Math.abs(s3Eval.pan)).toBeLessThan(0.05);
    expect(s3Eval.angularDistDeg).toBeLessThan(0.5);

    // Every radio beacon must have unvoiced intercept copy in ui_copy.json
    const copyBeacons = uiCopy.sky.signalscope.beacons as Record<string, { label: string; intercept: string }>;
    for (const b of RADIO_BEACONS) {
      expect(copyBeacons[b.id]?.label.length).toBeGreaterThan(4);
      expect(copyBeacons[b.id]?.intercept.length).toBeGreaterThan(15);
    }
  });
});

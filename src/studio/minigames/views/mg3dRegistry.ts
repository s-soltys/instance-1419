import * as THREE from 'three';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';
import { createWaveSpectrum3DConcept } from './mg3dWaveSpectrum';
import { createGravityOrbits3DConcept } from './mg3dGravityOrbits';
import { createDeepSkyOptics3DConcept } from './mg3dDeepSkyOptics';
import { createHorizonSurvey3DConcept } from './mg3dHorizonSurvey';

type RigFactory = (minigameId: string, slot: Minigame3DVariantSlot) => Minigame3DConceptRig | null;

const factories: RigFactory[] = [
  createWaveSpectrum3DConcept,
  createGravityOrbits3DConcept,
  createDeepSkyOptics3DConcept,
  createHorizonSurvey3DConcept,
];

export function registerMinigame3DFactory(factory: RigFactory): void {
  factories.push(factory);
}

/**
 * Resolves a bespoke Three.js 3D concept rig for a vaulted minigame proposal (Choice B or C).
 * Falls back cleanly to a parameterized Zeiss celestial sculpture only if a group module is still pending.
 */
export function createMinigame3DConceptRig(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig {
  for (const fn of factories) {
    const built = fn(minigameId, slot);
    if (built) return built;
  }
  return createFallbackSculptureRig(minigameId, slot);
}

function createFallbackSculptureRig(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig {
  const root = new THREE.Group();
  const seed = minigameId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const ringCount = slot === 'b' ? 3 : 5;
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const rings: THREE.Mesh[] = [];

  const coreGeo = new THREE.OctahedronGeometry(0.62, slot === 'b' ? 2 : 0);
  const coreMat = new THREE.MeshStandardMaterial({
    color: slot === 'b' ? 0xf4bd78 : 0x86dcff,
    emissive: slot === 'b' ? 0x6b3f12 : 0x164c78,
    emissiveIntensity: 0.75,
    metalness: 0.72,
    roughness: 0.22,
    wireframe: slot === 'c',
  });
  geometries.push(coreGeo);
  materials.push(coreMat);
  const core = new THREE.Mesh(coreGeo, coreMat);
  root.add(core);

  for (let i = 0; i < ringCount; i++) {
    const geo = new THREE.TorusGeometry(1.15 + i * 0.36, 0.025, 14, 96);
    const mat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0xe9be7c : 0x89d6ff,
      emissive: i % 2 === 0 ? 0x3b250b : 0x10324f,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
    });
    geometries.push(geo);
    materials.push(mat);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.set(((seed + i * 29) % 100) * 0.03, i * 0.6, 0);
    root.add(mesh);
    rings.push(mesh);
  }

  return {
    root,
    cameraPos: [0, 1.8, 5.4],
    cameraLookAt: [0, 0, 0],
    fov: 46,
    tuneLabel: 'Primary Axis',
    tuneBLabel: 'Phase Coupling',
    update(p) {
      const lock = Math.max(0, 1 - Math.hypot(p.tune01 - 0.65, p.tuneB01 - 0.5) * 1.85);
      const dt = p.reducedMotion ? 0 : p.t;
      core.rotation.y = dt * 0.55 + p.tune01 * Math.PI * 2;
      core.rotation.x = p.tuneB01 * Math.PI;
      coreMat.emissiveIntensity = 0.5 + lock * 1.2;
      rings.forEach((r, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        r.rotation.y = dt * 0.22 * dir + p.tune01 * Math.PI * (idx + 1) * 0.35;
        r.rotation.x = (1 - lock) * (0.4 + idx * 0.25) + p.tuneB01 * 0.5;
      });
      return lock;
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}

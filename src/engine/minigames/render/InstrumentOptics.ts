import * as THREE from 'three';
import { DUST_FRAGMENT, DUST_VERTEX, LENS_FRAGMENT, NEBULA_FRAGMENT, PLATE_VERTEX } from '../../shaders/instrumentOptics';
import type { CosmicPlateId, LensFrame } from '../types';
import { angleDiffRad } from '../tactilePhysics';
import { getCosmicPlateImage } from './BackdropCachePipeline';

/** UV span for an aspect-preserving center crop. */
export function plateCrop(imageAspect: number, viewAspect: number, out: THREE.Vector2): THREE.Vector2 {
  return out.set(Math.min(1, viewAspect / imageAspect), Math.min(1, imageAspect / viewAspect));
}

/** A temporary group owned by the existing showcase renderer. No additional context or frame loop. */
export class InstrumentOptics {
  readonly group = new THREE.Group();
  private readonly plate = new THREE.Texture();
  private readonly plane: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly dust?: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly uniforms = {
    plate: { value: this.plate },
    bounds: { value: new THREE.Vector4(0, 0, 1, 1) },
    crop: { value: new THREE.Vector2(1, 1) },
    shells: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) },
    tilt: { value: new THREE.Vector2() },
    elapsed: { value: 0 },
    peel: { value: 0 },
    cold: { value: 0 },
    densityScale: { value: 1 },
  };
  dustPeel = 0;

  constructor(readonly mode: 'lens' | 'nebula', private readonly id: CosmicPlateId, rand: () => number) {
    this.plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: PLATE_VERTEX,
      fragmentShader: mode === 'lens' ? LENS_FRAGMENT : NEBULA_FRAGMENT,
      depthTest: false, depthWrite: false,
    }));
    this.plane.frustumCulled = false;
    this.plane.visible = false;
    this.group.add(this.plane);
    if (mode === 'lens') return;

    // Two uneven streams of suspended particles at varying distances from the eye.
    const count = 1800;
    const pos = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const x = rand() * 58 - 29;
      pos[3 * i] = x;
      pos[3 * i + 1] = Math.sin(x * .22) * 2.3 + (rand() - .5) * 13 + (i % 2 ? 6 : -6);
      pos[3 * i + 2] = rand() * 24 - 12;
      seeds[i] = rand();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(seeds, 1));
    this.dust = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: DUST_VERTEX, fragmentShader: DUST_FRAGMENT,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    }));
    this.group.add(this.dust);
  }

  private prepare(aspect: number): boolean {
    const image = this.plate.image ?? getCosmicPlateImage(this.id);
    if (!image) return false;
    if (!this.plate.image) {
      this.plate.image = image;
      this.plate.needsUpdate = true;
      this.plane.visible = true;
    }
    plateCrop(image.naturalWidth / image.naturalHeight, aspect, this.uniforms.crop.value);
    return true;
  }

  align(frame: LensFrame): boolean {
    if (this.mode !== 'lens' || !this.prepare(1)) return false;
    const { width, height, cx, cy, radius, rings, stage, focusError } = frame;
    this.uniforms.bounds.value.set(2 * cx / width - 1, 1 - 2 * cy / height, 2 * radius / width, 2 * radius / height);
    for (let i = 0; i < 4; i++) {
      const ring = rings[i];
      const active = i === stage - 1;
      const solved = i < stage - 1;
      this.uniforms.shells.value[i].set(ring.rOuterFrac,
        solved ? 0 : angleDiffRad(ring.angle, ring.targetAngle),
        active && stage > 1 ? focusError : 0, active ? 1 : solved ? .88 : .43);
    }
    return true;
  }

  animate(dt: number, aspect: number, x: number, y: number, cold: boolean, dpr: number): void {
    this.prepare(aspect);
    const u = this.uniforms;
    u.elapsed.value += dt;
    u.tilt.value.set(x, y);
    u.peel.value += (this.dustPeel - u.peel.value) * (1 - Math.exp(-5 * dt));
    u.cold.value = cold ? 1 : 0;
    u.densityScale.value = dpr;
  }

  dispose(): void {
    this.group.removeFromParent();
    this.plate.dispose();
    this.plane.geometry.dispose();
    this.plane.material.dispose();
    this.dust?.geometry.dispose();
    this.dust?.material.dispose();
  }
}

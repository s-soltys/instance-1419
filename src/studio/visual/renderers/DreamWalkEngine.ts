import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import type { DreamLandmarkId, EerieFilterId } from '../types';
import {
  buildDreamWalkEnvironment,
  type DreamBiomeId,
  type DreamEchoPoint,
  type DreamLandmarkPoint,
  type DreamLayoutMode,
  type DreamWalkRig,
} from '../models/dreamWalkModels';
import {
  DREAM_WATER_FRAGMENT,
  DREAM_WATER_VERTEX,
  EERIE_POST_FRAGMENT,
  EERIE_POST_VERTEX,
} from './eeriePostShaders';

export interface DreamWalkCallbacks {
  onEchoTriggered?: (echo: DreamEchoPoint) => void;
  onLandmarkProximity?: (landmark: DreamLandmarkPoint | null, dist: number) => void;
}

const FILTER_INDEX: Record<EerieFilterId, number> = {
  filmic_clean: 0,
  nocturne_halation: 1,
  submerged_glass: 2,
  memory_ash: 3,
  solarized_eclipse: 4,
  liminal_static: 5,
};

const BIOME_MOOD_INDEX: Record<DreamBiomeId, number> = {
  eclipse_ruins: 0,
  drowned_cathedral: 1,
  liminal_nocturne: 2,
  last_meridian: 3,
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Full-featured Three.js 3D Walkable Dream renderer with:
 * - Real-time planar reflective water (Reflector + world-space swell & rain ripples)
 * - 6-Preset Eerie Post-Processing Pipeline (WebGLRenderTarget -> custom GLSL shader)
 * - Smooth FPS WASD/Arrow + Shift run + drag-to-look walker supporting both curved
 *   42m pilgrimages and the 4-arm radial Open 3D Dream Hub
 * - Sensory echo triggers & instant landmark teleports
 */
export class DreamWalkEngine {
  private readonly container: HTMLElement;
  private readonly callbacks: DreamWalkCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.06, 360);

  private readonly sun = new THREE.DirectionalLight(0xffbf76, 3.2);
  private readonly hemi = new THREE.HemisphereLight(0xf4ddc1, 0x3b2c2a, 0.72);
  private readonly fog = new THREE.FogExp2(0x1b1518, 0.022);

  private readonly water: Reflector;
  private readonly waterMat: THREE.ShaderMaterial;
  private readonly postTarget: THREE.WebGLRenderTarget;
  private readonly postScene = new THREE.Scene();
  private readonly postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly postMat: THREE.ShaderMaterial;

  private rig: DreamWalkRig | null = null;
  private currentLayout: DreamLayoutMode = 'open_hub';
  private filterId: EerieFilterId = 'nocturne_halation';
  private warmth01 = 0.9;
  private mirrorPruned = false;
  private reducedMotion = false;

  // Walker state
  private posX = 0;
  private posZ = 0;
  private yaw = 0;
  private pitch = 0.04;
  private stride = 0;
  private readonly keys = new Set<string>();
  private dragging = false;
  private dragLastX = 0;
  private dragLastY = 0;

  // Echo cooldowns
  private readonly echoCooldowns = new Map<string, number>();
  private lastNearbyLandmarkId: string | null = null;

  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private active = false;
  private disposed = false;

  private readonly onResizeBound = () => this.resize();
  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
  private readonly onKeyUpBound = (e: KeyboardEvent) => this.handleKeyUp(e);
  private readonly onBlurBound = () => {
    this.keys.clear();
    this.dragging = false;
  };
  private readonly onPointerDownBound = (e: PointerEvent) => this.handlePointerDown(e);
  private readonly onPointerMoveBound = (e: PointerEvent) => this.handlePointerMove(e);
  private readonly onPointerUpBound = () => {
    this.dragging = false;
  };

  constructor(container: HTMLElement, callbacks: DreamWalkCallbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.domElement.className = 'vs-canvas vs-walk-canvas';
    this.renderer.domElement.style.cursor = 'grab';
    this.container.appendChild(this.renderer.domElement);

    this.scene.fog = this.fog;
    this.scene.add(this.sun, this.hemi);

    // Real-time reflective water plane
    this.water = new Reflector(new THREE.PlaneGeometry(360, 360), {
      textureWidth: 768,
      textureHeight: 448,
      multisample: 0,
      shader: {
        uniforms: {
          color: { value: null },
          tDiffuse: { value: null },
          textureMatrix: { value: null },
          uTime: { value: 0 },
          uRain: { value: 0 },
          uWarmth: { value: this.warmth01 },
          uWaterTint: { value: new THREE.Color(0.44, 0.56, 0.66) },
          uWaterGlow: { value: new THREE.Color(0.014, 0.024, 0.036) },
          uFogColor: { value: new THREE.Color(0x1b1518) },
          uFogDensity: { value: 0.022 },
        },
        vertexShader: DREAM_WATER_VERTEX,
        fragmentShader: DREAM_WATER_FRAGMENT,
      },
    });
    this.water.rotation.x = -Math.PI / 2;
    this.waterMat = this.water.material as THREE.ShaderMaterial;
    this.scene.add(this.water);

    // Post-processing target & fullscreen quad
    this.postTarget = new THREE.WebGLRenderTarget(1280, 720, {
      type: THREE.HalfFloatType,
      samples: 2,
    });
    this.postMat = new THREE.ShaderMaterial({
      uniforms: {
        uFrame: { value: this.postTarget.texture },
        uTime: { value: 0 },
        uFilterMode: { value: FILTER_INDEX[this.filterId] },
        uWarmth: { value: this.warmth01 },
        uApproach: { value: 0 },
        uBiomeMood: { value: 0 },
        uResolution: { value: new THREE.Vector2(1280, 720) },
      },
      vertexShader: EERIE_POST_VERTEX,
      fragmentShader: EERIE_POST_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    const postGeo = new THREE.PlaneGeometry(2, 2);
    this.postScene.add(new THREE.Mesh(postGeo, this.postMat));

    this.bindEvents();
    this.resize();
  }

  loadScene(layout: DreamLayoutMode, biome: DreamBiomeId, preservePosition = false): void {
    const sameLayout = this.rig !== null && this.currentLayout === layout;
    const prevX = this.posX;
    const prevZ = this.posZ;
    const prevYaw = this.yaw;
    const prevPitch = this.pitch;

    if (this.rig) {
      this.scene.remove(this.rig.root);
      this.rig.dispose();
      this.rig = null;
    }

    this.currentLayout = layout;
    const rig = buildDreamWalkEnvironment(layout, biome);
    this.rig = rig;
    this.scene.add(rig.root);

    // Apply biome fog, lighting & water palette
    const fc = rig.fogConfig;
    this.fog.color.setHex(fc.color);
    this.fog.density = fc.density;
    this.scene.background = new THREE.Color(fc.background);
    this.sun.color.setHex(fc.sunColor);
    this.sun.intensity = fc.sunIntensity;
    this.sun.position.set(fc.sunPosition[0], fc.sunPosition[1], fc.sunPosition[2]);
    this.hemi.color.setHex(fc.hemiSky);
    this.hemi.groundColor.setHex(fc.hemiGround);
    this.hemi.intensity = fc.hemiIntensity;

    (this.waterMat.uniforms.uWaterTint.value as THREE.Color).copy(fc.waterTint);
    (this.waterMat.uniforms.uWaterGlow.value as THREE.Color).copy(fc.waterGlow);
    (this.waterMat.uniforms.uFogColor.value as THREE.Color).setHex(fc.color);
    this.waterMat.uniforms.uFogDensity.value = fc.density;
    this.waterMat.uniforms.uRain.value = biome === 'liminal_nocturne' ? 1.0 : 0.0;
    this.postMat.uniforms.uBiomeMood.value = BIOME_MOOD_INDEX[biome];

    rig.setWarmth(this.warmth01);
    rig.setMirrorPruned(this.mirrorPruned);
    this.echoCooldowns.clear();

    if (preservePosition && sameLayout) {
      this.posX = prevX;
      this.posZ = prevZ;
      this.yaw = prevYaw;
      this.pitch = prevPitch;
    } else {
      this.resetPosition();
    }
  }

  getLandmarks(): DreamLandmarkPoint[] {
    return this.rig?.landmarks ?? [];
  }

  resetPosition(): void {
    const spawn = this.rig?.landmarks.find((l) => l.id === 'spawn') ?? this.rig?.landmarks[0];
    if (spawn) {
      this.teleportToPoint(spawn);
    } else {
      this.posX = 0;
      this.posZ = this.currentLayout === 'open_hub' ? 0 : 40;
      this.yaw = 0;
      this.pitch = 0.04;
    }
  }

  teleportTo(id: DreamLandmarkId): void {
    const lm = this.rig?.landmarks.find((l) => l.id === id);
    if (lm) {
      this.teleportToPoint(lm);
    }
  }

  private teleportToPoint(lm: DreamLandmarkPoint): void {
    this.posX = lm.position.x;
    this.posZ = lm.position.z;
    const dx = lm.lookAt.x - lm.position.x;
    const dz = lm.lookAt.z - lm.position.z;
    // Three.js camera looks down -Z when yaw = 0; rotating around Y by yaw gives forward = (-sin(yaw), 0, -cos(yaw))
    this.yaw = Math.atan2(-dx, -dz);
    const flatDist = Math.max(0.5, Math.hypot(dx, dz));
    const dy = lm.lookAt.y - (this.rig ? this.rig.getFloorElevation(this.posX, this.posZ) + 1.68 : 1.75);
    this.pitch = clamp(Math.atan2(dy, flatDist), -0.45, 0.45);
  }

  setFilter(id: EerieFilterId): void {
    this.filterId = id;
    this.postMat.uniforms.uFilterMode.value = FILTER_INDEX[id];
  }

  setWarmth(humanityPct: number): void {
    this.warmth01 = clamp(humanityPct / 100, 0, 1);
    this.postMat.uniforms.uWarmth.value = this.warmth01;
    this.waterMat.uniforms.uWarmth.value = this.warmth01;
    this.rig?.setWarmth(this.warmth01);
  }

  setMirrorPruned(pruned: boolean): void {
    this.mirrorPruned = pruned;
    this.rig?.setMirrorPruned(pruned);
  }

  setActive(active: boolean): void {
    if (this.disposed || this.active === active) return;
    this.active = active;
    if (active) {
      this.resize();
      this.lastMs = performance.now();
      this.loop(this.lastMs);
    } else {
      cancelAnimationFrame(this.rafId);
      this.keys.clear();
      this.dragging = false;
    }
  }

  resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    const tw = Math.min(1800, Math.round(w * dpr));
    const th = Math.min(1080, Math.round(h * dpr));
    this.postTarget.setSize(tw, th);
    (this.postMat.uniforms.uResolution.value as THREE.Vector2).set(tw, th);
  }

  private bindEvents(): void {
    const el = this.renderer.domElement;
    el.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
    window.addEventListener('resize', this.onResizeBound);
  }

  private handlePointerDown(e: PointerEvent): void {
    if (!this.active || e.button !== 0) return;
    this.dragging = true;
    this.dragLastX = e.clientX;
    this.dragLastY = e.clientY;
    this.renderer.domElement.style.cursor = 'grabbing';
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.dragging || !this.active) return;
    const dx = e.clientX - this.dragLastX;
    const dy = e.clientY - this.dragLastY;
    this.dragLastX = e.clientX;
    this.dragLastY = e.clientY;
    this.yaw -= dx * 0.0042;
    this.pitch = clamp(this.pitch - dy * 0.0032, -0.95, 1.05);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (!this.active) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) {
      this.keys.add(k);
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.key.toLowerCase());
  }

  private stepWalker(dt: number): void {
    const down = (...list: string[]) => (list.some((k) => this.keys.has(k)) ? 1 : 0);
    const turn = down('arrowleft') - down('arrowright');
    this.yaw += turn * dt * 1.48;

    const fwd = down('w', 'arrowup') - down('s', 'arrowdown');
    const side = down('d') - down('a');
    if (fwd === 0 && side === 0) return;

    const mag = Math.hypot(fwd, side);
    const speed = (down('shift') ? 7.6 : 4.2) * dt / mag;
    const nextX = this.posX + (side * Math.cos(this.yaw) - fwd * Math.sin(this.yaw)) * speed;
    const nextZ = this.posZ + (-side * Math.sin(this.yaw) - fwd * Math.cos(this.yaw)) * speed;

    const clamped = this.clampWalkPosition(nextX, nextZ);
    this.stride += Math.hypot(clamped.x - this.posX, clamped.z - this.posZ);
    this.posX = clamped.x;
    this.posZ = clamped.z;
  }

  private clampWalkPosition(x: number, z: number): { x: number; z: number } {
    const b = this.rig?.walkBounds;
    if (!b) return { x, z };
    if (b.kind === 'corridor') {
      const cz = clamp(z, b.minZ, b.maxZ);
      const centerX = b.curveFn(cz);
      const cx = clamp(x, centerX - b.halfWidth, centerX + b.halfWidth);
      return { x: cx, z: cz };
    }
    // Open radial hub: allow standing inside central circular plaza OR along either N/S or E/W walkway arms
    const dist = Math.hypot(x, z);
    if (dist <= b.plazaRadius) return { x, z };
    const inNS = Math.abs(x) <= b.armHalfWidth && Math.abs(z) <= b.maxRadius;
    const inEW = Math.abs(z) <= b.armHalfWidth && Math.abs(x) <= b.maxRadius;
    if (inNS || inEW) return { x, z };

    // Project onto nearest valid walkable zone (plaza circle, N/S arm, or E/W arm)
    const pPlazaX = (x / Math.max(dist, 0.001)) * b.plazaRadius;
    const pPlazaZ = (z / Math.max(dist, 0.001)) * b.plazaRadius;
    const dPlaza = Math.hypot(x - pPlazaX, z - pPlazaZ);

    const pNsX = clamp(x, -b.armHalfWidth, b.armHalfWidth);
    const pNsZ = clamp(z, -b.maxRadius, b.maxRadius);
    const dNs = Math.hypot(x - pNsX, z - pNsZ);

    const pEwX = clamp(x, -b.maxRadius, b.maxRadius);
    const pEwZ = clamp(z, -b.armHalfWidth, b.armHalfWidth);
    const dEw = Math.hypot(x - pEwX, z - pEwZ);

    if (dPlaza <= dNs && dPlaza <= dEw) return { x: pPlazaX, z: pPlazaZ };
    return dNs <= dEw ? { x: pNsX, z: pNsZ } : { x: pEwX, z: pEwZ };
  }

  private checkEchoesAndLandmarks(): number {
    if (!this.rig) return 0;
    const camPos = this.camera.position;

    // Floating sensory echoes along walk
    for (const echo of this.rig.echoes) {
      const dist = Math.hypot(camPos.x - echo.position.x, camPos.z - echo.position.z);
      if (dist <= echo.radius) {
        const lastAt = this.echoCooldowns.get(echo.id) ?? -99;
        if (this.elapsed - lastAt > 9.0) {
          this.echoCooldowns.set(echo.id, this.elapsed);
          this.callbacks.onEchoTriggered?.(echo);
        }
      }
    }

    // Nearest hero shrine proximity
    let closest: DreamLandmarkPoint | null = null;
    let closestDist = Infinity;
    for (const lm of this.rig.landmarks) {
      if (lm.id === 'spawn') continue;
      if (lm.id === 'mirror' && this.mirrorPruned) continue;
      const d = Math.hypot(camPos.x - lm.lookAt.x, camPos.z - lm.lookAt.z);
      if (d < closestDist) {
        closestDist = d;
        closest = lm;
      }
    }

    const nearId = closest && closestDist < 6.5 ? closest.id : null;
    if (nearId !== this.lastNearbyLandmarkId) {
      this.lastNearbyLandmarkId = nearId;
      this.callbacks.onLandmarkProximity?.(nearId ? closest : null, closestDist);
    }
    return closest ? clamp((6.8 - closestDist) / 4.2, 0, 1) : 0;
  }

  private loop = (nowMs: number): void => {
    if (!this.active || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.08, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    if (!this.dragging) {
      this.renderer.domElement.style.cursor = 'grab';
    }

    this.stepWalker(dt);

    const floorY = this.rig ? this.rig.getFloorElevation(this.posX, this.posZ) : 0.12;
    const bob = this.reducedMotion ? 0 : 0.032 * Math.sin(this.stride * 4.1) + 0.012 * Math.sin(this.elapsed * 1.2);
    this.camera.position.set(this.posX, floorY + 1.66 + bob, this.posZ);
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');

    const approach = this.checkEchoesAndLandmarks();
    this.rig?.update(this.elapsed, this.camera.position, this.reducedMotion);
    this.waterMat.uniforms.uTime.value = this.elapsed;
    this.postMat.uniforms.uTime.value = this.elapsed;
    this.postMat.uniforms.uApproach.value = approach;

    this.renderer.setRenderTarget(this.postTarget);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.postScene, this.postCam);
  };

  dispose(): void {
    this.disposed = true;
    this.setActive(false);
    const el = this.renderer.domElement;
    el.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
    window.removeEventListener('resize', this.onResizeBound);

    if (this.rig) {
      this.scene.remove(this.rig.root);
      this.rig.dispose();
      this.rig = null;
    }
    this.water.geometry.dispose();
    this.waterMat.dispose();
    this.water.dispose();
    this.postTarget.dispose();
    this.postMat.dispose();
    this.renderer.dispose();
    el.remove();
  }
}

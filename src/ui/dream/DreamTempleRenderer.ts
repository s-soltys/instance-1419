import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { clamp } from '../../shared/math';
import { TEMPLE_WATER_FRAGMENT, TEMPLE_WATER_VERTEX } from './cloudTempleShaders';
import { buildCloudTempleStage, type DreamEchoPoint, type DreamLandmarkPoint, type DreamStageRig } from './cloudTempleWorld';
import { DreamEffectPipeline, type DreamEffectProfile } from './DreamEffectPipeline';

export interface ProjectedWorldPoint {
  x: number;
  y: number;
  visible: boolean;
  dist: number;
}

/**
 * Composes an effect-agnostic DreamStageRig (default: Floating Cloud-Step Temple)
 * with planar reflective water and a decoupled DreamEffectPipeline
 * (default: Velvet Phosphene @ 85%). Stages and effects can be swapped independently.
 */
export class DreamTempleRenderer {
  readonly canvas: HTMLCanvasElement;
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.08, 360);
  private readonly sun = new THREE.DirectionalLight(0xffbf76, 3.2);
  private readonly hemi = new THREE.HemisphereLight(0xf4ddc1, 0x3b2c2a, 0.72);
  private readonly fog = new THREE.FogExp2(0x1b1518, 0.015);
  private readonly water: Reflector;
  private readonly waterMat: THREE.ShaderMaterial;
  private readonly effects: DreamEffectPipeline;
  private stage: DreamStageRig;

  private warmth01 = 0.9;
  private mirrorPruned = false;
  private autoGlide = true;
  private timeScale = 1.0;
  private glideAngle = 0;
  private glideWeight = 0;
  private pulseAge = -1;
  private readonly pulseOrigin = new THREE.Vector3();
  private pulseCold = 0;

  private posX = 0;
  private posZ = 0;
  private yaw = 0;
  private pitch = 0.04;
  private prevPosX = 0;
  private prevPosZ = 0;
  private prevYaw = 0;
  private prevPitch = 0;
  private motionEnergy = 0;
  private stride = 0;
  private panGoal: { yaw: number; pitch: number } | null = null;

  private readonly keys = new Set<string>();
  private readonly raycaster = new THREE.Raycaster();
  private readonly waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly proj = new THREE.Vector3();

  private width = 1280;
  private height = 720;
  private lastDpr = 0;
  private worldTime = 0;
  private elapsed = 0;
  private active = false;
  private disposed = false;

  private readonly onKeyDownBound = (e: KeyboardEvent) => {
    if (!this.active) return;
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) {
      this.keys.add(k);
      this.panGoal = null;
    }
  };
  private readonly onKeyUpBound = (e: KeyboardEvent) => this.keys.delete(e.key.toLowerCase());
  private readonly onBlurBound = () => this.keys.clear();

  constructor(
    container: HTMLElement,
    stageBuilder: () => DreamStageRig = buildCloudTempleStage,
    initialEffect: DreamEffectProfile = { id: 'velvet_phosphene', intensity: 0.85 }
  ) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.canvas = this.renderer.domElement;
    this.canvas.className = 'dream-temple-3d-canvas';
    Object.assign(this.canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      display: 'block',
      pointerEvents: 'none',
    });
    this.container.appendChild(this.canvas);

    this.scene.fog = this.fog;
    this.scene.add(this.sun, this.hemi);

    const gl = this.renderer.getContext();
    const supportsHalfFloat = Boolean(
      gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float')
    );

    this.effects = new DreamEffectPipeline(supportsHalfFloat, this.camera.near, this.camera.far, initialEffect);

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
          uWarmth: { value: this.warmth01 },
          uDreamSheen: { value: this.effects.getWaterSheen() },
          uWaterTint: { value: new THREE.Color(0.44, 0.56, 0.66) },
          uWaterGlow: { value: new THREE.Color(0.014, 0.024, 0.036) },
          uFogColor: { value: new THREE.Color(0x1b1518) },
          uFogDensity: { value: 0.015 },
          uPulseOrigin: { value: new THREE.Vector3() },
          uPulseRadius: { value: 0 },
          uPulseStrength: { value: 0 },
          uPulseCold: { value: 0 },
        },
        vertexShader: TEMPLE_WATER_VERTEX,
        fragmentShader: TEMPLE_WATER_FRAGMENT,
      },
    });
    if (!supportsHalfFloat) {
      this.water.getRenderTarget().texture.type = THREE.UnsignedByteType;
    }
    this.water.rotation.x = -Math.PI / 2;
    this.waterMat = this.water.material as THREE.ShaderMaterial;
    this.scene.add(this.water);

    this.stage = stageBuilder();
    this.applyStage();
    this.resize();

    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
  }

  private applyStage(): void {
    this.scene.add(this.stage.root);
    const fc = this.stage.fogConfig;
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
    this.stage.setWarmth(this.warmth01);
    this.stage.setMirrorPruned(this.mirrorPruned);
    this.effects.resetHistory();
  }

  setStage(stageBuilder: () => DreamStageRig): void {
    if (this.disposed) return;
    this.scene.remove(this.stage.root);
    this.stage.dispose();
    this.stage = stageBuilder();
    this.applyStage();
  }

  setEffect(profile: DreamEffectProfile): void {
    if (this.disposed) return;
    this.effects.setEffect(profile);
    this.waterMat.uniforms.uDreamSheen.value = this.effects.getWaterSheen();
  }

  getEffect(): DreamEffectProfile {
    return this.effects.getEffect();
  }

  setAutoGlide(enabled: boolean): void {
    this.autoGlide = enabled;
  }

  setTimeScale(scale: number): void {
    this.timeScale = clamp(scale, 0.2, 2.5);
  }

  getLandmarks(): readonly DreamLandmarkPoint[] {
    return this.stage.landmarks;
  }

  getEchoes(): readonly DreamEchoPoint[] {
    return this.stage.echoes;
  }

  setWarmth(humanityPct: number): void {
    this.warmth01 = clamp(humanityPct / 100, 0, 1);
    this.effects.setWarmth(this.warmth01);
    this.waterMat.uniforms.uWarmth.value = this.warmth01;
    this.stage.setWarmth(this.warmth01);
    const fc = this.stage.fogConfig;
    this.fog.color.setHex(fc.color);
    this.fog.density = fc.density;
    this.sun.color.setHex(fc.sunColor);
    this.sun.intensity = fc.sunIntensity;
    this.hemi.color.setHex(fc.hemiSky);
    this.hemi.groundColor.setHex(fc.hemiGround);
    this.hemi.intensity = fc.hemiIntensity;
    (this.waterMat.uniforms.uWaterTint.value as THREE.Color).copy(fc.waterTint);
    (this.waterMat.uniforms.uWaterGlow.value as THREE.Color).copy(fc.waterGlow);
    (this.waterMat.uniforms.uFogColor.value as THREE.Color).copy(this.fog.color);
    this.waterMat.uniforms.uFogDensity.value = this.fog.density;
  }

  setMirrorPruned(pruned: boolean): void {
    this.mirrorPruned = pruned;
    this.stage.setMirrorPruned(pruned);
  }

  rotateBy(dxPx: number, dyPx: number): void {
    this.panGoal = null;
    this.yaw -= dxPx * 0.0042;
    this.pitch = clamp(this.pitch - dyPx * 0.0032, -0.95, 1.05);
  }

  panTowardWorldPoint(target: THREE.Vector3): void {
    const dx = target.x - this.posX;
    const dz = target.z - this.posZ;
    const dy = target.y - this.camera.position.y;
    this.panGoal = {
      yaw: Math.atan2(-dx, -dz),
      pitch: clamp(Math.atan2(dy, Math.max(0.5, Math.hypot(dx, dz))), -0.45, 0.45),
    };
  }

  triggerWaterRipple(clientX: number, clientY: number): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const hit = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.waterPlane, hit)) {
      const delta = hit.clone().sub(this.camera.position);
      if (delta.length() > 26) {
        delta.setLength(26);
        hit.copy(this.camera.position).add(delta);
      }
      hit.y = 0.4;
      this.pulseOrigin.copy(hit);
    } else {
      this.pulseOrigin.copy(this.camera.position);
      this.pulseOrigin.y = Math.max(1.2, this.pulseOrigin.y);
    }
    this.pulseAge = 0;
    this.pulseCold = this.warmth01 < 0.45 ? 1 : 0;
    (this.waterMat.uniforms.uPulseOrigin.value as THREE.Vector3).copy(this.pulseOrigin);
    this.waterMat.uniforms.uPulseCold.value = this.pulseCold;
    this.effects.setPulseOrigin(this.pulseOrigin, this.pulseCold);
  }

  projectWorldPoint(pos: THREE.Vector3): ProjectedWorldPoint {
    this.proj.copy(pos).project(this.camera);
    const dist = this.camera.position.distanceTo(pos);
    const visible = this.proj.z >= -1 && this.proj.z <= 1;
    return {
      x: (this.proj.x + 1) * 0.5 * this.width,
      y: (1 - this.proj.y) * 0.5 * this.height,
      visible,
      dist,
    };
  }

  setActive(active: boolean): void {
    this.active = active;
    if (!active) {
      this.keys.clear();
    } else {
      this.resize();
      this.effects.resetHistory();
    }
  }

  resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1280);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (w === this.width && h === this.height && dpr === this.lastDpr) return;
    this.width = w;
    this.height = h;
    this.lastDpr = dpr;
    this.renderer.setDrawingBufferSize(w, h, dpr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const scale = Math.min(1, 1680 / Math.max(1, w * dpr), 980 / Math.max(1, h * dpr));
    this.effects.resize(Math.max(1, Math.round(w * dpr * scale)), Math.max(1, Math.round(h * dpr * scale)));
  }

  private clampWalk(x: number, z: number): { x: number; z: number } {
    const b = this.stage.walkBounds;
    const safeMaxR = Math.max(8.5, b.maxRadius - 1.35);
    const dist = Math.hypot(x, z);
    if (dist <= b.plazaRadius) return { x, z };
    if ((Math.abs(x) <= b.armHalfWidth && Math.abs(z) <= safeMaxR) || (Math.abs(z) <= b.armHalfWidth && Math.abs(x) <= safeMaxR)) return { x, z };
    const px = (x / Math.max(dist, 0.001)) * b.plazaRadius;
    const pz = (z / Math.max(dist, 0.001)) * b.plazaRadius;
    const dP = Math.hypot(x - px, z - pz);
    const nx = clamp(x, -b.armHalfWidth, b.armHalfWidth);
    const nz = clamp(z, -safeMaxR, safeMaxR);
    const dN = Math.hypot(x - nx, z - nz);
    const ex = clamp(x, -safeMaxR, safeMaxR);
    const ez = clamp(z, -b.armHalfWidth, b.armHalfWidth);
    const dE = Math.hypot(x - ex, z - ez);
    if (dP <= dN && dP <= dE) return { x: px, z: pz };
    return dN <= dE ? { x: nx, z: nz } : { x: ex, z: ez };
  }

  stepAndRender(dt: number, isDragging: boolean): void {
    if (this.disposed) return;
    this.elapsed += dt;
    this.worldTime += dt * this.timeScale;

    const down = (...list: string[]) => (list.some((k) => this.keys.has(k)) ? 1 : 0);
    this.yaw += (down('arrowleft') - down('arrowright')) * dt * 1.48;
    const fwd = down('w', 'arrowup') - down('s', 'arrowdown');
    const side = down('d') - down('a');

    if (fwd !== 0 || side !== 0) {
      const mag = Math.hypot(fwd, side);
      const spd = ((down('shift') ? 7.6 : 4.2) * dt) / mag;
      const next = this.clampWalk(
        this.posX + (side * Math.cos(this.yaw) - fwd * Math.sin(this.yaw)) * spd,
        this.posZ + (-side * Math.sin(this.yaw) - fwd * Math.cos(this.yaw)) * spd
      );
      this.stride += Math.hypot(next.x - this.posX, next.z - this.posZ);
      this.posX = next.x;
      this.posZ = next.z;
      this.glideAngle = Math.hypot(this.posX, this.posZ) < 0.1 ? this.yaw + Math.PI : Math.atan2(this.posX, this.posZ);
    } else if (this.autoGlide && !this.panGoal) {
      this.glideAngle += dt * 0.1;
      const sx = Math.sin(this.glideAngle);
      const sz = Math.cos(this.glideAngle);
      const radius = 5.6 + 5.9 * Math.cos(2 * this.glideAngle) ** 10;
      const dx = sx * radius - this.posX;
      const dz = sz * radius - this.posZ;
      const blend = Math.min(1 - Math.exp(-2 * dt), (2.4 * dt) / Math.max(Math.hypot(dx, dz), 0.001));
      const next = this.clampWalk(this.posX + dx * blend, this.posZ + dz * blend);
      this.stride += Math.hypot(next.x - this.posX, next.z - this.posZ);
      this.posX = next.x;
      this.posZ = next.z;
      if (!isDragging) {
        let lookX = sx * 0.25;
        let lookZ = sz * 0.25;
        let lookY = 0;
        for (const lm of this.stage.landmarks) {
          if (lm.id === 'spawn' || (lm.id === 'mirror' && this.mirrorPruned)) continue;
          const facing = Math.max(0, (sx * lm.lookAt.x + sz * lm.lookAt.z) / Math.max(0.01, Math.hypot(lm.lookAt.x, lm.lookAt.z)));
          const w = facing ** 4 / Math.max(0.1, Math.hypot(lm.lookAt.x - this.posX, lm.lookAt.z - this.posZ));
          lookX += (lm.lookAt.x - this.posX) * w;
          lookZ += (lm.lookAt.z - this.posZ) * w;
          lookY += (lm.lookAt.y - 1.78) * w;
        }
        const tYaw = Math.atan2(-lookX - dx * 0.22 / Math.max(Math.hypot(dx, dz), 0.25), -lookZ - dz * 0.22 / Math.max(Math.hypot(dx, dz), 0.25));
        const ease = 1 - Math.exp(-1.35 * dt);
        this.yaw += clamp(Math.atan2(Math.sin(tYaw - this.yaw), Math.cos(tYaw - this.yaw)), -0.42, 0.42) * ease;
        this.pitch += (Math.atan2(lookY, Math.hypot(lookX, lookZ)) + 0.022 * Math.sin(this.elapsed * 0.36) - this.pitch) * ease;
      }
    }

    if (this.panGoal) {
      const k = 1 - Math.exp(-4.5 * dt);
      const dyaw = Math.atan2(Math.sin(this.panGoal.yaw - this.yaw), Math.cos(this.panGoal.yaw - this.yaw));
      this.yaw += dyaw * k;
      this.pitch += (this.panGoal.pitch - this.pitch) * k;
      if (Math.abs(dyaw) < 0.02 && Math.abs(this.panGoal.pitch - this.pitch) < 0.02) this.panGoal = null;
    }

    const posDelta = Math.hypot(this.posX - this.prevPosX, this.posZ - this.prevPosZ);
    const rotDelta = Math.hypot(this.yaw - this.prevYaw, this.pitch - this.prevPitch);
    const rawMotion = clamp(((posDelta * 1.4 + rotDelta * 3.8) / Math.max(dt, 0.016)) * 0.14, 0, 1);
    this.motionEnergy += (rawMotion - this.motionEnergy) * (1 - Math.exp(-6 * dt));
    this.prevPosX = this.posX;
    this.prevPosZ = this.posZ;
    this.prevYaw = this.yaw;
    this.prevPitch = this.pitch;

    const floorY = this.stage.getFloorElevation(this.posX, this.posZ);
    this.glideWeight += ((this.autoGlide ? 1 : 0) - this.glideWeight) * (1 - Math.exp(-1.6 * dt));
    const bob = 0.032 * Math.sin(this.stride * 4.1) + 0.012 * Math.sin(this.elapsed * 1.2);
    this.camera.position.set(this.posX, floorY + 1.66 + bob, this.posZ);
    this.camera.rotation.set(clamp(this.pitch, -1.08, 1.05), this.yaw, this.glideWeight * 0.009 * Math.sin(this.elapsed * 0.29), 'YXZ');
    this.camera.updateMatrixWorld(true);

    let closestDist = Infinity;
    for (const lm of this.stage.landmarks) {
      if (lm.id === 'spawn' || (lm.id === 'mirror' && this.mirrorPruned)) continue;
      closestDist = Math.min(closestDist, Math.hypot(this.camera.position.x - lm.lookAt.x, this.camera.position.z - lm.lookAt.z));
    }
    const approach = Number.isFinite(closestDist) ? clamp((6.8 - closestDist) / 4.2, 0, 1) : 0;

    this.stage.update(this.worldTime, this.camera.position, false);
    this.waterMat.uniforms.uTime.value = this.worldTime;

    let pulseRadius = 0;
    let pulseStrength = 0;
    if (this.pulseAge >= 0) {
      this.pulseAge += dt;
      if (this.pulseAge >= 3.2) {
        this.pulseAge = -1;
      } else {
        const p = this.pulseAge / 3.2;
        pulseRadius = 1.2 + Math.pow(p, 0.78) * 58.0;
        pulseStrength = Math.sin(Math.min(1, p / 0.14) * (Math.PI * 0.5)) * Math.pow(1 - p, 1.35);
      }
      this.waterMat.uniforms.uPulseRadius.value = pulseRadius;
      this.waterMat.uniforms.uPulseStrength.value = pulseStrength;
    }

    this.renderer.setRenderTarget(this.effects.sceneTarget);
    this.renderer.render(this.scene, this.camera);
    this.effects.render(this.renderer, this.camera, {
      worldTime: this.worldTime,
      approach,
      motionEnergy: this.motionEnergy,
      pulseRadius,
      pulseStrength,
    });
  }

  captureCanvas(): HTMLCanvasElement {
    this.effects.blitLatest(this.renderer);
    return this.canvas;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.active = false;
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
    this.scene.remove(this.stage.root);
    this.stage.dispose();
    this.water.geometry.dispose();
    this.water.dispose();
    this.effects.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }
}

export function tryCreateDreamTempleRenderer(container: HTMLElement): DreamTempleRenderer | null {
  if (typeof WebGLRenderingContext === 'undefined') return null;
  try {
    return new DreamTempleRenderer(container);
  } catch {
    return null;
  }
}

import * as THREE from 'three';
import {
  TEMPLE_BLIT_FRAGMENT,
  TEMPLE_BLIT_VERTEX,
  TEMPLE_POST_FRAGMENT,
  TEMPLE_POST_VERTEX,
} from './cloudTempleShaders';

export type DreamEffectId = 'none' | 'velvet_phosphene';

export interface DreamEffectProfile {
  id: DreamEffectId;
  /** 0..1 effect blend strength. */
  intensity: number;
}

export interface DreamEffectFrameState {
  worldTime: number;
  approach: number;
  motionEnergy: number;
  pulseRadius: number;
  pulseStrength: number;
}

/**
 * Standalone, stage-agnostic HDR post-processing pipeline for 3D Dream Worlds.
 * Consumes any rendered HDR color + DepthTexture sceneTarget and outputs through
 * ping-pong temporal feedback buffers + ACES tonemapping. Zero knowledge of stages.
 */
export class DreamEffectPipeline {
  readonly sceneTarget: THREE.WebGLRenderTarget;
  private readonly fbTargets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private readonly postScene = new THREE.Scene();
  private readonly blitScene = new THREE.Scene();
  private readonly postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly postGeo = new THREE.PlaneGeometry(2, 2);
  private readonly postMat: THREE.ShaderMaterial;
  private readonly blitMat: THREE.ShaderMaterial;
  private readonly supportsHalfFloat: boolean;

  private profile: DreamEffectProfile;
  private fbReadIdx = 0;
  private feedbackPrimed = false;

  constructor(
    supportsHalfFloat: boolean,
    near: number,
    far: number,
    initialProfile: DreamEffectProfile = { id: 'velvet_phosphene', intensity: 0.85 }
  ) {
    this.supportsHalfFloat = supportsHalfFloat;
    this.profile = { ...initialProfile };
    const rtType = supportsHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;

    const depthTex = new THREE.DepthTexture(1280, 720);
    depthTex.type = THREE.UnsignedIntType;
    depthTex.format = THREE.DepthFormat;
    depthTex.minFilter = THREE.NearestFilter;
    depthTex.magFilter = THREE.NearestFilter;

    this.sceneTarget = new THREE.WebGLRenderTarget(1280, 720, {
      type: rtType,
      samples: 0,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthTexture: depthTex,
    });

    const mkFb = () =>
      new THREE.WebGLRenderTarget(1280, 720, {
        type: rtType,
        samples: 0,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });
    this.fbTargets = [mkFb(), mkFb()];

    this.postMat = new THREE.ShaderMaterial({
      uniforms: {
        uFrame: { value: this.sceneTarget.texture },
        uDepth: { value: this.sceneTarget.depthTexture },
        uPrevFrame: { value: this.fbTargets[0].texture },
        uTime: { value: 0 },
        uEffectMode: { value: this.profile.id === 'velvet_phosphene' ? 1 : 0 },
        uIntensity: { value: this.profile.intensity },
        uWarmth: { value: 0.9 },
        uApproach: { value: 0 },
        uMotion: { value: 0 },
        uNear: { value: near },
        uFar: { value: far },
        uInvProjection: { value: new THREE.Matrix4() },
        uCameraWorld: { value: new THREE.Matrix4() },
        uCameraPos: { value: new THREE.Vector3() },
        uResolution: { value: new THREE.Vector2(1280, 720) },
        uPulseOrigin: { value: new THREE.Vector3() },
        uPulseRadius: { value: 0 },
        uPulseStrength: { value: 0 },
        uPulseCold: { value: 0 },
      },
      vertexShader: TEMPLE_POST_VERTEX,
      fragmentShader: TEMPLE_POST_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    this.postScene.add(new THREE.Mesh(this.postGeo, this.postMat));

    this.blitMat = new THREE.ShaderMaterial({
      uniforms: {
        uFiltered: { value: this.fbTargets[1].texture },
        uTime: { value: 0 },
        uGrainAmt: { value: this.profile.id === 'velvet_phosphene' ? 0.026 : 0.028 },
        uApproach: { value: 0 },
      },
      vertexShader: TEMPLE_BLIT_VERTEX,
      fragmentShader: TEMPLE_BLIT_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    this.blitScene.add(new THREE.Mesh(this.postGeo, this.blitMat));
  }

  getEffect(): DreamEffectProfile {
    return { ...this.profile };
  }

  setEffect(profile: DreamEffectProfile): void {
    const intensity = Math.max(0, Math.min(1, profile.intensity));
    const changed = profile.id !== this.profile.id;
    this.profile = { id: profile.id, intensity };
    this.postMat.uniforms.uEffectMode.value = profile.id === 'velvet_phosphene' ? 1 : 0;
    this.postMat.uniforms.uIntensity.value = intensity;
    this.blitMat.uniforms.uGrainAmt.value = profile.id === 'velvet_phosphene' ? 0.026 : 0.028;
    if (changed) this.resetHistory();
  }

  getWaterSheen(): number {
    return this.profile.id === 'velvet_phosphene' ? this.profile.intensity : 0;
  }

  setWarmth(warmth01: number): void {
    this.postMat.uniforms.uWarmth.value = warmth01;
  }

  setPulseOrigin(origin: THREE.Vector3, cold: number): void {
    (this.postMat.uniforms.uPulseOrigin.value as THREE.Vector3).copy(origin);
    this.postMat.uniforms.uPulseCold.value = cold;
  }

  resetHistory(): void {
    this.feedbackPrimed = false;
  }

  resize(width: number, height: number): void {
    this.sceneTarget.setSize(width, height);
    this.fbTargets[0].setSize(width, height);
    this.fbTargets[1].setSize(width, height);
    (this.postMat.uniforms.uResolution.value as THREE.Vector2).set(width, height);
    this.resetHistory();
  }

  render(
    renderer: THREE.WebGLRenderer,
    camera: THREE.PerspectiveCamera,
    frame: DreamEffectFrameState
  ): void {
    const readFb = this.fbTargets[this.fbReadIdx];
    const writeFb = this.fbTargets[1 - this.fbReadIdx];

    this.postMat.uniforms.uTime.value = frame.worldTime;
    this.postMat.uniforms.uApproach.value = frame.approach;
    this.postMat.uniforms.uMotion.value = frame.motionEnergy;
    this.postMat.uniforms.uPulseRadius.value = frame.pulseRadius;
    this.postMat.uniforms.uPulseStrength.value = frame.pulseStrength;
    (this.postMat.uniforms.uInvProjection.value as THREE.Matrix4).copy(camera.projectionMatrixInverse);
    (this.postMat.uniforms.uCameraWorld.value as THREE.Matrix4).copy(camera.matrixWorld);
    (this.postMat.uniforms.uCameraPos.value as THREE.Vector3).copy(camera.position);

    this.postMat.uniforms.uPrevFrame.value =
      this.supportsHalfFloat && this.feedbackPrimed ? readFb.texture : this.sceneTarget.texture;
    renderer.setRenderTarget(writeFb);
    renderer.render(this.postScene, this.postCam);
    this.feedbackPrimed = true;
    this.fbReadIdx = 1 - this.fbReadIdx;

    this.blitMat.uniforms.uFiltered.value = writeFb.texture;
    this.blitMat.uniforms.uTime.value = frame.worldTime;
    this.blitMat.uniforms.uApproach.value = frame.approach;
    renderer.setRenderTarget(null);
    renderer.render(this.blitScene, this.postCam);
  }

  blitLatest(renderer: THREE.WebGLRenderer): void {
    renderer.setRenderTarget(null);
    renderer.render(this.blitScene, this.postCam);
  }

  dispose(): void {
    this.sceneTarget.dispose();
    this.fbTargets[0].dispose();
    this.fbTargets[1].dispose();
    this.postGeo.dispose();
    this.postMat.dispose();
    this.blitMat.dispose();
  }
}

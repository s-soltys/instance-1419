import * as THREE from 'three';
import type { SpectralClass } from '../../types';

export interface Exoplanet3DState {
  width: number;
  height: number;
  elapsedSec: number;
  starCx: number;
  starCy: number;
  starR: number;
  starClass: SpectralClass;
  rxA: number;
  ryA: number;
  rxB: number;
  ryB: number;
  angA: number;
  angB: number;
  planetRA: number;
  planetRB: number;
  stage: number;
  aLocked: boolean;
  bLocked: boolean;
  liveDip01: number;
  warmth01: number;
  pointerX: number;
  pointerY: number;
}

const TAU = Math.PI * 2;
const CAM_Z = 14;
const CAM_FOV_DEG = 28;
const ORBIT_SEGMENTS = 192;

const NOISE_GLSL = `
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
          mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
          mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }
  float fbm3(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.03 + vec3(1.7, 9.2, 4.1);
      a *= 0.5;
    }
    return v;
  }
  float sq(float x) { return x * x; }
  float lineGlow(float x, float k) { return exp(-abs(x) * k); }
`;

function spectralRgb(cls: SpectralClass): [number, number, number] {
  switch (cls) {
    case 'M': return [1.0, 0.36, 0.18];
    case 'K': return [1.0, 0.55, 0.24];
    case 'A': return [0.70, 0.87, 1.0];
    case 'B':
    case 'O': return [0.52, 0.78, 1.0];
    default: return [1.0, 0.72, 0.30]; // G2V solar gold
  }
}

function makeOrbitGeometry(): THREE.BufferGeometry {
  const pts = new Float32Array(ORBIT_SEGMENTS * 3);
  for (let i = 0; i < ORBIT_SEGMENTS; i++) {
    const a = (i / ORBIT_SEGMENTS) * TAU;
    pts[i * 3] = Math.sin(a);
    pts[i * 3 + 1] = -Math.cos(a);
    pts[i * 3 + 2] = Math.cos(a);
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pts, 3));
}

/**
 * Pure-engine Three.js orbital stage for ExoplanetTransitGame (TRN-08) '3d_hybrid' mode.
 * Renders the 3D convective Eddington host star, ringed transiting Planet A, Stage 2 Planet B,
 * and 3D glass orbital tracks synchronized pixel-for-pixel with the 2D Photometer Bench & calipers.
 */
export class Exoplanet3DStage {
  private readonly host: HTMLDivElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(CAM_FOV_DEG, 16 / 9, 0.1, 100);
  private readonly starGroup = new THREE.Group();
  private readonly starMesh: THREE.Mesh;
  private readonly coronaMesh: THREE.Mesh;
  private readonly haloMesh: THREE.Mesh;
  private readonly planetAGroup = new THREE.Group();
  private readonly planetBGroup = new THREE.Group();
  private readonly orbitLineA: THREE.LineLoop;
  private readonly orbitLineB: THREE.LineLoop;
  private readonly starPoints: THREE.Points;
  private readonly resources: Array<{ dispose(): void }> = [];
  private readonly uTime = { value: 0 };
  private readonly uStarColor = { value: new THREE.Color(1.0, 0.72, 0.30) };
  private readonly uDim = { value: 1.0 };
  private readonly uWarmth = { value: 0.85 };
  private readonly uPlanetAColor = { value: new THREE.Color(0xffbe76) };
  private readonly uPlanetBColor = { value: new THREE.Color(0x88d8ff) };
  private readonly orbitMatA: THREE.LineBasicMaterial;
  private readonly orbitMatB: THREE.LineBasicMaterial;
  private ready = false;
  private disposed = false;
  private lastW = 0;
  private lastH = 0;

  constructor(container: HTMLElement) {
    this.host = document.createElement('div');
    this.host.className = 'minigame-3d-stage';
    Object.assign(this.host.style, {
      position: 'absolute',
      inset: '0',
      zIndex: '0',
      pointerEvents: 'none',
      overflow: 'hidden',
    });
    container.prepend(this.host);

    const sphereGeo = new THREE.SphereGeometry(1, 64, 42);
    const planeGeo = new THREE.PlaneGeometry(2, 2);
    const ringGeo = new THREE.RingGeometry(1.26, 2.16, 128);
    this.resources.push(sphereGeo, planeGeo, ringGeo);

    // Background stars
    const starCount = 1100;
    const sp = new Float32Array(starCount * 3);
    const sc = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + ((i * 73) % 34);
      const th = (i * 2.39996) % TAU;
      const ph = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      sp[i * 3] = r * Math.sin(ph) * Math.cos(th);
      sp[i * 3 + 1] = r * Math.cos(ph);
      sp[i * 3 + 2] = -6 - Math.abs(r * Math.sin(ph) * Math.sin(th)) * 0.55;
      const w = i % 3 === 0;
      sc[i * 3] = w ? 1.0 : 0.72;
      sc[i * 3 + 1] = w ? 0.88 : 0.86;
      sc[i * 3 + 2] = w ? 0.72 : 1.0;
    }
    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    bgGeo.setAttribute('color', new THREE.BufferAttribute(sc, 3));
    const bgMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.starPoints = new THREE.Points(bgGeo, bgMat);
    this.resources.push(bgGeo, bgMat);

    // Convective Eddington photosphere
    const starMat = new THREE.ShaderMaterial({
      uniforms: { uTime: this.uTime, uStarColor: this.uStarColor, uDim: this.uDim },
      vertexShader: `
        varying vec3 vLocal, vNormal, vView;
        void main() {
          vLocal = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform float uTime, uDim;
        uniform vec3 uStarColor;
        varying vec3 vLocal, vNormal, vView;
        ${NOISE_GLSL}
        void main() {
          float face = max(0.0, dot(vNormal, vView));
          float rim = 1.0 - face;
          vec3 q = vLocal * 4.8 + vec3(uTime * 0.09, uTime * 0.05, -uTime * 0.06);
          float s = noise3(q + noise3(q * 1.7));
          float cell = fbm3(5.6 * q + 1.8 * s);
          float heat = 0.58 * s + 0.84 * cell + 0.2 * noise3(q * 20.0);
          vec3 fire = mix(uStarColor * vec3(0.50, 0.22, 0.14), uStarColor, smoothstep(0.40, 0.90, heat));
          fire += vec3(1.0, 0.95, 0.86) * smoothstep(0.84, 1.22, heat);
          vec3 col = fire * (0.44 + 0.72 * sqrt(face)) + 0.52 * pow(rim, 3.0) * uStarColor;
          gl_FragColor = vec4(col * uDim, 1.0);
        }`,
    });
    const coronaMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: this.uTime, uStarColor: this.uStarColor, uDim: this.uDim },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float uTime, uDim;
        uniform vec3 uStarColor;
        varying vec2 vUv;
        ${NOISE_GLSL}
        void main() {
          float d = length(vUv);
          float u = atan(vUv.y, vUv.x + 0.00001);
          float e = abs(d - 0.42);
          float plume = fbm3(vec3(vUv / max(0.01, d) * 8.0, d * 5.0 - uTime * 0.28));
          float rays = sq(sin(47.0 * u + plume * 4.5)) + 0.48 * sq(sin(113.0 * u));
          float alpha = ((0.26 + sq(plume) * rays * 1.4) * lineGlow(e, 14.0) + 0.56 * lineGlow(e, 68.0)) * (1.0 - smoothstep(0.75, 1.0, d));
          gl_FragColor = vec4(uStarColor * uDim, alpha * 0.65);
        }`,
    });
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uStarColor: this.uStarColor, uDim: this.uDim },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float uDim;
        uniform vec3 uStarColor;
        varying vec2 vUv;
        void main() {
          float r = length(vUv);
          float glow = exp(-r * r * 6.8) * 0.72 + exp(-r * 3.1) * 0.28;
          gl_FragColor = vec4(uStarColor * uDim, glow * (1.0 - smoothstep(0.78, 1.0, r)) * 0.56);
        }`,
    });
    this.starMesh = new THREE.Mesh(sphereGeo, starMat);
    this.coronaMesh = new THREE.Mesh(planeGeo, coronaMat);
    this.haloMesh = new THREE.Mesh(planeGeo, haloMat);
    this.coronaMesh.scale.setScalar(2.38);
    this.haloMesh.scale.setScalar(3.35);
    this.haloMesh.position.z = -0.05;
    this.starGroup.add(this.haloMesh, this.coronaMesh, this.starMesh);
    this.resources.push(starMat, coronaMat, haloMat);

    // Banded transiting planets with backlit atmospheric crescent
    const makePlanetMat = (colUniform: { value: THREE.Color }) => {
      const m = new THREE.ShaderMaterial({
        uniforms: { uTime: this.uTime, uColor: colUniform },
        vertexShader: `
          varying vec3 vLocal, vNormal, vView;
          void main() {
            vLocal = position;
            vNormal = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColor;
          varying vec3 vLocal, vNormal, vView;
          ${NOISE_GLSL}
          void main() {
            float rim = 1.0 - max(0.0, dot(vNormal, vView));
            float band = noise3(vLocal * vec3(3.8, 18.0, 3.8) + uTime * 0.08);
            vec3 body = vec3(0.012, 0.02, 0.04) + uColor * (0.08 * band + 0.78 * pow(rim, 3.2));
            gl_FragColor = vec4(body, 1.0);
          }`,
      });
      this.resources.push(m);
      return m;
    };

    const pAMesh = new THREE.Mesh(sphereGeo, makePlanetMat(this.uPlanetAColor));
    const pRingMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: { uColor: this.uPlanetAColor },
      vertexShader: `
        varying vec2 vLocal;
        void main() {
          vLocal = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec2 vLocal;
        void main() {
          float r = length(vLocal);
          if (abs(r - 1.74) < 0.052) discard;
          float dust = 0.42 + 0.28 * sin(r * 44.0) + 0.14 * sin(r * 92.0);
          vec3 col = mix(uColor, vec3(1.0, 0.96, 0.88), 0.34);
          gl_FragColor = vec4(col, dust * 0.72);
        }`,
    });
    const pARing = new THREE.Mesh(ringGeo, pRingMat);
    pARing.rotation.set(1.12, 0.14, 0.22);
    this.planetAGroup.add(pAMesh, pARing);
    this.resources.push(pRingMat);

    const pBMesh = new THREE.Mesh(sphereGeo, makePlanetMat(this.uPlanetBColor));
    this.planetBGroup.add(pBMesh);

    // 3D glass orbital ellipses synchronized 1:1 with getLayoutGeometry & caliper beads
    const orbitGeoA = makeOrbitGeometry();
    const orbitGeoB = makeOrbitGeometry();
    this.orbitMatA = new THREE.LineBasicMaterial({
      color: 0xb9d9f6,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    this.orbitMatB = new THREE.LineBasicMaterial({
      color: 0x99cfe8,
      transparent: true,
      opacity: 0.30,
      depthWrite: false,
    });
    this.orbitLineA = new THREE.LineLoop(orbitGeoA, this.orbitMatA);
    this.orbitLineB = new THREE.LineLoop(orbitGeoB, this.orbitMatB);
    this.resources.push(orbitGeoA, orbitGeoB, this.orbitMatA, this.orbitMatB);

    this.scene.add(this.starPoints, this.orbitLineA, this.orbitLineB, this.starGroup, this.planetAGroup, this.planetBGroup);
    this.camera.position.set(0, 0, CAM_Z);
    this.camera.lookAt(0, 0, 0);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setClearColor(0x04070f, 1);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;
      Object.assign(this.renderer.domElement.style, {
        width: '100%',
        height: '100%',
        display: 'block',
      });
      this.host.appendChild(this.renderer.domElement);
      this.ready = true;
    } catch {
      this.renderer = null;
      this.ready = false;
    }
  }

  isReady(): boolean {
    return this.ready && !this.disposed;
  }

  render(s: Exoplanet3DState): void {
    if (!this.isReady() || !this.renderer) return;
    if (s.width !== this.lastW || s.height !== this.lastH) {
      this.lastW = s.width;
      this.lastH = s.height;
      this.renderer.setSize(Math.max(1, s.width), Math.max(1, s.height), false);
      this.camera.aspect = Math.max(0.2, s.width / Math.max(1, s.height));
      this.camera.updateProjectionMatrix();
    }

    const worldH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(CAM_FOV_DEG * 0.5));
    const worldW = worldH * this.camera.aspect;
    const worldPerPx = worldH / Math.max(1, s.height);
    const starWx = (s.starCx / Math.max(1, s.width) - 0.5) * worldW;
    const starWy = (0.5 - s.starCy / Math.max(1, s.height)) * worldH;

    this.uTime.value = s.elapsedSec;
    this.uWarmth.value = s.warmth01;
    this.uDim.value = THREE.MathUtils.clamp(1 - s.liveDip01 * 0.24, 0.72, 1.0);
    const [sr, sg, sb] = spectralRgb(s.starClass);
    this.uStarColor.value.setRGB(sr, sg, sb);

    this.starGroup.position.set(starWx, starWy, 0);
    const starWorldR = s.starR * worldPerPx * 1.18;
    this.starGroup.scale.setScalar(starWorldR);
    this.starMesh.rotation.y = s.elapsedSec * 0.085;

    // Depth factor clears the star sphere cleanly during front transits while matching 2D calipers at z=0
    const rxAW = s.rxA * worldPerPx;
    const ryAW = s.ryA * worldPerPx;
    const rzAW = Math.max(starWorldR * 1.45, rxAW * 0.44);
    this.orbitLineA.position.set(starWx, starWy, 0);
    this.orbitLineA.scale.set(rxAW, ryAW, rzAW);
    this.orbitMatA.color.setHex(s.aLocked ? 0x7ef0c4 : 0xbcd8f4);
    this.orbitMatA.opacity = s.aLocked ? 0.78 : 0.36;

    this.planetAGroup.position.set(
      starWx + Math.sin(s.angA) * rxAW,
      starWy - Math.cos(s.angA) * ryAW,
      Math.cos(s.angA) * rzAW,
    );
    this.planetAGroup.scale.setScalar(s.planetRA * worldPerPx * 1.32);
    this.planetAGroup.rotation.y = s.elapsedSec * 0.25;
    this.uPlanetAColor.value.setHex(s.aLocked ? 0x7ef0c4 : (s.warmth01 > 0.42 ? 0xffc682 : 0x89d6ff));

    const showB = s.stage >= 2;
    this.orbitLineB.visible = showB;
    this.planetBGroup.visible = showB;
    if (showB) {
      const rxBW = s.rxB * worldPerPx;
      const ryBW = s.ryB * worldPerPx;
      const rzBW = Math.max(starWorldR * 1.55, rxBW * 0.46);
      this.orbitLineB.position.set(starWx, starWy, 0);
      this.orbitLineB.scale.set(rxBW, ryBW, rzBW);
      this.orbitMatB.color.setHex(s.bLocked ? 0x7ef0c4 : 0x90cbe8);
      this.orbitMatB.opacity = s.bLocked ? 0.78 : 0.30;

      this.planetBGroup.position.set(
        starWx + Math.sin(s.angB) * rxBW,
        starWy - Math.cos(s.angB) * ryBW,
        Math.cos(s.angB) * rzBW,
      );
      this.planetBGroup.scale.setScalar(s.planetRB * worldPerPx * 1.24);
      this.planetBGroup.rotation.y = -s.elapsedSec * 0.32;
      this.uPlanetBColor.value.setHex(s.bLocked ? 0x7ef0c4 : 0x8bdcff);
    }

    this.starPoints.rotation.set(s.pointerY * 0.025, s.pointerX * 0.035 + s.elapsedSec * 0.006, 0);
    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.ready = false;
    for (const r of this.resources) r.dispose();
    this.resources.length = 0;
    this.scene.clear();
    this.renderer?.dispose();
    this.renderer = null;
    this.host.remove();
  }
}

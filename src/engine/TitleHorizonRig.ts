import * as THREE from 'three';

export interface TitleHorizonOptions {
  scale: number;
  zeissTint: number;
  speed: number;
  opacity: number;
  offsetYawDeg: number;
  offsetPitchDeg: number;
}

export const DEFAULT_TITLE_HORIZON_OPTIONS: TitleHorizonOptions = {
  scale: 0.75,
  zeissTint: 0.42,
  speed: 1.2,
  opacity: 1.0,
  offsetYawDeg: 28,
  offsetPitchDeg: 2.5,
};

const HORIZON_RADIUS = 115;
const BASE_WORLD_SCALE = 7.4;

function raDecToVec3(raDeg: number, decDeg: number, radius: number, out: THREE.Vector3): THREE.Vector3 {
  const ra = THREE.MathUtils.degToRad(raDeg);
  const dec = THREE.MathUtils.degToRad(decDeg);
  return out.set(
    radius * Math.cos(dec) * Math.sin(ra),
    radius * Math.sin(dec),
    -radius * Math.cos(dec) * Math.cos(ra),
  );
}

const HORIZON_VERTEX = `
  varying vec3 P;
  void main() {
    P = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HORIZON_FRAGMENT = `
  uniform sampler2D grain;
  uniform float time, cold, uOpacity;
  varying vec3 P;

  float sq(float x) { return x * x; }
  float bell(float x) { return exp(-x * x); }
  vec3 gold() { return mix(vec3(1.0, 0.57, 0.19), vec3(0.14, 0.66, 1.0), cold); }
  vec3 ivory() { return mix(vec3(1.0, 0.91, 0.73), vec3(0.74, 0.97, 1.0), cold); }
  vec2 field(vec2 p) { return texture2D(grain, p / 256.0).rg - 0.5; }
  vec2 mist(vec2 p) {
    mat2 m = mat2(1.71, 1.26, -1.26, 1.71);
    vec2 f = 0.58 * field(p);
    p = m * p; f += 0.31 * field(p + f);
    p = m * p; f += 0.18 * field(p - f);
    return f + 0.09 * field(m * p);
  }
  vec4 light(vec3 c, float density) {
    c = clamp(c, 0.0, 1.0);
    return vec4(c, clamp(max(density, max(c.r, max(c.g, c.b))), 0.0, 1.0));
  }
  float line(float d, float w) {
    float px = max(0.0001, 0.62 * fwidth(d));
    return 1.0 - smoothstep(w - px, w + px, abs(d));
  }
  float plasma(vec2 p, float speed) {
    vec2 eddy = mist(p * vec2(0.81, 0.89) + vec2(speed, 0.07 * time));
    p.y += 0.57 * eddy.x;
    vec2 f = mist(p * vec2(2.4, 4.7) + vec2(1.7 * speed, 0.0) + eddy);
    float lane = p.y + 0.058 * f.x;
    float braid = field(vec2(p.x * 5.0 + speed * 3.0, lane * 62.0)).x;
    float hot = 0.61 + 1.38 * eddy.y + 1.04 * f.x + 0.49 * braid;
    float phase = 7.8 * lane + 1.3 * eddy.y;
    float detail = 1.0 - smoothstep(0.75, 2.4, fwidth(phase));
    return sq(max(0.0, hot)) + 0.47 * mix(0.24, bell(2.2 * sin(phase)), detail);
  }
  vec3 radiance(float e) {
    vec3 base = mix(vec3(1.0, 0.39, 0.046), vec3(0.047, 0.32, 1.0), cold);
    vec3 c = base * e + gold() * (0.65 * e * e) + ivory() * (0.23 * e * e * e);
    return 1.0 - exp(-c);
  }
  void main() {
    vec2 p = P.xy;
    float x = p.x, y = p.y;
    float r = length(p), side = x / max(r, 0.001);
    float edge = r - 1.63;
    float shadow = 1.0 - smoothstep(-0.012, 0.012, edge);
    float beam = exp(-0.62 * side);
    float upper = smoothstep(-0.09, 0.09, y);
    float lean = 0.13 + 0.022 * sin(time * 0.096);
    float b = 2.86 - 0.75 * sq(x + 0.044);
    float lift = sqrt(0.5 * (b + sqrt(b * b + 1.12)));
    float offset = mix(0.89, 1.0, upper) * lift * (1.0 - smoothstep(1.63, 3.8, abs(x)));
    float spread = lean + (0.026 + 0.087 * upper) * min(1.0, lift);
    float height = (abs(y) - offset) / spread;
    float orbit = length(vec2(x, height));
    float path = orbit - 2.16;
    float farGate = smoothstep(-1.41, 0.03, height) * (1.0 - smoothstep(3.0, 5.12, orbit));
    float depth = exp(-0.78 * max(0.0, path)) * smoothstep(-0.45, 0.09, path);
    float az = atan(x, max(0.01, height));
    float plume = plasma(vec2(az * 4.3 + 1.6 * orbit, orbit * 1.77), time * 0.48);
    float back = farGate * (0.30 + 1.12 * plume) * depth * mix(0.68, 1.04, upper);
    float echo = bell((edge - 0.125 - 0.035 * upper) * 34.0);
    float lensed = back + 0.154 * echo * (0.68 + plume);
    float rim = line(edge, 0.009) * 2.65 + 0.74 * exp(-abs(edge) * 42.0);
    float fog = exp(-abs(edge) * 3.1) * 0.23 + 0.085 * bell((abs(y) - offset) * 1.82);
    fog += 0.19 * bell(y * 3.0) * bell((abs(x) - 2.5) * 0.84);
    float farLight = (lensed + fog) * (1.0 - shadow) + rim;
    float h = (-y - 0.105 * bell(0.55 * x)) / lean;
    float radius = length(vec2(x, h));
    float d = radius - 2.13;
    float theta = atan(x, max(0.02, h));
    float strand = plasma(vec2(theta * 4.0 - radius * 1.89, radius * 1.47), -0.76 * time);
    float veil = smoothstep(-0.47, 0.16, h) * (1.0 - smoothstep(3.2, 5.08, radius));
    float band = smoothstep(-0.16, 0.04, d) * exp(-0.95 * max(0.0, d));
    float front = veil * band * (0.56 + 1.25 * strand);
    float flare = exp(-abs(y + 0.37) * 7.0 - sq(x * 0.26)) * 0.31 * smoothstep(0.04, 0.31, -y);
    float bridge = bell((abs(x) - 2.36) * 2.1) * bell(y * 4.0);
    front += bridge * (0.28 + 0.28 * strand);
    float doppler = exp(-0.66 * x / max(radius, 1.0));
    float energy = farLight * beam + (front + flare) * doppler;
    vec3 c = radiance(energy);
    c += gold() * 0.081 * exp(-abs(y + 0.33) * 3.3) * bell(x * 0.28) * smoothstep(0.08, 0.26, -y);
    c += ivory() * 0.135 * bell((y + 0.35) * 26.0) * bell(x * 0.28);
    float fade = 1.0 - smoothstep(4.14, 5.07, r);
    gl_FragColor = light(c, shadow + 0.63 * front + 0.4 * back) * fade * uOpacity;
  }
`;

/**
 * Smaller, probe-free Relativistic Dual-Arch Horizon anchored directly on the celestial sphere
 * inside OpticsScene so stars and black hole move in rigid 3D parallax lock during Title drift.
 */
export class TitleHorizonRig {
  private readonly mesh: THREE.Mesh;
  private readonly geometry: THREE.CircleGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly grain: THREE.DataTexture;
  private readonly _pos = new THREE.Vector3();

  private opts: TitleHorizonOptions = { ...DEFAULT_TITLE_HORIZON_OPTIONS };
  private targetActive = false;
  private fadeAlpha = 0;
  private shaderTime = 0;
  private driftElapsed = 0;
  private baseYawDeg = 16;
  private basePitchDeg = -4;

  constructor(private readonly scene: THREE.Scene) {
    let seed = 1419;
    const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
    const pixels = Uint8Array.from({ length: 256 * 256 * 2 }, () => Math.floor(rand() * 256));
    this.grain = new THREE.DataTexture(pixels, 256, 256, THREE.RGFormat);
    this.grain.wrapS = this.grain.wrapT = THREE.RepeatWrapping;
    this.grain.magFilter = THREE.LinearFilter;
    this.grain.minFilter = THREE.LinearMipMapLinearFilter;
    this.grain.generateMipmaps = true;
    this.grain.needsUpdate = true;

    this.geometry = new THREE.CircleGeometry(5.1, 192);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        grain: { value: this.grain },
        time: { value: 0 },
        cold: { value: this.opts.zeissTint },
        uOpacity: { value: 0 },
      },
      vertexShader: HORIZON_VERTEX,
      fragmentShader: HORIZON_FRAGMENT,
      transparent: true,
      premultipliedAlpha: true,
      blending: THREE.NormalBlending,
      depthTest: false,
      depthWrite: false,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.renderOrder = 5;
    this.mesh.visible = false;
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
  }

  isActive(): boolean {
    return this.targetActive;
  }

  setActive(
    active: boolean,
    currentYawDeg: number,
    currentPitchDeg: number,
    opts?: Partial<TitleHorizonOptions>,
  ): void {
    const wasActive = this.targetActive;
    this.targetActive = active;
    if (opts) this.applyOptions(opts);
    if (active && !wasActive) {
      this.baseYawDeg = currentYawDeg;
      this.basePitchDeg = currentPitchDeg;
      this.driftElapsed = 0;
      this.reposition();
    }
  }

  setOptions(opts: Partial<TitleHorizonOptions>): void {
    this.applyOptions(opts);
    this.reposition();
  }

  private applyOptions(opts: Partial<TitleHorizonOptions>): void {
    if (opts.scale !== undefined) this.opts.scale = THREE.MathUtils.clamp(opts.scale, 0.4, 1.8);
    if (opts.zeissTint !== undefined) this.opts.zeissTint = THREE.MathUtils.clamp(opts.zeissTint, 0, 1);
    if (opts.speed !== undefined) this.opts.speed = THREE.MathUtils.clamp(opts.speed, 0, 3);
    if (opts.opacity !== undefined) this.opts.opacity = THREE.MathUtils.clamp(opts.opacity, 0, 1);
    if (opts.offsetYawDeg !== undefined) this.opts.offsetYawDeg = THREE.MathUtils.clamp(opts.offsetYawDeg, -45, 45);
    if (opts.offsetPitchDeg !== undefined) this.opts.offsetPitchDeg = THREE.MathUtils.clamp(opts.offsetPitchDeg, -25, 25);
  }

  private reposition(): void {
    raDecToVec3(
      this.baseYawDeg + this.opts.offsetYawDeg,
      this.basePitchDeg + this.opts.offsetPitchDeg,
      HORIZON_RADIUS,
      this._pos,
    );
    this.mesh.position.copy(this._pos);
  }

  computeDriftTarget(driftBasePitchDeg: number, driftDt: number): { yawDeg: number; pitchDeg: number } {
    this.driftElapsed += driftDt * this.opts.speed;
    return {
      yawDeg: this.baseYawDeg + Math.sin(this.driftElapsed * 0.11) * 5.8,
      pitchDeg: driftBasePitchDeg + Math.sin(this.driftElapsed * 0.16) * 2.4,
    };
  }

  update(dt: number, camera: THREE.PerspectiveCamera): void {
    const target = this.targetActive ? 1 : 0;
    const rate = target > this.fadeAlpha ? 1 / 0.9 : 1 / 0.75;
    if (this.fadeAlpha < target) this.fadeAlpha = Math.min(target, this.fadeAlpha + dt * rate);
    else if (this.fadeAlpha > target) this.fadeAlpha = Math.max(target, this.fadeAlpha - dt * rate);

    const effectiveOpacity = this.fadeAlpha * this.opts.opacity;
    if (effectiveOpacity < 0.004) {
      this.mesh.visible = false;
      return;
    }

    this.mesh.visible = true;
    this.shaderTime += dt * this.opts.speed;
    this.material.uniforms.time.value = this.shaderTime;
    this.material.uniforms.cold.value = this.opts.zeissTint;
    this.material.uniforms.uOpacity.value = effectiveOpacity;

    const aspectClamp = THREE.MathUtils.clamp(camera.aspect / (16 / 9), 0.76, 1.05);
    this.mesh.scale.setScalar(BASE_WORLD_SCALE * this.opts.scale * aspectClamp);
    this.mesh.lookAt(0, 0, 0);
    this.mesh.rotateZ(0.218 + 0.027 * Math.sin(this.shaderTime * 0.14));
  }

  dispose(): void {
    this.scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
    this.grain.dispose();
  }
}

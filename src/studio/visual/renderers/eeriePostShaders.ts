/**
 * Custom GLSL shaders for the Visual Direction Studio's 3D Dream Walks:
 * 1. World-space animated reflective water (layered over Three.js Reflector) with Fresnel & rain ripples.
 * 2. 6-Preset Eerie Post-Processing Filter Stack (including H%-reactive Candidate-K Memory Ash).
 */

export const DREAM_WATER_VERTEX = /* glsl */ `
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const DREAM_WATER_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uRain;       // 0..1 raindrop ring ripples (active in Liminal Nocturne)
uniform float uWarmth;     // 0..1
uniform vec3 uWaterTint;
uniform vec3 uWaterGlow;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec4 vProjected;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// Procedural expanding raindrop rings in world XZ coordinates
float rainRipples(vec2 xz, float t) {
  vec2 cell = floor(xz * 0.72);
  vec2 local = fract(xz * 0.72) - 0.5;
  float h = hash21(cell);
  float phase = fract(t * (0.45 + 0.35 * h) + h * 7.13);
  vec2 center = (vec2(hash21(cell + 3.1), hash21(cell + 9.7)) - 0.5) * 0.55;
  float dist = length(local - center);
  float radius = phase * 0.44;
  float ring = exp(-abs(dist - radius) * 42.0) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
  return ring * step(0.35, h);
}

void main() {
  vec2 p = vWorldPos.xz;
  vec3 toCam = cameraPosition - vWorldPos;
  float dist = length(toCam);
  vec3 viewDir = toCam / max(dist, 0.001);

  float t = uTime * 0.34;
  float nA = vnoise(p * vec2(1.35, 4.6) + vec2(t * 0.7, t * 0.9));
  float nB = vnoise(p * vec2(3.6, 13.5) - vec2(t * 0.9, t * 0.45) + nA * 0.8);
  float nC = vnoise(p * vec2(12.0, 38.0) + vec2(-t * 0.8, t * 1.1) + nB * 0.6);

  float rain = 0.0;
  if (uRain > 0.02) {
    rain = (rainRipples(p, uTime) + rainRipples(p * 1.45 + 17.3, uTime * 1.18)) * uRain;
  }

  vec2 swell = vec2(nB - 0.5, nA + 0.52 * nB + 0.24 * nC - 0.88) * vec2(0.013, 0.052);
  swell += vec2(rain * 0.016, rain * 0.022);

  float distAtten = min(1.0, 18.0 / max(dist, 1.0));
  vec2 projUv = vProjected.xy / max(vProjected.w, 0.0001) + swell * distAtten;
  vec3 refl = texture2D(tDiffuse, clamp(projUv, 0.002, 0.998)).rgb;

  // Schlick Fresnel so grazing horizon angles mirror cleanly while steep downward angles show abyssal depth
  float ndotv = clamp(viewDir.y, 0.0, 1.0);
  float fresnel = mix(0.24, 0.96, pow(1.0 - ndotv, 2.8));

  float gleam = smoothstep(0.83, 1.0, nC) * smoothstep(0.22, 0.82, nA);
  vec3 abyss = uWaterGlow * (0.35 + 0.28 * nA) * mix(0.65, 1.05, uWarmth);
  vec3 col = mix(abyss, refl * uWaterTint * (0.82 + 0.34 * nB), fresnel);
  col += gleam * refl * 0.42 + uWaterGlow * rain * 0.36;

  // Exponential distance fog matching the 3D scene FogExp2
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

export const EERIE_POST_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * 6-Preset Eerie Post-Processing Pass:
 * uFilterMode:
 *   0 = Filmic Clean
 *   1 = Nocturne Halation
 *   2 = Submerged Glass
 *   3 = Memory Ash (H%-Reactive Candidate-K Contours + Isotropic Ash)
 *   4 = Solarized Eclipse
 *   5 = Liminal Static
 */
export const EERIE_POST_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform sampler2D uFrame;
uniform float uTime;
uniform float uFilterMode;   // 0..5
uniform float uWarmth;       // 0..1 (from H% slider)
uniform float uApproach;     // 0..1 proximity bloom near a shrine
uniform float uBiomeMood;    // 0 = eclipse, 1 = cathedral, 2 = nocturne, 3 = meridian
uniform vec2 uResolution;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.04 + vec2(9.1, 4.7);
    a *= 0.48;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv - 0.5;
  float r2 = dot(p, p);
  float distEdge = sqrt(r2);
  int mode = int(floor(uFilterMode + 0.5));

  // Subtle spatial UV warps for eerie glass / liminal breathing
  if (mode == 2) {
    // Submerged Glass: gentle slow aquatic refraction ripple
    float waveX = sin(uv.y * 13.0 + uTime * 0.72) * 0.0024 + sin(uv.y * 29.0 - uTime * 0.48) * 0.0010;
    float waveY = cos(uv.x * 11.0 + uTime * 0.58) * 0.0018;
    uv = clamp(uv + vec2(waveX, waveY) * (0.55 + distEdge * 1.4), 0.002, 0.998);
  } else if (mode == 5) {
    // Liminal Static: subtle peripheral breathing lens distortion
    float breath = sin(uTime * 0.45) * 0.004;
    uv = clamp(0.5 + p * (1.0 + r2 * (0.04 + breath)), 0.002, 0.998);
  }

  // Chromatic aberration dispersion scaled by filter mode & approach
  float caStrength = 0.0065 + 0.0045 * uApproach;
  if (mode == 1) caStrength = 0.0125 + 0.006 * uApproach;
  else if (mode == 2) caStrength = 0.0105;
  else if (mode == 4) caStrength = 0.011;
  else if (mode == 5) caStrength = 0.014 + 0.003 * sin(uTime * 1.7);

  vec2 shift = p * r2 * caStrength;
  vec3 col = vec3(
    texture2D(uFrame, clamp(uv + shift, 0.002, 0.998)).r,
    texture2D(uFrame, uv).g,
    texture2D(uFrame, clamp(uv - shift, 0.002, 0.998)).b
  );

  // Soft golden-angle 8-tap bloom halo
  vec3 halo = vec3(0.0);
  float dither = 6.28318 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float bloomThreshold = mode == 4 ? 0.52 : mode == 1 ? 0.58 : 0.68;
  float bloomRadius = mode == 1 ? 1.38 : mode == 4 ? 1.25 : 1.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 2.39996 + dither;
    vec2 off = vec2(cos(a) * 0.59, sin(a)) * (0.003 + 0.0032 * float(i)) * bloomRadius;
    halo += max(vec3(0.0), texture2D(uFrame, clamp(uv + off, 0.002, 0.998)).rgb - bloomThreshold);
  }
  float bloomGain = mode == 1 ? 0.030 : mode == 4 ? 0.032 : 0.019;
  col += halo * bloomGain;

  // Mode 1: Nocturne Halation — horizontal anamorphic warm streak + velvet abyssal shadow grade
  if (mode == 1) {
    vec3 streak = vec3(0.0);
    for (int s = -3; s <= 3; s++) {
      vec2 hOff = vec2(float(s) * 0.0095, 0.0);
      vec3 tap = texture2D(uFrame, clamp(uv + hOff, 0.002, 0.998)).rgb;
      streak += max(vec3(0.0), tap - 0.62) * (1.0 - abs(float(s)) * 0.19);
    }
    col += streak * vec3(0.032, 0.018, 0.010);
    float y = luma(col);
    col = mix(col, col * vec3(0.84, 0.91, 1.04) + vec3(0.004, 0.011, 0.022), 0.36 * (1.0 - smoothstep(0.15, 0.72, y)));
  }

  // Mode 2: Submerged Glass — caustic filaments, cyan depth absorption, dreamy peripheral ghost
  if (mode == 2) {
    float caustA = sin(uv.x * 24.0 + uTime * 0.55 + sin(uv.y * 16.0 - uTime * 0.4) * 1.4);
    float caustB = cos(uv.y * 21.0 - uTime * 0.45 + cos(uv.x * 18.0 + uTime * 0.32) * 1.3);
    float caust = pow(clamp(0.5 + 0.5 * caustA * caustB, 0.0, 1.0), 4.5);
    float y = luma(col);
    vec3 ghost = texture2D(uFrame, clamp(uv + p * 0.032, 0.002, 0.998)).rgb;
    col = mix(col, ghost, smoothstep(0.18, 0.62, distEdge) * 0.28);
    float warmMask = smoothstep(0.06, 0.44, col.r - col.b);
    vec3 tealGrade = col * vec3(0.62, 1.04, 1.18) + vec3(0.008, 0.048, 0.065) * y;
    col = mix(col, tealGrade, 0.68 * (1.0 - warmMask * 0.72));
    col += vec3(0.10, 0.32, 0.40) * caust * (0.14 + 0.22 * smoothstep(0.05, 0.6, y)) * (0.4 + distEdge);
  }

  // Mode 3: Memory Ash (H% Reactive) — Candidate-K contour filaments & living simplex ash over 3D!
  if (mode == 3) {
    float decay = pow(clamp((1.0 - uWarmth) / 0.88, 0.0, 1.0), 0.68);
    float eff = mix(0.24, 0.94, decay);
    vec2 px = vec2(1.8) / max(uResolution, vec2(640.0, 360.0));
    float cL = luma(texture2D(uFrame, clamp(uv + vec2(-px.x, 0.0), 0.002, 0.998)).rgb);
    float cR = luma(texture2D(uFrame, clamp(uv + vec2( px.x, 0.0), 0.002, 0.998)).rgb);
    float cT = luma(texture2D(uFrame, clamp(uv + vec2(0.0, -px.y), 0.002, 0.998)).rgb);
    float cB = luma(texture2D(uFrame, clamp(uv + vec2(0.0,  px.y), 0.002, 0.998)).rgb);
    float edgeMag = length(vec2(cR - cL, cB - cT));
    float y = luma(col);

    float warp = fbm3(uv * 6.5 + vec2(uTime * 0.12, -uTime * 0.09));
    float phase = y * (9.0 + 8.0 * eff) + warp * 2.1 + uTime * 0.20;
    float filament = pow(1.0 - abs(sin(phase * 3.14159265)), 5.5) * smoothstep(0.03, 0.24, edgeMag);

    float ashCloud = fbm3(uv * 14.0 + vec2(uTime * 0.16, -uTime * 0.22));
    float ashFine = hash21(floor(gl_FragCoord.xy) + vec2(fract(uTime * 14.0) * 113.0, fract(uTime * 9.7) * 79.0));
    vec3 abyssal = mix(vec3(0.025, 0.034, 0.056), vec3(0.24, 0.28, 0.36), smoothstep(0.06, 0.78, y));
    col = mix(col, abyssal, eff * 0.72);

    // Preserve glowing light sources while veiling peripheral midtones in velvety living ash
    float veilZone = smoothstep(0.14, 0.68, distEdge) * 0.60 + 0.40;
    vec3 ashVeil = vec3(0.032, 0.042, 0.064) + vec3(0.13, 0.16, 0.22) * (ashCloud * 0.78 + ashFine * 0.22);
    col = mix(col, ashVeil, clamp(eff * veilZone * 0.44 * (1.0 - smoothstep(0.48, 1.05, y)), 0.0, 0.68));

    vec3 filCol = mix(vec3(0.92, 0.76, 0.52), vec3(0.68, 0.85, 0.98), eff);
    col += filCol * filament * (0.42 + 0.74 * eff);
    col += vec3(0.28, 0.38, 0.50) * smoothstep(0.06, 0.32, edgeMag) * eff * 0.55;
    col += vec3(ashFine - 0.5) * (0.018 + 0.032 * eff);
  }

  // Mode 4: Solarized Eclipse — burnished obsidian & amber high-contrast chiaroscuro
  if (mode == 4) {
    float y = luma(col);
    float sCurve = smoothstep(0.02, 0.95, y);
    col = mix(col * vec3(0.82, 0.64, 0.52), col * vec3(1.22, 0.92, 0.62), sCurve);
    col += vec3(0.045, 0.014, 0.005) * (1.0 - smoothstep(0.0, 0.32, y));
    float flutter = 1.0 + 0.018 * sin(uTime * 11.3) * sin(uTime * 3.7);
    col *= flutter;
  }

  // Mode 5: Liminal Static — cold slate/sodium stock, peripheral scan-bleed & ghost trails
  if (mode == 5) {
    float y = luma(col);
    vec3 coldStock = mix(vec3(0.02, 0.032, 0.048), vec3(0.76, 0.84, 0.90), clamp(y * 1.15, 0.0, 1.0));
    float warmLamp = smoothstep(0.08, 0.42, col.r - col.b);
    col = mix(coldStock, col * vec3(1.12, 0.92, 0.72), warmLamp * 0.85 + 0.25);

    // Subtle double-exposure horizontal ghost echo toward screen edges
    vec3 ghostL = texture2D(uFrame, clamp(uv + vec2(0.012, 0.002), 0.002, 0.998)).rgb;
    col = mix(col, max(col, ghostL * 0.82), smoothstep(0.22, 0.65, distEdge) * 0.34);

    // Fine whisper-thin analog scanline drift near edges
    float scan = sin(gl_FragCoord.y * 1.55 + uTime * 2.2) * 0.5 + 0.5;
    col *= 1.0 - scan * (0.04 + 0.08 * smoothstep(0.18, 0.62, distEdge));
  }

  // Subtle global warmth chill when H% is lowered outside Memory Ash mode
  if (mode != 3 && uWarmth < 0.85) {
    float chill = smoothstep(0.85, 0.15, uWarmth);
    float y = luma(col);
    col = mix(col, vec3(y * 0.78, y * 0.88, y * 1.02), chill * 0.38);
  }

  // Subtle biome color accent harmony
  if (uBiomeMood > 2.5 && mode == 0) {
    float y = luma(col);
    col = col * vec3(1.08, 0.82, 0.72) + vec3(0.035, 0.008, 0.016) * y;
  }

  // Vignette & gentle shrine-approach radiance (never washes out close-up shadows)
  float vigStrength = mode == 1 || mode == 5 ? 0.88 : mode == 4 ? 0.84 : 0.70;
  col *= 1.0 - smoothstep(0.10, 0.64, r2) * vigStrength;
  col *= 1.0 + 0.11 * uApproach * uApproach;

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

  // Animated 18fps photographic film grain
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)) + floor(uTime * 18.0) * 0.073));
  float grainAmt = mode == 5 ? 0.056 : mode == 1 ? 0.042 : mode == 3 ? 0.026 : 0.032;
  gl_FragColor.rgb += (grain - 0.5) * grainAmt;
}
`;

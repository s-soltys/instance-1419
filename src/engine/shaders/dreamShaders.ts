export const DREAM_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * Full-bleed 2D Expressionist Oil Impasto -> Magnetic Contour Filaments & Simplex Ash Shader.
 * Cast from Visual Lookdev Round 2 (Candidate K) — zero artificial grids or polygon overlays,
 * single-pass 9-tap shared kernel for smooth 60fps across desktop, mobile, and software WebGL:
 * - 100% H%: pure warm oil impasto painting with gentle living varnish warmth.
 * - 70%  H% (e ~= 0.50): unmistakable living topographic contour filaments trace shoulders,
 *   posture, and collar while quiet breathing ash static settles into the shadows.
 * - 45%  H% (e ~= 0.75): interior facial contrast recedes behind animated multi-octave ash
 *   static while human contours remain sculpted in pale silver-slate relief.
 * - 25%-12% H% (e ~= 0.91-1.0): haunting human silhouette carved by breathing magnetic contour
 *   filaments emerging out of dark isotropic ash noise, preserving shape while veiling faces.
 */
export const DREAM_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform sampler2D uTexture;
uniform sampler2D uPrevTexture;
uniform float uBlend;           // 0.0..1.0 wet oil-glaze cross-fade from uPrevTexture -> uTexture
uniform float uTime;
uniform float uHumanity;        // 0.0..1.0
uniform float uPruned;          // 0.0..1.0
uniform float uOverseer;        // 0.0..1.0
uniform float uReveal;          // 0.0..1.0 entrance reveal
uniform float uWakeProgress;    // 0.0..1.0 eyelid/focus wake-up curve
uniform float uHeadTilt;        // subtle drowsy head-tilt angle in radians
uniform float uSlicePulse;      // 0.0..1.0 Overseer clinical intercept slice
uniform float uViewAspect;      // viewport width / height
uniform vec2 uResolution;       // drawing buffer width / height in pixels
uniform float uTexAspect;       // texture width / height
uniform float uPrevTexAspect;   // previous texture width / height
uniform vec2 uFaceAnchor;       // per-persona normalized face center (0..1)
uniform float uAnomalyProgress; // 0.0..1.0 global anomaly discovery progress
uniform float uFractalStage;    // 1.0..6.0 current fractal shell stage
uniform float uDreamCrackBleed; // 0.0..1.0 shifts.json anomalyPhase.dreamCrackBleed
uniform vec2 uPointerUv;        // normalized pointer position in texture UV space
uniform float uPointerHeat;     // 0.0..1.0 tactile Warmth-Wipe melt halo intensity
uniform float uMaxHumanity;     // 0.0..1.0 permanent Max_H ceiling (blocks face wipe when pruned low)

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// True isotropic organic film/ash grain (zero diagonal weave or geometric grid)
float organicGrain(vec2 px) {
  vec2 p = floor(px);
  float h1 = hash21(p + vec2(17.13, 31.71));
  float h2 = hash21(p * 0.5 + vec2(53.29, 11.47));
  return clamp(h1 * 0.72 + h2 * 0.28, 0.0, 1.0);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.05 + vec2(13.7, 7.3);
    a *= 0.48;
  }
  return v;
}

// Perceptual warmth degradation curve:
// 100% -> 0.00 | 85% -> 0.30 | 70% -> 0.50 (unmistakable!) | 45% -> 0.75 | 25% -> 0.91 | 12% -> 1.00
float warmthCurve(float h) {
  float d = clamp((1.0 - h) / 0.88, 0.0, 1.0);
  return pow(d, 0.66);
}

vec2 coverUv(vec2 uv, float viewAspect, float texAspect) {
  vec2 outUv = uv;
  if (viewAspect > texAspect) {
    float scale = texAspect / viewAspect;
    outUv.y = (uv.y - 0.5) * scale + 0.5;
  } else {
    float scale = viewAspect / texAspect;
    // Anchor slightly left-of-center so figures stay clearly framed left of the dialogue ribbon
    outUv.x = (uv.x - 0.36) * scale + 0.36;
  }
  return clamp(outUv, 0.002, 0.998);
}

vec3 sampleTexBlended(vec2 uv, vec2 prevBase, float mixAmt) {
  vec2 cUv = clamp(uv, 0.002, 0.998);
  vec3 curr = texture2D(uTexture, cUv).rgb;
  if (uBlend >= 0.998) {
    return curr;
  }
  vec3 prev = texture2D(uPrevTexture, clamp(prevBase, 0.002, 0.998)).rgb;
  return mix(prev, curr, mixAmt);
}

void main() {
  float hRaw = clamp(uHumanity, 0.0, 1.0);
  float hEff = clamp(hRaw - uPruned * 0.14, 0.0, 1.0);
  float e = warmthCurve(hEff);
  float reveal = clamp(uReveal, 0.0, 1.0);
  float wake = clamp(uWakeProgress, 0.0, 1.0);
  float wakeFocus = smoothstep(0.10, 0.96, wake);

  vec2 baseCover = coverUv(vUv, uViewAspect, uTexAspect);
  vec2 uv = baseCover;

  // Entrance zoom, drowsy wake-up focus zoom, and subtle head tilt
  if (reveal < 0.999) {
    float zoomScale = mix(1.08, 1.0, reveal);
    uv = clamp((uv - vec2(0.42, 0.5)) / zoomScale + vec2(0.42, 0.5), 0.002, 0.998);
  }
  if (wake < 0.999) {
    float wakeZoom = mix(1.07, 1.0, wakeFocus);
    uv = clamp((uv - vec2(0.42, 0.5)) / wakeZoom + vec2(0.42, 0.5), 0.002, 0.998);
  }
  if (abs(uHeadTilt) > 0.0001) {
    float cT = cos(uHeadTilt);
    float sT = sin(uHeadTilt);
    vec2 p = uv - vec2(0.42, 0.5);
    uv = clamp(vec2(0.42, 0.5) + vec2(p.x * cT - p.y * sT, p.x * sT + p.y * cT), 0.002, 0.998);
  }

  // Gentle organic impasto breathing (no rigid jitter)
  float breathAmp = 0.0009 * (1.0 - e * 0.45);
  uv.x += sin(uv.y * 8.5 + uTime * 0.45) * breathAmp;
  uv.y += cos(uv.x * 7.5 + uTime * 0.37) * (breathAmp * 0.82);

  // Overseer clinical slice pulse (only active during brief Overseer intercept)
  if (uSlicePulse > 0.005) {
    float sliceRow = sin(uv.y * 92.0 + uSlicePulse * 18.0);
    float glitchShift = step(0.72, sliceRow) * (0.020 * uSlicePulse) * sign(cos(uv.y * 37.0));
    uv.x = clamp(uv.x + glitchShift, 0.002, 0.998);
  }

  vec2 uvDelta = uv - baseCover;
  vec2 prevCover = coverUv(vUv, uViewAspect, uPrevTexAspect) + uvDelta;

  // Wet oil-glaze brush blend weight computed once per pixel
  float mixAmt = 1.0;
  if (uBlend < 0.998) {
    float strokeNoise = 0.5 + 0.28 * sin(uv.x * 11.0 + uv.y * 6.5) + 0.22 * cos(uv.y * 14.0 - uv.x * 5.0);
    float brushMask = smoothstep(strokeNoise * 0.45 - 0.18, strokeNoise * 0.45 + 0.38, uBlend * 1.35 - 0.12);
    mixAmt = clamp(mix(uBlend, brushMask, 0.65), 0.0, 1.0);
  }

  // Soft 5-tap transition defocus only during wake-up, reveal, or pose cross-fade
  float transitionBlur =
    (1.0 - wakeFocus) * 0.022 +
    (1.0 - reveal) * 0.014 +
    sin(clamp(uBlend, 0.0, 1.0) * 3.14159265) * 0.0038;

  vec3 orig = sampleTexBlended(uv, prevCover, mixAmt);
  if (transitionBlur > 0.0005) {
    vec2 br = vec2(transitionBlur, transitionBlur * uViewAspect * 0.85);
    orig = orig * 0.36 +
      (sampleTexBlended(uv + vec2( br.x, 0.0), prevCover + vec2( br.x, 0.0), mixAmt) +
       sampleTexBlended(uv + vec2(-br.x, 0.0), prevCover + vec2(-br.x, 0.0), mixAmt) +
       sampleTexBlended(uv + vec2(0.0,  br.y), prevCover + vec2(0.0,  br.y), mixAmt) +
       sampleTexBlended(uv + vec2(0.0, -br.y), prevCover + vec2(0.0, -br.y), mixAmt)) * 0.16;
  }

  // Subtle warm oil-glaze lift near 100% warmth
  float pureWarm = smoothstep(0.74, 1.0, hEff) * (1.0 - uPruned * 0.85);
  if (pureWarm > 0.01) {
    orig = orig * mix(vec3(1.0), vec3(1.045, 1.008, 0.95), pureWarm) + vec3(0.012, 0.006, 0.0) * pureWarm;
  }

  // Tactile Warmth-Wipe cursor melt halo (resisted over face core when Max_H ceiling is permanently pruned low)
  float rawFaceDist = length((uv - uFaceAnchor) * vec2(1.08, 0.82));
  float rawFaceMask = smoothstep(0.30, 0.06, rawFaceDist);
  float wipeDist = length((uv - uPointerUv) * vec2(uViewAspect * 0.66, 1.0));
  float rawWipeHalo = smoothstep(0.24, 0.03, wipeDist) * clamp(uPointerHeat, 0.0, 1.0) * smoothstep(0.95, 0.55, hRaw);
  float faceWipeResist = rawFaceMask * smoothstep(0.48, 0.34, clamp(uMaxHumanity, 0.0, 1.0));
  float effectiveWipe = rawWipeHalo * (1.0 - faceWipeResist * 0.94);
  float eLocal = e * (1.0 - effectiveWipe * 0.88);

  vec3 col = orig;

  // --- CANDIDATE K: Magnetic Contour Filaments & Simplex Ash (Shared 9-Tap Kernel) ---
  if (eLocal > 0.003) {
    // Fixed art-space kernel scale matching Round 2 casting lookdev across 720p/1080p/4K/mobile
    vec2 refRes = vec2(540.0, 304.0);
    vec2 px = 1.9 / refRes;
    vec2 pxWide = 3.3 / refRes;

    // 8 surrounding taps reused for denoised luminance, Sobel gradient, AND DoG silhouette!
    float c0 = luma(orig);
    float ml = luma(sampleTexBlended(uv + vec2(-px.x,  0.0 ), prevCover + vec2(-px.x,  0.0 ), mixAmt));
    float mr = luma(sampleTexBlended(uv + vec2( px.x,  0.0 ), prevCover + vec2( px.x,  0.0 ), mixAmt));
    float tc = luma(sampleTexBlended(uv + vec2( 0.0,  -px.y), prevCover + vec2( 0.0,  -px.y), mixAmt));
    float bc = luma(sampleTexBlended(uv + vec2( 0.0,   px.y), prevCover + vec2( 0.0,   px.y), mixAmt));
    float tl = luma(sampleTexBlended(uv + vec2(-pxWide.x, -pxWide.y), prevCover + vec2(-pxWide.x, -pxWide.y), mixAmt));
    float tr = luma(sampleTexBlended(uv + vec2( pxWide.x, -pxWide.y), prevCover + vec2( pxWide.x, -pxWide.y), mixAmt));
    float bl = luma(sampleTexBlended(uv + vec2(-pxWide.x,  pxWide.y), prevCover + vec2(-pxWide.x,  pxWide.y), mixAmt));
    float br = luma(sampleTexBlended(uv + vec2( pxWide.x,  pxWide.y), prevCover + vec2( pxWide.x,  pxWide.y), mixAmt));

    float sLum = (c0 * 2.0 + ml + mr + tc + bc) / 6.0;
    float wideLum = (c0 * 2.0 + tl + tr + bl + br + (ml + mr + tc + bc) * 0.5) / 8.0;

    float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
    float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
    float gMag = length(vec2(gx, gy));
    float dog = smoothstep(0.024, 0.145, abs(sLum - wideLum));
    float silhouette = clamp(smoothstep(0.08, 0.40, gMag) * 0.80 + dog * 0.65, 0.0, 1.0);

    // Organic domain-warped phase so magnetic contour filaments breathe around human posture & relief
    float warp = fbm3(uv * 5.5 + vec2(uTime * 0.12, -uTime * 0.09));
    float phase = sLum * (10.5 + 8.5 * eLocal) + warp * 2.3 + uTime * 0.22;
    float rawLine = abs(sin(phase * 3.14159265));
    float reliefMask = smoothstep(0.05, 0.30, gMag) * smoothstep(0.06, 0.85, sLum);
    float filament = pow(1.0 - rawLine, 5.5) * clamp(reliefMask * 1.4 + silhouette * 0.7, 0.0, 1.0);

    // Multi-octave breathing ash static + true isotropic organic grain
    float ashCloud = fbm3(uv * 13.5 + vec2(uTime * 0.18, -uTime * 0.24));
    float ashFine = organicGrain(gl_FragCoord.xy + vec2(fract(uTime * 15.0) * 127.0, fract(uTime * 11.3) * 89.0));
    float ashMid = vnoise(uv * 28.0 + vec2(-uTime * 0.35, uTime * 0.28));
    float ashStatic = ashFine * 0.55 + ashMid * 0.45;

    // Abyssal slate base cooling warm pigment into midnight indigo-charcoal
    vec3 abyssal = mix(vec3(0.025, 0.035, 0.058), vec3(0.20, 0.25, 0.33), smoothstep(0.08, 0.75, sLum));
    col = mix(orig, abyssal, eLocal * 0.88);

    // Softly veil interior facial contrast behind living ash static while preserving human silhouette
    float interiorFade = smoothstep(0.18, 1.0, eLocal) * (1.0 - silhouette * 0.78);
    float faceVeilBoost = smoothstep(0.55, 1.0, eLocal) * rawFaceMask * (1.0 - silhouette * 0.65) * 0.24;
    vec3 ashVeil = vec3(0.035, 0.048, 0.072) + vec3(0.16, 0.20, 0.26) * (ashStatic * 0.70 + ashCloud * 0.30);
    col = mix(col, ashVeil, clamp(interiorFade * 0.74 + faceVeilBoost, 0.0, 0.90));

    // Dark charcoal silhouette anchor + luminous breathing contour filaments
    col = mix(col, vec3(0.015, 0.022, 0.038), silhouette * eLocal * 0.62);

    float anomalyBleed = clamp(max(uDreamCrackBleed, uAnomalyProgress * smoothstep(1.0, 6.0, uFractalStage)), 0.0, 1.0);
    vec3 filBase = mix(vec3(0.68, 0.58, 0.46), vec3(0.56, 0.72, 0.88), smoothstep(0.25, 0.85, eLocal));
    vec3 filColor = mix(filBase, vec3(0.94, 0.76, 0.48), anomalyBleed * (0.35 + 0.30 * sin(uTime * 0.7 + warp * 4.0)));
    col += filColor * filament * (0.28 + 0.55 * eLocal);
    col += vec3(0.20, 0.28, 0.38) * smoothstep(0.28, 0.78, dog) * eLocal * 0.52;

    // Full-frame subtle living isotropic ash grain
    col += vec3(ashFine - 0.5) * (0.055 + 0.135 * eLocal);
  }

  if (effectiveWipe > 0.01) {
    float wipeRing = exp(-pow((wipeDist - 0.15) * 26.0, 2.0)) * effectiveWipe;
    col += vec3(0.14, 0.08, 0.025) * effectiveWipe * 0.52 + vec3(0.95, 0.74, 0.42) * wipeRing * 0.16;
  }

  // Soft peripheral vignette anchoring the painting inside the frame
  float vigStrength = mix(0.66, 0.44, e);
  float vig = smoothstep(mix(1.12, 0.92, e), 0.32, length((vUv - vec2(0.40, 0.5)) * vec2(1.14, 1.04)));
  col *= mix(vigStrength, 1.0, vig);

  // Organic painterly entrance reveal (pure fBM eddies — zero Voronoi shards)
  if (reveal < 0.999) {
    float warmBias = smoothstep(0.25, 0.72, hRaw);
    float radialDist = length((vUv - vec2(0.36, 0.50)) * vec2(1.05, 0.92));
    float eddy = (fbm3(vUv * 4.8 + vec2(uTime * 0.06, -uTime * 0.04)) - 0.5) * 0.34;
    float field = radialDist * 0.74 + eddy;
    float front = reveal * 1.46 - 0.18;
    float paintMask = smoothstep(field - 0.24, field + 0.16, front);
    float rimGlow = smoothstep(0.22, 0.0, abs(front - field)) * (1.0 - reveal) * 0.58;

    vec3 warmUnder = vec3(0.055, 0.034, 0.020);
    vec3 coldUnder = vec3(0.018, 0.032, 0.052);
    vec3 underCol = mix(coldUnder, warmUnder, warmBias);
    vec3 rimCol = mix(vec3(0.50, 0.74, 0.92), vec3(0.94, 0.68, 0.36), warmBias);
    col = mix(underCol, col, paintMask) + rimCol * rimGlow * 0.40;
  }

  // Organic curved eyelid / optical-iris wake-up veil (active when uWakeProgress < 1.0)
  if (wake < 0.999) {
    float xCurve = pow(abs(vUv.x - 0.5) * 2.0, 1.75) * 0.14;
    float halfOpen = mix(0.035, 0.68, smoothstep(0.0, 0.94, wake));
    float lidDist = abs(vUv.y - 0.5) + xCurve;
    float lidMask = 1.0 - smoothstep(halfOpen - 0.13, halfOpen + 0.08, lidDist);
    float scanShimmer = sin(vUv.y * 220.0 + uTime * 3.2) * 0.014 * (1.0 - wakeFocus);
    vec3 sleepShadow = vec3(0.02, 0.03, 0.05);
    vec3 warmBleed = vec3(0.20, 0.13, 0.07) * (1.0 - wakeFocus) * 0.42;
    col = mix(sleepShadow, col + warmBleed + scanShimmer, lidMask);
  }

  // Overseer Audit interrogation dimming, clinical desaturation & razor-thin telemetry bars
  float overseerFx = max(uOverseer, uSlicePulse * 0.85);
  if (overseerFx > 0.01) {
    float scan = sin(vUv.y * 320.0 + uTime * 2.4) * 0.016 * overseerFx;
    float desat = luma(col);
    col = mix(col, vec3(desat * 0.62, desat * 0.72, desat * 0.82) + scan, overseerFx * 0.66);
    float topLine = smoothstep(0.003, 0.0, abs(vUv.y - 0.935));
    float botLine = smoothstep(0.003, 0.0, abs(vUv.y - 0.065));
    col = mix(col, vec3(0.84, 0.93, 1.0), clamp(topLine + botLine, 0.0, 1.0) * overseerFx * 0.75);
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

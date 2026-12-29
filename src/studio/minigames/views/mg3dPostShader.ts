export const MG3D_POST_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * Full-screen WebGL2 post-processing shader for all 42 3D Minigame Concepts (Choices B & C).
 * Modes:
 *   0 = Zeiss Optical Glass (filmic halation + micro-grain)
 *   1 = Prussian Cyanotype Blueprint (Sobel ink edges + drafting grid)
 *   2 = JWST Thermal Infrared (false-color blackbody colormap + IR bloom)
 *   3 = Dispersive Chromatic Prism (6-wavelength radial Cauchy spectral split)
 *   4 = Oneiric Dream Haze (breathing organic distortion + pastel dream aura)
 *   5 = 6-Fold Kaleidoscope Mandala (sacred-geometry peripheral fold + clear center)
 *   6 = Liquid Mercury Chrome (rippling quicksilver reflection + metallic solarize)
 *   7 = Moebius Gold-Indigo Risograph (halftone dot-screen + 3-ink print grain)
 *   8 = Tiffany Stained-Glass Cathedral (Voronoi leaded-came cells + jewel refraction)
 *   9 = Escher Droste Infinite Portal (log-polar recursive tunnel around clear center)
 *  10 = Kintsugi 24k Gold Porcelain (Voronoi fractured midnight ceramic + molten gold seams)
 *  11 = P31 Vector Phosphor Oscilloscope (glowing astronomical CRT phosphor + scanlines)
 *  12 = Submerged Opaline Caustic Reef (rippling water caustics + pearl iridescence)
 *  13 = Total Eclipse Diamond-Ring Corona (solarized dark velvet + blazing chromatic flare)
 */
export const MG3D_POST_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uTime;
uniform float uWarmth;
uniform float uLock;
uniform int uMode;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 tap(vec2 uv) {
  return texture2D(uScene, clamp(uv, 0.001, 0.999)).rgb;
}

vec3 softBloom(vec2 uv, vec2 px) {
  vec3 b = vec3(0.0);
  b += tap(uv + vec2(3.0, 0.0) * px) + tap(uv - vec2(3.0, 0.0) * px);
  b += tap(uv + vec2(0.0, 3.0) * px) + tap(uv - vec2(0.0, 3.0) * px);
  b += tap(uv + vec2(5.5, 4.0) * px) + tap(uv - vec2(5.5, 4.0) * px);
  b += tap(uv + vec2(-5.5, 4.0) * px) + tap(uv + vec2(5.5, -4.0) * px);
  return b * 0.125;
}

vec3 jwstPalette(float x) {
  vec3 c0 = vec3(0.015, 0.012, 0.045);
  vec3 c1 = vec3(0.18, 0.05, 0.42);
  vec3 c2 = vec3(0.76, 0.12, 0.42);
  vec3 c3 = vec3(1.0, 0.56, 0.14);
  vec3 c4 = vec3(1.0, 0.97, 0.86);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.24, x));
  col = mix(col, c2, smoothstep(0.20, 0.48, x));
  col = mix(col, c3, smoothstep(0.44, 0.76, x));
  return mix(col, c4, smoothstep(0.72, 1.0, x));
}

void main() {
  vec2 px = 1.0 / max(vec2(1.0), uResolution);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  float rad = length(centered);
  vec3 src = tap(vUv);
  vec3 bloom = softBloom(vUv, px);
  vec3 col = src;

  if (uMode == 0) {
    // 0 · Zeiss Optical Glass: delicate anamorphic highlight flare + soft lock aura
    vec3 anam = (tap(vUv + vec2(8.0 * px.x, 0.0)) + tap(vUv - vec2(8.0 * px.x, 0.0))) * 0.5;
    float hi = smoothstep(0.48, 1.1, luma(anam));
    vec3 flareTint = mix(vec3(0.55, 0.86, 1.0), vec3(1.0, 0.78, 0.48), uWarmth);
    col = src + bloom * 0.16 + flareTint * hi * (0.14 + 0.16 * uLock);
  } else if (uMode == 1) {
    // 1 · Prussian Cyanotype Blueprint: Sobel ink lines + architectural grid + paper tooth
    float tl = luma(tap(vUv + vec2(-1.4, 1.4) * px));
    float tr = luma(tap(vUv + vec2(1.4, 1.4) * px));
    float bl = luma(tap(vUv + vec2(-1.4, -1.4) * px));
    float br = luma(tap(vUv + vec2(1.4, -1.4) * px));
    float gx = (tr + br) - (tl + bl);
    float gy = (tl + tr) - (bl + br);
    float edge = clamp(length(vec2(gx, gy)) * 3.8, 0.0, 1.0);
    float y = clamp(luma(src) * 1.15, 0.0, 1.0);
    vec2 gridUv = vUv * vec2(24.0 * aspect, 24.0);
    float grid = (exp(-abs(fract(gridUv.x) - 0.5) * 44.0) + exp(-abs(fract(gridUv.y) - 0.5) * 44.0)) * 0.11;
    float tooth = (hash21(floor(gl_FragCoord.xy * 0.8)) - 0.5) * 0.045;
    vec3 paper = vec3(0.025, 0.088, 0.21) + tooth;
    vec3 cyanInk = vec3(0.52, 0.86, 1.0);
    vec3 chalk = vec3(0.92, 0.98, 1.0);
    col = mix(paper, cyanInk, smoothstep(0.04, 0.65, y) * 0.78) + chalk * (edge * 0.95 + smoothstep(0.58, 1.0, y) * 0.65) + cyanInk * grid;
  } else if (uMode == 2) {
    // 2 · JWST Thermal Infrared: blackbody luminance heatmap + soft IR bloom
    float y = clamp(luma(src) * 1.18 + luma(bloom) * 0.34, 0.0, 1.0);
    col = jwstPalette(pow(y, 0.84)) + vec3(0.18, 0.04, 0.22) * smoothstep(0.12, 0.75, luma(bloom));
  } else if (uMode == 3) {
    // 3 · Dispersive Chromatic Prism: 6-wavelength radial Cauchy spectral split
    vec2 dir = centered / max(0.001, rad);
    float spread = (0.0045 + 0.014 * smoothstep(0.08, 0.65, rad)) * (1.0 + 0.28 * uLock);
    vec2 stepUv = (dir * spread) / vec2(aspect, 1.0);
    vec3 cR = tap(vUv + stepUv * 1.45) * vec3(1.18, 0.16, 0.05);
    vec3 cO = tap(vUv + stepUv * 0.90) * vec3(1.05, 0.55, 0.08);
    vec3 cG = tap(vUv + stepUv * 0.15) * vec3(0.16, 1.08, 0.42);
    vec3 cC = tap(vUv - stepUv * 0.55) * vec3(0.08, 0.88, 1.12);
    vec3 cB = tap(vUv - stepUv * 1.15) * vec3(0.22, 0.28, 1.24);
    vec3 cV = tap(vUv - stepUv * 1.65) * vec3(0.76, 0.16, 1.12);
    vec3 prism = (cR + cO + cG + cC + cB + cV) * 0.44;
    col = mix(src, prism, 0.82) + bloom * 0.22;
  } else if (uMode == 4) {
    // 4 · Oneiric Dream Haze: slow silk wave warp + amethyst/gold dream bloom
    float ang = atan(centered.y, centered.x);
    vec2 drift = vec2(sin(vUv.y * 10.0 + uTime * 0.7), cos(vUv.x * 10.0 - uTime * 0.55)) * (0.0042 * smoothstep(0.08, 0.55, rad));
    vec3 wSrc = vec3(tap(vUv + drift * 1.3).r, tap(vUv + drift * 0.5).g, tap(vUv - drift * 1.2).b);
    vec3 wBloom = softBloom(vUv + drift, px * 1.65);
    vec3 dreamTint = mix(vec3(0.68, 0.42, 1.0), vec3(1.0, 0.72, 0.42), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35));
    col = mix(wSrc, wSrc * 1.1 + wBloom * dreamTint * 0.88, 0.65);
    col += dreamTint * smoothstep(0.18, 0.85, luma(wBloom)) * 0.26;
  } else if (uMode == 5) {
    // 5 · 6-Fold Sacred Kaleidoscope Mandala (clear central instrument aperture!)
    float sector = 6.2831853 / 6.0;
    float ang = atan(centered.y, centered.x) + uTime * 0.08;
    float folded = abs(mod(ang, sector) - sector * 0.5);
    vec2 kUv = 0.5 + vec2(cos(folded), sin(folded)) * (rad * (0.94 + 0.03 * sin(uTime * 0.6 + rad * 5.0))) / vec2(aspect, 1.0);
    vec2 chroma = vec2(-sin(folded), cos(folded)) * (0.0048 * smoothstep(0.12, 0.6, rad));
    vec3 kal = vec3(tap(kUv + chroma).r, tap(kUv).g, tap(kUv - chroma).b);
    float ringMask = smoothstep(0.16, 0.40, rad);
    vec3 goldRing = mix(vec3(0.58, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.38) * 42.0) * 0.28;
    col = mix(src + bloom * 0.15, max(src * 0.62, kal * 1.18), ringMask * 0.92) + goldRing;
  } else if (uMode == 6) {
    // 6 · Liquid Mercury Chrome: rippling quicksilver reflection + iridescent solarization
    vec2 rip = vec2(sin(centered.y * 22.0 + uTime * 1.4), cos(centered.x * 22.0 - uTime * 1.1)) * (0.0036 * smoothstep(0.05, 0.55, rad));
    vec3 mSrc = tap(vUv + rip);
    float y = luma(mSrc);
    float chrome = 0.5 - 0.5 * cos(y * 7.8 + uTime * 0.35);
    vec3 silver = mix(vec3(0.05, 0.08, 0.14), vec3(0.86, 0.95, 1.0), smoothstep(0.08, 0.92, chrome));
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (y * 1.4 + vec3(0.0, 0.33, 0.67)));
    col = mix(silver, silver * (0.75 + 0.55 * irid), 0.38) * (0.28 + 1.35 * y) + bloom * 0.24;
  } else if (uMode == 7) {
    // 7 · Moebius Gold-Indigo Risograph: 3-plate halftone dot printmaking
    vec2 cell = gl_FragCoord.xy / 3.4;
    float dotDist = length(fract(cell) - 0.5);
    float y = clamp(luma(src) * 1.25, 0.0, 1.0);
    float screen = smoothstep(0.54 - y * 0.48, 0.42 - y * 0.48, dotDist);
    vec3 indigo = vec3(0.04, 0.06, 0.16);
    vec3 coral = vec3(0.98, 0.38, 0.42);
    vec3 gold = vec3(0.98, 0.78, 0.36);
    vec3 cream = vec3(0.98, 0.95, 0.86);
    float warmthDiff = src.r - src.b;
    vec3 ink = mix(coral, gold, smoothstep(-0.18, 0.22, warmthDiff));
    col = mix(indigo, ink, screen * smoothstep(0.05, 0.55, y));
    col = mix(col, cream, smoothstep(0.62, 0.98, y) * (0.65 + 0.35 * screen));
  } else if (uMode == 8) {
    // 8 · Tiffany Stained-Glass Cathedral: animated Voronoi jewel panes + dark lead cames
    vec2 g = centered * 9.5;
    vec2 cell = floor(g), f = fract(g);
    float d1 = 8.0, d2 = 8.0;
    vec2 bestPt = vec2(0.0), bestId = cell;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 n = vec2(float(i), float(j));
        vec2 id = cell + n;
        vec2 rnd = vec2(hash21(id + 1.3), hash21(id + 7.9));
        vec2 pt = n + 0.5 + 0.38 * sin(uTime * 0.45 + 6.2831 * rnd) - f;
        float d = length(pt);
        if (d < d1) { d2 = d1; d1 = d; bestPt = pt; bestId = id; }
        else if (d < d2) { d2 = d; }
      }
    }
    float lead = smoothstep(0.03, 0.085, d2 - d1);
    vec2 refractUv = vUv + bestPt * (0.012 / vec2(aspect, 1.0));
    vec3 pane = tap(refractUv) * 1.12 + bloom * 0.38;
    float hSeed = hash21(bestId * 3.7);
    vec3 jewel = 0.55 + 0.45 * cos(6.2831 * (hSeed + vec3(0.0, 0.33, 0.67)));
    float y = luma(pane);
    vec3 stained = mix(pane, pane * (0.55 + 0.95 * jewel) + jewel * y * 0.42, 0.72);
    vec3 came = vec3(0.02, 0.025, 0.04) + vec3(0.85, 0.68, 0.36) * (1.0 - lead) * smoothstep(0.25, 0.9, y) * 0.45;
    col = mix(came, stained, lead);
  } else if (uMode == 9) {
    // 9 · Escher Droste Infinite Portal: log-polar spiral recursion framing a clear central instrument
    float logR = log(max(0.04, rad));
    float ang = atan(centered.y, centered.x);
    float twist = logR * 1.55 + ang * 0.31831 - uTime * 0.24;
    float recR = exp(mod(twist, 1.0) * 1.05 - 0.52);
    float recA = ang + logR * 0.62 + uTime * 0.12;
    vec2 dUv = 0.5 + vec2(cos(recA), sin(recA)) * (recR * 0.52) / vec2(aspect, 1.0);
    vec2 disp = vec2(cos(recA), sin(recA)) * 0.004;
    vec3 droste = vec3(tap(dUv + disp).r, tap(dUv).g, tap(dUv - disp).b) * 1.15;
    float portalMask = smoothstep(0.18, 0.38, rad);
    vec3 irisRing = mix(vec3(0.45, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.35) * 44.0) * 0.42;
    col = mix(src + bloom * 0.16, max(src * 0.55, droste), portalMask * 0.94) + irisRing;
  } else if (uMode == 10) {
    // 10 · Kintsugi 24k Gold Porcelain: fractured midnight ceramic inlaid with molten gold seams
    vec2 g = centered * 6.5;
    vec2 cell = floor(g), f = fract(g);
    float d1 = 8.0, d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 n = vec2(float(i), float(j));
        vec2 id = cell + n;
        vec2 pt = n + 0.5 + 0.42 * (vec2(hash21(id + 2.1), hash21(id + 9.4)) - 0.5) - f;
        float d = length(pt);
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
      }
    }
    float crack = 1.0 - smoothstep(0.015, 0.068, d2 - d1);
    float shimmer = 0.75 + 0.25 * sin(uTime * 2.2 + rad * 18.0);
    vec3 glaze = mix(vec3(0.02, 0.04, 0.09), src * 1.18 + bloom * 0.22, 0.86);
    vec3 gold24k = mix(vec3(1.0, 0.72, 0.22), vec3(1.0, 0.95, 0.72), smoothstep(0.2, 0.9, luma(src + bloom))) * shimmer;
    col = mix(glaze, gold24k * (0.65 + 0.95 * luma(src + bloom) + 0.35 * uLock), crack * (0.55 + 0.45 * smoothstep(0.06, 0.48, rad)));
  } else if (uMode == 11) {
    // 11 · P31 Vector Phosphor Oscilloscope: CRT curvature, fine scanlines & luminous emerald-gold glow
    vec2 cuv = vUv * 2.0 - 1.0;
    cuv *= 1.0 + 0.08 * dot(cuv, cuv);
    vec2 puv = cuv * 0.5 + 0.5;
    vec3 ps = tap(puv) + softBloom(puv, px * 1.5) * 0.72;
    float y = clamp(luma(ps) * 1.32, 0.0, 1.4);
    float scan = 0.84 + 0.16 * sin(gl_FragCoord.y * 2.6);
    vec3 phos = mix(vec3(0.06, 0.95, 0.58), vec3(1.0, 0.78, 0.36), uWarmth * 0.45);
    col = phos * pow(y, 0.86) * scan + vec3(0.75, 1.0, 0.9) * smoothstep(0.85, 1.35, y) * 0.55;
  } else if (uMode == 12) {
    // 12 · Submerged Opaline Caustic Reef: liquid wave refraction + iridescent pearl caustics
    vec2 rip = vec2(sin(centered.y * 16.0 + uTime * 1.25), cos(centered.x * 16.0 - uTime * 0.95)) * 0.0045;
    vec3 wSrc = vec3(tap(vUv + rip * 1.2).r, tap(vUv + rip * 0.5).g, tap(vUv - rip).b);
    vec2 q = centered * 8.0;
    float c1 = sin(q.x + uTime * 0.8 + cos(q.y * 1.3 - uTime * 0.6));
    float c2 = cos(q.y - uTime * 0.7 + sin(q.x * 1.4 + uTime * 0.5));
    float caus = pow(max(0.0, 0.5 + 0.5 * c1 * c2), 4.0);
    vec3 pearl = 0.55 + 0.45 * cos(6.2831 * (rad * 0.9 + caus * 0.5 + uTime * 0.08 + vec3(0.0, 0.33, 0.67)));
    col = wSrc * 1.08 + pearl * caus * (0.26 + 0.55 * luma(wSrc + bloom)) + bloom * 0.25;
  } else if (uMode == 13) {
    // 13 · Total Eclipse Diamond-Ring Corona: inverted obsidian velvet + blazing solar flare
    float y = luma(src);
    float inv = 1.0 - exp(-y * 2.2);
    float flareAng = atan(centered.y, centered.x);
    float diamond = exp(-abs(rad - 0.34) * 38.0) * (0.35 + 0.65 * pow(max(0.0, cos(flareAng - 0.72 + uTime * 0.12)), 8.0));
    vec3 corona = mix(vec3(0.42, 0.82, 1.0), vec3(1.0, 0.68, 0.28), uWarmth);
    vec3 rimCol = mix(vec3(0.04, 0.05, 0.10), corona * 1.45, smoothstep(0.08, 0.72, inv));
    col = mix(src * 0.35, rimCol, 0.72) + vec3(1.0, 0.96, 0.88) * diamond * (0.85 + 0.65 * uLock) + bloom * corona * 0.42;
  }

  // Subtle Zeiss optical vignette & film grain
  float vig = 1.0 - smoothstep(0.52, 1.12, rad) * 0.26;
  float grain = (hash21(floor(gl_FragCoord.xy) + floor(uTime * 18.0) * 7.3) - 0.5) * 0.024;
  gl_FragColor = vec4(max(vec3(0.0), col * vig + grain), 1.0);
}
`;

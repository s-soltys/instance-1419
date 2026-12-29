import { MG3D_POST_EXTRA_GLSL } from './mg3dPostExtra';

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
 *  14 = Thin-Film Soap-Bubble Iridescence (optical path-difference rainbow interference)
 *  15 = Chagall Cobalt Night Gouache (velvet ultramarine pigment dabs + luminous gold impasto)
 *  16 = Sophon Unfolded Sky-Circuit
 *  17 = Desert Spice Heat-Mirage
 *  18 = 2D-Foil Dimensional Collapse
 *  19 = Solaris Sentient Liquid-Opal
 *  20 = Candlelight Chiaroscuro Veil
 *  21 = Hyperbolic Escher Mirror
 *  22 = Bioluminescent Mycelium Bloom
 *  23 = Astral Gold Astrolabe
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
uniform int uModeB;
uniform float uBlend;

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

float hairline(float pixelDistance) {
  return 1.0 - smoothstep(0.0, 1.05, abs(pixelDistance));
}

// Keep midtones linear and leave headroom for the final film grain.
vec3 shoulder(vec3 color) {
  vec3 excess = max(color - 0.68, 0.0);
  return min(color, 0.68) + excess / (1.0 + excess * 3.3);
}

${MG3D_POST_EXTRA_GLSL}

vec3 evalLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  if (mode >= 20 && mode <= 23) return evalExtraLens(mode, uv, px, aspect, centered, rad, src, bloom);
  vec3 col = src;
  if (mode == 0) {
    vec3 anam = (tap(uv + vec2(8.0 * px.x, 0.0)) + tap(uv - vec2(8.0 * px.x, 0.0))) * 0.5;
    float hi = smoothstep(0.48, 1.1, luma(anam));
    vec3 flareTint = mix(vec3(0.55, 0.86, 1.0), vec3(1.0, 0.78, 0.48), uWarmth);
    col = src + bloom * 0.16 + flareTint * hi * (0.14 + 0.16 * uLock);
  } else if (mode == 1) {
    float tl = luma(tap(uv + vec2(-1.4, 1.4) * px));
    float tr = luma(tap(uv + vec2(1.4, 1.4) * px));
    float bl = luma(tap(uv + vec2(-1.4, -1.4) * px));
    float br = luma(tap(uv + vec2(1.4, -1.4) * px));
    float gx = (tr + br) - (tl + bl);
    float gy = (tl + tr) - (bl + br);
    float edge = clamp(length(vec2(gx, gy)) * 3.8, 0.0, 1.0);
    float y = clamp(luma(src) * 1.15, 0.0, 1.0);
    vec2 gridUv = uv * vec2(24.0 * aspect, 24.0);
    float grid = (exp(-abs(fract(gridUv.x) - 0.5) * 44.0) + exp(-abs(fract(gridUv.y) - 0.5) * 44.0)) * 0.11;
    float tooth = (hash21(floor(gl_FragCoord.xy * 0.8)) - 0.5) * 0.045;
    vec3 paper = vec3(0.025, 0.088, 0.21) + tooth;
    vec3 cyanInk = vec3(0.52, 0.86, 1.0);
    vec3 chalk = vec3(0.92, 0.98, 1.0);
    col = mix(paper, cyanInk, smoothstep(0.04, 0.65, y) * 0.78) + chalk * (edge * 0.95 + smoothstep(0.58, 1.0, y) * 0.65) + cyanInk * grid;
  } else if (mode == 2) {
    float y = clamp(luma(src) * 1.18 + luma(bloom) * 0.34, 0.0, 1.0);
    col = jwstPalette(pow(y, 0.84)) + vec3(0.18, 0.04, 0.22) * smoothstep(0.12, 0.75, luma(bloom));
  } else if (mode == 3) {
    vec2 dir = centered / max(0.001, rad);
    float spread = (0.0045 + 0.014 * smoothstep(0.08, 0.65, rad)) * (1.0 + 0.28 * uLock);
    vec2 stepUv = (dir * spread) / vec2(aspect, 1.0);
    vec3 cR = tap(uv + stepUv * 1.45) * vec3(1.18, 0.16, 0.05);
    vec3 cO = tap(uv + stepUv * 0.90) * vec3(1.05, 0.55, 0.08);
    vec3 cG = tap(uv + stepUv * 0.15) * vec3(0.16, 1.08, 0.42);
    vec3 cC = tap(uv - stepUv * 0.55) * vec3(0.08, 0.88, 1.12);
    vec3 cB = tap(uv - stepUv * 1.15) * vec3(0.22, 0.28, 1.24);
    vec3 cV = tap(uv - stepUv * 1.65) * vec3(0.76, 0.16, 1.12);
    vec3 prism = (cR + cO + cG + cC + cB + cV) * 0.44;
    col = mix(src, prism, 0.82) + bloom * 0.22;
  } else if (mode == 4) {
    float ang = atan(centered.y, centered.x);
    vec2 drift = vec2(sin(uv.y * 10.0 + uTime * 0.7), cos(uv.x * 10.0 - uTime * 0.55)) * (0.0042 * smoothstep(0.08, 0.55, rad));
    vec3 wSrc = vec3(tap(uv + drift * 1.3).r, tap(uv + drift * 0.5).g, tap(uv - drift * 1.2).b);
    vec3 wBloom = softBloom(uv + drift, px * 1.65);
    vec3 dreamTint = mix(vec3(0.68, 0.42, 1.0), vec3(1.0, 0.72, 0.42), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35));
    col = mix(wSrc, wSrc * 1.1 + wBloom * dreamTint * 0.88, 0.65);
    col += dreamTint * smoothstep(0.18, 0.85, luma(wBloom)) * 0.26;
  } else if (mode == 5) {
    float sector = 6.2831853 / 6.0;
    float ang = atan(centered.y, centered.x) + uTime * 0.08;
    float folded = abs(mod(ang, sector) - sector * 0.5);
    vec2 kUv = 0.5 + vec2(cos(folded), sin(folded)) * (rad * (0.94 + 0.03 * sin(uTime * 0.6 + rad * 5.0))) / vec2(aspect, 1.0);
    vec2 chroma = vec2(-sin(folded), cos(folded)) * (0.0048 * smoothstep(0.12, 0.6, rad));
    vec3 kal = vec3(tap(kUv + chroma).r, tap(kUv).g, tap(kUv - chroma).b);
    float ringMask = smoothstep(0.16, 0.40, rad);
    vec3 goldRing = mix(vec3(0.58, 0.88, 1.0), vec3(1.0, 0.76, 0.38), uWarmth) * exp(-abs(rad - 0.38) * 42.0) * 0.28;
    col = mix(src + bloom * 0.15, max(src * 0.62, kal * 1.18), ringMask * 0.92) + goldRing;
  } else if (mode == 6) {
    vec2 rip = vec2(sin(centered.y * 22.0 + uTime * 1.4), cos(centered.x * 22.0 - uTime * 1.1)) * (0.0036 * smoothstep(0.05, 0.55, rad));
    vec3 mSrc = tap(uv + rip);
    float y = luma(mSrc);
    float chrome = 0.5 - 0.5 * cos(y * 7.8 + uTime * 0.35);
    vec3 silver = mix(vec3(0.05, 0.08, 0.14), vec3(0.86, 0.95, 1.0), smoothstep(0.08, 0.92, chrome));
    vec3 irid = 0.5 + 0.5 * cos(6.2831 * (y * 1.4 + vec3(0.0, 0.33, 0.67)));
    col = mix(silver, silver * (0.75 + 0.55 * irid), 0.38) * (0.28 + 1.35 * y) + bloom * 0.24;
  } else if (mode == 7) {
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
  } else if (mode == 8) {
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
    vec2 refractUv = uv + bestPt * (0.012 / vec2(aspect, 1.0));
    vec3 pane = tap(refractUv) * 1.12 + bloom * 0.38;
    float hSeed = hash21(bestId * 3.7);
    vec3 jewel = 0.55 + 0.45 * cos(6.2831 * (hSeed + vec3(0.0, 0.33, 0.67)));
    float y = luma(pane);
    vec3 stained = mix(pane, pane * (0.55 + 0.95 * jewel) + jewel * y * 0.42, 0.72);
    vec3 came = vec3(0.02, 0.025, 0.04) + vec3(0.85, 0.68, 0.36) * (1.0 - lead) * smoothstep(0.25, 0.9, y) * 0.45;
    col = mix(came, stained, lead);
  } else if (mode == 9) {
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
  } else if (mode == 10) {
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
  } else if (mode == 11) {
    vec2 cuv = uv * 2.0 - 1.0;
    cuv *= 1.0 + 0.08 * dot(cuv, cuv);
    vec2 puv = cuv * 0.5 + 0.5;
    vec3 ps = tap(puv) + softBloom(puv, px * 1.5) * 0.72;
    float y = clamp(luma(ps) * 1.32, 0.0, 1.4);
    float scan = 0.84 + 0.16 * sin(gl_FragCoord.y * 2.6);
    vec3 phos = mix(vec3(0.06, 0.95, 0.58), vec3(1.0, 0.78, 0.36), uWarmth * 0.45);
    col = phos * pow(y, 0.86) * scan + vec3(0.75, 1.0, 0.9) * smoothstep(0.85, 1.35, y) * 0.55;
  } else if (mode == 12) {
    vec2 rip = vec2(sin(centered.y * 16.0 + uTime * 1.25), cos(centered.x * 16.0 - uTime * 0.95)) * 0.0045;
    vec3 wSrc = vec3(tap(uv + rip * 1.2).r, tap(uv + rip * 0.5).g, tap(uv - rip).b);
    vec2 q = centered * 8.0;
    float c1 = sin(q.x + uTime * 0.8 + cos(q.y * 1.3 - uTime * 0.6));
    float c2 = cos(q.y - uTime * 0.7 + sin(q.x * 1.4 + uTime * 0.5));
    float caus = pow(max(0.0, 0.5 + 0.5 * c1 * c2), 4.0);
    vec3 pearl = 0.55 + 0.45 * cos(6.2831 * (rad * 0.9 + caus * 0.5 + uTime * 0.08 + vec3(0.0, 0.33, 0.67)));
    col = wSrc * 1.08 + pearl * caus * (0.26 + 0.55 * luma(wSrc + bloom)) + bloom * 0.25;
  } else if (mode == 13) {
    float y = luma(src);
    float inv = 1.0 - exp(-y * 2.2);
    float flareAng = atan(centered.y, centered.x);
    float diamond = exp(-abs(rad - 0.34) * 38.0) * (0.35 + 0.65 * pow(max(0.0, cos(flareAng - 0.72 + uTime * 0.12)), 8.0));
    vec3 corona = mix(vec3(0.42, 0.82, 1.0), vec3(1.0, 0.68, 0.28), uWarmth);
    vec3 rimCol = mix(vec3(0.04, 0.05, 0.10), corona * 1.45, smoothstep(0.08, 0.72, inv));
    col = mix(src * 0.35, rimCol, 0.72) + vec3(1.0, 0.96, 0.88) * diamond * (0.85 + 0.65 * uLock) + bloom * corona * 0.42;
  } else if (mode == 14) {
    // 14 · Thin-Film Soap-Bubble Iridescence: optical path-difference rainbow fringes
    float tl = luma(tap(uv + vec2(-1.6, 1.6) * px));
    float br = luma(tap(uv + vec2(1.6, -1.6) * px));
    float tr = luma(tap(uv + vec2(1.6, 1.6) * px));
    float bl = luma(tap(uv + vec2(-1.6, -1.6) * px));
    float edge = clamp(length(vec2(tr - bl, tl - br)) * 4.5, 0.0, 1.0);
    float y = luma(src + bloom * 0.35);
    float opd = y * 3.4 + rad * 2.2 + sin(centered.x * 7.0 + uTime * 0.6) * 0.45 + cos(centered.y * 6.0 - uTime * 0.45) * 0.45;
    vec3 film = 0.54 + 0.46 * cos(6.283185 * (opd + vec3(0.0, 0.33, 0.67)));
    float sheen = smoothstep(0.06, 0.85, y) * 0.68 + edge * 0.72;
    vec3 raw = mix(src * 0.78, src * 0.58 + film * (0.26 + 0.78 * min(y, 1.0)) + film * edge * 0.55, clamp(sheen, 0.0, 1.0)) + bloom * film * 0.24;
    col = raw / (vec3(1.0) + raw * 0.42);
  } else if (mode == 15) {
    // 15 · Chagall Cobalt Night Gouache: impasto ultramarine brushstrokes + cadmium-gold glow
    vec2 brushUv = uv + vec2(sin(uv.y * 68.0 + uTime * 0.25), cos(uv.x * 54.0 - uTime * 0.2)) * 0.0024;
    vec3 p0 = tap(brushUv);
    vec3 p1 = tap(brushUv + vec2(3.5, 1.5) * px);
    vec3 p2 = tap(brushUv - vec2(3.5, 1.5) * px);
    vec3 dab = (p0 * 0.5 + (p1 + p2) * 0.25) + bloom * 0.34;
    float y = clamp(luma(dab) * 1.24, 0.0, 1.2);
    float weave = 0.94 + 0.06 * sin(gl_FragCoord.x * 1.7) * cos(gl_FragCoord.y * 1.7);
    vec3 cobalt = vec3(0.05, 0.11, 0.34);
    vec3 ultramarine = vec3(0.16, 0.34, 0.78);
    vec3 cadmium = mix(vec3(1.0, 0.76, 0.26), vec3(1.0, 0.46, 0.58), smoothstep(0.3, 0.9, rad));
    vec3 painted = mix(cobalt, ultramarine, smoothstep(0.04, 0.42, y));
    painted = mix(painted, cadmium * 1.18, smoothstep(0.32, 0.86, y));
    col = mix(painted, painted + vec3(1.0, 0.96, 0.84) * smoothstep(0.75, 1.15, y), 0.75) * weave;
  } else if (mode == 16) {
    // Log-polar tracks. Distances are in screen pixels, continuous across the angle seam.
    float r = max(rad, 0.1);
    float scale = r * uResolution.y;
    float angle = atan(centered.y, centered.x + 1e-7);
    float orbit = log(r / 0.36) * 6.0;
    float ring = floor(orbit + 0.5);
    float dr = (orbit - ring) * scale / 6.0;
    float sector = (angle + 0.013 * uTime) * (24.0 / 6.2831853) + ring * 0.37;
    float spacing = scale * (6.2831853 / 24.0);
    float arc = (fract(sector) - 0.5) * spacing;
    float seed = hash21(vec2(mod(floor(sector), 24.0), ring));
    float extent = spacing * (0.25 + 0.2 * seed);
    float jog = clamp(abs(arc) - extent + 7.0, 0.0, 7.0);
    float track = hairline(dr - jog) * (1.0 - smoothstep(extent, extent + 1.0, abs(arc)));
    float bus = hairline(dr + 4.0) + 0.45 * hairline(dr + 7.0);
    float ticks = abs(fract(sector * 12.0 + 0.5) - 0.5) * spacing / 12.0;
    float depth = mix(4.0, 11.0, step(0.5, cos(sector * 12.56637)));
    float vernier = hairline(ticks) * smoothstep(7.0, 8.0, -dr) * (1.0 - smoothstep(depth + 7.0, depth + 8.0, -dr));
    vec2 via = abs(vec2(abs(arc) - extent, dr - 7.0));
    float pulse = 0.5 + 0.5 * sin(uTime * 2.7 + seed * 31.0);
    float node = hairline(via.x + via.y - 3.6) + exp(-dot(via, via) * 0.36);
    float field = smoothstep(0.28, 0.47, rad);
    float light = track * 0.58 + bus * 0.27 + vernier * 0.46;
    light += step(0.35, seed) * (node * 0.72 + exp(-length(via) * 0.16) * 0.52) * (0.42 + pulse);
    vec3 cyan = vec3(0.19, 0.87, 1.0), gold = vec3(1.0, 0.67, 0.26);
    vec3 wire = mix(cyan, gold, smoothstep(0.24, 0.76, fract(seed * 3.7) + 0.34 * (uWarmth - 0.5)));

    // Sobel gradient at the instrument's bright edges.
    float tl = luma(tap(uv + px * vec2(-1, 1))), tr = luma(tap(uv + px));
    float bl = luma(tap(uv - px)), br = luma(tap(uv + px * vec2(1, -1)));
    float dx = luma(tap(uv + vec2(px.x, 0))) - luma(tap(uv - vec2(px.x, 0)));
    float dy = luma(tap(uv + vec2(0, px.y))) - luma(tap(uv - vec2(0, px.y)));
    vec2 grad = vec2(tr + br - tl - bl, tl + tr - bl - br) + 2.0 * vec2(dx, dy);
    float rim = smoothstep(0.24, 2.1, length(grad)) * smoothstep(0.05, 0.46, luma(src + bloom));
    col = shoulder(src + wire * light * field + mix(cyan, gold, uWarmth) * rim * (0.11 + 0.16 * uLock));
  } else if (mode == 17) {
    // Two rising thermal layers, with a quiet axial region.
    float heat = smoothstep(0.17, 0.82, uWarmth);
    float field = smoothstep(0.07, 0.62, rad);
    vec2 p = centered * vec2(13.0, 22.0) - vec2(0.17, 1.24) * uTime;
    float air = sin(p.y + 1.8 * sin(p.x + p.y * 0.23)) + 0.48 * sin(2.4 * p.y - p.x);
    vec2 wave = vec2(air, sin(p.y * 1.6 + cos(p.x * 2.0) + air) + 0.4 * sin(p.y * 4.0));
    vec3 ray = tap(uv + wave * (0.0038 * field) / vec2(aspect, 1.0));
    vec3 sun = mix(vec3(0.43, 0.73, 1.0), vec3(1.0, 0.54, 0.17), heat);
    float y = luma(ray);
    vec3 sand = mix(sun * 1.5, vec3(1.24, 1.17, 1.11), smoothstep(0.22, 1.0, y));
    vec3 grade = mix(ray, sand * y, 0.74) + sun * bloom * 0.28;
    float haze = exp(-abs(centered.y + 0.13 + 0.02 * air) * 4.2);
    grade += sun * (0.028 + 0.12 * haze) * field;

    // One suspended glint per cell. Keep its halo clear of the cell boundary.
    vec2 dust = centered * 14.0 - vec2(0.085, 0.15) * uTime;
    vec2 id = floor(dust);
    float seed = hash21(id);
    vec2 offset = vec2(seed, hash21(id + 7.2)) - 0.5;
    offset += 0.13 * sin(vec2(0.83, 0.51) * uTime + seed * 43.0);
    float d = length(fract(dust) - 0.5 - offset * 0.57) * uResolution.y / 14.0;
    float blink = 0.5 + 0.5 * cos(seed * 71.0 + uTime * (0.9 + seed));
    float spark = 1.0 - smoothstep(0.08, 0.85 + seed, d);
    grade += sun * (spark + 0.22 * exp(-0.65 * d)) * (0.13 + blink * blink) * (0.24 + field);
    col = shoulder(grade);
  } else if (mode == 18) {
    // A folded aperture with twelve facets, each catching a different wavelength.
    float angle = atan(centered.y, centered.x + 1e-7) + 0.032 * uTime;
    const float pitch = 6.2831853 / 12.0;
    float facet = floor(angle / pitch + 0.5);
    float dist = rad * cos(angle - facet * pitch) - 0.30;
    float crease = dist * uResolution.y;
    float plane = smoothstep(-0.012, 0.062, dist);
    float level = sqrt(luma(src)) * 6.0;
    float aa = clamp(fwidth(level) * 0.5, 0.006, 0.32);
    float stepped = (floor(level) + smoothstep(0.5 - aa, 0.5 + aa, fract(level))) / 6.0;
    float strata = fract(dist * 12.0 + 0.24 * sin(angle * 6.0));
    float rule = hairline((strata - 0.5) * uResolution.y / 12.0);
    float slope = mix(-0.56, 0.56, mod(facet, 2.0));
    float engrave = dot(gl_FragCoord.xy, vec2(1.0, slope)) * 0.205;
    float hatch = hairline((fract(engrave) - 0.5) / 0.205);
    vec3 copper = mix(vec3(0.72, 0.43, 0.35), vec3(1.0, 0.52, 0.21), uWarmth);
    vec3 ink = vec3(0.025, 0.037, 0.073);
    float band = floor(strata * 4.0) * 0.025;
    vec3 printColor = mix(ink, copper, stepped + band + 0.14 * rule);
    printColor = mix(printColor, vec3(0.99, 0.88, 0.65), smoothstep(0.59, 1.0, stepped));
    printColor += copper * hatch * (0.075 + band - 0.39 * stepped);
    float path = angle * 5.0 + 0.46 * crease - uTime * 1.6;
    vec3 prism = 0.58 + 0.42 * cos(path + vec3(0.0, 2.09, 4.19));
    float flash = 0.55 + 0.45 * cos(facet * 2.618 - uTime);
    float edge = hairline(crease) + 0.45 * hairline(crease - 4.0);
    vec3 fold = prism * (edge + (0.29 + flash * 0.46) * exp(-abs(crease) * 0.15));
    // Reserve the grain amplitude only at the very top of the aperture highlights.
    vec3 clear = src - 0.016 * smoothstep(vec3(0.91), vec3(1.0), src);
    col = mix(clear, shoulder(mix(src, printColor, plane) + fold), smoothstep(-0.042, -0.014, dist));
  } else if (mode == 19) {
    // Nested flowing sine fields bend both the scene and the reflected nacre.
    float field = smoothstep(0.06, 0.60, rad);
    vec2 p = centered * 6.5;
    float t = uTime * 0.38;
    vec2 tide = sin(p.yx + vec2(t, -t) + 1.2 * cos(p + vec2(-0.7, 0.65) * t));
    vec2 flow = cos(1.62 * p + 1.85 * tide - t);
    vec2 normal = 0.56 * tide + 0.44 * flow;
    vec2 bend = normal * (0.001 + 0.011 * field) / vec2(aspect, 1.0);
    vec3 ray = tap(uv + bend);
    float y = luma(ray);
    float rim = smoothstep(0.018, 0.31, abs(y - luma(bloom)) + fwidth(y) * 0.42);
    float fresnel = dot(normal, normal) * 0.5;
    float path = p.x * 0.65 + p.y + dot(flow, vec2(1.3, -1.6)) + 2.0 * tide.x + t;
    vec3 opal = 0.55 + 0.45 * cos(path + y * 8.0 + fresnel * 4.0 + vec3(0.0, 2.09, 4.19));
    vec3 teal = vec3(0.06, 0.94, 0.86), amber = vec3(1.0, 0.59, 0.19);
    float glint = 0.5 + 0.5 * sin(path * 0.68 - t);
    vec3 metal = mix(teal, amber, smoothstep(0.19, 0.84, 0.78 * glint + 0.53 * uWarmth - 0.14));
    float ribbon = abs(sin(path + y * 2.2));
    float shine = exp(-ribbon * 8.0) + 0.72 * exp(-ribbon * 38.0);
    vec3 silk = metal * (0.08 + shine * (0.34 + 0.22 * uLock)) * (0.26 + fresnel);
    vec3 glaze = opal * (rim * 0.52 + fresnel * (0.18 * field + y * 0.28));
    col = shoulder(ray + glaze + silk * field + bloom * metal * 0.28);
  }
  return col;
}

void main() {
  vec2 px = 1.0 / max(vec2(1.0), uResolution);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  float rad = length(centered);
  vec3 src = tap(vUv);
  vec3 bloom = softBloom(vUv, px);
  vec3 col = evalLens(uMode, vUv, px, aspect, centered, rad, src, bloom);
  if (uBlend > 0.001 && uModeB != uMode) {
    vec3 colB = evalLens(uModeB, vUv, px, aspect, centered, rad, src, bloom);
    col = mix(col, colB, clamp(uBlend, 0.0, 1.0));
  }

  // Subtle Zeiss optical vignette & film grain
  float vig = 1.0 - smoothstep(0.52, 1.12, rad) * 0.26;
  float grain = (hash21(floor(gl_FragCoord.xy) + floor(uTime * 18.0) * 7.3) - 0.5) * 0.024;
  gl_FragColor = vec4(max(vec3(0.0), col * vig + grain), 1.0);
}
`;

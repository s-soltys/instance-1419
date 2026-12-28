/**
 * Artisan painter & printmaking 3D filters for modes 16..17 in EERIE_POST_FRAGMENT.
 */
export const EERIE_ARTISAN_FILTERS_GLSL = /* glsl */ `
// 16 (15 · Ukiyo-e Woodblock): Hokusai/Hiroshige carved woodblock keylines, bokashi pigment wash & cherrywood grain.
vec3 ukiyoeWoodblock(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float y = luma(src);
  float tone = y / (0.34 + y);

  // Subtle hand-carved cherrywood horizontal woodblock grain & washi fibers
  float woodGrain = vnoise(vec2(vUv.x * 18.0 + s.vapor * 0.4, vUv.y * 165.0 + sin(vUv.x * 9.0) * 1.6));
  float washi = 0.90 + 0.14 * woodGrain + 0.06 * vnoise(vUv * uResolution * 0.28);

  // Traditional Edo-period bokashi hand-rubbed mineral pigment bands:
  // Prussian indigo zenith -> warm persimmon/ochre horizon -> celadon-jade sea
  vec3 indigoEdo = mix(vec3(0.06, 0.14, 0.34), vec3(0.03, 0.09, 0.24), cold);
  vec3 celadonSea = mix(vec3(0.18, 0.42, 0.48), vec3(0.14, 0.34, 0.52), cold);
  vec3 ochrePaper = mix(vec3(0.94, 0.84, 0.66), vec3(0.78, 0.86, 0.92), cold);
  vec3 vermilion = mix(vec3(0.94, 0.31, 0.20), vec3(0.28, 0.62, 0.92), cold);

  // Soft posterized woodblock ink tone steps (4 smooth hand-inked plates)
  float stepTone = mix(tone, floor(tone * 4.5 + 0.35) / 4.5, 0.46);
  float skyHorizon = exp(-pow((vUv.y - 0.56) * 4.2, 2.0)) * (1.0 - s.solid);
  vec3 pigment = mix(indigoEdo, celadonSea, smoothstep(0.08, 0.44, stepTone));
  pigment = mix(pigment, mix(ochrePaper, vermilion, 0.36 * (1.0 - cold)), smoothstep(0.38, 0.78, stepTone));
  pigment = mix(pigment, ochrePaper * 1.12, smoothstep(0.74, 0.98, stepTone));
  pigment = mix(pigment, mix(vermilion, ochrePaper, 0.45), skyHorizon * 0.52);
  pigment *= washi;

  // Stylized Ukiyo-e rhythmic curved wave crests & white foam curls along the reflective sea
  vec2 waveP = s.worldPos.xz * vec2(0.55, 0.85) + vec2(uTime * 0.12, -uTime * 0.08);
  float waveArc = sin(waveP.x * 2.8 + sin(waveP.y * 2.2) * 1.45);
  float crest = smoothstep(0.84, 0.97, waveArc) * isWater * (1.0 - smoothstep(14.0, 42.0, s.viewDist));
  pigment = mix(pigment, ochrePaper * 1.06, crest * 0.58);

  // Crisp carved black sumi woodblock outline tracing 3D architectural edges & luminance ridges
  float lumGrad = abs(luma(scene(vUv + vec2(px.x * 1.6, 0.0))) - luma(scene(vUv - vec2(px.x * 1.6, 0.0)))) +
                  abs(luma(scene(vUv + vec2(0.0, px.y * 1.6))) - luma(scene(vUv - vec2(0.0, px.y * 1.6))));
  float keyline = clamp(smoothstep(0.11, 0.48, s.rim) * s.solid * 0.92 + smoothstep(0.12, 0.42, lumGrad) * 0.52, 0.0, 1.0);
  vec3 sumiLine = vec3(0.032, 0.035, 0.062);

  vec3 col = mix(pigment, src * vec3(0.95, 0.86, 0.72), 0.16 * smoothstep(0.50, 1.45, y));
  col = mix(col, sumiLine, keyline * 0.82);
  col += mix(vermilion, ochrePaper, 0.55) * (smoothstep(0.55, 1.45, y) * 0.38 + smoothstep(0.18, 1.05, luma(halo)) * 0.24);

  // Preserve deep sumi-indigo void inside the unlit eclipse disk
  float eclipseMask = (1.0 - s.solid) * (1.0 - smoothstep(0.009, 0.038, y));
  return mix(col, sumiLine * 0.72, eclipseMask * 0.88);
}

// 17 (16 · Klimt Gold Mosaic): Gustav Klimt & Byzantine hammered gold-leaf tesserae with inlaid lapis, emerald & ruby tiles.
vec3 klimtMosaic(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float archMask = s.solid * (1.0 - 0.35 * isWater) * (1.0 - smoothstep(28.0, 60.0, s.viewDist));

  // World-space Byzantine tesserae mosaic grid (gentle organic hand-laid jitter & tilt per tile)
  vec3 tp = s.worldPos * (isWater > 0.5 ? 2.1 : 3.2);
  vec2 tileUv = tp.xz + tp.y * vec2(0.84, 0.62);
  tileUv += 0.22 * curl(tileUv * 0.28);
  vec2 cell = floor(tileUv);
  vec2 local = fract(tileUv);
  float tileRnd = hash21(cell + 19.4);
  float tileRnd2 = hash21(cell * 1.37 + 71.2);
  float groutDist = min(min(local.x, 1.0 - local.x), min(local.y, 1.0 - local.y));
  float grout = 1.0 - smoothstep(0.04, 0.12, groutDist);

  // Hand-tilted tile specular flash catching camera movement like real Venetian gold-glass smalti
  vec3 viewDir = normalize(uCameraPos - s.worldPos + vec3(0.0, 1e-4, 0.0));
  float tiltPhase = tileRnd * 6.28318 + dot(viewDir.xz, vec2(4.2, -3.6)) + uTime * (0.28 + 0.35 * tileRnd2);
  float goldShimmer = pow(0.5 + 0.5 * sin(tiltPhase), 3.0);

  // Byzantine palette: hammered 24k gold leaf (cooling to antique silver at low Warmth H%) + jewel inlays
  vec3 goldLeaf = mix(vec3(1.22, 0.88, 0.28), vec3(0.76, 0.86, 1.02), cold);
  vec3 bronzeLeaf = mix(vec3(0.68, 0.42, 0.14), vec3(0.32, 0.48, 0.68), cold);
  vec3 jewel = tileRnd < 0.16
    ? vec3(0.14, 0.32, 0.88) // Lapis lazuli
    : tileRnd < 0.28
      ? vec3(0.14, 0.66, 0.54) // Malachite emerald
      : tileRnd < 0.36
        ? mix(vec3(0.88, 0.22, 0.30), vec3(0.48, 0.36, 0.92), cold) // Garnet / amethyst
        : mix(bronzeLeaf, goldLeaf, 0.42 + 0.58 * tileRnd2);

  // Concentric Klimt ornamental golden spirals softly traced in distant architectural stone
  float spiralAng = atan(local.y - 0.5, (local.x - 0.5) + 1e-5);
  float spiralR = length(local - 0.5);
  float scroll = exp(-14.0 * abs(fract(spiralR * 3.0 + spiralAng / 6.28318) - 0.5)) * step(0.62, tileRnd2);

  float y = luma(src);
  float tone = y / (0.36 + y);
  vec3 mosaicFill = mix(src * 0.45 + jewel * (0.18 + 0.95 * tone), goldLeaf * (0.35 + 1.15 * tone), 0.35 + 0.42 * goldShimmer);
  mosaicFill += goldLeaf * (scroll * 0.34 + goldShimmer * 0.42 * smoothstep(0.12, 0.9, y));
  // Dark umber-obsidian mortar lines between tesserae (softening cleanly with distance so zero aliasing!)
  float groutFade = (1.0 - smoothstep(14.0, 36.0, s.viewDist)) * archMask;
  mosaicFill *= (1.0 - grout * 0.58 * groutFade);

  // Warm gilded sky incense wash & crisp gold-leaf architectural rims
  vec3 skyGild = mix(src, src * mix(vec3(1.12, 0.92, 0.68), vec3(0.76, 0.88, 1.08), cold), 0.55);
  vec3 col = mix(skyGild, mosaicFill, archMask * 0.82);
  col += goldLeaf * (smoothstep(0.14, 0.74, s.rim) * archMask * 0.55 + smoothstep(0.20, 1.1, luma(halo)) * 0.30);

  // Keep pitch-dark unlit eclipse silhouette dramatic velvet obsidian
  float eclipseMask = (1.0 - s.solid) * (1.0 - smoothstep(0.009, 0.042, y));
  return mix(col, src * 0.4, eclipseMask * 0.85);
}
`;

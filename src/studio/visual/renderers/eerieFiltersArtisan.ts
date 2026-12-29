/**
 * Artisan surface and light treatments for modes 16..21 in EERIE_POST_FRAGMENT.
 */
export const EERIE_ARTISAN_FILTERS_GLSL = /* glsl */ `
// Use the original exposure, before strokes or dye, to reserve the unlit sky.
// Offset the shared post-pass bloom here so corona taps don't stipple the disk.
vec3 artisanSky(vec3 col, vec3 src, Surface s, vec3 halo) {
  float mask = 1.0 - smoothstep(0.009, 0.042, luma(src));
  // Match the eclipse_ruins sky in dreamWalkModels. Additive motes write
  // light but no depth, so luminance alone leaves pinholes in the reserve.
  if (uBiomeMood == 0.0) {
    vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
    float r = length(ray - normalize(vec3(0.18, 0.345, -1.0)));
    float diskMask = 1.0 - smoothstep(0.099, 0.102, r);
    mask = max(mask, diskMask);
    src = mix(src, min(src, vec3(0.008, 0.004, 0.010)), diskMask);
  }
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), 1.0 - smoothstep(0.18, 0.88, uWarmth));
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  vec3 reserve = src - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, reserve, mask * (1.0 - s.solid));
}

// 16 (15 · Ukiyo-e Woodblock): Hokusai/Hiroshige carved woodblock keylines, bokashi pigment wash & cherrywood grain.
vec3 ukiyoeWoodblock(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float y = luma(src);
  float tone = y / (0.34 + y);

  // Subtle hand-carved cherrywood horizontal woodblock grain & washi fibers
  float woodGrain = vnoise(vec2(vUv.x * 18.0 + s.vapor * 0.4, vUv.y * 165.0 + sin(vUv.x * 9.0) * 1.6));
  float gouge = smoothstep(0.36, 0.68, woodGrain) - 0.5;
  float washi = 0.90 + 0.14 * woodGrain + 0.055 * gouge + 0.06 * vnoise(vUv * uResolution * 0.28);

  // Traditional Edo-period bokashi hand-rubbed mineral pigment bands:
  // Prussian indigo zenith -> warm persimmon/ochre horizon -> celadon-jade sea
  vec3 indigoEdo = mix(vec3(0.06, 0.14, 0.34), vec3(0.03, 0.09, 0.24), cold);
  vec3 celadonSea = mix(vec3(0.18, 0.42, 0.48), vec3(0.14, 0.34, 0.52), cold);
  vec3 ochrePaper = mix(vec3(0.94, 0.84, 0.66), vec3(0.78, 0.86, 0.92), cold);
  vec3 vermilion = mix(vec3(0.94, 0.31, 0.20), vec3(0.28, 0.62, 0.92), cold);

  // Soft posterized woodblock ink tone steps (4 smooth hand-inked plates)
  float stepTone = mix(tone, floor(tone * 4.5 + 0.35) / 4.5, 0.46);
  float elevation = (s.worldPos.y - uCameraPos.y) / max(0.001, s.viewDist);
  float band = (elevation - 0.065) * 4.2;
  float skyHorizon = exp(-band * band) * (1.0 - s.solid);
  vec3 pigment = mix(indigoEdo, celadonSea, smoothstep(0.08, 0.44, stepTone));
  pigment = mix(pigment, mix(ochrePaper, vermilion, 0.36 * (1.0 - cold)), smoothstep(0.38, 0.78, stepTone));
  pigment = mix(pigment, ochrePaper * 1.12, smoothstep(0.74, 0.98, stepTone));
  vec3 sunset = mix(vermilion, ochrePaper, 0.28 + 0.27 * skyHorizon);
  pigment = mix(pigment, sunset, skyHorizon * 0.60);
  pigment += vec3(0.14, 0.045, 0.0) * skyHorizon * skyHorizon * (1.0 - cold);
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

  return artisanSky(col, src, s, halo);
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
  vec3 viewDir = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);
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
  float spiralAng = atan(local.y - 0.5, local.x == 0.5 ? 1e-5 : local.x - 0.5);
  float spiralR = length(local - 0.5);
  float scroll = exp(-14.0 * abs(fract(spiralR * 3.0 + spiralAng / 6.28318) - 0.5)) * step(0.62, tileRnd2);

  float y = luma(src);
  float tone = y / (0.36 + y);
  vec3 mosaicFill = mix(src * 0.45 + jewel * (0.18 + 0.95 * tone), goldLeaf * (0.35 + 1.15 * tone), 0.35 + 0.42 * goldShimmer);
  mosaicFill += goldLeaf * (scroll * 0.34 + goldShimmer * 0.42 * smoothstep(0.12, 0.9, y));
  // Dark umber-obsidian mortar lines between tesserae (softening cleanly with distance so zero aliasing!)
  float groutFade = (1.0 - smoothstep(14.0, 36.0, s.viewDist)) * archMask;
  // A tilted face and a narrow, oppositely lit bevel catch the turning eye.
  vec2 light = vec2(-0.54, 0.64) + 0.58 * viewDir.xz;
  vec2 tilt = vec2(tileRnd, tileRnd2) - 0.5;
  float bevel = dot(local - 0.5, light) * (1.0 - smoothstep(0.06, 0.23, groutDist));
  mosaicFill *= 1.0 + groutFade * (0.17 * dot(tilt, light) + 0.32 * bevel);
  mosaicFill *= (1.0 - grout * 0.58 * groutFade);

  // Warm gilded sky incense wash & crisp gold-leaf architectural rims
  vec3 skyGild = mix(src, src * mix(vec3(1.12, 0.92, 0.68), vec3(0.76, 0.88, 1.08), cold), 0.55);
  vec3 col = mix(skyGild, mosaicFill, archMask * 0.82);
  col += goldLeaf * (smoothstep(0.14, 0.74, s.rim) * archMask * 0.55 + smoothstep(0.20, 1.1, luma(halo)) * 0.30);

  return artisanSky(col, src, s, halo);
}

// 18 (17 · Copperplate Etching): 17th-century Hevelius celestial atlas & Piranesi burin cross-hatching on antique vellum.
vec3 copperplateEtching(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = luma(src);
  float tone = clamp(y / (0.34 + y), 0.0, 1.0);

  // Subtle laid-parchment cotton grain (warm antique ivory -> icy cyanotype vellum at low Warmth H%)
  float fiber = vnoise(vUv * uResolution * vec2(0.45, 0.12)) * 0.55 +
                vnoise(vUv * uResolution * 0.22 + s.field * 0.5) * 0.45;
  vec3 vellum = mix(vec3(0.95, 0.89, 0.76), vec3(0.80, 0.88, 0.94), cold) * (0.90 + 0.16 * fiber);
  vec3 sepiaInk = mix(vec3(0.11, 0.075, 0.055), vec3(0.045, 0.088, 0.165), cold);
  vec3 goldLeaf = mix(vec3(1.18, 0.84, 0.32), vec3(0.56, 0.92, 1.12), cold);

  // Progressive 4-layer copperplate burin cross-hatching modulated gently by 3D curl flow so lines follow organic contours
  float distanceWash = smoothstep(28.0, 58.0, s.viewDist);
  vec2 flow = curl(s.field * 0.32) * (1.4 - 1.1 * distanceWash);
  vec2 g = gl_FragCoord.xy * 0.52 + flow;
  float h1 = 0.5 + 0.5 * sin((g.x + g.y) * 1.55);          // +45 deg primary hatch
  float h2 = 0.5 + 0.5 * sin((g.x - g.y) * 1.55);          // -45 deg cross hatch
  float h3 = 0.5 + 0.5 * sin(g.y * 1.85 + sin(g.x * 0.08) * 1.4); // horizontal shadow engraving
  float h4 = 0.5 + 0.5 * sin(g.x * 2.10);                  // deep vertical shadow burin

  // Lift the fine cuts into a continuous ink wash before the primary diagonals.
  float ink = (1.0 - smoothstep(0.42, 0.76, tone)) * smoothstep(0.46, 0.88, h1) * 0.62;
  ink = max(ink, (1.0 - smoothstep(0.24, 0.54, tone)) * smoothstep(0.44, 0.86, h2) * 0.78);
  float fine = (1.0 - smoothstep(0.11, 0.34, tone)) * smoothstep(0.40, 0.84, h3) * 0.88;
  fine = max(fine, (1.0 - smoothstep(0.04, 0.18, tone)) * (0.55 + 0.45 * smoothstep(0.36, 0.82, h4)) * 0.95);
  ink = max(ink, fine * (1.0 - 0.54 * distanceWash));
  ink = mix(ink, 0.46 * (1.0 - tone), 0.48 * distanceWash);

  // Crisp engraved architectural keylines around columns, mirrors & shrines
  float lumEdge = abs(luma(scene(vUv + vec2(px.x * 1.5, 0.0))) - luma(scene(vUv - vec2(px.x * 1.5, 0.0)))) +
                  abs(luma(scene(vUv + vec2(0.0, px.y * 1.5))) - luma(scene(vUv - vec2(0.0, px.y * 1.5))));
  float contour = clamp(smoothstep(0.12, 0.52, s.rim) * s.solid * 0.95 + smoothstep(0.14, 0.44, lumEdge) * 0.56, 0.0, 1.0);
  ink = clamp(max(ink, contour), 0.0, 0.96);

  vec3 col = mix(vellum, sepiaInk, ink);
  // Subtle illuminated gilt wash on bright mirrors, lanterns, koi & eclipse corona
  float giltMask = smoothstep(0.54, 1.45, y) * 0.58 + smoothstep(0.18, 1.05, luma(halo)) * 0.34;
  col = mix(col, mix(col, goldLeaf * (0.65 + 0.55 * tone), 0.68), clamp(giltMask, 0.0, 0.85));

  return artisanSky(col, src, s, halo);
}

// 19 (18 · Turner Storm-Light): J.M.W. Turner incandescent romantic seascape glaze, painterly sky shafts & molten sea.
vec3 turnerStormlight(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float farMask = smoothstep(3.5, 30.0, s.viewDist);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;

  // Sweeping diagonal romantic impasto brushstroke smear & wind-driven atmospheric haze
  vec2 wind = vec2(0.76, 0.42);
  vec2 eddy = curl(s.field * 0.22 + vec2(uTime * 0.04, -uTime * 0.025));
  vec2 brushStep = px * (wind * (2.6 + 6.8 * farMask) + eddy * (1.8 + 3.4 * farMask)) * strength;
  vec3 smear = (src * 2.0 + scene(vUv + brushStep) + scene(vUv - brushStep) + scene(vUv + brushStep * 2.0) * 0.6) / 4.6;
  float y = luma(smear);
  float tone = y / (0.36 + y);

  // Turner radiant light-shaft glaze: stormy indigo-slate shadows -> burnt sienna/rose clouds -> incandescent sulfur-gold sun
  vec3 stormSlate = mix(vec3(0.08, 0.11, 0.19), vec3(0.05, 0.11, 0.22), cold);
  vec3 burntSienna = mix(vec3(0.74, 0.29, 0.16), vec3(0.22, 0.44, 0.74), cold);
  vec3 roseCloud = mix(vec3(0.96, 0.56, 0.48), vec3(0.46, 0.68, 0.94), cold);
  vec3 sulfurSun = mix(vec3(1.36, 1.04, 0.52), vec3(0.76, 0.96, 1.18), cold);

  float cloudMist = fbm(s.field * 0.15 + eddy * 0.85 + vec2(uTime * 0.03, -uTime * 0.02));
  vec3 glaze = mix(stormSlate, burntSienna, smoothstep(0.08, 0.46, tone));
  glaze = mix(glaze, roseCloud, smoothstep(0.36, 0.74, tone + cloudMist * 0.24));
  glaze = mix(glaze, sulfurSun, smoothstep(0.68, 0.98, tone));

  // Smooth diagonal crepuscular light shafts streaming across distant mist (gentle painterly rays, zero zigzags)
  float shaftCoord = (vUv.x * 1.15 - vUv.y * 0.68) * 3.6 + cloudMist * 0.42 + uTime * 0.04;
  float shafts = pow(0.5 + 0.5 * sin(shaftCoord * 3.14159), 2.4) * (0.20 + 0.65 * farMask);
  float waterGold = pow(smoothstep(0.35, 0.92, vnoise(s.worldPos.xz * 0.9 + vec2(uTime * 0.12, -uTime * 0.09))), 2.2) * isWater;

  vec3 col = mix(smear, glaze, 0.56 + 0.24 * farMask);
  col += mix(roseCloud, sulfurSun, 0.65) * (shafts * 0.22 + waterGold * 0.44 + smoothstep(0.16, 1.05, luma(halo)) * 0.44);
  col += sulfurSun * smoothstep(0.16, 0.76, s.rim) * s.solid * 0.24;
  // Drag broken highlights across the water, turning the knife upright on masonry.
  vec2 stroke = mix(s.field.yx, s.field, isWater) * vec2(0.85, 6.4) + eddy * 0.55;
  float ridges = smoothstep(0.42, 0.82, vnoise(stroke));
  float glint = smoothstep(0.14, 0.85, luma(src) + 0.38 * s.rim + 0.26 * waterGold);
  col += sulfurSun * ridges * glint * s.solid * (0.18 - 0.12 * farMask);
  return artisanSky(col, src, s, halo);
}

// 20 (19 · Psychedelic Batik Silk). Sweeping wax stems, pools of dye and broken capillary veins.
vec3 batikSilk(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = max(0.0, luma(src));
  float light = y / (0.26 + y);
  vec3 indigo = mix(vec3(0.028, 0.016, 0.13), vec3(0.012, 0.028, 0.14), cold);
  vec3 peacock = mix(vec3(0.012, 0.58, 0.48), vec3(0.035, 0.24, 0.86), cold);
  vec3 orchid = mix(vec3(0.83, 0.025, 0.31), vec3(0.38, 0.12, 0.82), cold);
  vec3 saffron = mix(vec3(1.38, 0.53, 0.035), vec3(0.35, 0.83, 1.12), cold);
  vec3 silk = mix(vec3(1.32, 0.99, 0.53), vec3(0.90, 1.04, 1.24), cold);

  // Stretch the pattern over the sky dome. On stone and water the folds stay
  // pinned to the world, even as the eye moves through a curtain of silk.
  vec3 p = mix((s.worldPos - uCameraPos) * 0.18, s.worldPos, s.solid);
  vec2 loom = p.xz + p.y * vec2(0.72, -0.56);
  vec2 q = loom * vec2(0.54, 0.39);
  q += 0.48 * curl(q * 0.61 + p.xy * 0.09);
  q += 0.34 * sin(q.yx * 2.3 + sin(p.zy * 0.84));
  float pool = fbm(q * 1.38 + 0.21 * sin(p.xy));
  float stem = q.x * 0.36 + 0.32 * sin(q.y * 2.1 + pool * 4.2) + pool * 1.45;
  float bath = 0.5 - 0.5 * cos(stem * 3.14159);
  vec3 dye = mix(indigo, peacock, smoothstep(0.02, 0.41, bath));
  dye = mix(dye, orchid, smoothstep(0.36, 0.72, bath));
  dye = mix(dye, saffron, smoothstep(0.76, 1.0, bath));
  dye = mix(indigo, dye, smoothstep(0.0, 0.54, light));
  dye *= 0.24 + 1.22 * light + 0.28 * (pool - 0.5);

  // Tjanting outlines enclose each colour. Fine dye leaks fracture the
  // reserve, tapering to nothing as their spacing falls below a pixel.
  float outline = thread(stem * 2.0 + 0.10, 0.048);
  float bleed = thread(stem * 2.0 + 0.10, 0.19);
  float split = vnoise(q * 5.1 + 0.76 * curl(q * 2.7)) - 0.5;
  float vein = thread(split, 0.034) * smoothstep(0.32, 0.68, pool);
  float beads = thread(q.y * 5.2 + pool, 0.18) * thread(stem * 2.0 - 0.14, 0.034);
  dye *= 1.0 - 0.44 * bleed - 0.24 * vein;
  dye += silk * (0.26 + light) * (0.66 * outline + 0.42 * beads + 0.18 * vein);

  // A glancing highlight runs down the warp. Reflected light and passing
  // fish lift the short cross-threads independently of the dye pattern.
  vec3 eye = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);
  float satin = 1.0 - smoothstep(0.0, 0.65, abs(dot(eye, vec3(0.82, 0.48, 0.30)) + 0.48 * (pool - 0.5)));
  float weave = thread(loom.x * 17.0 + q.y, 0.22) + 0.48 * thread(loom.y * 13.0 - q.x, 0.18);
  float sheen = smoothstep(0.12, 0.94, y + 0.40 * s.rim + 0.48 * luma(halo));
  dye += silk * sheen * (0.12 + 0.18 * satin + 0.20 * weave) * (0.32 + 0.68 * s.solid);
  dye += mix(saffron, silk, light) * smoothstep(0.60, 2.2, y) * 0.68;
  return artisanSky(dye, src, s, halo);
}

// 21 (20 · Velvet Thermal Aurora). Soft bands of radiant colour suspended in depth.
vec3 thermalAurora(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = max(0.0, luma(src));
  float glow = max(0.0, luma(halo));
  float radiance = y / (0.30 + y);
  float scatter = glow / (0.52 + glow);
  float rim = smoothstep(0.025, 0.82, s.rim);
  float depth = smoothstep(1.2, 45.0, s.viewDist);

  // Intersect a slowly billowing curtain with the reconstructed surfaces.
  // The dome carries a wider, quieter echo of the same colour currents.
  vec3 p = mix((s.worldPos - uCameraPos) * 0.22, s.worldPos, s.solid);
  float breath = sin(0.37 * uTime + 0.28 * p.y);
  vec2 flow = p.xz * 0.16 + p.y * vec2(-0.09, 0.045);
  float fold = fbm(flow + 0.32 * sin(p.yx * 0.43 + 0.34 * breath) + vec2(0.0, 0.036 * uTime));
  float wave = dot(p, vec3(0.22, 0.66, -0.32)) + 8.6 * fold + 0.72 * breath;
  float field = 0.54 * sin(wave + 2.4 * sin(0.55 * p.x + 0.42 * breath)) + 0.52 * (fold - 0.5);
  float heat = 0.88 * radiance + 0.18 * scatter + rim * (0.13 + 0.12 * s.solid);
  heat += 0.12 * (1.0 - depth) + field * (0.33 + 0.065 * s.solid);

  // Diffuse isotherms bend with the light in reflections and on curved rims.
  // Integrate away narrow crests at depth breaks instead of outlining pixels.
  float phase = heat * 18.0 + wave * 0.84 - 0.64 * uTime;
  float resolved = 1.0 - smoothstep(0.55, 2.8, fwidth(phase));
  float swell = 0.5 + 0.5 * cos(phase);
  float crest = swell * swell * resolved * (0.75 + 0.25 * s.solid);
  heat += 0.115 * crest;

  vec3 abyss = vec3(0.005, 0.004, 0.032);
  vec3 cobalt = mix(vec3(0.022, 0.056, 0.78), vec3(0.16, 0.024, 0.66), cold);
  vec3 rose = mix(vec3(0.92, 0.018, 0.32), vec3(0.035, 0.38, 1.02), cold);
  vec3 amber = mix(vec3(1.45, 0.42, 0.028), vec3(0.08, 0.94, 1.16), cold);
  vec3 gold = mix(vec3(1.18, 1.36, 0.19), vec3(0.92, 1.17, 1.42), cold);
  vec3 aura = mix(abyss, cobalt, smoothstep(0.01, 0.35, heat));
  aura = mix(aura, rose, smoothstep(0.30, 0.62, heat));
  aura = mix(aura, amber, smoothstep(0.58, 0.83, heat));
  aura = mix(aura, gold, smoothstep(0.80, 1.07, heat));
  aura *= 0.54 + 0.64 * radiance + 0.20 * crest;
  aura += mix(rose, gold, radiance) * (0.26 * scatter + 0.12 * rim);
  return artisanSky(aura, src, s, halo);
}
`;

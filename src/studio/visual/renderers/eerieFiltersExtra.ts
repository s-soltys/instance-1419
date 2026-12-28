/**
 * Dream post-processing filters for modes 7..13 in EERIE_POST_FRAGMENT.
 */
export const EERIE_EXTRA_FILTERS_GLSL = /* glsl */ `
// Domain-warped 3D world-space organic porcelain crack distance (real jagged kintsugi, not straight hexagons).
float kintsugiSeam(vec3 wp) {
  vec3 p = wp * 0.36;
  vec2 q = p.xz + p.y * vec2(0.67, -0.54);
  // Organic fracture warp so cell edges wiggle like cracked ceramic glaze
  q += 0.34 * curl(q * 1.45 + vec2(1.7, -2.3)) + 0.12 * curl(q * 4.1);
  vec2 g = floor(q), f = fract(q);
  float d1 = 8.0, d2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = vec2(hash21(g + cell + 11.3), hash21(g + cell + 47.9));
      jitter = 0.14 + 0.72 * jitter;
      float d = length(cell + jitter - f);
      if (d < d1) { d2 = d1; d1 = d; }
      else if (d < d2) { d2 = d; }
    }
  }
  return d2 - d1;
}

// 7 (Key 6): Shimmer Refraction — Annihilation-inspired living soap-bubble prism & breathing air.
vec3 shimmer(vec3 src, Surface s, vec3 halo) {
  float farField = smoothstep(3.0, 26.0, s.viewDist);
  vec2 flow = curl(s.field * 0.21 + vec2(uTime * 0.06, -uTime * 0.045));
  vec2 eddy = curl(s.field * 0.62 - vec2(uTime * 0.04, uTime * 0.055));
  vec2 breath = (flow * 0.78 + eddy * 0.38) * (2.2 + 6.4 * farField + 2.8 * periphery) * strength;
  vec2 uv = vUv + px * breath;

  // Multi-band liquid soap-film dispersion curving smoothly through the frame
  vec2 disp = px * vec2(-flow.y, flow.x) * (3.2 + 5.8 * periphery + 3.8 * s.rim) * strength;
  vec3 prism = vec3(
    scene(uv + disp * 1.25).r,
    scene(uv + disp * 0.15).g,
    scene(uv - disp * 1.25).b
  );

  // Soft 3-tap liquid lens bloom echo in outer periphery (no hard doubled silhouettes!)
  vec2 centered = vUv - 0.5;
  float r = length(centered);
  vec2 radial = centered / max(r, 1e-4);
  vec2 tang = vec2(-radial.y, radial.x);
  float swell = (0.012 + 0.008 * sin(uTime * 0.52 + r * 5.0)) * smoothstep(0.18, 0.72, r) * strength;
  vec3 echoA = scene(uv - radial * swell + tang * swell * 0.65);
  vec3 echoB = scene(uv - radial * swell * 1.65 - tang * swell * 0.55);
  vec3 softEcho = (echoA * vec3(1.12, 0.86, 1.08) + echoB * vec3(0.74, 1.06, 1.18)) * 0.5;

  // Breathing biological soap-film iridescence over mist, highlights & depth transitions
  float wave = fbm(s.field * 0.28 + flow * 0.9 + vec2(0.0, uTime * 0.07));
  float filmPhase = s.vapor * 1.45 + wave * 1.35 + r * 1.2 + uTime * 0.10;
  vec3 soap = nacre(filmPhase) * mix(vec3(0.78, 1.12, 1.24), vec3(1.18, 0.94, 1.12), uWarmth);
  float caustic = pow(smoothstep(0.28, 0.94, wave), 2.0) * (0.32 + 0.68 * farField);
  float rimBloom = smoothstep(0.08, 0.85, s.rim) * 0.42 + smoothstep(0.16, 0.85, luma(halo)) * 0.55;

  vec3 col = mix(prism, max(prism, softEcho * 0.92), smoothstep(0.22, 0.70, r) * 0.42 * strength);
  col = mix(col, col * (0.78 + 0.52 * soap), 0.34 * farField + 0.24 * periphery);
  col += soap * (rimBloom * 0.34 + caustic * 0.24);
  return col;
}

// 8 (Key 7): Kintsugi Cyanotype — Herschel Prussian-blue solarized photogram + fine molten gold fractures.
vec3 cyanotype(vec3 src, Surface s, vec3 halo) {
  float y = luma(src);
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  // Sabattier solarization: velvet midnight Prussian-blue shadows folding into luminous silver-cobalt highlights
  float tone = y / (0.36 + y);
  float solar = 1.0 - abs(tone * 1.62 - 0.86);
  vec3 abyssBlue = vec3(0.018, 0.052, 0.185);
  vec3 prussian = vec3(0.055, 0.22, 0.52);
  vec3 cobaltGlow = vec3(0.28, 0.62, 0.92);
  vec3 pearlHigh = mix(vec3(0.84, 0.93, 1.0), vec3(1.0, 0.90, 0.72), uWarmth * 0.62);

  vec3 paper = mix(abyssBlue, prussian, smoothstep(0.04, 0.36, tone));
  paper = mix(paper, cobaltGlow, smoothstep(0.32, 0.68, tone));
  paper = mix(paper, pearlHigh, smoothstep(0.50, 0.96, solar) * (0.42 + 0.58 * tone));
  float tooth = 0.93 + 0.14 * vnoise(vUv * uResolution * 0.36 + s.field * 1.8);
  vec3 base = mix(paper * tooth, src * vec3(0.62, 0.80, 1.15), 0.22 * smoothstep(0.42, 1.6, y));

  // Fine organic gold-leaf kintsugi fractures strictly on solid architecture (never across empty sky or eclipse!)
  float isWater = (abs(s.worldPos.y) < 0.04) ? 1.0 : 0.0;
  float archMask = s.solid * (1.0 - 0.68 * isWater) * (1.0 - smoothstep(24.0, 52.0, s.viewDist));
  float seamDist = kintsugiSeam(s.worldPos);
  float branchDist = kintsugiSeam(s.worldPos * 2.15 + vec3(4.3, -2.1, 7.9));
  float pulse = 0.80 + 0.20 * sin(s.viewDist * 0.32 - uTime * 0.85 + s.vapor * 4.2);

  // Hairline molten gold core + delicate branch vein + warm gold-leaf lacquer bleed
  float crackCore = (1.0 - smoothstep(0.004, 0.022, seamDist)) * archMask;
  float fineVein = (1.0 - smoothstep(0.003, 0.015, branchDist)) * archMask * 0.42 * smoothstep(0.0, 0.22, 0.22 - seamDist);
  float crackHalo = (1.0 - smoothstep(0.01, 0.075, seamDist)) * archMask * 0.26;
  float rimGold = smoothstep(0.14, 0.72, s.rim) * archMask * 0.36;

  vec3 goldLeaf = mix(vec3(1.55, 1.02, 0.30), vec3(0.76, 0.95, 1.22), cold);
  vec3 emberGlow = mix(vec3(0.95, 0.44, 0.10), vec3(0.25, 0.66, 1.02), cold);
  vec3 col = base + goldLeaf * (crackCore * 1.18 + fineVein + rimGold) * pulse;
  col += emberGlow * (crackHalo + luma(halo) * 0.18);
  return col;
}

// 9 (Key 8): Abyssal Stargate — 2001/Enter-the-Void gravitational lensing, silky aurora mandala & spectral ribbons.
vec3 stargate(vec3 src, Surface s, vec3 halo) {
  vec2 centered = vUv - 0.5;
  float r = length(centered);
  vec2 dir = centered / max(r, 1e-4);

  // Smooth relativistic gravitational lens warping distant horizons & starlight around optical center
  float farMask = smoothstep(4.5, 32.0, s.viewDist);
  float lensPull = (0.024 * farMask + 0.014 * periphery) * sin(r * 3.14159) * strength;
  vec2 swirl = vec2(-dir.y, dir.x) * (0.018 * farMask * smoothstep(0.10, 0.68, r) * sin(uTime * 0.30 + s.vapor * 2.8)) * strength;
  vec2 warpedUv = vUv - dir * lensPull + swirl;

  // Radial Star-Gate chromatic streak dispersion on luminous points & distant monoliths
  vec2 specStep = dir * px * (2.6 + 6.4 * farMask + 4.2 * periphery) * strength;
  vec3 lensed = vec3(
    scene(warpedUv + specStep * 1.15).r,
    scene(warpedUv).g,
    scene(warpedUv - specStep * 1.15).b
  );
  // Subtle outward radial star-gate streak glow for bright stars, koi & mirror highlights
  vec3 streak = (scene(warpedUv - specStep * 2.4) + scene(warpedUv - specStep * 4.8)) * 0.5;
  float streakGate = smoothstep(0.32, 1.25, luma(streak)) * (0.28 + 0.42 * periphery);

  // Silky volumetric aurora-mandala interference curtains in deep space (zero harsh wire lines!)
  float logR = log(max(r, 0.05));
  float ang = atan(centered.y, r < 1e-5 ? 1e-5 : centered.x);
  float waveA = sin(logR * 10.5 - uTime * 0.72 + 1.4 * sin(ang * 4.0 + uTime * 0.24) + 3.6 * s.vapor);
  float waveB = cos(logR * 6.2 - uTime * 0.45 - 1.1 * sin(ang * 3.0 - uTime * 0.19) + 2.4 * s.vapor);
  float curtain = pow(max(0.0, waveA * 0.6 + waveB * 0.4), 3.0);
  float mistGate = smoothstep(7.0, 38.0, s.viewDist) * smoothstep(0.14, 0.62, r);

  vec3 spectral = nacre(logR * 0.42 - uTime * 0.08 + s.vapor * 0.6 + (1.0 - uWarmth) * 0.28);
  vec3 jewel = mix(vec3(0.34, 0.12, 0.78), vec3(0.10, 0.56, 0.88), 1.0 - uWarmth);
  vec3 col = lensed * mix(vec3(0.88, 0.84, 1.06), vec3(1.04, 0.92, 0.88), uWarmth * 0.45);
  col += streak * spectral * streakGate * 0.48;
  col += mix(jewel, spectral, 0.62) * curtain * mistGate * (0.42 + 0.32 * periphery);
  col += mix(jewel, spectral, 0.5) * smoothstep(0.22, 1.15, luma(halo)) * 0.28;
  return col;
}

// 10 (Key 9): Melting Solarium — Joshua Light Show liquid mineral-oil projection & sunlit heat mirage.
vec3 solarium(vec3 src, Surface s, vec3 halo) {
  float farField = smoothstep(4.0, 30.0, s.viewDist);
  vec2 p = s.field * 0.16 + vec2(uTime * 0.042, -uTime * 0.058);
  vec2 c1 = curl(p);
  vec2 c2 = curl(p * 2.35 + c1 * 1.45 - vec2(0.0, uTime * 0.075));
  vec2 oilFlow = (c1 * 0.68 + c2 * 0.44) * (1.6 + 5.8 * farField + 2.6 * periphery) * strength;
  vec2 uv = vUv + px * oilFlow;

  vec3 warped = scene(uv);
  vec3 melted = mix(warped, scene(uv + px * c2 * 3.8 * strength), 0.38 * farField);
  float y = luma(melted);
  float oilBand = fbm(p * 1.45 + c1 * 1.15 + vec2(0.0, uTime * 0.05));

  vec3 orchid = vec3(0.32, 0.09, 0.52);
  vec3 vermilion = mix(vec3(0.22, 0.68, 0.88), vec3(1.26, 0.42, 0.16), uWarmth);
  vec3 sunburst = mix(vec3(0.72, 0.96, 1.05), vec3(1.32, 0.94, 0.36), uWarmth);
  vec3 turquoise = vec3(0.18, 0.86, 0.82);

  vec3 oilColor = mix(orchid, vermilion, smoothstep(0.14, 0.58, oilBand));
  oilColor = mix(oilColor, turquoise, smoothstep(0.56, 0.86, oilBand) * (0.42 + 0.38 * farField));
  vec3 glazed = mix(melted, (0.28 + 0.95 * y) * mix(oilColor, sunburst, smoothstep(0.28, 0.95, y)), 0.54 + 0.22 * farField);

  float meniscus = exp(-28.0 * abs(fract(oilBand * 3.2 - uTime * 0.09) - 0.5)) * (0.24 + 0.52 * farField);
  vec3 col = glazed + sunburst * (meniscus * 0.34 + s.rim * 0.24 + smoothstep(0.20, 1.1, luma(halo)) * 0.26);
  return col;
}

// 11 (Key - / 10): Bioluminescent Sumi-e — wet Japanese ink-wash on mulberry paper + deep-sea glowing spores & edge fire.
vec3 sumie(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  vec2 inkFlow = curl(s.field * 0.36 + vec2(uTime * 0.025, -uTime * 0.032));
  vec3 bleed = (src * 2.0 + scene(vUv + px * inkFlow * 3.6) + scene(vUv - px * inkFlow * 2.8)) * 0.25;
  float y = luma(bleed);

  // Hand-laid mulberry washi paper fibers + wet sumi ink pooling in crevices
  float fiber = vnoise(vUv * uResolution * vec2(0.42, 0.14) + s.field * 0.7) * 0.6 +
                vnoise(vUv * uResolution * vec2(0.12, 0.38)) * 0.4;
  float washTone = smoothstep(0.03, 0.62, y / (0.32 + y));
  vec3 sumiInk = vec3(0.015, 0.022, 0.048);
  vec3 indigoWash = vec3(0.06, 0.11, 0.19);
  vec3 vellum = mix(vec3(0.76, 0.84, 0.90), vec3(0.92, 0.87, 0.78), uWarmth * 0.75) * (0.88 + 0.22 * fiber);

  vec3 paper = mix(sumiInk, indigoWash, smoothstep(0.05, 0.36, washTone));
  paper = mix(paper, vellum, smoothstep(0.34, 0.86, washTone));
  // Subtle dark ink contour edge around solid architecture
  float inkContour = smoothstep(0.14, 0.55, s.rim) * s.solid * 0.55;
  paper *= (1.0 - inkContour * 0.55);

  // Bioluminescent coral-teal edge fire & delicate water/stone plankton stipple (never smearing across the sky or eclipse!)
  vec3 bioTeal = vec3(0.14, 1.18, 1.04);
  vec3 bioCoral = mix(vec3(1.24, 0.44, 0.68), vec3(0.46, 0.84, 1.28), cold);
  float wave = 0.5 + 0.5 * sin(s.worldPos.y * 1.9 - uTime * 0.95 + s.vapor * 5.2);
  vec3 bioHue = mix(bioTeal, bioCoral, wave * 0.65);

  float rimGlow = smoothstep(0.14, 0.78, s.rim) * s.solid * (0.40 + 0.60 * smoothstep(2.0, 26.0, s.viewDist));
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  // Crisp bioluminescent plankton wave glints on water & fine rising mist pinpoints (zero streaks on eclipse!)
  vec2 cell = floor(s.worldPos.xz * 2.4 + vec2(0.0, uTime * 0.35));
  vec2 local = fract(s.worldPos.xz * 2.4 + vec2(0.0, uTime * 0.35)) - 0.5;
  float h = hash21(cell);
  float twinkle = 0.5 + 0.5 * sin(uTime * (2.2 + 3.0 * h) + h * 19.3);
  float plankton = exp(-dot(local, local) * 34.0) * step(0.68, h) * twinkle * isWater * (1.0 - smoothstep(18.0, 44.0, s.viewDist));
  float waterRim = pow(smoothstep(0.55, 0.95, vnoise(s.worldPos.xz * 1.1 + vec2(uTime * 0.14, -uTime * 0.18))), 2.6) * isWater * 0.42;

  vec3 col = mix(paper, bleed * vec3(0.84, 0.96, 1.05), 0.24 * smoothstep(0.45, 1.4, y));
  col += bioHue * (rimGlow * 0.68 + plankton * 1.35 + waterRim * 0.55);
  col += mix(bioTeal, bioCoral, 0.45) * smoothstep(0.18, 1.1, luma(halo)) * 0.34;
  return col;
}

// 12 (Key = / 11): Stained-Glass Caustics — 3D leaded cathedral glass facets + dancing underwater prismatic caustic webs.
vec3 stainedGlass(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.04) ? 1.0 : 0.0;
  float archMask = s.solid * (1.0 - 0.82 * isWater) * (1.0 - smoothstep(28.0, 58.0, s.viewDist));

  // 3D world-space stained-glass pane tessellation (deterministic jewel hue per pane + bronze lead came)
  vec3 gp = s.worldPos * 0.52;
  vec2 q = gp.xz + gp.y * vec2(0.72, 0.58);
  vec2 g = floor(q), f = fract(q);
  float d1 = 8.0, d2 = 8.0;
  vec2 bestId = g;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = 0.16 + 0.68 * vec2(hash21(g + cell + 5.7), hash21(g + cell + 23.1));
      float d = length(cell + jitter - f);
      if (d < d1) { d2 = d1; d1 = d; bestId = g + cell; }
      else if (d < d2) { d2 = d; }
    }
  }
  float paneHue = hash21(bestId * 1.73 + 3.1);
  vec3 jewel = mix(
    mix(vec3(1.18, 0.64, 0.22), vec3(0.24, 0.66, 1.18), step(0.35, paneHue)),
    mix(vec3(0.20, 0.94, 0.72), vec3(0.96, 0.34, 0.78), step(0.74, paneHue)),
    step(0.55, paneHue)
  );
  jewel = mix(jewel, vec3(0.45, 0.78, 1.16), cold * 0.52);

  float leadCame = (1.0 - smoothstep(0.015, 0.048, d2 - d1)) * archMask;
  float y = luma(src);
  vec3 backlit = mix(src, src * (0.48 + 0.95 * jewel) + jewel * (0.07 + 0.18 * smoothstep(0.15, 0.9, y)), archMask * 0.68);
  float leadDensity = mix(0.68, 0.27, smoothstep(22.0, 40.0, s.viewDist));
  backlit *= 1.0 - leadCame * leadDensity;

  // Double-octave animated underwater caustic light webs climbing every column, mirror & floor
  vec2 cUv = s.worldPos.xz * 0.42 + s.worldPos.y * vec2(0.28, -0.34);
  vec2 w1 = curl(cUv + vec2(uTime * 0.14, -uTime * 0.10));
  vec2 w2 = curl(cUv * 1.65 - w1 * 0.85 + vec2(-uTime * 0.11, uTime * 0.16));
  float a = 12.0 * sin((cUv.x + w1.x * 0.8) * 3.2) * cos((cUv.y + w1.y * 0.8) * 3.2);
  float b = 10.0 * (sin((cUv.x * 1.4 - w2.y * 0.9) * 2.8) + cos((cUv.y * 1.4 + w2.x * 0.9) * 2.8));
  float ridgeA = exp(-abs(a)), ridgeB = exp(-abs(b));
  float heightFade = exp(-max(0.0, s.worldPos.y) * 0.16) * s.solid * (1.0 - smoothstep(26.0, 56.0, s.viewDist));
  float caustic = (ridgeA * 0.62 + ridgeB * 0.48) * heightFade;

  vec3 causticCol = mix(vec3(1.22, 0.90, 0.48), vec3(0.52, 0.96, 1.18), cold * 0.7 + 0.3 * sin(uTime * 0.4 + s.vapor * 3.0));
  vec3 col = backlit + causticCol * caustic * (0.46 + 0.34 * isWater);
  // Signed slopes split the light on either shoulder, leaving the golden crest intact.
  float split = 0.62 * a * ridgeA * ridgeA + 0.48 * b * ridgeB * ridgeB;
  vec3 fringe = mix(vec3(0.09, 0.87, 1.12), vec3(1.16, 0.22, 0.39), smoothstep(-0.06, 0.06, split));
  col += fringe * abs(split) * heightFade * (0.52 + 0.16 * sin(s.vapor * 6.0 + uTime * 0.73));
  col += nacre(paneHue + uTime * 0.06) * smoothstep(0.16, 0.95, luma(halo)) * 0.32;
  return col;
}

// 13 (12 · Aerochrome Kirlian): Kodak Aerochrome crimson-rose infrared film + Kirlian electric silhouette coronas.
vec3 aerochrome(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = luma(src);
  float sat = max(src.r, max(src.g, src.b)) - min(src.r, min(src.g, src.b));
  float tone = y / (0.34 + y);

  // Aerochrome infrared film response: obsidian-plum shadows -> crimson/rose midtones -> ivory-gold highs
  vec3 shadowObs = vec3(0.022, 0.010, 0.048);
  vec3 aeroCrimson = mix(vec3(0.96, 0.14, 0.34), vec3(0.32, 0.24, 0.86), cold);
  vec3 aeroRose = mix(vec3(1.18, 0.44, 0.56), vec3(0.56, 0.66, 1.12), cold);
  vec3 aeroGold = mix(vec3(1.24, 0.96, 0.62), vec3(0.84, 0.96, 1.24), cold);

  vec3 film = mix(shadowObs, aeroCrimson, smoothstep(0.04, 0.38, tone));
  film = mix(film, aeroRose, smoothstep(0.32, 0.68, tone + sat * 0.35));
  film = mix(film, aeroGold, smoothstep(0.64, 0.96, tone));
  vec3 base = mix(film, src * vec3(1.15, 0.68, 0.84), 0.18);

  // High-frequency Kirlian corona tendrils radiating softly off 3D architectural edges & koi silhouettes
  vec2 coronaFlow = curl(s.field * 0.72 + vec2(0.0, -uTime * 0.28));
  float discharge = fbm(s.field * 1.4 + coronaFlow * 1.35 + vec2(uTime * 0.18, -uTime * 0.24));
  float coronaEdge = smoothstep(0.10, 0.78, s.rim) * (0.45 + 0.95 * pow(max(discharge, 0.0), 1.7));
  float strand = discharge * 5.2 + dot(coronaFlow, vec2(0.42, -0.27));
  float sparks = thread(strand - uTime * 0.43, 0.09) + 0.56 * thread(strand * 2.17 + uTime * 0.76, 0.065);
  coronaEdge *= 1.0 + 0.18 * sparks;
  vec3 kirlianCyan = mix(vec3(0.28, 1.15, 1.28), vec3(0.45, 0.88, 1.38), cold);
  vec3 kirlianGold = mix(vec3(1.36, 0.78, 0.24), vec3(0.86, 0.62, 1.32), cold);
  vec3 coronaCol = mix(kirlianCyan, kirlianGold, 0.5 + 0.5 * sin(s.worldPos.y * 2.2 + uTime * 1.4 + s.vapor * 4.0));

  vec3 col = base + coronaCol * coronaEdge * (0.72 + 0.28 * s.solid);
  // The shared HDR halo supplies the broad red scatter. A smaller diffusion
  // kernel softens the transition nearest a bright mirror or a pin of fire.
  float inner = 0.0;
  for (int i = 0; i < 6; i++) {
    float tap = luma(scene(vUv + disk[i] * px * (0.0045 * uResolution.y)));
    inner += smoothstep(0.52, 1.55, tap);
  }
  float scatter = luma(halo);
  vec3 emulsion = mix(vec3(1.22, 0.27, 0.18), vec3(0.82, 0.38, 1.12), cold);
  col += emulsion * (0.38 * scatter / (0.45 + scatter) + 0.034 * inner);
  col += mix(aeroRose, kirlianCyan, 0.4) * smoothstep(0.16, 1.05, scatter) * 0.34;

  // Protect unlit sky inside the eclipse, including the shared bloom added
  // after this filter. Keep dark solid silhouettes eligible for edge light.
  float diskMask = (1.0 - s.solid) * (1.0 - smoothstep(0.009, 0.042, y));
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), 1.0 - smoothstep(0.18, 0.88, uWarmth));
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  return mix(col, src - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach), diskMask);
}

// 14 (13 · Solar Risograph): Japanese 3-plate soy-ink Risograph art-book print with living misregistration & halftone grain.
vec3 risograph(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float farMask = smoothstep(3.5, 28.0, s.viewDist);
  // Gentle breathing mechanical print-drum misregistration between the 3 translucent ink plates
  vec2 drift = curl(s.field * 0.24 + vec2(uTime * 0.045, -uTime * 0.032));
  vec2 offCoral = px * (vec2(4.2, -2.6) + drift * 2.6 + vec2(3.0 * farMask, -2.0 * periphery)) * strength;
  vec2 offGold = px * (vec2(-3.0, 3.2) - drift * 2.1) * strength;

  float yIndigo = luma(src);
  float yCoral = luma(scene(vUv + offCoral));
  float yGold = luma(scene(vUv + offGold));

  float toneI = pow(clamp(yIndigo / (0.32 + yIndigo), 0.0, 1.0), 1.15);
  float toneC = yCoral / (0.30 + yCoral);
  float toneG = yGold / (0.38 + yGold);

  // Crisp rotated Risograph dot halftone screen + uncoated cotton art-paper tooth
  vec2 screenPx = gl_FragCoord.xy * 0.54;
  mat2 rot30 = mat2(0.866, -0.5, 0.5, 0.866);
  vec2 dotCell = fract(rot30 * screenPx) - 0.5;
  float dotVal = 1.0 - smoothstep(0.14, 0.46, length(dotCell));
  float grain = vnoise(vUv * uResolution * 0.42 + s.field * 1.1) * 0.65 +
                vnoise(vUv * uResolution * 0.16) * 0.35;

  // Uncoated warm ivory / cold ice-cotton paper stock
  vec3 paper = mix(vec3(0.97, 0.89, 0.74), vec3(0.79, 0.87, 0.94), cold) * (0.90 + 0.18 * grain);
  // Three rich soy-ink overprint colors: deep velvet navy, fluorescent coral-pink, luminous harvest gold
  vec3 indigoInk = mix(vec3(0.025, 0.048, 0.215), vec3(0.018, 0.045, 0.175), cold);
  vec3 coralInk = mix(vec3(1.12, 0.19, 0.34), vec3(0.18, 0.64, 1.08), cold);
  vec3 goldInk = mix(vec3(1.18, 0.76, 0.12), vec3(0.46, 0.98, 0.88), cold);

  // Deep velvet indigo ink plate for architectural shadows & halftone gradients
  float indigoCov = clamp((1.0 - smoothstep(0.05, 0.58, toneI)) * (0.84 + 0.24 * dotVal) + s.rim * s.solid * 0.52, 0.0, 0.98);
  // Vivid fluorescent coral midtone & misregistered halo plate
  float coralBand = smoothstep(0.08, 0.46, toneC) * (1.0 - 0.35 * smoothstep(0.68, 0.98, toneC));
  float coralCov = clamp((coralBand * (0.76 + 0.30 * dotVal) + smoothstep(0.14, 0.68, s.rim) * 0.58) * (0.90 + 0.16 * grain), 0.0, 0.96);
  // Harvest gold / cryo-mint ink plate illuminating lanterns, mirrors & sunlit edges
  float goldCov = clamp(smoothstep(0.32, 0.88, toneG) * 0.92 + smoothstep(0.18, 0.95, luma(halo)) * 0.48, 0.0, 1.0);

  // Subtractive-feeling gallery overprint stack: paper -> gold -> fluorescent coral -> midnight indigo
  vec3 col = mix(paper, paper * mix(vec3(1.0), goldInk * 1.06, 0.78) + goldInk * 0.08, goldCov * 0.80);
  col = mix(col, col * mix(vec3(1.0), coralInk, 0.92) + coralInk * 0.22, coralCov * 0.84);
  col = mix(col, indigoInk * (0.76 + 0.32 * grain), indigoCov * 0.93);

  // Punchy fluorescent ink glow on lanterns, koi, candle & mirror highlights
  float bright = smoothstep(0.48, 1.45, max(yIndigo, yGold));
  col += mix(goldInk, coralInk, 0.36) * (bright * 0.62 + smoothstep(0.16, 0.95, luma(halo)) * 0.30);
  // Rich velvet midnight indigo eclipse void
  float eclipseMask = (1.0 - s.solid) * (1.0 - smoothstep(0.008, 0.038, yIndigo));
  return mix(col, indigoInk * 0.26, eclipseMask * 0.90);
}

// 15 (14 · Liquid Mercury Opal): Molten obsidian-quicksilver mirror world with rippling chrome reflections & petrol-opal rims.
vec3 liquidMercury(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  float farMask = smoothstep(4.0, 32.0, s.viewDist);

  // Smooth 3D surface normal reconstructed from worldPos derivatives (singularity-safe)
  vec3 nCross = cross(dFdx(s.worldPos), dFdy(s.worldPos));
  float nLenSq = dot(nCross, nCross);
  vec3 wn = nLenSq > 1e-10 ? nCross * inversesqrt(nLenSq) : vec3(0.0, 1.0, 0.0);
  vec3 viewDir = normalize(uCameraPos - s.worldPos + vec3(0.0, 1e-4, 0.0));

  // Domain-warped slow molten mercury ripple perturbation across architecture & mirror sea
  vec2 mFlow = curl(s.field * 0.34 + vec2(uTime * 0.055, -uTime * 0.042));
  vec2 mFine = curl(s.field * 1.15 - mFlow * 0.95 + vec2(-uTime * 0.07, uTime * 0.06));
  vec2 warpUv = vUv + px * (mFlow * 2.2 + mFine * 1.4) * (0.45 + 0.85 * isWater + 0.65 * farMask) * strength;
  vec3 warped = scene(warpUv);

  vec3 mercNorm = normalize(wn + vec3(mFlow.x + mFine.x * 0.45, 0.22 * mFine.y, mFlow.y - mFine.x * 0.35) * (0.32 * s.solid + 0.14));
  float ndv = clamp(abs(dot(mercNorm, viewDir)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 2.55);
  vec3 reflDir = reflect(-viewDir, mercNorm);

  // Deep obsidian-mercury environment dome: velvet dark shadows, bright specular chrome band, rich oil-slick petrol opal
  float horizonBand = exp(-pow(reflDir.y * 4.6, 2.0));
  float skyArc = 0.5 + 0.5 * sin(reflDir.x * 4.8 + reflDir.z * 3.4 + uTime * 0.20 + s.vapor * 2.9);
  vec3 chromeSilver = mix(vec3(0.74, 0.85, 0.98), vec3(0.96, 0.88, 0.78), uWarmth * 0.62);
  vec3 petrolOpal = nacre(ndv * 2.15 + skyArc * 0.82 + uTime * 0.08 + cold * 0.34) * vec3(1.12, 0.96, 1.18);

  // Deeper obsidian-to-quicksilver metallic S-curve (prevents glowing foliage blowouts while deepening obsidian pools!)
  float y = luma(warped);
  float highlightClamp = 1.0 - 0.52 * smoothstep(0.55, 1.45, y);
  float chromeCurve = pow(clamp(y / (0.38 + y), 0.0, 1.0), 1.65);
  float mercurySheen = (0.28 + 0.72 * horizonBand) * (0.24 + 0.76 * fresnel) * s.solid * highlightClamp;
  vec3 baseObsidian = mix(warped * vec3(0.32, 0.38, 0.48), chromeSilver * (0.09 + 1.04 * chromeCurve), 0.64 * s.solid + 0.18);

  // Chromatic specular dispersion along grazing chrome curves & silhouette beads
  vec2 rimDisp = px * vec2(-mFlow.y, mFlow.x) * (2.8 + 4.8 * fresnel) * strength;
  vec3 specSplit = vec3(
    scene(warpUv + rimDisp).r,
    warped.g,
    scene(warpUv - rimDisp).b
  );
  float glint = pow(max(0.0, horizonBand * skyArc), 2.6) * s.solid * (0.50 + 0.50 * isWater) * highlightClamp;
  float edgeBead = smoothstep(0.14, 0.76, s.rim) * (0.52 + 0.48 * fresnel) * (0.55 + 0.45 * highlightClamp);

  vec3 col = mix(baseObsidian, specSplit * (0.76 + 0.38 * chromeSilver), 0.30 + 0.32 * smoothstep(0.35, 1.25, y));
  col += mix(chromeSilver * 0.85, petrolOpal, 0.54 + 0.34 * fresnel) * (mercurySheen * 0.44 + glint * 0.60);
  col += mix(petrolOpal, chromeSilver * 1.18, 0.32) * edgeBead * 0.58;
  col += mix(petrolOpal, chromeSilver, 0.42) * smoothstep(0.20, 1.10, luma(halo)) * 0.28;
  return col;
}
`;

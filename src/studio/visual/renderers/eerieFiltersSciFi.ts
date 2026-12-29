/** Dream Walk modes 28–31: high-scale sci-fi optics, dimensional geometry, and sentient fluid refraction. */
export const EERIE_SCIFI_FILTERS_GLSL = /* glsl */ `
// Keep the eclipse disk interior strictly dark while leaving dark night skies open for vault optics.
vec3 scifiEclipse(vec3 col, vec3 src, Surface s, vec3 halo, vec3 ray) {
  col *= coronaCoverage(ray, s.solid);
  if (uBiomeMood != 0.0) return col;
  float disk = (1.0 - smoothstep(0.099, 0.102, length(ray - eclipseAxis))) * (1.0 - s.solid);
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool) + vec3(0.08, 0.01, -0.04);
  vec3 dark = min(src, vec3(0.008, 0.004, 0.010)) - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, dark, disk);
}

// Anti-aliased periodic trace using an explicit pixel footprint (avoids polar atan branch seams).
float arcTrace(float phase, float span, float width) {
  float d = abs(fract(phase + 0.5) - 0.5);
  return (1.0 - smoothstep(0.0, width + max(0.006, span), d)) * (1.0 - smoothstep(0.15, 0.46, span));
}

// 28 · Unfolded Dimension Sky-Vault. Concentric logarithmic celestial circuits projected onto sky & water.
vec3 sophonSkyCircuit(vec3 src, Surface s, vec3 halo) {
  const float TAU = 6.2831853;
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float nearArch = s.solid * (1.0 - water) * (1.0 - smoothstep(2.0, 12.5, s.viewDist));

  // Mirror the viewing ray across sea level with live wave perturbation so the water reflects the vault.
  vec3 wv = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec3 reflRay = vec3(ray.x, -ray.y, ray.z) + vec3(wv.x - 0.5, 0.0, wv.y - 0.5) * 0.06;
  vec3 skyRay = normalize(mix(ray, reflRay, water));
  vec3 tx = normalize(cross(vec3(0.0, 1.0, 0.0), eclipseAxis));
  vec3 ty = cross(eclipseAxis, tx);
  float facing = dot(skyRay, eclipseAxis);
  vec2 plane = vec2(dot(skyRay, tx), dot(skyRay, ty)) / (1.0 + max(-0.55, facing));

  float r = length(plane);
  float logR = log(max(r, 0.018));
  float ang = atan(plane.y, abs(plane.x) < 1e-5 ? 1e-5 : plane.x);
  float dPlane = length(fwidth(plane));
  float dAng = dPlane / max(r, 0.025);
  float dLogR = dPlane / max(r, 0.025);

  // Two counter-rotating unfolded orbital shells plus logarithmic bus traces.
  float a1 = ang + uTime * 0.032;
  float a2 = ang - uTime * 0.054;
  float ringPhase = logR * 2.55;
  float ringId = floor(ringPhase);
  float sec12 = floor(mod(a1, TAU) * (12.0 / TAU));
  float sec24 = floor(mod(a2, TAU) * (24.0 / TAU));
  float cellA = hash21(vec2(ringId + 19.0, sec12 + 3.1));
  float cellB = hash21(vec2(ringId * 1.7 - 4.0, sec24 + 11.4));

  float majorRing = arcTrace(ringPhase, dLogR * 2.55, 0.022) * (0.45 + 0.55 * step(0.24, cellA));
  float vernierRing = arcTrace(logR * 7.65 + 0.5, dLogR * 7.65, 0.016) * step(0.42, cellB);
  float spokePhase = a1 * (24.0 / TAU);
  float radialBus = arcTrace(spokePhase, dAng * (24.0 / TAU), 0.018) * step(0.36, cellA);
  float spiralPhase = a2 * (12.0 / TAU) + logR * 1.85;
  float spiralSpan = (12.0 / TAU) * dAng + 1.85 * dLogR;
  float spiralBus = arcTrace(spiralPhase, spiralSpan, 0.019) * step(0.34, cellB);

  // Crisp stepped circuit-trace ribs inside alternating orbital bands.
  float ca = cos(0.7854 + uTime * 0.032), sa = sin(0.7854 + uTime * 0.032);
  vec2 rotP = mat2(ca, -sa, sa, ca) * plane;
  float etch = arcTrace(rotP.x * 11.0 + ringId * 0.37, length(fwidth(rotP)) * 11.0, 0.015) * step(0.66, cellA);

  // Pulsing geometric junction nodes at orbital ring and radial bus intersections.
  float dr = abs(fract(ringPhase + 0.5) - 0.5);
  float da = abs(fract(spokePhase + 0.5) - 0.5);
  float nodeDist = dr + da * 0.55;
  float nodeMask = (1.0 - smoothstep(0.03, 0.095 + dLogR * 1.8, nodeDist)) * step(0.48, cellA);
  float pulse = 0.45 + 0.55 * sin(logR * 4.8 - uTime * 1.65 + sec12 * 0.72);
  float nodeGlow = nodeMask * (0.65 + 1.15 * pulse);

  // Horizon veil and inner corona clearance so traces frame the eclipse without cluttering near stone.
  float elev = smoothstep(0.008, 0.14, skyRay.y);
  float innerClear = smoothstep(0.058, 0.088, r);
  float vaultVis = (1.0 - s.solid) * elev + water * (0.58 + 0.32 * (1.0 - abs(ray.y))) * smoothstep(-0.02, 0.12, skyRay.y);
  vaultVis *= innerClear;

  vec3 gold = mix(vec3(1.52, 1.08, 0.48), vec3(0.86, 0.98, 1.22), cold);
  vec3 cyan = mix(vec3(0.24, 0.94, 1.24), vec3(0.14, 0.82, 1.44), cold);
  vec3 ivory = mix(vec3(1.62, 1.46, 1.18), vec3(1.24, 1.44, 1.62), cold);
  vec3 vaultTint = mix(vec3(0.028, 0.042, 0.082), vec3(0.016, 0.048, 0.105), cold);

  float shimmer = 0.78 + 0.22 * sin(ringPhase * 6.283 + uTime * 0.9 + cellB * 6.0);
  vec3 traces = gold * (majorRing * 1.05 + etch * 0.36) * shimmer
              + cyan * (radialBus * 0.78 + spiralBus * 0.84 + vernierRing * 0.44)
              + mix(cyan, ivory, pulse) * nodeGlow * 1.35;
  float haloField = (0.045 + 0.075 * sin(logR * 5.0 - uTime * 0.55) * 0.5) * smoothstep(0.14, 0.55, r);

  // Preserve crisp close-up stone & shrine readability with only subtle rim bounce from the sky-vault.
  vec3 graded = mix(src * mix(vec3(0.92, 0.95, 1.04), vec3(0.82, 0.94, 1.10), cold), src, nearArch * 0.82);
  vec3 col = graded + (vaultTint * 0.55 + mix(gold, cyan, 0.5) * haloField + traces) * vaultVis;
  float rimBounce = s.solid * (1.0 - water) * smoothstep(0.08, 0.78, s.rim);
  col += mix(gold, cyan, 0.45 + 0.35 * sin(s.worldPos.y * 0.8 - uTime * 0.7)) * rimBounce * (0.20 + 0.16 * (1.0 - nearArch));
  col += mix(gold, cyan, 0.5) * smoothstep(0.28, 1.6, luma(halo)) * 0.18 * (1.0 - nearArch * 0.7);
  return scifiEclipse(col, src, s, halo, ray);
}

// 29 · Desert Heat-Shimmer & Amber Dust Mirage. Rising mirage convection & sweeping luminous sand ribbons.
vec3 duneSpiceMirage(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float diskSafe = uBiomeMood == 0.0 ? smoothstep(0.106, 0.148, length(ray - eclipseAxis)) : 1.0;

  // Upward-drifting thermal convection columns refracting the horizon and mid-distance monoliths.
  vec2 conv = vec2(vUv.x * 16.0 + ray.x * 3.4, vUv.y * 8.5 - uTime * 1.18);
  vec2 heatFlow = curl(conv) * 0.66 + vec2(sin(conv.y * 3.2 + conv.x * 1.6), 0.72 + 0.28 * cos(conv.x * 3.1 - uTime * 2.0)) * 0.34;
  float horizonBand = 0.26 + 0.74 * exp(-abs(ray.y - 0.025) * 6.4);
  float distWeight = smoothstep(2.4, 17.5, s.viewDist) * (1.0 - 0.35 * water);
  vec2 heatOff = px * heatFlow * vec2(2.8, 4.8) * horizonBand * distWeight * diskSafe * strength;
  vec3 refr = vec3(
    scene(vUv + heatOff * 1.18).r,
    scene(vUv + heatOff * 0.84).g,
    scene(vUv + heatOff * 0.50).b
  );

  // Monumental sunlit-sandstone warm grade at 90% Warmth -> frozen silver-blue salt-mirage at 28% Warmth.
  float y = max(0.0, luma(refr));
  float tone = y / (0.33 + y);
  vec3 umber = mix(vec3(0.075, 0.032, 0.014), vec3(0.018, 0.044, 0.092), cold);
  vec3 sandstone = mix(vec3(1.16, 0.66, 0.28), vec3(0.56, 0.78, 1.04), cold);
  vec3 molten = mix(vec3(1.56, 1.10, 0.52), vec3(1.12, 1.32, 1.54), cold);
  vec3 hazeCol = mix(vec3(0.98, 0.52, 0.17), vec3(0.38, 0.70, 0.98), cold);

  vec3 graded = mix(umber, sandstone, smoothstep(0.04, 0.56, tone));
  graded = mix(graded, molten, smoothstep(0.46, 0.94, tone));
  vec3 col = mix(refr * mix(vec3(1.12, 0.88, 0.62), vec3(0.76, 0.92, 1.12), cold), graded * (0.24 + 1.05 * y), 0.56);

  // Sweeping translucent luminous amber-gold dust ribbons catching forward-scattered light.
  vec3 wp = mix(ray * 15.5, s.worldPos, s.solid);
  vec2 wind = vec2(wp.x * 0.15 - uTime * 0.36, wp.y * 0.36 - wp.z * 0.085 + sin(wp.x * 0.11 - uTime * 0.24) * 0.82);
  float cloud = fbm(wind + 0.56 * curl(wind * 0.72 + vec2(uTime * 0.16, -uTime * 0.06)));
  float strata = fbm(wind * vec2(1.9, 3.1) - vec2(uTime * 0.48, 0.0) + cloud * 1.4);
  float ribbonWave = 0.5 + 0.5 * sin(wind.y * 4.4 + cloud * 6.2 - uTime * 0.65);
  float ribbon = pow(smoothstep(0.34, 0.92, ribbonWave), 2.2) * smoothstep(0.28, 0.78, strata);
  float veilMask = (0.34 + 0.66 * horizonBand) * (0.25 + 0.75 * smoothstep(2.0, 22.0, s.viewDist));

  // Forward-scattered sun-glint + sparkling suspended dust/salt grains (anti-aliased via fwidth).
  float sunScatter = 0.42 + 0.88 * pow(max(0.0, dot(ray, eclipseAxis)), 3.0);
  vec2 gritCoord = wind * 9.5 + vec2(-uTime * 1.4, cloud * 3.0);
  float gritNoise = vnoise(gritCoord) * vnoise(gritCoord * 2.13 + 7.4);
  float glintFade = 1.0 - smoothstep(0.18, 0.62, length(fwidth(gritCoord)));
  float sparkle = smoothstep(0.56, 0.86, gritNoise) * glintFade * ribbon * (0.55 + 0.9 * sunScatter);

  // Horizon atmospheric heat veil + specular ribbon bloom + crisp backlit architectural rims.
  float mirageHaze = exp(-abs(ray.y - 0.015) * 9.5) * smoothstep(5.0, 34.0, s.viewDist) * (0.36 + 0.24 * cloud);
  col = mix(col, hazeCol * (0.42 + 0.65 * tone) + col * 0.45, mirageHaze * 0.68);
  col += mix(hazeCol, molten, 0.52) * ribbon * veilMask * (0.32 + 0.46 * sunScatter);
  col += molten * sparkle * 1.15;
  float rim = s.solid * smoothstep(0.06, 0.74, s.rim);
  col += molten * (rim * (0.24 + 0.34 * tone) + smoothstep(0.24, 1.5, luma(halo)) * 0.22);
  // Soft filmic shoulder rolloff so bright sunlit desert skies & ringed giants stay velvety bronze-amber.
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.84)) * 0.68);
  return scifiEclipse(col, src, s, halo, ray);
}

// 30 · Dual-Vector 2D Collapse Foil. Lush 3D foreground folding into crisp graphic 2D copperplate planes.
vec3 dimensionalFoilFold(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 centered = (vUv - 0.5) * vec2(1.36, 1.0);
  float rad = length(centered);

  // Sweeping diagonal fold crease dividing intact 3D foreground from flattened 2D planar space.
  float diag = dot(vUv - 0.5, vec2(0.76, -0.65));
  float waveFront = 0.06 * sin(vUv.y * 5.2 + uTime * 0.38) + 0.04 * cos(vUv.x * 4.1 - uTime * 0.26);
  float foldCoord = max(smoothstep(0.22, 0.54, rad + waveFront), smoothstep(5.5, 22.0, s.viewDist));
  float nearKeep = s.solid * (1.0 - smoothstep(1.8, 7.2, s.viewDist)) * (1.0 - smoothstep(0.18, 0.42, rad));
  float fold = clamp(foldCoord * (1.0 - 0.88 * nearKeep), 0.0, 1.0);

  // 3x3 Sobel luminance contour detector combined with 3D depth-break silhouette edges.
  vec2 e = vec2(1.25, 0.0);
  float tl = relief(vec2(-e.x,  e.x)), tm = relief(vec2(0.0,  e.x)), tr = relief(vec2( e.x,  e.x));
  float ml = relief(vec2(-e.x,  0.0)),                              mr = relief(vec2( e.x,  0.0));
  float bl = relief(vec2(-e.x, -e.x)), bm = relief(vec2(0.0, -e.x)), br = relief(vec2( e.x, -e.x));
  float gx = tl + 2.0 * ml + bl - (tr + 2.0 * mr + br);
  float gy = tl + 2.0 * tm + tr - (bl + 2.0 * bm + br);
  float sobel = length(vec2(gx, gy));
  float contour = clamp(smoothstep(0.14, 0.56, sobel) + smoothstep(0.10, 0.52, s.rim) * 0.88, 0.0, 1.0);

  // High-contrast stepped flat-space ink bands + engraved copperplate shadow hatching.
  float y = max(0.0, luma(src));
  float tone = y / (0.33 + y);
  float steps = 5.0;
  float banded = (floor(tone * steps) + smoothstep(0.36, 0.64, fract(tone * steps))) / steps;
  float hatchCoord = (vUv.x * 0.76 + vUv.y * 0.65) * uResolution.y * 0.24;
  float hatch = thread(hatchCoord * 0.5, 0.14) * (1.0 - smoothstep(0.16, 0.52, tone));
  float depthStrata = thread(s.viewDist * 0.26 - uTime * 0.055, 0.026) * s.solid;

  vec3 ink = mix(vec3(0.015, 0.020, 0.078), vec3(0.009, 0.024, 0.072), cold);
  vec3 indigo = mix(vec3(0.052, 0.115, 0.34), vec3(0.032, 0.145, 0.38), cold);
  vec3 copper = mix(vec3(0.94, 0.40, 0.16), vec3(0.22, 0.58, 0.88), cold);
  vec3 foil = mix(vec3(1.36, 1.16, 0.86), vec3(0.98, 1.22, 1.42), cold);

  vec3 flatCol = mix(ink, indigo, smoothstep(0.06, 0.36, banded));
  flatCol = mix(flatCol, copper, smoothstep(0.34, 0.68, banded));
  flatCol = mix(flatCol, foil, smoothstep(0.66, 0.94, banded));
  flatCol *= 1.0 - 0.34 * hatch;
  flatCol = mix(flatCol, mix(copper, foil, 0.5), depthStrata * 0.35);

  // Iridescent copperplate-indigo Sobel outlines and diagonal dimensional-fold light seams.
  vec3 irid = nacre(diag * 2.4 + tone * 0.8 + uTime * 0.11) * mix(vec3(1.24, 0.94, 0.72), vec3(0.68, 1.12, 1.38), cold);
  vec3 edgeCol = mix(ink * 0.7, irid * 1.45, smoothstep(0.18, 0.72, tone + 0.35 * s.rim));
  flatCol = mix(flatCol, edgeCol, contour * 0.88);

  // Primary luminous collapse front crease + delicate secondary diagonal sheet seams in 2D zone.
  float crease = exp(-abs(fold - 0.48) * 18.0) * (0.65 + 0.35 * sin(diag * 18.0 - uTime * 1.8));
  float sheetLines = thread((diag + waveFront * 0.45) * 4.5 - uTime * 0.04, 0.014) * smoothstep(0.35, 0.85, fold);
  vec3 seamLight = mix(foil, irid * 1.5, 0.55) * (crease * 0.92 + sheetLines * 0.58);

  // Rich slightly heightened 3D center seamlessly creased into flat graphic 2D outer space.
  vec3 core3D = src * mix(vec3(1.04, 0.99, 0.94), vec3(0.88, 0.98, 1.10), cold) + irid * contour * 0.14;
  vec3 col = mix(core3D, flatCol, smoothstep(0.14, 0.86, fold)) + seamLight;
  col += irid * smoothstep(0.30, 1.6, luma(halo)) * (0.16 + 0.18 * fold);
  return scifiEclipse(col, src, s, halo, ray);
}

// 31 · Sentient Liquid-Glass Ocean Refraction. Sinuous caustic webs, oil-on-mercury dispersion & biolum glow.
vec3 solarisLiquidPrism(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float diskSafe = uBiomeMood == 0.0 ? smoothstep(0.106, 0.148, length(ray - eclipseAxis)) : 1.0;

  // Sinuous world-anchored living fluid wave field with two interacting curl octaves.
  vec3 wp = mix(ray * 11.5, s.worldPos, s.solid);
  vec2 q = wp.xz * 0.34 + wp.y * vec2(0.24, -0.32);
  float t = uTime * 0.28;
  vec2 swellA = curl(q * 0.62 + vec2(t * 0.44, -t * 0.30));
  vec2 swellB = curl(q * 1.48 + swellA * 0.82 - vec2(t * 0.34, t * 0.46));
  vec2 wave = swellA * 0.68 + swellB * 0.44;

  // Liquid-glass refraction + pearlescent oil-on-mercury orthogonal chromatic dispersion.
  float refractAmt = (0.34 + 0.66 * water + 0.42 * smoothstep(4.0, 24.0, s.viewDist) + 0.36 * s.rim) * diskSafe * strength;
  vec2 uvBase = vUv + px * wave * 5.0 * refractAmt;
  vec2 disp = px * vec2(-wave.y, wave.x) * (3.2 + 4.8 * water + 3.4 * s.rim) * diskSafe * strength;
  vec3 refr = vec3(scene(uvBase + disp).r, scene(uvBase).g, scene(uvBase - disp).b);

  // Shimmering dual-frequency optical caustic webs filtered against far-field aliasing.
  vec2 cq1 = q * 2.05 + swellA * 1.15 + vec2(t * 0.48, -t * 0.34);
  float f1 = sin(cq1.x * 2.5 + sin(cq1.y * 2.1 + t)) + cos(cq1.y * 2.3 - sin(cq1.x * 1.9 - t * 0.78));
  vec2 cq2 = q * 4.15 + swellB * 0.88 - vec2(t * 0.38, t * 0.56);
  float f2 = sin(cq2.x * 2.0 - cos(cq2.y * 2.2 + t * 1.05)) + cos(cq2.y * 2.1 + sin(cq2.x * 2.0));
  float web1 = (1.0 / (1.0 + 26.0 * f1 * f1)) * (1.0 - smoothstep(0.18, 0.74, fwidth(f1)));
  float web2 = (1.0 / (1.0 + 40.0 * f2 * f2)) * (1.0 - smoothstep(0.22, 0.86, fwidth(f2)));
  float caustic = (web1 * 0.82 + web2 * 0.56) * (0.28 + 0.86 * water + 0.44 * s.solid * (1.0 - water));

  // Oil-on-mercury thin-film pearlescence + deep dark-glass mercury contrast.
  float y = max(0.0, luma(refr));
  float tone = y / (0.31 + y);
  float filmPhase = dot(wave, vec2(0.75, 0.55)) + tone * 0.65 + ray.y * 1.15 + uTime * 0.095;
  vec3 pearl = nacre(filmPhase) * mix(vec3(1.12, 1.16, 1.08), vec3(0.76, 1.10, 1.32), cold);
  vec3 mercury = mix(vec3(0.028, 0.072, 0.115), vec3(0.58, 0.76, 0.88), tone * tone) * (0.38 + 0.68 * pearl);

  float liquidMix = 0.28 + 0.44 * water + 0.20 * (1.0 - s.solid);
  vec3 col = mix(refr * 0.84 + mercury * 0.26, refr * 0.48 + mercury * 0.72, liquidMix);

  // Subtle living bioluminescent teal-amber aura tracing silhouettes, water crests & caustic cusps.
  vec3 bioTeal = mix(vec3(0.06, 0.96, 0.90), vec3(0.12, 0.84, 1.36), cold);
  vec3 bioAmber = mix(vec3(1.42, 0.74, 0.24), vec3(0.62, 0.96, 1.24), cold);
  float bioWave = 0.5 + 0.5 * sin(dot(wp.xz, vec2(0.32, -0.27)) + f1 * 0.7 + uTime * 0.85);
  vec3 bio = mix(bioTeal, bioAmber, bioWave * (1.0 - 0.55 * cold));
  float rim = smoothstep(0.05, 0.76, s.rim);

  col += mix(pearl, bio, 0.58) * caustic * (0.38 + 0.72 * tone + 0.42 * water);
  col += bio * (rim * (0.30 + 0.36 * tone) + water * smoothstep(0.45, 0.92, length(wave)) * 0.22);
  col += pearl * smoothstep(0.24, 1.55, luma(halo)) * 0.28;
  return scifiEclipse(col, src, s, halo, ray);
}

// 32 · Calligraphic Ink-Mist Wash (Arrival-mood): monochrome sumi-e & alpine vapor with warm gold rim contours.
vec3 arrivalInkWash(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 inkFlow = curl(vUv * 7.5 + vec2(uTime * 0.08, -uTime * 0.05));
  vec2 uvSmoke = vUv + px * inkFlow * (3.6 * smoothstep(2.0, 22.0, s.viewDist)) * strength;
  vec3 sm = scene(uvSmoke);
  float y = max(0.0, luma(sm));
  float tone = y / (0.30 + y);
  float edge = smoothstep(0.08, 0.75, s.rim);
  float mist = fbm(s.worldPos.xz * 0.14 + inkFlow * 0.9 - vec2(uTime * 0.06, 0.0));
  vec3 paper = mix(vec3(0.86, 0.83, 0.76), vec3(0.76, 0.86, 0.94), cold);
  vec3 soot = mix(vec3(0.032, 0.034, 0.044), vec3(0.018, 0.034, 0.062), cold);
  vec3 goldRim = mix(vec3(1.38, 0.94, 0.44), vec3(0.68, 0.94, 1.24), cold);
  vec3 mono = mix(soot, paper, smoothstep(0.06, 0.86, tone));
  vec3 col = mix(sm * 0.42 + mono * 0.68, mono, 0.56);
  // Subtle swirling calligraphy smoke contours hugging architecture
  float ringContour = exp(-abs(fract(tone * 4.5 + mist * 0.85) - 0.5) * 26.0) * (0.28 + 0.72 * edge);
  col = mix(col, soot * 0.6, ringContour * 0.42 * s.solid);
  col += goldRim * (edge * 0.36 + smoothstep(0.28, 1.6, luma(halo)) * 0.24);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.92)) * 0.48);
  return scifiEclipse(col, src, s, halo, ray);
}

// 33 · Relativistic Doppler Lens (Interstellar-mood): Schwarzschild peripheral bend + warm/blue Doppler shift.
vec3 gargantuaDopplerWarp(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 centered = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  float r = length(centered);
  vec2 dir = centered / max(0.001, r);
  // Gentle relativistic Einstein-ring deflection in peripheral sky & water
  float einstein = exp(-abs(r - 0.38) * 14.0) * 0.016 * strength;
  vec2 bendUv = vUv - (dir * einstein) / vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  vec2 tang = vec2(-dir.y, dir.x) * (0.0045 * smoothstep(0.14, 0.65, r) * strength);
  vec3 bent = vec3(scene(bendUv + tang).r, scene(bendUv).g, scene(bendUv - tang).b);
  // Asymmetric Doppler shift: warm gold-amber approaching side (left) -> sapphire blueshift receding (right)
  float dopp = clamp(centered.x * 1.35 + sin(uTime * 0.22) * 0.14, -1.0, 1.0);
  vec3 approachCol = mix(vec3(1.26, 0.86, 0.52), vec3(0.86, 0.96, 1.18), cold);
  vec3 recedeCol = mix(vec3(0.54, 0.82, 1.24), vec3(0.42, 0.72, 1.34), cold);
  vec3 shift = mix(approachCol, recedeCol, 0.5 + 0.5 * dopp);
  float photonRing = exp(-abs(r - 0.38) * 48.0) * (0.45 + 0.55 * smoothstep(0.05, 0.9, luma(bent + halo)));
  vec3 col = mix(src, bent * shift, 0.68) + mix(approachCol, vec3(1.4, 1.3, 1.15), 0.5) * photonRing * 0.58;
  col += shift * smoothstep(0.22, 1.5, luma(halo)) * 0.26;
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.88)) * 0.55);
  return scifiEclipse(col, src, s, halo, ray);
}

// 34 · Prismatic Shimmer Bloom (Annihilation-mood): living cellular soap-film refraction waves across space.
vec3 shimmerRefractionBloom(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 q = vUv * 6.0 + vec2(uTime * 0.14, -uTime * 0.11);
  vec2 w = curl(q + 0.65 * curl(q * 1.4 - uTime * 0.08));
  float distFade = smoothstep(2.6, 16.0, s.viewDist);
  vec2 shift = px * w * (4.6 * (0.35 + 0.65 * distFade)) * strength;
  vec3 refr = vec3(
    scene(vUv + shift * 1.35).r,
    scene(vUv + shift * 0.45).g,
    scene(vUv - shift * 1.15).b
  );
  float y = max(0.0, luma(refr));
  float cell = 0.5 + 0.5 * sin(dot(w, vec2(5.2, 4.4)) + s.viewDist * 0.24 - uTime * 0.55);
  vec3 irid = nacre(cell * 1.4 + y * 0.6 + uTime * 0.07);
  vec3 opal = mix(irid * vec3(1.18, 1.08, 1.24), vec3(0.74, 0.92, 1.18) * (0.7 + 0.4 * irid), cold);
  float rim = smoothstep(0.08, 0.78, s.rim);
  vec3 col = mix(refr, refr * (0.72 + 0.62 * opal) + opal * pow(cell, 3.0) * 0.24, 0.55 + 0.28 * distFade);
  col += opal * (rim * 0.46 + smoothstep(0.24, 1.5, luma(halo)) * 0.30);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.86)) * 0.58);
  return scifiEclipse(col, src, s, halo, ray);
}
`;

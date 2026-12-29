/** Dream Walk modes 35–37. Linear light, before feedback and the display transform. */
export const EERIE_CHIAROSCURO_FILTERS_GLSL = /* glsl */ `
// The procession's crescent is the intersection of two offset disks.
// Leave the illuminated sliver and any foreground silhouettes intact.
const vec3 vigilAxis = normalize(vec3(0.0, 0.245, -1.0));
vec3 reserveUmbra(vec3 col, vec3 src, vec3 halo, Surface s, vec3 ray) {
  float shade = 0.0;
  if (uBiomeMood == 0.0) {
    shade = 1.0 - smoothstep(0.104, 0.109, length(ray - eclipseAxis));
  } else if (uBiomeMood == 30.0) {
    float bite = length(ray - normalize(vec3(0.036, 0.264, -1.0)));
    shade = (1.0 - smoothstep(0.099, 0.104, bite))
          * (1.0 - smoothstep(0.114, 0.118, length(ray - vigilAxis)));
  }
  // Cancel the shared bloom after the strength mix, including at partial intensity.
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool);
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  vec3 spill = halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  vec3 black = min(src, vec3(0.004, 0.002, 0.006));
  vec3 reserve = src + (black - src - spill) / max(0.001, strength);
  return mix(col, reserve, shade * (1.0 - s.solid));
}

// 35 · Chiaroscuro Velvet Veil. Let the folds disappear before the hem does.
vec3 chiaroscuroVelvetVeil(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  float farVeil = smoothstep(4.0, 26.0, s.viewDist);
  float y = max(0.0, luma(src));
  float key = y / (0.20 + y);
  vec3 plum = mix(vec3(0.18, 0.21, 0.56), vec3(0.39, 0.16, 0.46), warm);
  vec3 flame = mix(vec3(0.66, 0.91, 1.21), vec3(1.36, 0.74, 0.27), warm);
  vec3 silk = mix(flame, vec3(1.08, 1.01, 0.94), smoothstep(0.32, 1.9, y));
  vec3 shade = (src * 0.17 + plum * y) * (1.0 - 0.48 * farVeil);
  shade += plum * (0.008 + 0.011 * farVeil);
  vec3 col = mix(shade, 0.47 * src + 0.80 * silk * y, smoothstep(0.14, 0.75, key));

  // A raking key from above and left picks out just the dark bank of a fold.
  vec2 slope = px * vec2(-1.35, 0.85);
  float lamp = luma(scene(vUv + slope));
  float cut = max(0.0, lamp - y) / (0.056 + lamp);
  float edge = smoothstep(0.05, 0.71, s.rim);
  float hem = s.solid * edge * (0.017 + cut * 0.45) * (1.0 - water);
  float crest = water * cut * smoothstep(0.034, 0.32, lamp);
  float gleam = luma(halo);
  float glow = gleam / (0.38 + gleam);
  col += flame * (hem + 0.15 * crest + 0.12 * glow);

  // Loose motes on a shallow dome. Let the brighter ones kindle in the lamp spill.
  vec3 dome = s.front - uCameraPos;
  vec2 dust = (dome.xy + dome.z * vec2(0.53, -0.34)) * 2.5;
  dust -= vec2(0.08, 0.32) * uTime;
  vec2 id = floor(dust);
  float seed = hash21(id);
  vec2 p = fract(dust) - 0.5 - 0.58 * (vec2(hash21(id + 6.7), hash21(id - 2.6)) - 0.5);
  p.x += 0.075 * sin(uTime * 0.87 + seed * 36.0);
  float mote = exp(-1100.0 * dot(p, p)) + 0.10 * exp(-108.0 * dot(p, p));
  float flicker = 0.55 + 0.45 * sin(uTime * 1.32 + seed * 81.0);
  col += flame * mote * smoothstep(0.76, 0.98, seed) * flicker
       * (0.18 + glow * 0.89 + key * 0.29) * smoothstep(5.5, 9.0, s.viewDist);
  return reserveUmbra(col, src, halo, s, ray);
}

// 36 · Sacred Golden-Ratio Filigree. Nested lancets in stereographic projection.
vec3 sacredGeometricLattice(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
  // Match the reflector's two swell components and attenuate them at grazing angles.
  vec3 wave = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec2 swell = vec2(wave.y - 0.5, dot(wave, vec3(1.0, 0.52, 0.24)) - 0.88);
  vec3 reflected = vec3(ray.x, -ray.y, ray.z);
  reflected.xy += swell * vec2(0.014, 0.042) * min(1.0, 18.0 / max(1.0, s.viewDist));
  vec3 sky = water > 0.0 ? normalize(reflected) : ray;
  vec3 axis = uBiomeMood == 30.0 ? vigilAxis : eclipseAxis;
  vec3 right = normalize(cross(axis, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, axis);
  float facing = dot(sky, axis);
  vec2 plane = vec2(dot(right, sky), dot(up, sky)) / max(0.25, 1.0 + facing);
  float r = max(0.002, length(plane));
  float theta = atan(plane.y, abs(plane.x) < 0.00001 ? 0.00001 : plane.x);

  // Each succeeding ring grows by phi. Two opposed sets of lobes touch
  // at the tips. Integer harmonics keep the angular seam continuous.
  const float phi = 1.618034;
  float ring = log(r / 0.071) / log(phi);
  float petals = cos(10.0 * theta + 0.18 * uTime);
  float lace = cos(20.0 * theta - 0.18 * uTime / phi);
  float arch = 0.5 + 0.47 * petals;
  float inner = thread(ring - arch, 0.010);
  float outer = thread(ring + arch, 0.010);
  float hair = thread(ring + 0.18 * lace, 0.005);
  float band = thread(ring, 0.008);
  float opal = 0.5 + 0.5 * cos(6.283185 * ring + 2.0 * petals);
  vec3 gold = mix(vec3(0.27, 0.94, 1.36), vec3(1.54, 0.86, 0.25), warm);
  vec3 glass = mix(vec3(0.14, 0.42, 0.91), vec3(0.52, 0.18, 0.84), warm);
  vec3 pearl = nacre(0.27 * ring + 0.29 * lace + uTime * 0.034);
  pearl *= mix(vec3(0.62, 1.22, 1.46), vec3(1.32, 1.07, 0.96), warm);
  vec3 foil = gold * (0.48 * inner + 0.24 * band) + pearl * (0.38 * outer + 0.19 * hair);
  foil += glass * (0.032 + 0.082 * opal + 0.22 * hair);
  float vault = (1.0 - s.solid + water * 0.62) * smoothstep(6.0, 9.0, s.viewDist);
  vault *= smoothstep(0.008, 0.12, sky.y) * smoothstep(0.058, 0.090, r);
  vault *= smoothstep(-0.74, -0.20, facing);
  vec3 col = mix(src, src * vec3(0.52, 0.53, 0.78) + foil, vault);
  return reserveUmbra(col, src, halo, s, ray);
}

// 37 · Zeiss Anamorphic Cyan-Gold Flare. Roll off the very hottest emitters
// before integrating the horizontal spread, so flames retain a narrow core.
float lensHighlight(float offset) {
  vec2 uv = vUv + vec2(offset, 0.0);
  float y = luma(scene(uv));
  float light = max(0.0, y - 0.69);
  float aperture = 1.0 - smoothstep(0.489, 0.5, abs(uv.x - 0.5));
  return aperture * light / (0.72 + light);
}

// A much longer line at the last bead of light on the limb. Project the
// source itself so an intervening pillar extinguishes the streak.
float limbStreak(vec3 axis, float radius) {
  vec3 right = normalize(cross(axis, vec3(0.0, 1.0, 0.0)));
  vec3 down = cross(axis, right);
  vec3 bead = (axis + (0.8 * down - 0.6 * right) * radius) * mat3(uCameraWorld);
  vec2 fov = vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec2 uv = 0.5 + 0.5 * bead.xy / (max(0.001, -bead.z) * fov);
  float gate = smoothstep(0.08, 0.22, -bead.z);
  gate *= 1.0 - smoothstep(0.46, 0.50, max(abs(uv.x - 0.5), abs(uv.y - 0.5)));
  float lamp = smoothstep(0.45, 1.85, luma(scene(uv)));
  vec2 d = abs(uv - vUv) * uResolution;
  return gate * lamp * exp(-d.x * 0.009) * (exp(-d.y * 0.84) + 0.15 * exp(-d.y * 0.16));
}

vec3 anamorphicEclipseFlare(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  vec2 p = (vUv - 0.5) * vec2(uResolution.x * px.y, 1.0);
  vec2 shift = px * p * dot(p, p) * 0.68;
  vec3 lens = vec3(scene(vUv + shift).r, src.g, scene(vUv - shift).b);

  // Local contrast limited by exposure, with no negative silhouette fringe.
  vec2 dx = vec2(px.x, 0.0), dy = vec2(0.0, px.y);
  vec3 low = 0.25 * (scene(vUv + dx) + scene(vUv - dx) + scene(vUv + dy) + scene(vUv - dy));
  float y = luma(src), average = luma(low);
  float detail = (y - average) / (0.035 + y + average);
  vec3 col = lens * (0.92 + 0.14 * smoothstep(0.03, 0.52, y) + 0.42 * detail);
  vec3 champagne = vec3(1.26, 0.86, 0.44);
  vec3 cyan = vec3(0.16, 0.69, 1.32);
  vec3 coating = mix(vec3(0.56, 0.86, 1.15), champagne, warm);
  vec2 flare = vec2(0.0);
  for (int i = 1; i <= 20; ++i) {
    float t = float(i) * 0.05;
    float x = px.x * (float(i) * 2.0 - 0.5);
    float light = lensHighlight(x) + lensHighlight(-x);
    flare += light * vec2(exp(-6.8 * t), t * (1.0 - t));
  }
  col += mix(champagne, coating, 0.60) * flare.x * 0.089 + cyan * flare.y * 0.088;
  if (uBiomeMood == 0.0 || uBiomeMood == 30.0) {
    float line = uBiomeMood == 0.0 ? limbStreak(eclipseAxis, 0.108) : limbStreak(vigilAxis, 0.115);
    col += mix(cyan, champagne, 0.24 * warm) * line * 0.74;
  }
  float glow = max(0.0, luma(halo) - 0.23 * y);
  col += coating * 0.14 * glow / (0.45 + glow);
  return reserveUmbra(col, src, halo, s, ray);
}
`;

/** Dream Walk modes 24–27. Uses the shared surface, eclipse and sky helpers. */
export const EERIE_SURREAL_FILTERS_GLSL = /* glsl */ `
// 24 (23 · Ottoman Ebru). Pull a comb through floating colours, then turn
// individual whorls with a stylus. Trace the displacements in reverse.
vec3 ebruMarbling(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float nearStone = s.solid * (1.0 - smoothstep(1.0, 5.0, s.viewDist));
  float t = uTime * 0.13;
  vec3 p = mix(ray * 10.5, s.worldPos, s.solid);
  vec2 q = (p.xy + p.z * vec2(0.39, -0.74)) * 0.37;
  q += 0.35 * curl(q * 0.64 + vec2(0.14, -0.09) * t);
  q += 0.16 * sin(q.yx * 1.84 + vec2(t, -0.68 * t));

  // Give each turn its own centre and handedness. The angle and its slope
  // both reach zero before the stylus touches a neighbouring pool.
  vec2 pool = q * 0.58;
  vec2 cell = floor(pool);
  float seed = hash21(cell + 7.8);
  vec2 tip = fract(pool) - 0.5 - 0.16 * (vec2(seed, hash21(cell)) - 0.5);
  float turn = 1.0 - smoothstep(0.0, 0.17, dot(tip, tip));
  float angle = (seed < 0.5 ? -1.0 : 1.0) * (3.3 + 0.85 * sin(t + 12.0 * seed)) * turn;
  float ca = cos(angle), sa = sin(angle);
  q += (mat2(ca, sa, -sa, ca) * tip - tip) / 0.58;

  // Return the comb slightly off register to draw long, tapered feathers.
  float pull = 1.0 - 0.34 * nearStone;
  q.x += 0.29 * pull * sin(3.35 * q.y + 0.55 * sin(q.y * 1.8 + t));
  float tooth = 5.6 * q.x + 0.37 * sin(2.4 * q.x - t);
  q.y += pull * (0.46 * sin(tooth) + 0.11 * sin(2.0 * tooth + 0.48 * t));
  float bath = vnoise(q * 1.24 + 0.11 * t);
  float phase = 0.88 * q.y + 0.26 * q.x + 0.89 * bath + 0.09 * sin(q.x * 4.1 + t);

  // Measure the pixel before wrapping. The comb compresses a complete
  // sequence into hairlines at the tips, where the colours optically mix.
  float span = fwidth(phase);
  float aa = clamp(0.56 * span, 0.005, 0.14);
  float band = fract(phase);
  vec3 cobalt = mix(vec3(0.013, 0.067, 0.34), vec3(0.017, 0.041, 0.19), cold);
  vec3 peacock = mix(vec3(0.012, 0.53, 0.50), vec3(0.042, 0.39, 0.54), cold);
  vec3 ochre = mix(vec3(1.20, 0.49, 0.036), vec3(0.56, 0.74, 0.96), cold);
  vec3 madder = mix(vec3(0.66, 0.024, 0.055), vec3(0.24, 0.18, 0.43), cold);
  vec3 rag = mix(vec3(1.27, 1.05, 0.72), vec3(0.97, 1.12, 1.26), cold);
  float seam = 0.54 + 0.11 * (bath - 0.5);
  vec3 dye = mix(cobalt, peacock, smoothstep(0.17 - aa, 0.17 + aa, band));
  dye = mix(dye, rag, smoothstep(seam - aa, seam + aa, band));
  dye = mix(dye, ochre, smoothstep(seam + 0.061 - aa, seam + 0.061 + aa, band));
  dye = mix(dye, madder, smoothstep(0.71 - aa, 0.71 + aa, band));
  dye = mix(dye, cobalt, smoothstep(0.85 - aa, 0.85 + aa, band));
  float tracer = thread(phase - 0.09, 0.022) + thread(phase - 0.81, 0.012);
  dye = mix(dye, rag, 0.84 * tracer);
  dye *= 1.0 - 0.62 * thread(phase - seam + 0.036, 0.018);
  vec3 wash = mix(cobalt, peacock, bath) * 0.68 + 0.12 * (ochre + madder) + 0.08 * rag;
  dye = mix(dye, wash, smoothstep(0.10, 0.50, span));

  // Crossed cotton fibres sit on the sheet above the moving ink.
  vec2 paper = vUv * uResolution;
  float pulp = vnoise(paper * 0.32);
  float fibre = vnoise(vec2(paper.x * 0.12, paper.y * 0.78 + pulp));
  float nap = vnoise(vec2(paper.y - paper.x, paper.x + paper.y) * vec2(0.11, 0.51));
  float y = max(0.0, luma(src));
  float light = y / (0.31 + y);
  float rim = s.solid * smoothstep(0.05, 0.73, s.rim);
  vec3 relief = mix(cobalt * 0.16, rag, light * light) + 0.28 * src;
  vec3 col = mix(dye * (0.055 + 1.56 * light), relief, s.solid * (0.48 + 0.31 * nearStone));
  // The steamed mirror is translucent and leaves the sky depth behind it.
  // Keep the cool highlights in the glass and on the swimming fish.
  float frost = smoothstep(0.32, 0.74, src.b) * smoothstep(-0.04, 0.19, src.b - src.r);
  col = mix(col, src * 0.84 + rag * 0.12, 0.79 * frost);
  col *= 0.79 + 0.13 * pulp + 0.17 * fibre + 0.12 * nap;
  col += rag * (rim * (0.052 + 0.25 * light) + 0.73 * smoothstep(0.68, 2.4, y));
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

// 25 (24 · Crystalline Borealis). Look along the folds of a luminous veil
// through cleaved quartz. Its reflection follows the moving water below.
vec3 crystallineBorealis(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.018, 0.064, abs(s.worldPos.y)));
  float rim = smoothstep(0.06, 0.78, s.rim);
  float depth = smoothstep(2.0, 13.0, s.viewDist);
  float middle = depth * (1.0 - smoothstep(13.0, 38.0, s.viewDist));
  float clearGlass = smoothstep(0.09, 0.34, length((vUv - 0.5) * vec2(1.52, 1.0)));
  float cut = clearGlass * min(1.0, rim + 0.87 * water + 0.48 * middle * s.solid);
  cut *= 1.0 - smoothstep(26.0, 40.0, s.viewDist);
  float t = 0.22 * uTime;

  // Skew a pair of opposed triangular cuts into long diamonds. Use the
  // footprint on the unbroken plane to retire small facets at grazing angles.
  vec2 plane = s.field * vec2(1.74, 0.94);
  plane += 0.37 * curl(plane * 0.33);
  vec2 lattice = vec2(plane.x + plane.y, plane.x - plane.y);
  cut *= 1.0 - smoothstep(0.14, 0.65, length(fwidth(lattice)));
  vec2 id = floor(lattice);
  vec2 local = fract(lattice) - 0.5;
  float seed = hash21(id);
  vec2 face = vec2(sign(local.x + local.y), sign(local.x - local.y));
  vec2 normal = face * vec2(0.54, 0.36) + vec2(seed, hash21(id + 9.0)) - 0.5;
  vec2 crystalOffset = px * normal * (2.5 + 6.0 * seed) * cut * strength;
  vec3 refracted = scene(vUv + crystalOffset);
  refracted.r = scene(vUv + crystalOffset * 0.68).r;
  refracted.b = scene(vUv + crystalOffset * 1.36).b;
  vec3 glass = mix(src, refracted, 0.62 * cut);
  float y = max(0.0, luma(glass));
  float light = y / (0.32 + y);
  float flash = dot(normal, ray.xy) * 3.6 + seed * 12.0 + t * 1.6;
  float bevel = 1.0 - smoothstep(0.0, 0.085, 0.5 - max(abs(local.x), abs(local.y)));
  float glint = smoothstep(0.86, 1.0, cos(flash)) * cut * (0.23 + 0.77 * bevel);

  // Project the sky onto a vertical cylinder. Columns stay upright when
  // the camera pitches and double back in the reflected half of the sky.
  vec2 horizon = ray.xz * inversesqrt(max(0.04, dot(ray.xz, ray.xz)));
  vec2 wind = horizon * 3.8 + uCameraPos.xz * 0.058;
  wind = mix(wind, s.worldPos.xz * 0.18, 0.64 * s.solid * (1.0 - water));
  float ripple = vnoise(s.worldPos.xz * vec2(1.2, 8.6) + t) - 0.5;
  float altitude = mix(ray.y, -ray.y + 0.064 * ripple, water);
  wind += vec2(0.21, -0.14) * t + altitude * vec2(0.39, -0.16);
  float wave = dot(wind, vec2(2.1, -1.76)) + 2.8 * fbm(wind + 0.4 * sin(wind.yx + t));
  float fold = sin(wave + 0.85 * sin(1.6 * wave - t));
  float hem = 0.18 + 0.096 * fold + 0.055 * sin(wave * 2.3 + t);
  float h = altitude - hem;
  float silk = vnoise(wind * 13.5 + fold + t);
  float flute = vnoise(wind * 37.0 + t * 1.8);
  float shafts = 0.28 + 0.86 * silk * silk + 0.32 * flute;
  float drape = smoothstep(-0.04, 0.018, h) * exp(-max(h, 0.0) * 6.8);
  float trail = exp(-abs(h) * 46.0) + 0.37 * exp(-abs(h - 0.046) * 74.0);
  float veil = (1.0 - s.solid) + water * 0.60 + (s.solid - water) * depth * 0.26;
  veil *= 1.0 - 0.88 * (1.0 - clearGlass) * smoothstep(0.36, 0.77, glass.b);
  vec3 jade = mix(vec3(0.026, 1.15, 0.48), vec3(0.032, 0.39, 1.30), cold);
  vec3 aqua = mix(vec3(0.075, 0.86, 1.30), vec3(0.19, 1.09, 1.44), cold);
  vec3 violet = mix(vec3(0.52, 0.13, 1.12), vec3(0.33, 0.56, 1.09), cold);
  vec3 rose = mix(vec3(1.29, 0.36, 0.66), vec3(0.89, 1.06, 1.36), cold);
  vec3 pearl = mix(vec3(1.46, 0.94, 0.37), vec3(0.82, 1.18, 1.46), cold);
  vec3 aurora = mix(jade, aqua, smoothstep(-0.72, 0.85, fold));
  aurora = mix(aurora, violet, smoothstep(0.045, 0.20, h));
  aurora = mix(aurora, rose, smoothstep(0.17, 0.35, h));
  vec3 col = glass * mix(vec3(0.49, 0.64, 0.89), vec3(0.21, 0.52, 0.94), cold);
  col = mix(col, y * vec3(0.034, 0.081, 0.33), 0.80 * veil);
  col += aurora * veil * shafts * (drape * 0.95 + trail * 0.44);
  col += mix(aqua, pearl, seed) * glint * (0.21 + 1.55 * light);
  col += pearl * (0.28 * rim * light + 0.22 * smoothstep(0.28, 1.65, luma(halo)));

  // 22° minimum deviation through hexagonal ice. Chord distance keeps the
  // ring circular on the celestial sphere, with brighter horizontal dogs.
  float radius = length(ray - eclipseAxis);
  float arc = radius - 0.381618;
  float dogs = exp(-33.0 * abs(ray.y - eclipseAxis.y));
  float ring = exp(-abs(arc) * 87.0) + 0.25 * exp(-abs(arc) * 24.0);
  vec3 spectrum = mix(rose, aqua, smoothstep(-0.008, 0.011, arc));
  if (uBiomeMood == 0.0) col += spectrum * ring * (0.17 + 0.81 * dogs) * (1.0 - s.solid);

  // Trace the two horizontal parhelia back to HDR lanterns. Project the
  // deflected rays through the camera, rejecting sources outside the frame.
  vec2 fov = vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec3 view = normalize(vec3((2.0 * vUv - 1.0) * fov, -1.0));
  vec3 tangent = normalize(vec3(-view.z, 0.0, view.x));
  float scatter = 0.0;
  for (int i = 0; i < 2; ++i) {
    vec3 beam = 0.927184 * view + (i == 0 ? 0.374607 : -0.374607) * tangent;
    vec2 uv = 0.5 + 0.5 * beam.xy / (fov * max(0.001, -beam.z));
    float edge = max(abs(uv.x - 0.5), abs(uv.y - 0.5));
    vec2 blur = px * vec2(1.8, 3.5);
    float lamp = luma(0.5 * scene(uv) + 0.25 * (scene(uv + blur) + scene(uv - blur)));
    scatter += smoothstep(1.12, 3.6, lamp) * (1.0 - smoothstep(0.46, 0.5, edge));
  }
  col += mix(pearl, aqua, light) * scatter * (0.12 + 0.13 * cut);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

// 26 (25 · Redon Nocturnal Pastel Velour). Rub the broad side of the
// stick along the light, then catch the raised nap with its broken tip.
vec3 redonPastelVelour(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.02, 0.07, abs(s.worldPos.y)));
  vec3 p = mix(ray * 9.0, s.front, s.solid);
  vec2 ground = p.xy + p.z * vec2(0.42, -0.63);
  float cloud = fbm(ground * 0.83 + curl(ground * 0.41) * 0.54);

  // Two overlapping passes of dry pigment. The paper stays still as the
  // picture moves across it. Loose grains lodge between the longer fibres.
  vec2 paper = vUv * uResolution;
  float tooth = hash21(floor(paper)) - 0.5;
  float flock = vnoise(paper * vec2(0.37, 0.64)) - 0.5;
  vec2 rub = mat2(0.8, -0.6, 0.6, 0.8) * paper;
  rub.y += 15.0 * sin(rub.x * 0.013 + rub.y * 0.009) + 6.0 * vnoise(rub * 0.023);
  float stroke = vnoise(rub * vec2(0.034, 0.31)) - 0.5;
  float scuff = vnoise((rub + vec2(0.0, 0.48 * rub.x)) * vec2(0.064, 0.18)) - 0.5;
  float powder = 0.48 * tooth + 0.41 * flock + 0.29 * stroke + 0.25 * scuff;

  // A soft stump follows the light contours. Flatten its drag on the sea.
  vec2 dx = vec2(3.0, 0.0);
  vec2 grad = vec2(relief(dx) - relief(-dx), relief(dx.yx) - relief(-dx.yx));
  vec2 tangent = vec2(-grad.y, grad.x) + 0.065 * vec2(1.0, 0.62 + stroke);
  tangent *= inversesqrt(0.0004 + dot(tangent, tangent));
  vec2 drag = mix(tangent, vec2(1.28, 0.0), water) * px * (3.4 + 2.4 * scuff);
  vec3 dust = 0.32 * (scene(vUv + drag) + scene(vUv - drag))
            + 0.18 * (scene(vUv + 2.3 * drag) + scene(vUv - 2.3 * drag));
  vec3 rubbed = mix(src, dust, 0.38 + 0.21 * stroke);
  float y = max(0.0, luma(rubbed));
  float light = y / (0.30 + y);
  float spill = max(0.0, luma(halo) - 0.43 * y);
  float haze = spill / (0.43 + spill);
  float pressure = smoothstep(0.055, 0.91, light + 0.13 * powder + 0.14 * (cloud - 0.5));

  vec3 blue = mix(vec3(0.045, 0.32, 0.83), vec3(0.055, 0.105, 0.41), cold);
  vec3 lilac = mix(vec3(0.51, 0.24, 0.79), vec3(0.39, 0.42, 0.86), cold);
  vec3 rose = mix(vec3(0.89, 0.19, 0.32), vec3(0.55, 0.48, 0.78), cold);
  vec3 peach = mix(vec3(1.34, 0.53, 0.25), vec3(0.62, 0.79, 1.12), cold);
  vec3 chalk = mix(vec3(1.52, 1.27, 0.63), vec3(1.13, 1.23, 1.47), cold);
  float heat = (rubbed.r - rubbed.b) / (0.18 + y);
  float stain = cloud + 0.095 * heat + 0.12 * scuff;
  vec3 pigment = mix(blue, lilac, smoothstep(0.27, 0.55, stain));
  pigment = mix(pigment, rose, smoothstep(0.50, 0.77, stain));
  pigment = mix(pigment, peach, smoothstep(0.39, 0.86, light + 0.24 * heat + 0.14 * stroke));
  pigment = mix(pigment, chalk, smoothstep(0.61, 0.89, light));

  vec3 col = vec3(0.0042, 0.0032, 0.0068) * (1.0 + powder);
  col += pigment * pressure * (0.20 + 0.96 * light) * (1.0 + powder);
  col += mix(lilac, peach, cloud) * (0.23 * haze + 0.08 * water * light);
  col += rubbed * (0.10 + 0.13 * light);
  float rim = smoothstep(0.055, 0.78, s.rim);
  col += mix(lilac, chalk, light) * rim * (0.1 + 0.28 * light) * (1.0 + 1.2 * powder);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

// 27 (26 · Grand-Feu Cloisonné). Bend the wires before filling the wells.
// The fused glass pools against the metal and bulges toward the light.
vec3 cloisonneEnamel(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec3 p = mix(ray * 12.0, s.worldPos, s.solid);
  vec2 q = (p.xy + p.z * vec2(-0.56, 0.77)) * vec2(0.72, 1.12);
  q += 0.65 * sin(q.yx * 0.92 + vec2(0.8, 2.3));
  q += 0.21 * sin(q.yx * 2.12 + 0.58 * sin(q * 1.6));
  vec2 dx = dFdx(q), dy = dFdy(q);
  float span = length(fwidth(q));
  float resolved = 1.0 - smoothstep(0.065, 0.24, span);

  // Two closest pins on a staggered bed. Carry their separation through
  // the fold so the wire footprint never collapses at the bisector.
  vec2 base = floor(q);
  vec2 first = vec2(0.0), second = vec2(0.0);
  float d1 = 9.0, d2 = 9.0, seed = 0.0;
  for (int j = -1; j <= 1; ++j) {
    for (int i = -1; i <= 1; ++i) {
      vec2 id = base + vec2(i, j);
      vec2 pin = id + 0.5 + 0.41 * (vec2(hash21(id), hash21(id + 5.7)) - 0.5);
      pin.x += 0.23 * (2.0 * mod(id.y, 2.0) - 1.0);
      vec2 offset = q - pin;
      float d = dot(offset, offset);
      if (d < d1) {
        second = first; d2 = d1;
        first = offset; d1 = d; seed = hash21(id + 17.1);
      } else if (d < d2) {
        second = offset; d2 = d;
      }
    }
  }
  vec2 normal = first - second;
  float edge = 0.5 * (d2 - d1) / max(length(normal), 0.001);
  float pixels = 0.5 * (d2 - d1) / max(0.0001, length(vec2(dot(normal, dx), dot(normal, dy))));
  float wire = 1.0 - smoothstep(0.12, 1.15, pixels);
  float rim = smoothstep(0.32, 0.92, s.rim);
  float y = max(0.0, luma(src));
  float light = y / (0.30 + y);

  vec3 lapis = mix(vec3(0.012, 0.042, 0.47), vec3(0.012, 0.064, 0.39), cold);
  vec3 peacock = mix(vec3(0.009, 0.58, 0.64), vec3(0.027, 0.38, 0.64), cold);
  vec3 jade = mix(vec3(0.01, 0.46, 0.21), vec3(0.053, 0.57, 0.55), cold);
  vec3 ruby = mix(vec3(0.62, 0.008, 0.09), vec3(0.13, 0.16, 0.53), cold);
  vec3 amber = mix(vec3(1.16, 0.19, 0.014), vec3(0.38, 0.69, 0.94), cold);
  vec3 gold = mix(vec3(1.38, 0.66, 0.092), vec3(0.80, 1.04, 1.27), cold);
  vec3 jewel = mix(lapis, peacock, smoothstep(0.14, 0.35, seed));
  jewel = mix(jewel, jade, smoothstep(0.42, 0.55, seed));
  jewel = mix(jewel, lapis, smoothstep(0.56, 0.68, seed));
  jewel = mix(jewel, ruby, smoothstep(0.67, 0.81, seed));
  jewel = mix(jewel, amber, smoothstep(0.83, 0.99, seed));

  // A dark meniscus, a bank of transmitted colour and a narrow reflection
  // of the kiln mouth on the opposite shoulder of the curved glaze.
  vec2 lamp = vec2(-0.46, 0.89);
  float tilt = dot(first, lamp);
  float bank = smoothstep(-0.04, 0.18, edge) * (0.86 - 0.85 * tilt);
  float arc = tilt - 0.31 + 0.72 * d1 + 0.075 * ray.y;
  float width = 0.018 + 0.42 * span;
  float glaze = exp(-abs(arc) / width) * (0.018 / width);
  glaze *= smoothstep(0.0, 0.14, edge) * (1.0 - smoothstep(0.05, 0.24, d1));
  vec3 glass = jewel * (0.22 + bank) + 0.16 * jewel * jewel;
  float mirror = smoothstep(0.24, 0.68, src.b) * smoothstep(0.0, 0.20, src.b - src.r);
  float inlay = resolved * (1.0 - 0.86 * mirror);
  vec3 col = mix(mix(lapis, peacock, light), glass, inlay) * (0.042 + light * light * 1.45);
  col += src * (0.20 + 0.39 * mirror + 0.21 * light);
  col += vec3(0.73, 0.86, 1.0) * glaze * inlay * (0.052 + 0.57 * light) * (0.54 + seed);
  float glint = sin(dot(ray, vec3(12.0, -7.0, 5.0)) + 0.18 * uTime);
  float flash = smoothstep(0.77, 1.0, glint);
  float metal = max(wire * inlay, rim);
  vec3 reflection = gold * (0.25 + 0.91 * light + 0.18 * glint);
  reflection += mix(gold, vec3(1.0), 0.48) * flash * (0.48 + light);
  col = mix(col, reflection, metal);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}
`;

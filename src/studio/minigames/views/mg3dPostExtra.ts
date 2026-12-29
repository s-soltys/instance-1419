/** Additional optical grades, evaluated in the same pass for either alchemy slot. */
export const MG3D_POST_EXTRA_GLSL = /* glsl */ `
vec2 lensSobel(vec2 uv, vec2 px) {
  float tl = luma(tap(uv + px * vec2(-1, 1))), tr = luma(tap(uv + px));
  float bl = luma(tap(uv - px)), br = luma(tap(uv + px * vec2(1, -1)));
  float dx = luma(tap(uv + vec2(px.x, 0))) - luma(tap(uv - vec2(px.x, 0)));
  float dy = luma(tap(uv + vec2(0, px.y))) - luma(tap(uv - vec2(0, px.y)));
  return vec2(tr + br - tl - bl, tl + tr - bl - br) + 2.0 * vec2(dx, dy);
}

// Defocused discs and bright pinpoints share a drift, but flicker independently.
// The widest halo dies away inside its cell even at maximum lateral sway.
float lensMotes(vec2 p, float speed) {
  p.y -= speed * uTime;
  vec2 id = floor(p);
  float seed = hash21(id + 1.71);
  float phase = 37.0 * seed + uTime * (0.54 + 0.53 * seed);
  vec2 offset = (vec2(hash21(id), hash21(id + 8.6)) - 0.5) * 0.48;
  offset.x += 0.065 * sin(phase);
  float d = length(fract(p) - 0.5 - offset);
  float focus = seed * seed;
  float r = mix(0.095, 0.014, focus);
  float disc = 1.0 - smoothstep(r * 0.48, r * 1.45, d);
  float halo = 1.0 - smoothstep(0.0, 0.19, d);
  float light = 0.5 + 0.5 * sin(2.2 * phase + id.x);
  return (disc * (0.10 + 0.83 * focus) + halo * halo * 0.22) * (0.15 + light * light);
}

mat2 lensTurn(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

// Poincaré {6,4} tiling. Fold to a 30-degree wedge, then invert in a
// unit-radius circle orthogonal to the disk. Each mirror fixes its own boundary.
vec2 diskTile(vec2 p) {
  const vec2 normal = vec2(-0.5, 0.8660254);
  const vec2 pole = vec2(1.41421356, 0.0);
  for (int i = 0; i < 6; i++) {
    p = abs(p);
    p = abs(p - 2.0 * max(0.0, dot(p, normal)) * normal);
    vec2 d = p - pole;
    p = pole + d / min(1.0, max(0.16, dot(d, d)));
  }
  return p;
}

vec3 evalExtraLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  float heat = smoothstep(0.24, 0.88, uWarmth);
  float y = luma(src), glow = luma(bloom);
  float scale = uResolution.y;

  if (mode == 20) {
    // Candlelight Chiaroscuro Veil. A flickering key grazes the upper left rim.
    vec3 wick = mix(vec3(0.68, 0.86, 1.0), vec3(1.0, 0.56, 0.16), heat);
    float flicker = 0.94 + 0.04 * sin(3.1 * uTime) + 0.02 * sin(7.7 * uTime);
    vec2 grad = lensSobel(uv, px);
    float facing = smoothstep(-0.4, 1.5, dot(grad, vec2(0.82, -0.57)));
    float rim = smoothstep(0.12, 1.85, length(grad)) * (0.21 + 0.79 * facing);
    float shade = smoothstep(0.18, 0.84, length(centered + vec2(0.08, -0.06)));
    vec3 velvet = vec3(0.019, 0.015, 0.045) * (1.0 - 0.65 * shade);
    vec3 pigment = mix(src, y * wick * 1.32, 0.54);
    vec3 key = pigment * (0.46 + 0.78 * smoothstep(0.02, 0.58, y));
    key += wick * (0.55 * rim + 0.21 * glow) * flicker;
    float embers = lensMotes(centered * 7.5, 0.16) + 0.58 * lensMotes(centered * 17.0 + 1.4, 0.57);
    return shoulder(velvet + key * (1.0 - 0.86 * shade) + wick * embers * smoothstep(0.27, 0.6, rad));
  }

  if (mode == 21) {
    // Hyperbolic Escher Mirror. Compact the entire viewport into the open disk.
    vec2 p = lensTurn(uTime * 0.034) * centered * inversesqrt(0.19 + rad * rad);
    vec2 tile = diskTile(p);
    float side = min(tile.y, dot(tile, vec2(0.5, -0.8660254)));
    float arc = length(tile - vec2(1.41421356, 0.0)) - 1.0;
    float seam = min(side, arc);
    // Disk inversions preserve ds/(1-r²). Use the local area scale so that
    // derivatives across a mirror never cancel and break the engraved line.
    float crease = seam * scale * sqrt(0.19) / max(0.001, 1.0 - dot(tile, tile));

    // Recenter each reflection on the sculpture. Bound the sample disk even
    // for narrow views, with room for dispersion on both sides of the ray.
    vec2 local = lensTurn(-0.48 + 0.14 * sin(uTime * 0.29)) * (tile - vec2(0.26, 0.09));
    vec2 ray = local * (0.46 * min(1.0, aspect) * inversesqrt(0.065 + dot(local, local)));
    ray /= vec2(max(0.001, aspect), 1.0);
    vec3 echo = vec3(tap(0.5 + ray * 1.012).r, tap(0.5 + ray).g, tap(0.5 + ray * 0.988).b);
    vec3 prism = 0.59 + 0.41 * cos(13.0 * tile.x + rad * 6.0 - 0.45 * uTime + vec3(0.0, 2.09, 4.19));
    vec3 foil = mix(vec3(0.34, 0.74, 1.0), vec3(1.0, 0.68, 0.31), heat);
    vec3 sheen = mix(prism, foil, 0.46);
    vec3 glass = echo * (0.44 + 0.52 * sheen) + src * 0.18;
    glass += sheen * (0.32 * hairline(crease) + 0.12 * exp(-abs(crease) * 0.23) + luma(echo) * 0.36);
    glass = mix(glass, src, 0.78 * smoothstep(0.09, 0.57, y + glow));
    vec3 clear = src - 0.016 * smoothstep(vec3(0.91), vec3(1.0), src);
    return mix(clear, shoulder(glass), smoothstep(0.30, 0.41, rad));
  }

  if (mode == 22) {
    // Bioluminescent Mycelium Bloom. Warp two families of ridges through
    // a curl field, drawing their pulses into phase as the instrument locks.
    float t = uTime * 0.28;
    vec2 p = centered * 10.5;
    vec2 curl = vec2(sin(p.y + t), cos(p.x - t));
    p += curl * 1.15 + 0.37 * sin(2.3 * p.yx + 1.5 * curl - t);
    vec2 branch = sin(p * vec2(1.7, 2.1) + 1.8 * cos(p.yx + t) + 0.4 * sin(3.6 * p.yx - t));
    float vein = min(abs(branch.x), abs(branch.y));
    vec2 dist = abs(branch) / max(vec2(0.018), fwidth(branch));
    float ridge = hairline(min(dist.x, dist.y)) + 0.32 * exp(-vein * 8.0);
    float pulse = 0.5 + 0.5 * cos(3.8 * t - rad * 12.0 + (1.0 - uLock) * dot(p, vec2(1.6, 0.85)));
    float field = smoothstep(0.19, 0.52, rad);
    float edge = smoothstep(0.14, 1.9, length(lensSobel(uv, px)));
    float light = (0.35 + 0.65 * pulse) * (0.62 + 0.58 * uLock);
    vec3 pigment = mix(vec3(0.49, 0.21, 1.0), vec3(0.09, 1.0, 0.54), heat);
    vec3 phosphor = mix(vec3(0.04, 0.85, 1.0), pigment, 0.5 + 0.5 * sin(p.x + 0.56 * p.y + t));
    vec3 sea = src * vec3(0.56, 0.77, 0.94) + vec3(0.006, 0.023, 0.055);
    sea += phosphor * (glow * 0.34 + edge * (0.21 + 0.36 * light));
    sea += phosphor * ridge * light * (0.36 * field + 0.41 * edge + 0.36 * glow);
    sea += pigment * lensMotes(centered * 8.4, 0.09) * field * 0.61;
    return shoulder(sea);
  }

  // Astral Gold Astrolabe. Counter-rotating meridians and an engraved
  // ecliptic with one-degree subdivisions and longer five- and fifteen-degree marks.
  vec3 brass = mix(vec3(0.52, 0.88, 1.0), vec3(1.0, 0.69, 0.28), heat);
  vec2 a = lensTurn(0.24 + 0.048 * uTime) * centered;
  vec2 b = lensTurn(-0.67 - 0.035 * uTime) * centered;
  vec2 axes = vec2(length(a * vec2(1.0, 1.83)), length(b * vec2(1.54, 1.0)));
  vec2 arc = (axes - vec2(0.64, 0.53)) / max(vec2(0.0001), fwidth(axes));
  float arcs = hairline(arc.x) + 0.74 * hairline(arc.y) + 0.32 * hairline(arc.x + 3.8);
  vec2 pin = (abs(a) - vec2(0.64, 0.0)) * scale;
  float pivot = hairline(length(pin) - 6.0) + exp(-0.06 * dot(pin, pin));
  float ring = (rad - 0.435) * scale;
  float dial = hairline(ring) + 0.38 * hairline(ring + 3.2) + 0.42 * hairline(ring - 21.0);
  float deg = atan(a.y, a.x + 1e-7) * 57.29578;
  float mark = floor(deg + 0.5);
  float delta = (deg - mark) * rad * scale * 0.017453293;
  float major = 1.0 - step(0.5, mod(mark, 15.0));
  float mid = 1.0 - step(0.5, mod(mark, 5.0));
  float end = 6.0 + 5.0 * mid + 7.0 * major;
  float tick = hairline(delta) * smoothstep(0.5, 1.5, ring) * (1.0 - smoothstep(end, end + 1.0, ring));
  vec2 jewel = vec2((mod(deg + 7.5, 15.0) - 7.5) * rad * scale * 0.017453293, ring + 13.0);
  float stud = hairline(length(jewel) - 2.8) + exp(-0.09 * dot(jewel, jewel));
  float crosshair = hairline(min(abs(centered.x), abs(centered.y)) * scale);
  float frame = smoothstep(0.21, 0.32, rad) * (1.0 - smoothstep(0.71, 0.94, rad));
  float glint = 0.5 + 0.5 * cos(4.0 * deg * 0.017453293 + uTime * 0.43);
  float metal = 0.48 * arcs + 0.24 * crosshair + 0.67 * dial + 0.75 * tick + 0.92 * stud + pivot;
  vec3 gilded = mix(src, brass * y * 1.27, 0.32) + brass * (0.28 * glow + 0.21 * smoothstep(0.35, 0.95, y));
  return shoulder(gilded + brass * frame * metal * (0.65 + 0.48 * glint));
}
`;

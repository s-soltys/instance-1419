/** Dream Walk mode 32: Arrival Ink-Mist Wash. */
export const EERIE_SCIFI_FILTERS_GLSL = /* glsl */ `
vec3 scifiEclipse(vec3 col, vec3 src, Surface s, vec3 halo, vec3 ray) {
  col *= coronaCoverage(ray, s.solid);
  if (uBiomeMood != 0.0) return col;
  float disk = (1.0 - smoothstep(0.099, 0.102, length(ray - eclipseAxis))) * (1.0 - s.solid);
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool) + vec3(0.08, 0.01, -0.04);
  vec3 dark = min(src, vec3(0.008, 0.004, 0.010)) - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, dark, disk);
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
  float ringContour = exp(-abs(fract(tone * 4.5 + mist * 0.85) - 0.5) * 26.0) * (0.28 + 0.72 * edge);
  col = mix(col, soot * 0.6, ringContour * 0.42 * s.solid);
  col += goldRim * (edge * 0.36 + smoothstep(0.28, 1.6, luma(halo)) * 0.24);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.92)) * 0.48);
  return scifiEclipse(col, src, s, halo, ray);
}
`;

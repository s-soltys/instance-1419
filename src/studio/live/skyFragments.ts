import { SKY_FRAGMENT } from '../../engine/shaders/opticsShaders';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';

// Specialize the shell response only. All studies inherit the same refracted
// sky, causal front, wavelength visibility, lens boundary and shift progression.
function study(body: string): string {
  return SKY_FRAGMENT.replace('uniform float uTime;', 'uniform float uTime, uPreviewStrength;')
    .replace('// ANOMALY_STUDY', `
      vec3 proposal;
      float clock = phaseTime * 0.62;
      float growth = 0.54 + 0.72 * phaseGain;
      ${body}
      anomalyAdd = mix(anomalyAdd, growth * proposal, uPreviewStrength);
    `);
}

export const skyFragments: Partial<Record<OverlayEffectKind, string>> = {
  // A tilted negative-space core surrounded by differentially rotating arcs.
  sky_eclipse: study(`
    vec2 p = mat2(0.94, 0.342, -0.342, 0.94) * ocular;
    p.y *= 1.65;
    float r = length(p);
    float a = atan(p.y, p.x + 0.0001);
    float orbit = r - 0.34 + 0.04 * sin(a * 2.0 + clock);
    float arc = 0.5 + 0.5 * cos(a * 3.0 - clock * 3.0 + 34.0 * orbit);
    float dust = pow(0.5 + 0.5 * cos(126.0 * orbit + 2.0 * sin(5.0*a-clock)), 5.0);
    float flare = exp(-abs(orbit) * 11.0) * (0.25 + 2.2 * arc * dust);
    proposal = mix(iceCol, goldCol, smoothstep(-0.2,0.2,p.x)) *
      (flare + 3.2 * exp(-abs(orbit) * 172.0)) - col * (1.0 - smoothstep(0.25, 0.33, r));
  `),
  // Curtains fold over the instrument poles. Individual threads move at different speeds.
  sky_veil: study(`
    float x = dot(d, apexU) * 6.0;
    float y = dot(d, apexV) * 4.0;
    float fold = sin(x * 1.9 + clock) * 0.63 + 0.26 * sin(x * 4.3 - clock);
    float height = sin(y * 2.7 + fold + clock * 0.6);
    float strand = x * 71.0 + 7.0 * sin(x * 5.2 + clock) + 2.5 * y;
    float ribs = pow(0.5 + 0.5 * sin(strand), 4.0);
    float hem = exp(-abs(height) * 36.0);
    vec3 silk = mix(vec3(0.18, 1.0, 0.78), vec3(0.62, 0.34, 1.0), smoothstep(0.0,0.8,height));
    proposal = silk * ((0.24 + ribs) * exp(-abs(height) * 2.7) *
      smoothstep(-0.05, 0.09, height) + hem * 1.65);
  `),
  // A family of nested shells, perforated along regularly spaced bearings.
  sky_fossil: study(`
    float bearing = apexPhi + 0.15 * sin(7.0 * apexTheta + clock);
    float contour = (apexTheta + 0.038*sin(bearing*6.0 + clock) +
      0.016*cos(bearing*11.0 - clock)) * 14.0 - clock;
    float line = abs(fract(contour) - 0.5);
    float pitch = abs(fract(bearing * 33.0 / 6.2831853) - 0.5);
    float bead = exp(-line * line * 230.0 - pitch * pitch * 150.0);
    float ridge = exp(-line * 39.0) * (0.35 + smoothstep(0.15,0.33,pitch));
    proposal = mix(goldCol, iceCol, fract(contour * 0.21)) *
      (1.9 * ridge + 3.7 * bead + 0.16 * exp(-line * 6.0));
  `),
  // Needle-like filaments burst out of junctions along three intersecting wavefronts.
  sky_needles: study(`
    vec3 cell = fract(d * 7.0 + vec3(0.0, clock*0.14, 0.0)) - 0.5;
    vec3 ray = abs(cell);
    vec3 streaks = exp(-ray * 80.0) * exp(-ray.yzx * 6.0);
    float spark = dot(streaks, vec3(1.0));
    float wave = pow(0.5 + 0.5 * cos(dot(floor(d * 7.0),vec3(3.0,5.0,1.0)) + clock*3.0), 3.0);
    proposal = mix(iceCol, vec3(1.0,0.52,0.23), wave) *
      (spark * (1.2 + wave * 4.0) + 0.08 * primarySeam);
  `),
};

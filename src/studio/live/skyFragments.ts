import { SKY_FRAGMENT } from '../../engine/shaders/opticsShaders';
import type { OverlayEffectKind } from '../visual/renderers/OverlayEffectsCanvas';

// Specialize the live sky shader only in Director Studio. The camera, wavelength,
// causal front and survey geometry stay registered to the production starfield.
const base = SKY_FRAGMENT.replace('uniform float uTime;', 'uniform float uTime, uPreviewStrength;');
const glass = base.replace('vec3 d = normalize(vDir);', `
  vec3 d = normalize(vDir);
  vec3 ray = normalize(mat3(viewMatrix) * d);
  float r = length(ray.xy) / max(0.001, -ray.z);
  float theta = atan(ray.y, ray.x + 0.00001);
  float bevel = r - 0.46 - 0.003 * sin(theta * 3.0 + uTime * 0.39);
  float glint = pow(abs(cos(theta + 0.7 + 0.09 * sin(uTime * 0.31))), 8.0);
  vec3 pearl = mix(vec3(0.46, 0.81, 0.98), vec3(1.0, 0.78, 0.49), uHumanity * glint);
  vec3 finish;
  // FINISH
`).replace('vec4(sampleMultiBandSky(d, galAxis, galCenter), 1.0)',
  `vec4(finish + sampleMultiBandSky(d, galAxis, galCenter), 1.0)`)
  .replace('vec4(col, 1.0)','vec4(col + finish, 1.0)');

const seam = base.replace('col += anomalyAdd * activeMask;', `
  float phaseGain = smoothstep(1.0, 6.0, uFractalStage);
  vec3 proposal;
  // FINISH
  col += mix(anomalyAdd, proposal, uPreviewStrength) * activeMask;
`);

export const skyFragments: Partial<Record<OverlayEffectKind, string>> = {
  sky_meniscus: glass.replace('// FINISH', `
    float lip = exp(-abs(bevel) * 62.0);
    vec3 axial = vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
    d = normalize(d + axial * lip * 0.046 * uPreviewStrength);
    finish = pearl * uPreviewStrength * (0.18 + glint) *
      (0.12 * lip + 0.43 * exp(-abs(bevel + 0.004) * 540.0));
  `),
  sky_frost: glass.replace('// FINISH', `
    float groove = 0.5 + 0.5 * cos(212.0 * r + 0.42 * sin(18.0 * theta));
    float edge = smoothstep(0.32, 0.65, r);
    finish = pearl * uPreviewStrength * (0.018 * edge * (1.0 + groove)
      + 0.28 * glint * exp(-abs(r - 0.51) * 280.0));
  `),
  sky_echo: seam.replace('// FINISH', `
    float split = seamT - mix(1.6, 4.2, phaseGain);
    proposal = anomalyAdd * 0.32 + iceCol * primarySeam * 0.78
      + goldCol * exp(-split * split * 3.0) * (0.35 + phaseGain) * cellWaveHit;
  `),
  sky_caustic: seam.replace('// FINISH', `
    float comb = sin(cellDist * mix(25.0, 58.0, phaseGain) - phaseTime * 2.0 + cellHash * 5.0);
    float caustic = exp(-comb * comb * 18.0) * exp(-edgeDist * 7.0);
    proposal = anomalyAdd * 0.4 + mix(iceCol, goldCol, cellHash) *
      (caustic * (0.35 + phaseGain) + vtxProx) * cellWaveHit;
  `),
};

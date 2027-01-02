// Screen-space distances use half the viewport height. The glass remains
// circular and stationary as the survey camera slews or zooms.
export const GLASS_PROFILE = /* glsl */ `
float rimDistance(vec2 p, float t) {
  float angle = atan(p.y, p.x + 0.00001);
  return length(p) - 0.766 - 0.005 * sin(angle * 3.0 + t * 0.39);
}
float radialBend(float edge) {
  // Opposite deflections on the two faces of the rolled glass edge.
  float q = edge / 0.055;
  return 0.044 * q * exp(-q * q);
}
`;

export const GLASS_RAY = /* glsl */ `
  vec2 ocular = vOcular.xy / max(vOcular.z, 0.0001);
  float edge = rimDistance(ocular, uTime);
  float radius = length(ocular);
  float theta = atan(ocular.y, ocular.x + 0.00001);
  float glint = pow(abs(cos(theta + 0.7 + 0.09 * sin(uTime * 0.31))), 8.0);
  vec3 pearl = mix(vec3(0.46, 0.81, 0.98), vec3(1.0, 0.78, 0.49), uHumanity * glint);
  vec3 finish = pearl * (0.18 + glint) * (0.12 * exp(-abs(edge) * 37.0)
    + 0.43 * exp(-abs(edge + 0.006) * 324.0));
  vec3 axis = vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
  float bend = radialBend(edge);
  d = normalize(d + axis * dot(d, -axis) * bend / max(radius + bend, 0.001));
  float aperture = 1.0 - smoothstep(-0.035, -0.003, edge);
`;

export const TRAVELLING_CAUSTIC = /* glsl */ `
  // Zeiss Ice & Gold Dual-Octave Breathing Silk Moire
  vec3 iceCol = vec3(0.47, 0.82, 0.96);
  vec3 goldCol = mix(vec3(0.95, 0.72, 0.39), vec3(0.98, 0.76, 0.44), humanityWarmth * 0.5 + nearMidIr * 0.35);

  float seamW = mix(0.0185, 0.0072, clamp(uOpticalFidelity, 0.0, 1.0));
  float seamT = edgeDist / max(seamW, 0.0005);
  float primarySeam = exp(-(seamT * seamT));
  float vtxProx = exp(-(edgeDist * edgeDist) / max(seamW * seamW * 3.0, 0.00005)) * smoothstep(0.24, 0.52, cellDist);

  vec3 anomalyAdd = vec3(0.0);
  if (capMask > 0.001) {
    float ringGlobalA = 0.5 + 0.5 * cos(apexTheta * 34.0 - phaseTime * 1.90);
    float ringGlobalB = 0.5 + 0.5 * cos(apexTheta * 40.5 + apexPhi * 3.0 - phaseTime * 1.35);
    float fpCell = 0.5 + 0.5 * cos(cellDist * 38.0 - phaseTime * 2.45 + cellHash * 6.2831853);
    float fpMoire = pow(max(fpCell * ringGlobalA, 0.0001), 1.70);

    float hexA = hexLatticeWave(
      apexDiscUv + vec2(cellHash * 0.09, cellHash2 * 0.09),
      31.0,
      phaseTime * 0.06,
      phaseTime * 0.68
    );
    float hexB = hexLatticeWave(
      apexDiscUv,
      33.8,
      -phaseTime * 0.045 + 0.12,
      -phaseTime * 0.50
    );
    float dualOctave = pow(max(hexA * hexB, 0.0001), 1.68) * (0.58 + 0.42 * ringGlobalB);
    float moirePattern = mix(fpMoire, dualOctave, 0.56);

    vec3 waveCol = mix(iceCol, goldCol, smoothstep(0.05, 0.92, hitA));
    vec3 seamCol = mix(iceCol, goldCol, 0.42 + 0.32 * smoothstep(0.1, 0.9, hitA));

    anomalyAdd += waveCol * moirePattern * cellWaveHit * 0.72 * moireGain * breathPulse * fidelityGain;
    anomalyAdd += seamCol * primarySeam * (0.44 + 0.92 * totalWaveHit) * fidelityGain;
    anomalyAdd += vec3(0.96, 0.93, 0.86) * vtxProx * (0.20 + 0.60 * totalWaveHit);

    float bevelGlint = exp(-edgeDist * 28.0) * (1.0 - primarySeam) * (0.35 + 0.65 * totalWaveHit);
    anomalyAdd += mix(iceCol, goldCol, cellHash2) * bevelGlint * 0.40 * refStr;
  }

  float phaseGain = smoothstep(1.0, 6.0, uFractalStage);
  float comb = sin(cellDist * mix(25.0, 58.0, phaseGain) - phaseTime * 2.0 + cellHash * 5.0);
  float caustic = exp(-comb * comb * 18.0) * exp(-edgeDist * 7.0);
  anomalyAdd = anomalyAdd * 0.4 + mix(iceCol, goldCol, cellHash) *
    (caustic * (0.35 + phaseGain) + vtxProx) * cellWaveHit;
`;

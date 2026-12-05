export const SKY_BAKE_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const SKY_BAKE_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec3(1.7, 9.2, 4.3);
    a *= 0.5;
  }
  return v;
}

void main() {
  float lon = (vUv.x - 0.5) * 6.28318530718;
  float lat = (vUv.y - 0.5) * 3.14159265359;
  float clat = cos(lat);
  vec3 d = normalize(vec3(clat * cos(lon), sin(lat), clat * sin(lon)));

  float cloud1 = fbm(d * 4.2);
  float cloud2 = fbm(d * 9.5 + vec3(2.1, -1.4, 0.8));
  float filament = pow(1.0 - abs(fbm(d * 6.8 + vec3(-1.3, 3.1, 2.2)) * 2.0 - 1.0), 3.0);
  float uvKnots = pow(fbm(d * 7.2 + vec3(0.5, 2.4, -1.1)), 3.2);

  gl_FragColor = vec4(cloud1, cloud2, filament, uvKnots);
}
`;

export const SKY_VERTEX = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SKY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vDir;
uniform sampler2D uSkyNoiseTex;
uniform float uTime;
uniform float uWavelengthNorm;   // 0.0 = 200nm (UV/X-ray), 0.225 = Visible, 0.61 = Near-IR, 1.0 = 1800nm (Mid-IR)
uniform float uOpticalFidelity;  // 0.3..1.0 (higher when pruned)
uniform float uAnomalyProgress;  // 0.0..1.0
uniform float uHumanity;         // 0.0..1.0
uniform float uFractalStage;     // 1.0..6.0
uniform float uShellCoverage;    // 0.0..1.0 (shifts.json anomalyPhase.skyShellCoverage)
uniform float uPanEnergy;        // 0.0..1.0 camera/wavelength sweep energy
uniform vec3 uSolDir;            // Bearing toward Sol-Centauri
uniform vec3 uApexDir;           // Forward Horizon Apex (RA 226°, Dec +16°)
uniform vec3 uGalAxis;           // True J2000 Galactic North Pole (RA 192.8595°, Dec +27.1283°)
uniform vec3 uGalCenter;         // True J2000 Galactic Center (RA 266.405°, Dec -28.936°)
uniform vec3 uSurveyCenterDir;   // Shift 1 active hemisphere center
uniform float uSurveyCosEdge;    // Lateral expansion cosine threshold (widens Shift 1 -> 6)

vec2 dirToEquirectUv(vec3 dir) {
  return vec2(
    atan(dir.z, dir.x) * 0.15915494309 + 0.5,
    asin(clamp(dir.y, -0.99999, 0.99999)) * 0.31830988618 + 0.5
  );
}

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

vec4 voronoi3Ex(vec3 p, out vec3 cellOffset, out vec3 seamNormal) {
  vec3 n = floor(p);
  vec3 f = fract(p);

  float d1 = 8.0;
  float d2 = 8.0;
  vec3 mr1 = vec3(0.0);
  vec3 mr2 = vec3(0.0);
  vec3 bestRand = vec3(0.0);

  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 g = vec3(float(i), float(j), float(k));
        vec3 o = hash33(n + g);
        vec3 r = g + (0.16 + 0.68 * o) - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          mr2 = mr1;
          d1 = d;
          mr1 = r;
          bestRand = o;
        } else if (d < d2) {
          d2 = d;
          mr2 = r;
        }
      }
    }
  }

  vec3 diff = mr2 - mr1;
  float diffLen = max(length(diff), 0.0001);
  vec3 dirNorm = diff / diffLen;
  float edgeDist = max(0.0, dot(0.5 * (mr1 + mr2), dirNorm));
  float cellDist = sqrt(max(d1, 0.0));
  cellOffset = bestRand;
  seamNormal = dirNorm;
  return vec4(edgeDist, cellDist, bestRand.x, bestRand.y);
}

float hexLatticeWave(vec2 uv, float freq, float rotAngle, float phaseOffset) {
  float c = cos(rotAngle);
  float s = sin(rotAngle);
  vec2 ruv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

  vec2 k1 = vec2(1.0, 0.0);
  vec2 k2 = vec2(0.5, 0.8660254);
  vec2 k3 = vec2(-0.5, 0.8660254);

  float w1 = 0.5 + 0.5 * cos(dot(ruv, k1) * freq + phaseOffset);
  float w2 = 0.5 + 0.5 * cos(dot(ruv, k2) * freq - phaseOffset * 0.5);
  float w3 = 0.5 + 0.5 * cos(dot(ruv, k3) * freq + phaseOffset * 0.75);
  return (w1 + w2 + w3) * 0.3333333;
}

vec3 sampleMultiBandSky(vec3 dSample, vec3 galAxis, vec3 galCenter) {
  float uvWeight     = 1.0 - smoothstep(0.05, 0.24, uWavelengthNorm);
  float visWeight    = smoothstep(0.10, 0.22, uWavelengthNorm) * (1.0 - smoothstep(0.36, 0.54, uWavelengthNorm));
  float nearIrWeight = smoothstep(0.35, 0.56, uWavelengthNorm) * (1.0 - smoothstep(0.74, 0.90, uWavelengthNorm));
  float midIrWeight  = smoothstep(0.66, 0.92, uWavelengthNorm);

  float planeDist = abs(dot(dSample, galAxis));
  float band = exp(-planeDist * 5.2);
  float bulge = exp(-length(dSample - galCenter) * 3.8);

  vec4 nTex = texture2D(uSkyNoiseTex, dirToEquirectUv(dSample));
  float cloud1 = nTex.r;
  float cloud2 = nTex.g;
  float filament = nTex.b;
  float uvKnots = nTex.a;

  // Dark dust lane blocks Visible light, turns transparent in Near-IR, and GLOWS in Mid-IR!
  float dustLane = smoothstep(0.38, 0.72, cloud2) * exp(-planeDist * 11.0);

  vec3 voidUV     = vec3(0.005, 0.006, 0.019);
  vec3 voidVis    = vec3(0.005, 0.008, 0.015);
  vec3 voidNearIR = vec3(0.010, 0.008, 0.011);
  vec3 voidMidIR  = vec3(0.016, 0.007, 0.009);
  vec3 col = voidUV * uvWeight + voidVis * visWeight + voidNearIR * nearIrWeight + voidMidIR * midIrWeight;

  // 1. UV / X-RAY: Violent sapphire-violet pulsar shocks & hot ionized knots
  if (uvWeight > 0.005) {
    vec3 pulsarDir = normalize(vec3(-0.63, -0.31, -0.71));
    float dPulsar = length(dSample - pulsarDir);
    float shockRing = exp(-pow(abs(dPulsar - 0.12) * 34.0, 2.0)) * 0.55 + exp(-dPulsar * 18.0) * 0.45;
    col += vec3(0.26, 0.52, 0.98) * uvKnots * uvWeight * 0.52;
    col += vec3(0.48, 0.72, 1.0) * shockRing * uvWeight * 0.55;
  }

  // 2. VISIBLE: Rich sapphire-gold Milky Way with OPAQUE dark dust lanes
  vec3 mwVis = mix(vec3(0.07, 0.13, 0.24), vec3(0.24, 0.19, 0.14), cloud1);
  col += mwVis * band * (0.55 + 0.85 * cloud1) * visWeight * (1.0 - dustLane * 0.84);

  // 3. NEAR-IR: Dust turns transparent, unveiling dense golden galactic bulge
  vec3 mwNear = mix(vec3(0.20, 0.11, 0.06), vec3(0.38, 0.24, 0.12), cloud1);
  col += mwNear * (band * 0.85 + bulge * 1.2) * (0.55 + 0.65 * cloud1) * nearIrWeight * (1.0 - dustLane * 0.12);

  // 4. MID-IR: Glowing crimson-amber molecular dust filaments & warm clouds
  vec3 dustGlowCol = mix(vec3(0.38, 0.10, 0.06), vec3(0.66, 0.28, 0.10), filament);
  col += dustGlowCol * (filament * band * 1.15 + dustLane * 0.72) * midIrWeight;

  // Unresolved deep-sky star clouds & faint background mist (brightens gently inside expanding lateral survey swath)
  float surveySwath = smoothstep(uSurveyCosEdge - 0.22, uSurveyCosEdge + 0.18, dot(dSample, normalize(uSurveyCenterDir)));
  float neb = pow(clamp(cloud1 * 0.58 + cloud2 * 0.42, 0.0, 1.0), 2.8);
  vec3 nebTint = mix(vec3(0.09, 0.17, 0.34), vec3(0.28, 0.12, 0.08), uWavelengthNorm);
  col += nebTint * neb * mix(0.26, 0.46, surveySwath);
  col += vec3(0.012, 0.018, 0.030) * band * surveySwath * visWeight;

  return col;
}

void main() {
  vec3 d = normalize(vDir);
  vec3 galAxis = normalize(uGalAxis);
  vec3 galCenter = normalize(uGalCenter);
  vec3 apexN = normalize(uApexDir);
  vec3 solN = normalize(uSolDir);

  // 5. Locked Round 5 V2 Deep Refraction & Silk Moire + FR2 Localized Growth
  // Shift 1 (uFractalStage <= 1.1 && uShellCoverage < 0.02) stays clean on wide sky;
  // Shifts 2-6 expand cleanly outward from Forward Horizon Apex (RA 226, Dec +16).
  float stageDrive = max(smoothstep(1.10, 1.35, uFractalStage), smoothstep(0.02, 0.08, uShellCoverage));
  float covRaw = clamp(uShellCoverage, 0.0, 1.0);
  float stageEnable = stageDrive * smoothstep(0.005, 0.03, max(covRaw, max(0.0, uFractalStage - 1.0) * 0.16));
  float expandCov = max(covRaw, smoothstep(1.2, 6.0, uFractalStage) * 0.08);
  float expandAngle = mix(0.16, 3.16, pow(expandCov, 1.55));
  float expandCos = cos(min(expandAngle, 3.14159)) - smoothstep(0.96, 1.0, expandCov) * 0.06;
  float apexDot = clamp(dot(d, apexN), -1.0, 1.0);

  if (stageEnable <= 0.002 || apexDot <= expandCos - 0.14) {
    gl_FragColor = vec4(sampleMultiBandSky(d, galAxis, galCenter), 1.0);
    return;
  }

  float apexTheta = acos(clamp(apexDot, -0.99999, 0.99999));
  float nearMidIr = smoothstep(0.36, 0.90, uWavelengthNorm);
  float visWeight = smoothstep(0.10, 0.22, uWavelengthNorm) * (1.0 - smoothstep(0.36, 0.54, uWavelengthNorm));

  // Orthonormal frame anchored at Forward Horizon Apex
  vec3 apexRef = abs(apexN.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 apexU = normalize(cross(apexRef, apexN));
  vec3 apexV = cross(apexN, apexU);
  float apexPhi = atan(dot(d, apexV), dot(d, apexU));
  vec2 apexDiscUv = vec2(dot(d, apexU), dot(d, apexV));

  // Local tangent frame around pixel direction d
  vec3 dRef = abs(d.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tanU = normalize(cross(dRef, d));
  vec3 tanV = cross(d, tanU);

  // V2 Locked Tuning Parameters (Deep Refraction & Silk Moire)
  float refStr = 0.98 * stageEnable;
  float moireGain = 1.18;
  float voidDarkening = 0.56 * stageEnable;
  float phaseTime = uTime * 0.57 * 1.05;
  float energyLift = 0.92 + 0.18 * clamp(uPanEnergy, 0.0, 1.0);
  float breathPulse = (0.74 + 0.30 * sin(phaseTime + apexTheta * 0.65)) * energyLift;

  vec3 cellRand = vec3(0.0);
  vec3 seamNormal3 = vec3(0.0);
  vec4 voro = voronoi3Ex(d * 5.6, cellRand, seamNormal3);
  float edgeDist = voro.x;
  float cellDist = voro.y;
  float cellHash = voro.z;
  float cellHash2 = voro.w;

  float shift6Seal = smoothstep(5.55, 5.98, uFractalStage);
  float cellThresh = expandCos + (cellHash - 0.5) * 0.145;
  float capMask = smoothstep(cellThresh - 0.012, cellThresh + 0.012, apexDot);
  capMask = mix(capMask, 1.0, shift6Seal);

  float boundaryZone = exp(-pow(max(abs(apexDot - cellThresh) / 0.044, 0.0), 2.0));
  float leadCracks = smoothstep(cellThresh - 0.115, cellThresh + 0.010, apexDot) * (1.0 - capMask);
  float snapOsc = 0.52 + 0.48 * sin(phaseTime * 2.25 + cellHash * 12.56637);
  float frontierEdge = exp(-edgeDist * 30.0);
  float leadCreepEdge = exp(-edgeDist * 46.0);
  float snapFlash = boundaryZone * snapOsc * (1.0 - shift6Seal);

  // C2 Causal Wave Sweeps (Apex -> Frontier)
  float sweepSpan = min(max(1.0 - expandCos + 0.18, 0.24), 2.12);
  float progA = fract(phaseTime * 0.21);
  float progB = fract(phaseTime * 0.21 + 0.50);
  float waveDotA = 1.03 - progA * sweepSpan;
  float waveDotB = 1.03 - progB * sweepSpan;
  float hitA = exp(-pow(max((apexDot - waveDotA) / 0.088, 0.0), 2.0));
  float hitB = exp(-pow(max((apexDot - waveDotB) / 0.094, 0.0), 2.0)) * 0.62;
  float totalWaveHit = clamp(hitA + hitB, 0.0, 1.45);
  float cellWaveHit = clamp(totalWaveHit + 0.24, 0.0, 1.50);

  float frontierGlow = (
    frontierEdge * boundaryZone * (1.10 + 0.40 * snapOsc) +
    leadCreepEdge * leadCracks * 1.05
  ) * (1.0 - shift6Seal);

  // Spectral visibility: crisp in Near/Mid-IR from Shift 2+, subtle visible-band bleed in Shifts 4-6
  float irWindow = smoothstep(0.32, 0.88, uWavelengthNorm);
  float visLeak = smoothstep(3.1, 5.0, uFractalStage) * smoothstep(0.28, 0.92, uOpticalFidelity) * 0.52;
  float fullShellBoost = smoothstep(5.0, 6.0, uFractalStage) * 0.42;
  float spectralGain = clamp(max(irWindow, max(visWeight * visLeak, fullShellBoost)), 0.14 * smoothstep(1.8, 4.5, uFractalStage), 1.0);

  float fidelityGain = clamp(0.66 + 0.44 * uOpticalFidelity, 0.35, 1.25) * (0.94 + 0.16 * clamp(uPanEnergy, 0.0, 1.0));
  float progressGain = 0.54 + 0.46 * clamp(uAnomalyProgress, 0.0, 1.0);
  float activeMask = clamp(capMask * progressGain * stageEnable * spectralGain, 0.0, 1.0);
  float humanityWarmth = clamp(uHumanity, 0.0, 1.0);

  // V2 Plate Refraction & Shear Across Voronoi Seams
  vec3 dSample = d;
  vec2 plateShift = (cellRand.xy - 0.5) * 2.0;
  vec2 seamDir2 = vec2(dot(seamNormal3, tanU), dot(seamNormal3, tanV));
  float seamShearBand = exp(-edgeDist * 20.0);

  if (capMask > 0.002) {
    float plateTilt = (0.014 + 0.036 * seamShearBand) * refStr * capMask * spectralGain;
    vec2 combinedVec = mix(plateShift, seamDir2 * sign(cellHash - 0.5 + 0.001), 0.45 * seamShearBand);
    dSample = normalize(d + (tanU * combinedVec.x + tanV * combinedVec.y) * plateTilt);
  }

  vec3 col = sampleMultiBandSky(dSample, galAxis, galCenter);

  // V2 Secondary Refractive Ghost Across Voronoi Seams
  if (capMask > 0.01 && spectralGain > 0.18) {
    float ghostBand = exp(-edgeDist * 21.0) * capMask * spectralGain;
    if (ghostBand > 0.025) {
      vec3 dGhost = normalize(d - (tanU * plateShift.y - tanV * plateShift.x) * (0.035 * refStr));
      vec3 ghostCol = sampleMultiBandSky(dGhost, galAxis, galCenter);
      vec3 iceRefractTint = vec3(0.84, 0.94, 1.06);
      col = mix(col, max(col, ghostCol * 1.38 * iceRefractTint), ghostBand * 0.68);
    }
  }

  // Per-plate smoked obsidian interiors inside localized cap
  if (capMask > 0.002) {
    float facetInterior = smoothstep(0.009, 0.062, edgeDist);
    col *= 1.0 + (cellHash - 0.5) * 0.16 * activeMask;
    vec3 obsidian = vec3(0.0016, 0.0024, 0.0052);
    float darkMix = facetInterior * activeMask * voidDarkening * (1.0 - 0.30 * clamp(totalWaveHit, 0.0, 1.0));
    col = mix(col, obsidian, darkMix);
  }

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

  col += anomalyAdd * activeMask;
  col += mix(iceCol, goldCol, 0.45) * frontierGlow * stageEnable * spectralGain * progressGain * fidelityGain * breathPulse;
  col += mix(goldCol, iceCol, 0.35) * snapFlash * primarySeam * stageEnable * spectralGain * progressGain * 0.88;

  // Shift 5-6 Sol-Centauri Antipode Axis subtle meridian etch
  if (uFractalStage >= 4.5) {
    float meridianGain =
      smoothstep(4.5, 5.6, uFractalStage) *
      smoothstep(0.28, 0.92, max(uWavelengthNorm, uOpticalFidelity));
    float eqDist = abs(dot(d, solN));
    float meridian = exp(-pow(eqDist / 0.0024, 2.0));
    col += vec3(0.92, 0.78, 0.56) * meridian * meridianGain * 0.28;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

export const STAR_VERTEX = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aPhase;
attribute float aBand; // 0=UV/X-ray, 1=Visible, 2=Near-IR shrouded, 3=Mid-IR cool dust star
attribute float aUnlockTier; // 1..6 progressive survey depth tier

varying vec3 vColor;
varying float vSize;
varying float vPhase;
varying float vBandVis;

uniform float uFovScale;
uniform float uPixelRatio;
uniform float uWavelengthNorm;
uniform float uSkySurveyTier;  // 1.0..6.0 smoothly animated shift ceiling
uniform vec3 uSurveyCenterDir; // Active Shift 1 core direction
uniform float uSurveyCosEdge;  // Cosine edge expanding outward Shifts 1 -> 6
uniform vec3 uDecodedDirs[21]; // Unit directions of decoded targets
uniform float uDecodedCount;   // Active decoded count (0..21)

void main() {
  vColor = aColor;
  vPhase = aPhase;

  // Authentic Shift 1 (~913 stars) -> Shift 6 (18,000 stars) floor + lateral swath + ~35° decoded cones
  vec3 starDir = normalize(position);
  float swathVis = smoothstep(uSurveyCosEdge - 0.16, uSurveyCosEdge + 0.12, dot(starDir, normalize(uSurveyCenterDir)));
  float globalFloor = clamp(uSkySurveyTier, 1.0, 6.0);
  float localBoost = swathVis * 2.2;
  for (int i = 0; i < 21; i++) {
    if (float(i) < uDecodedCount) {
      if (dot(starDir, uDecodedDirs[i]) > 0.82) {
        localBoost = max(localBoost, 2.6);
      }
    }
  }
  float effectiveTier = min(6.0, globalFloor + localBoost);
  float tierVis = smoothstep(-0.75, 0.0, effectiveTier - aUnlockTier);

  // Compute physical visibility of each stellar population across 200nm -> 1800nm
  // All bands maintain crisp starlight presence in Visible while still surging in their native band.
  float bandVis = 0.0;
  if (aBand < 0.5) {
    // Hot UV / X-ray stars: bright in UV, clearly visible blue-white anchors in Visible
    bandVis = 0.55 + 0.60 * (1.0 - smoothstep(0.06, 0.34, uWavelengthNorm));
  } else if (aBand < 1.5) {
    // Visible optical stars: peak around 450-800nm
    bandVis = 0.42 + 0.72 * smoothstep(0.04, 0.20, uWavelengthNorm) * (1.0 - 0.55 * smoothstep(0.58, 0.94, uWavelengthNorm));
  } else if (aBand < 2.5) {
    // Warm K/G/Near-IR stars: visible golden stars that surge past 800nm
    bandVis = 0.62 + 0.55 * smoothstep(0.34, 0.66, uWavelengthNorm);
  } else {
    // Cool Mid-IR giants & protostars: faint ruby anchors in Visible, surge in Near/Mid-IR
    bandVis = 0.30 + 0.85 * smoothstep(0.56, 0.88, uWavelengthNorm);
  }
  bandVis *= tierVis;
  vBandVis = bandVis;

  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float size = aSize * uPixelRatio * mix(0.95, 1.78, uFovScale) * (0.55 + 0.62 * clamp(bandVis, 0.0, 1.15));
  vSize = size;
  gl_PointSize = bandVis < 0.02 ? 0.0 : clamp(size, 1.35, 44.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const STAR_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vSize;
varying float vPhase;
varying float vBandVis;

uniform float uTime;
uniform float uWavelengthNorm;

void main() {
  if (vBandVis < 0.02) discard;

  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float core = exp(-r * r * 20.0);
  float halo = exp(-r * 4.4) * 0.45;

  // Authentic JWST 6-point hexagonal diffraction spikes on bright stars
  float spikeMask = smoothstep(5.5, 16.0, vSize);
  float a1 = abs(uv.y);
  float a2 = abs(uv.x * 0.866025 + uv.y * 0.5);
  float a3 = abs(uv.x * 0.866025 - uv.y * 0.5);
  float s1 = exp(-a1 * 34.0) * exp(-abs(uv.x) * 2.6);
  float s2 = exp(-a2 * 34.0) * exp(-r * 2.6);
  float s3 = exp(-a3 * 34.0) * exp(-r * 2.6);
  float spikes = (s1 + s2 + s3) * 0.54 * spikeMask;

  float twinkle = 0.94 + 0.06 * sin(uTime * 1.4 + vPhase * 6.2831);
  vec3 tint = mix(vColor, mix(vColor, vec3(1.0, 0.74, 0.48), 0.35), smoothstep(0.45, 1.0, uWavelengthNorm));
  float intensity = (core * 1.35 + halo + spikes) * twinkle * vBandVis;

  gl_FragColor = vec4(tint * intensity, clamp(intensity, 0.0, 1.0));
}
`;

export const ANOMALY_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/**
 * Renders authentic NASA/STScI JWST & Hubble deep-field/nebula plates
 * feathered seamlessly into the 3D sky, reacting to wavelength band & pruning.
 */
export const ANOMALY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uHasTexture;
uniform float uTime;
uniform float uKind;            // 0 = Lens/Cluster, 1 = Deep/Lattice, 2 = Sol-Centauri, 3 = Nebula, 4 = Visible Star/Galaxy
uniform float uWavelengthMatch; // 0..1
uniform float uOpticalFidelity; // 0.3..1.0
uniform float uZoomFactor;      // 0..1
uniform float uFractalStage;    // 1.0..6.0
uniform float uAnomalyProgress; // 0.0..1.0
uniform float uAnomalyBleed;    // 0.0..1.0 per-target fractal bleed
uniform float uAnomalyRole;     // 0.0 = baseline, 1.0 = boundary_bleed, 2.0 = direct_anomaly
uniform float uDecoded;         // 0.0 or 1.0
uniform float uDecodePulse;     // 0.0..1.0 arrival pulse
uniform float uAmbientScale;    // 1.0 for active targets, ~0.26 for outer-flank next-shift silhouettes

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float feather = smoothstep(1.0, 0.36, r);
  float sharpness = mix(1.0, 2.4, uOpticalFidelity);
  vec3 col = vec3(0.0);
  float alpha = 0.0;

  if (uKind < 0.5) {
    // KIND 0: JWST SMACS 0723 / Gravitational Lens + Hexagonal Horizon Seam & Hair-thin IR Notch
    vec3 photo = uHasTexture > 0.5 ? texture2D(uTexture, vUv).rgb : vec3(0.0);
    float lum = max(photo.r, max(photo.g, photo.b));
    float blackFloor = smoothstep(0.04, 0.22, lum);
    vec3 irTint = mix(vec3(0.72, 0.80, 0.96), vec3(1.12, 1.02, 0.90), uWavelengthMatch);
    float exposure = mix(0.45, 1.32, uWavelengthMatch * 0.65 + uZoomFactor * 0.35);
    col = photo * irTint * exposure * blackFloor;

    float angle = atan(p.y, p.x);
    float hexAngle = mod(angle + 3.14159, 1.0471975) - 0.5235987;
    float hexR = r * cos(hexAngle);
    float seam = exp(-pow((abs(hexR - 0.50) * 64.0 * sharpness), 2.0));
    float seamArc = 0.45 + 0.55 * sin(angle * 3.0 + 0.6);
    float seamReveal = smoothstep(0.42, 0.95, uWavelengthMatch) * (0.22 + 0.68 * uOpticalFidelity);
    col += vec3(0.55, 0.86, 1.0) * seam * seamArc * seamReveal * 0.62;

    // Hair-thin straight IR discontinuity notch behind lens arcs (visible even in Shift 1)
    float notchDist = abs(p.y * 0.88 - p.x * 0.47 - 0.11);
    float notch = exp(-pow(notchDist * 130.0 * sharpness, 2.0)) * smoothstep(0.58, 0.12, r);
    float notchReveal = smoothstep(0.46, 0.96, uWavelengthMatch) * (0.35 + 0.65 * uZoomFactor);
    col += vec3(0.64, 0.90, 1.0) * notch * notchReveal * 0.58;

    alpha = clamp(max(blackFloor * (0.4 + 0.6 * uWavelengthMatch), max(seam * seamReveal, notch * notchReveal)) * feather, 0.0, 1.0);
  } else if (uKind < 1.5) {
    // KIND 1: Pulsar Rift / Deep Field + Lattice Seam
    vec3 photo = uHasTexture > 0.5 ? texture2D(uTexture, vUv).rgb : vec3(0.0);
    float lum = max(photo.r, max(photo.g, photo.b));
    float blackFloor = smoothstep(0.05, 0.24, lum);
    vec3 uvTint = mix(vec3(0.84, 0.88, 1.02), vec3(0.74, 0.92, 1.32), uWavelengthMatch);
    float exposure = mix(0.35, 1.28, uWavelengthMatch * 0.65 + uZoomFactor * 0.35);
    col = photo * uvTint * exposure * blackFloor;

    float jet = exp(-abs(p.y - p.x * 0.45) * 26.0) * exp(-r * 3.2) * uWavelengthMatch;
    col += vec3(0.55, 0.78, 1.0) * jet * 0.85;

    vec2 g = abs(fract(p * 4.5 + 0.5) - 0.5);
    float grid = exp(-min(g.x, g.y) * 42.0 * sharpness);
    float reveal = smoothstep(0.45, 0.95, uWavelengthMatch) * (0.20 + 0.65 * uOpticalFidelity) * step(0.5, uAnomalyRole);
    col += vec3(0.56, 0.86, 1.0) * grid * reveal * 0.54;

    alpha = clamp(max(blackFloor * (0.3 + 0.7 * uWavelengthMatch), max(jet, grid * reveal)) * feather, 0.0, 1.0);
  } else if (uKind < 2.5) {
    // KIND 2: Sol-Centauri Bearing (Twin Golden Pinpoints in Visible light)
    vec2 solPos = vec2(-0.10, 0.04);
    vec2 cenPos = vec2(0.14, -0.05);
    float dSol = length(p - solPos);
    float dCen = length(p - cenPos);

    float sSol = exp(-dSol * 34.0) + exp(-dSol * 9.0) * 0.32;
    float sCen = exp(-dCen * 28.0) + exp(-dCen * 8.0) * 0.28;

    vec2 sp = p - solPos;
    float spk = exp(-abs(sp.y) * 52.0) * exp(-abs(sp.x) * 6.0)
              + exp(-abs(sp.x * 0.866 + sp.y * 0.5) * 52.0) * exp(-dSol * 6.0)
              + exp(-abs(sp.x * 0.866 - sp.y * 0.5) * 52.0) * exp(-dSol * 6.0);

    float visBoost = 0.35 + 0.75 * uWavelengthMatch;
    col += vec3(1.0, 0.90, 0.68) * (sSol * 1.45 + spk * 0.48) * visBoost;
    col += vec3(1.0, 0.78, 0.54) * (sCen * 1.15) * visBoost;
    alpha = clamp(length(col) * feather, 0.0, 1.0);
  } else if (uKind < 3.5) {
    // KIND 3: Nebula Nursery (Dark veiled dust in Visible, radiant JWST Cosmic Cliffs in tuned band)
    vec3 photo = uHasTexture > 0.5 ? texture2D(uTexture, vUv).rgb : vec3(0.0);
    float lum = max(photo.r, max(photo.g, photo.b));
    float blackFloor = smoothstep(0.05, 0.25, lum);
    float reveal = smoothstep(0.12, 0.95, uWavelengthMatch);
    vec3 irColor = mix(vec3(0.32, 0.24, 0.30), vec3(1.25, 0.95, 0.82), uWavelengthMatch);
    float exposure = mix(0.22, 1.32, reveal * 0.75 + uZoomFactor * 0.25);
    col = photo * irColor * exposure * blackFloor;
    alpha = clamp(blackFloor * (0.2 + 0.8 * reveal) * feather, 0.0, 1.0);
  } else {
    // KIND 4: Visible Stellar / Exoplanet / Galaxy Plate
    vec3 photo = uHasTexture > 0.5 ? texture2D(uTexture, vUv).rgb : vec3(0.0);
    float lum = max(photo.r, max(photo.g, photo.b));
    float blackFloor = smoothstep(0.04, 0.22, lum);
    vec3 visTint = mix(vec3(0.84, 0.88, 0.98), vec3(1.08, 1.02, 0.94), uWavelengthMatch);
    float exposure = mix(0.40, 1.26, uWavelengthMatch * 0.65 + uZoomFactor * 0.35);
    col = photo * visTint * exposure * blackFloor;
    alpha = clamp(blackFloor * (0.35 + 0.65 * uWavelengthMatch) * feather, 0.0, 1.0);
  }

  // Recursive fractal filament bleed across anomaly/bleeding targets (strictly gated off for pure baseline plates)
  float bleedAmt = uAnomalyRole > 0.5
    ? clamp(uAnomalyBleed * (0.35 + 0.65 * smoothstep(1.0, 5.5, uFractalStage)), 0.0, 1.0)
    : 0.0;
  if (bleedAmt > 0.01) {
    vec2 q = p;
    float fracFil = 0.0;
    float fracW = mix(0.016, 0.006, uOpticalFidelity);
    for (int k = 0; k < 3; k++) {
      q = abs(q);
      if (q.x < q.y) q = q.yx;
      float dLine = min(abs(q.x - q.y * 0.57735), abs(q.y - 0.32));
      fracFil += exp(-pow(dLine / (fracW * pow(0.75, float(k))), 2.0)) * pow(0.68, float(k));
      q = q * 1.68 - vec2(0.46, 0.28);
    }
    float wave = 0.75 + 0.25 * sin(uTime * 0.85 - r * 9.0);
    float mask = smoothstep(0.88, 0.24, r) * bleedAmt * (0.28 + 0.72 * max(uWavelengthMatch, uAnomalyProgress));
    vec3 bleedCol = mix(vec3(0.48, 0.82, 0.98), vec3(0.95, 0.76, 0.48), 0.32);
    col += bleedCol * fracFil * mask * wave * 0.48;
    alpha = clamp(max(alpha, fracFil * mask * 0.55 * feather), 0.0, 1.0);
  }

  // Decoded target astrometric ring & 1.2s pullback arrival pulse
  if (uDecoded > 0.5) {
    // Subtle wide-sky decoded marker ring; fades out cleanly at high zoom so zoomed-in completed stars stay crisp
    float decZoomFade = 1.0 - smoothstep(0.32, 0.72, uZoomFactor);
    float decRing = exp(-pow(abs(r - 0.62) * 54.0, 2.0)) * 0.34 * decZoomFade;
    vec3 decCol = vec3(0.62, 0.94, 0.82);
    col += decCol * decRing;
    alpha = clamp(max(alpha, decRing * feather), 0.0, 1.0);
  }
  if (uDecodePulse > 0.005) {
    float pulseR = mix(0.18, 0.92, 1.0 - uDecodePulse);
    float pulseRing = exp(-pow(abs(r - pulseR) * 32.0, 2.0)) * uDecodePulse;
    vec3 pulseCol = mix(vec3(0.62, 0.96, 0.82), vec3(1.0, 0.86, 0.55), 0.42);
    col += pulseCol * pulseRing * 1.15;
    alpha = clamp(max(alpha, pulseRing * feather), 0.0, 1.0);
  }

  float amb = clamp(uAmbientScale, 0.0, 1.0);
  gl_FragColor = vec4(col * amb, alpha * amb);
}
`;

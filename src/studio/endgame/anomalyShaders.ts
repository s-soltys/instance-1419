export const STUDIO_SKY_BAKE_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const STUDIO_SKY_BAKE_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;

float hash31(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise3(p);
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

  float cloud1 = fbm3(d * 4.2);
  float cloud2 = fbm3(d * 9.5 + vec3(2.1, -1.4, 0.8));
  float filBase = 1.0 - abs(fbm3(d * 6.8 + vec3(-1.3, 3.1, 2.2)) * 2.0 - 1.0);
  float filament = filBase * filBase * filBase;
  float knotBase = fbm3(d * 7.2 + vec3(0.5, 2.4, -1.1));
  float uvKnots = knotBase * knotBase * knotBase;

  gl_FragColor = vec4(cloud1, cloud2, filament, uvKnots);
}
`;

export const STUDIO_SKY_VERTEX = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const STUDIO_SKY_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vDir;

uniform sampler2D uSkyNoiseTex;
uniform float uPolishMode;          // 0=V1 Balanced, 1=V2 Deep Moire/Refraction, 2=V3 Dark Glass, 3=V4 Twin Causal Surge
uniform float uRefractionStrength;  // Plate refraction/shear strength across Voronoi seams
uniform float uMoireGain;           // Breathing moire interference gain
uniform float uSurgeSpeed;          // Causal wave sweep speed multiplier
uniform float uVoidDarkening;       // Smoked-glass attenuation inside fractured cap
uniform vec3 uApexDir;              // Forward Horizon Apex (RA 226 deg, Dec +16 deg, opposite Sol-Centauri)
uniform float uExpandCos;           // Shift-driven angular cap cosine (~0.95 Shift 1 -> -1.08 Shift 6)
uniform float uShift;               // 1.0..6.0
uniform float uWavelengthNorm;      // 0.0 = 200nm (UV), 0.225 = Visible, 0.61 = Near-IR, 1.0 = 1800nm (Mid-IR)
uniform float uHumanity;            // 0.0..1.0
uniform float uOpticalFidelity;     // 0.0..1.0
uniform float uAnomalyProgress;     // 0.0..1.0
uniform float uTime;
uniform float uPanEnergy;           // 0.0..1.0 camera/wavelength sweep energy
uniform vec3 uSolDir;               // Bearing toward Sol-Centauri (10.0 ly astern)
uniform vec3 uGalAxis;              // J2000 Galactic North Pole
uniform vec3 uGalCenter;            // J2000 Galactic Center

vec2 dirToEquirectUv(vec3 dir) {
  return vec2(
    atan(dir.z, dir.x) * 0.15915494309 + 0.5,
    asin(clamp(dir.y, -0.99999, 0.99999)) * 0.31830988618 + 0.5
  );
}

// Fast integer-free 3D hash (WebGL1/2 & SwiftShader safe)
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

// Spherical/3D Voronoi returning (edgeDist, cellDist, cellHash, cellHash2)
// Uses exact perpendicular bisector distance in a single 3x3x3 pass.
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

  float dustLane = smoothstep(0.38, 0.72, cloud2) * exp(-planeDist * 11.0);

  vec3 voidUV     = vec3(0.005, 0.006, 0.020);
  vec3 voidVis    = vec3(0.005, 0.008, 0.015);
  vec3 voidNearIR = vec3(0.010, 0.008, 0.011);
  vec3 voidMidIR  = vec3(0.016, 0.007, 0.009);
  vec3 col = voidUV * uvWeight + voidVis * visWeight + voidNearIR * nearIrWeight + voidMidIR * midIrWeight;

  // 1. UV / X-Ray: Pulsar shocks & ionized knots
  vec3 pulsarDir = normalize(vec3(-0.63, -0.31, -0.71));
  float dPulsar = length(dSample - pulsarDir);
  float ringArg = (dPulsar - 0.12) * 34.0;
  float shockRing = exp(-(ringArg * ringArg)) * 0.55 + exp(-dPulsar * 18.0) * 0.45;
  col += vec3(0.26, 0.52, 0.98) * uvKnots * uvWeight * 0.54;
  col += vec3(0.48, 0.72, 1.0) * shockRing * uvWeight * 0.58;

  // 2. Visible: Sapphire-gold Milky Way with opaque dust lanes
  vec3 mwVis = mix(vec3(0.07, 0.13, 0.24), vec3(0.24, 0.19, 0.14), cloud1);
  col += mwVis * band * (0.55 + 0.85 * cloud1) * visWeight * (1.0 - dustLane * 0.84);

  // 3. Near-IR: Dust becomes transparent, revealing dense golden galactic bulge
  vec3 mwNear = mix(vec3(0.20, 0.11, 0.06), vec3(0.40, 0.25, 0.12), cloud1);
  col += mwNear * (band * 0.85 + bulge * 1.25) * (0.55 + 0.65 * cloud1) * nearIrWeight * (1.0 - dustLane * 0.12);

  // 4. Mid-IR: Glowing crimson-amber molecular dust filaments
  vec3 dustGlow = mix(vec3(0.38, 0.10, 0.06), vec3(0.68, 0.29, 0.10), filament);
  col += dustGlow * (filament * band * 1.18 + dustLane * 0.74) * midIrWeight;

  // Unresolved deep-sky nebula mist
  float nebBase = clamp(cloud1 * 0.58 + cloud2 * 0.42, 0.0001, 1.0);
  float neb = nebBase * nebBase * nebBase;
  vec3 nebTint = mix(vec3(0.09, 0.17, 0.34), vec3(0.28, 0.12, 0.08), uWavelengthNorm);
  col += nebTint * neb * 0.36;

  return col;
}

// 3-axis hexagonal lattice wave in tangent space for dual-octave breathing moire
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

void main() {
  vec3 d = normalize(vDir);
  vec3 apexN = normalize(uApexDir);
  vec3 solN = normalize(uSolDir);
  vec3 galAxis = normalize(uGalAxis);
  vec3 galCenter = normalize(uGalCenter);

  float shiftClamped = clamp(uShift, 1.0, 6.0);
  float apexDot = clamp(dot(d, apexN), -1.0, 1.0);
  float apexTheta = acos(clamp(apexDot, -0.99999, 0.99999));
  float nearMidIr = smoothstep(0.36, 0.90, uWavelengthNorm);

  // Orthonormal frame anchored at Forward Horizon Apex (RA 226, Dec +16)
  vec3 apexRef = abs(apexN.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 apexU = normalize(cross(apexRef, apexN));
  vec3 apexV = cross(apexN, apexU);
  float apexPhi = atan(dot(d, apexV), dot(d, apexU));
  vec2 apexDiscUv = vec2(dot(d, apexU), dot(d, apexV));

  // Local tangent frame around pixel direction d
  vec3 dRef = abs(d.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tanU = normalize(cross(dRef, d));
  vec3 tanV = cross(d, tanU);

  // --- Locked Breathing Moire Cadence (11s harmonic swell + uSurgeSpeed) ---
  float surgeSpeed = max(uSurgeSpeed, 0.25);
  float phaseTime = uTime * 0.57 * surgeSpeed;
  float energyLift = 0.92 + 0.18 * clamp(uPanEnergy, 0.0, 1.0);
  float breathPulse = (0.74 + 0.30 * sin(phaseTime + apexTheta * 0.65)) * energyLift;

  // --- Primary Spherical Voronoi Field (FR2 Voronoi Fracture Creep) ---
  vec3 cellRand = vec3(0.0);
  vec3 seamNormal3 = vec3(0.0);
  float voroScale = 5.6;
  vec4 voro = voronoi3Ex(d * voroScale, cellRand, seamNormal3);
  float edgeDist = voro.x;
  float cellDist = voro.y;
  float cellHash = voro.z;
  float cellHash2 = voro.w;

  // --- FR2 Jagged Voronoi Frontier Creep along uExpandCos ---
  float shift6Seal = smoothstep(5.55, 5.98, shiftClamped);
  float isV2 = smoothstep(0.5, 1.2, uPolishMode) * (1.0 - smoothstep(1.5, 2.2, uPolishMode));
  float isV3 = smoothstep(1.5, 2.2, uPolishMode) * (1.0 - smoothstep(2.5, 3.2, uPolishMode));
  float isV4 = smoothstep(2.5, 3.2, uPolishMode);

  float cellSpread = mix(0.145, 0.168, isV4);
  float cellThresh = uExpandCos + (cellHash - 0.5) * cellSpread;
  float edgeSoft = mix(0.012, 0.0075, isV4);
  float capMask = smoothstep(cellThresh - edgeSoft, cellThresh + edgeSoft, apexDot);
  capMask = mix(capMask, 1.0, shift6Seal);

  float boundaryZone = exp(-pow(max(abs(apexDot - cellThresh) / 0.044, 0.0), 2.0));
  float leadCracks = smoothstep(cellThresh - 0.115, cellThresh + 0.010, apexDot) * (1.0 - capMask);
  float snapOsc = 0.52 + 0.48 * sin(phaseTime * 2.25 + cellHash * 12.56637);
  float frontierEdge = exp(-edgeDist * 30.0);
  float leadCreepEdge = exp(-edgeDist * 46.0);
  float snapFlash = boundaryZone * snapOsc * (1.0 - shift6Seal);

  // --- C2 Causal Wave Sweeps (Apex -> Frontier; Twin Counter-Sweeps in V4) ---
  float sweepSpan = min(max(1.0 - uExpandCos + 0.18, 0.24), 2.12);
  float progA = fract(phaseTime * 0.21);
  float progB = fract(phaseTime * 0.21 + 0.50);
  float waveDotA = 1.03 - progA * sweepSpan;
  float waveDotB = 1.03 - progB * sweepSpan;
  float waveDotCounter = (1.03 - sweepSpan) + fract(phaseTime * 0.21 + 0.35) * sweepSpan;

  float hitA = exp(-pow(max((apexDot - waveDotA) / 0.088, 0.0), 2.0));
  float hitB = exp(-pow(max((apexDot - waveDotB) / 0.094, 0.0), 2.0)) * 0.62;
  float hitCounter = exp(-pow(max((apexDot - waveDotCounter) / 0.082, 0.0), 2.0));

  float secondaryHit = mix(hitB, hitCounter * 0.92, isV4);
  float totalWaveHit = clamp(hitA + secondaryHit, 0.0, 1.45);
  float continuousFloor = mix(0.24, 0.06, isV3);
  float cellWaveHit = clamp(totalWaveHit + continuousFloor, 0.0, 1.50);

  // V3 frontier flare: intensifies cleanly when causal wave crosses the expanding frontier
  float frontierWaveBoost = mix(1.0, 0.52 + 1.25 * totalWaveHit, isV3);
  float frontierGlow = (
    frontierEdge * boundaryZone * (1.10 + 0.40 * snapOsc) * frontierWaveBoost +
    leadCreepEdge * leadCracks * mix(1.05, 1.32, isV4) * mix(1.0, 0.72 + 0.85 * totalWaveHit, isV3)
  ) * (1.0 - shift6Seal);

  // --- Humanity & Optical Fidelity Balance ---
  float fidelityGain = clamp(0.66 + 0.44 * uOpticalFidelity, 0.35, 1.25) * (0.94 + 0.16 * clamp(uPanEnergy, 0.0, 1.0));
  float progressGain = 0.56 + 0.44 * clamp(uAnomalyProgress, 0.0, 1.0);
  float activeMask = clamp(capMask * progressGain, 0.0, 1.0);
  // Subtle warmth memory bleed modulated by uHumanity
  float humanityWarmth = clamp(uHumanity, 0.0, 1.0);

  // --- Crisp Plate Refraction / Shear Across Voronoi Boundaries ---
  vec3 dSample = d;
  float refStr = clamp(uRefractionStrength, 0.0, 1.4);
  vec2 plateShift = (cellRand.xy - 0.5) * 2.0;
  vec2 seamDir2 = vec2(dot(seamNormal3, tanU), dot(seamNormal3, tanV));
  float seamShearBand = exp(-edgeDist * 20.0);

  if (capMask > 0.002) {
    float plateTilt = (0.015 + 0.038 * seamShearBand) * refStr * capMask;
    vec2 combinedVec = mix(plateShift, seamDir2 * sign(cellHash - 0.5 + 0.001), 0.45 * seamShearBand);
    dSample = normalize(d + (tanU * combinedVec.x + tanV * combinedVec.y) * plateTilt);
  }

  vec3 col = sampleMultiBandSky(dSample, galAxis, galCenter);

  // Secondary refractive ghost across Voronoi cracks (strongest in V2 Deep Refraction)
  if (capMask > 0.01 && refStr > 0.40) {
    float ghostBand = exp(-edgeDist * 21.0) * capMask * clamp((refStr - 0.32) * 1.15, 0.0, 1.0);
    if (ghostBand > 0.025) {
      vec3 dGhost = normalize(d - (tanU * plateShift.y - tanV * plateShift.x) * (0.036 * refStr));
      vec3 ghostCol = sampleMultiBandSky(dGhost, galAxis, galCenter);
      vec3 iceRefractTint = vec3(0.84, 0.94, 1.06);
      col = mix(col, max(col, ghostCol * 1.38 * iceRefractTint), ghostBand * (0.42 + 0.30 * isV2));
    }
  }

  // Per-plate tonal step & smoked dark-glass Voronoi tiles (uVoidDarkening)
  if (capMask > 0.002) {
    float facetInterior = smoothstep(0.009, 0.062, edgeDist);
    col *= 1.0 + (cellHash - 0.5) * 0.16 * activeMask * (0.45 + 0.55 * refStr);
    vec3 obsidian = vec3(0.0016, 0.0024, 0.0052);
    float darkMix = facetInterior * activeMask * clamp(uVoidDarkening, 0.0, 0.92) * (1.0 - 0.30 * clamp(totalWaveHit, 0.0, 1.0));
    col = mix(col, obsidian, darkMix);
  }

  // --- Locked Palette: Zeiss Ice & Gold ---
  vec3 iceCol = vec3(0.47, 0.82, 0.96);
  vec3 goldCol = mix(vec3(0.95, 0.72, 0.39), vec3(0.98, 0.76, 0.44), humanityWarmth * 0.5 + nearMidIr * 0.35);

  float seamW = mix(0.0185, 0.0072, clamp(uOpticalFidelity, 0.0, 1.0));
  float seamT = edgeDist / max(seamW, 0.0005);
  float primarySeam = exp(-(seamT * seamT));
  float vtxProx = exp(-(edgeDist * edgeDist) / max(seamW * seamW * 3.0, 0.00005)) * smoothstep(0.24, 0.52, cellDist);

  // --- Rich Breathing Moire Interference (Apex-Centered Rings + Per-Cell Phase + Dual-Octave Hex Silk) ---
  vec3 anomalyAdd = vec3(0.0);
  if (capMask > 0.001) {
    float ringGlobalA = 0.5 + 0.5 * cos(apexTheta * 34.0 - phaseTime * 1.90);
    float ringGlobalB = 0.5 + 0.5 * cos(apexTheta * 40.5 + apexPhi * 3.0 - phaseTime * 1.35);
    float fpCell = 0.5 + 0.5 * cos(cellDist * 38.0 - phaseTime * 2.45 + cellHash * 6.2831853);
    float fpMoire = pow(max(fpCell * ringGlobalA, 0.0001), 1.70);

    // Dual-octave tangent hex lattice interference (richer in V2)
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

    float moirePattern = mix(
      fpMoire * (0.70 + 0.30 * ringGlobalB),
      mix(fpMoire, dualOctave, 0.56),
      0.32 + 0.68 * isV2
    );

    float moireGain = clamp(uMoireGain, 0.2, 1.6);

    // Color blend across causal wave pass:
    // V1/V2/V3: Zeiss Ice core transitioning to Warm Gold along causal wavefronts
    // V4: Primary warm gold wave vs secondary cerulean (Zeiss Ice) counter-wave phase echo
    vec3 standardWaveCol = mix(iceCol, goldCol, smoothstep(0.05, 0.92, hitA));
    float twinBalance = clamp(hitCounter / max(hitA + hitCounter, 0.001), 0.0, 1.0);
    vec3 v4WaveCol = mix(goldCol, iceCol, twinBalance);
    vec3 waveCol = mix(standardWaveCol, v4WaveCol, isV4);

    // Restrained continuous seam floor in V3 vs luminous crisp seams in V1/V2/V4
    float seamBase = mix(0.46, 0.14, isV3);
    float seamFlare = mix(0.95, 1.28, max(isV3, isV4));
    vec3 seamCol = mix(
      mix(iceCol, goldCol, 0.42 + 0.32 * smoothstep(0.1, 0.9, hitA)),
      mix(goldCol, iceCol, 0.25 + 0.70 * twinBalance),
      isV4
    );

    anomalyAdd += waveCol * moirePattern * cellWaveHit * 0.76 * moireGain * breathPulse * fidelityGain;
    anomalyAdd += seamCol * primarySeam * (seamBase + seamFlare * totalWaveHit) * fidelityGain;
    anomalyAdd += mix(vec3(0.96, 0.93, 0.86), iceCol, isV4 * twinBalance * 0.65) * vtxProx * (0.20 + 0.62 * totalWaveHit);

    // Subtle internal plate refractive rim highlight for V2
    if (isV2 > 0.01) {
      float bevelGlint = exp(-edgeDist * 28.0) * (1.0 - primarySeam) * (0.35 + 0.65 * totalWaveHit);
      anomalyAdd += mix(iceCol, goldCol, cellHash2) * bevelGlint * 0.42 * isV2 * refStr;
    }
  }

  // Composite anomaly inside localized FR2 cap + frontier creep/snap glow
  col += anomalyAdd * activeMask;

  vec3 frontierCol = mix(
    mix(iceCol, goldCol, 0.45 + 0.25 * isV4),
    goldCol,
    isV3 * 0.35 * clamp(totalWaveHit, 0.0, 1.0)
  );
  col += frontierCol * frontierGlow * progressGain * fidelityGain * breathPulse;
  col += mix(goldCol, iceCol, 0.35) * snapFlash * primarySeam * progressGain * mix(0.92, 1.25, isV4);

  // Subtle Sol-Centauri astern reference glow when looking astern (not part of anomaly)
  float solSpot = exp(-pow(max(acos(clamp(dot(d, solN), -0.99999, 0.99999)) / 0.038, 0.0), 2.0));
  col += vec3(0.98, 0.76, 0.42) * solSpot * 0.055;

  gl_FragColor = vec4(col, 1.0);
}
`;

export const STUDIO_STAR_VERTEX = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aPhase;
attribute float aBand; // 0=UV, 1=Visible, 2=Near-IR, 3=Mid-IR

varying vec3 vColor;
varying float vSize;
varying float vPhase;
varying float vBandVis;
varying vec3 vDir;
varying float vCellHash;

uniform float uFovScale;
uniform float uPixelRatio;
uniform float uWavelengthNorm;
uniform float uOpticalFidelity;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}

float voronoiCellHash(vec3 p) {
  vec3 n = floor(p);
  vec3 f = fract(p);
  float d1 = 8.0;
  float bestX = 0.5;
  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 g = vec3(float(i), float(j), float(k));
        vec3 o = hash33(n + g);
        vec3 r = g + (0.16 + 0.68 * o) - f;
        float d = dot(r, r);
        if (d < d1) {
          d1 = d;
          bestX = o.x;
        }
      }
    }
  }
  return bestX;
}

void main() {
  vColor = aColor;
  vPhase = aPhase;
  vec3 dir = normalize(position);
  vDir = dir;
  vCellHash = voronoiCellHash(dir * 5.6);

  float bandVis = 0.0;
  if (aBand < 0.5) {
    bandVis = 0.55 + 0.62 * (1.0 - smoothstep(0.06, 0.34, uWavelengthNorm));
  } else if (aBand < 1.5) {
    bandVis = 0.44 + 0.72 * smoothstep(0.04, 0.20, uWavelengthNorm) * (1.0 - 0.55 * smoothstep(0.58, 0.94, uWavelengthNorm));
  } else if (aBand < 2.5) {
    bandVis = 0.62 + 0.55 * smoothstep(0.34, 0.66, uWavelengthNorm);
  } else {
    bandVis = 0.30 + 0.85 * smoothstep(0.56, 0.88, uWavelengthNorm);
  }
  bandVis *= (0.85 + 0.25 * uOpticalFidelity);
  vBandVis = bandVis;

  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float size = aSize * uPixelRatio * mix(0.92, 1.75, uFovScale) * (0.58 + 0.55 * clamp(bandVis, 0.0, 1.15));
  vSize = size;
  gl_PointSize = bandVis < 0.02 ? 0.0 : clamp(size, 1.3, 42.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const STUDIO_STAR_FRAGMENT = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vSize;
varying float vPhase;
varying float vBandVis;
varying vec3 vDir;
varying float vCellHash;

uniform float uTime;
uniform float uWavelengthNorm;
uniform float uShift;
uniform float uHumanity;
uniform float uOpticalFidelity;
uniform float uAnomalyProgress;
uniform vec3 uApexDir;
uniform float uExpandCos;
uniform float uPolishMode;
uniform float uRefractionStrength;
uniform float uMoireGain;
uniform float uSurgeSpeed;
uniform float uVoidDarkening;
uniform float uPanEnergy;
uniform vec3 uSolDir;
uniform vec3 uGalAxis;
uniform vec3 uGalCenter;

void main() {
  if (vBandVis < 0.02) discard;

  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float core = exp(-r * r * 20.0);
  float halo = exp(-r * 4.4) * 0.45;

  // JWST 6-point hexagonal diffraction spikes on bright stars
  float spikeMask = smoothstep(5.5, 15.5, vSize);
  float a1 = abs(uv.y);
  float a2 = abs(uv.x * 0.866025 + uv.y * 0.5);
  float a3 = abs(uv.x * 0.866025 - uv.y * 0.5);
  float s1 = exp(-a1 * 34.0) * exp(-abs(uv.x) * 2.6);
  float s2 = exp(-a2 * 34.0) * exp(-r * 2.6);
  float s3 = exp(-a3 * 34.0) * exp(-r * 2.6);
  float spikes = (s1 + s2 + s3) * 0.56 * spikeMask;

  // Pure natural blackbody starlight baseline (100% untouched outside the anomaly cap)
  float baseTwinkle = 0.94 + 0.06 * sin(uTime * 1.4 + vPhase * 6.2831);
  vec3 tint = mix(vColor, mix(vColor, vec3(1.0, 0.74, 0.48), 0.35), smoothstep(0.45, 1.0, uWavelengthNorm));
  float intensity = (core * 1.35 + halo + spikes) * baseTwinkle * vBandVis;

  // Match FR2 jagged Voronoi cell boundary from sky shader
  vec3 starDir = normalize(vDir);
  vec3 apexN = normalize(uApexDir);
  float apexDot = clamp(dot(starDir, apexN), -1.0, 1.0);
  float shift6Seal = smoothstep(5.55, 5.98, clamp(uShift, 1.0, 6.0));
  float isV4 = smoothstep(2.5, 3.2, uPolishMode);
  float cellSpread = mix(0.145, 0.168, isV4);
  float cellThresh = uExpandCos + (vCellHash - 0.5) * cellSpread;
  float inCap = max(smoothstep(cellThresh - 0.025, cellThresh + 0.025, apexDot), shift6Seal);

  if (inCap > 0.001) {
    float prog = clamp(uAnomalyProgress, 0.15, 1.0);
    float surgeSpeed = max(uSurgeSpeed, 0.25);
    float phaseTime = uTime * 0.57 * surgeSpeed;
    float sweepSpan = min(max(1.0 - uExpandCos + 0.18, 0.24), 2.12);

    float waveDotA = 1.03 - fract(phaseTime * 0.21) * sweepSpan;
    float waveDotB = 1.03 - fract(phaseTime * 0.21 + 0.50) * sweepSpan;
    float waveDotCounter = (1.03 - sweepSpan) + fract(phaseTime * 0.21 + 0.35) * sweepSpan;

    float hitA = exp(-pow(max((apexDot - waveDotA) / 0.095, 0.0), 2.0));
    float hitB = exp(-pow(max((apexDot - waveDotB) / 0.095, 0.0), 2.0)) * 0.62;
    float hitCounter = exp(-pow(max((apexDot - waveDotCounter) / 0.088, 0.0), 2.0));
    float waveHit = clamp(hitA + mix(hitB, hitCounter * 0.92, isV4), 0.0, 1.35);

    // Smoked-glass attenuation inside cap (strongest in V3), lifted when causal wave crosses star
    float darkAtten = 1.0 - 0.68 * clamp(uVoidDarkening, 0.0, 0.92);
    float waveLift = 0.52 * waveHit;
    float capDim = mix(1.0, clamp(darkAtten + waveLift, 0.22, 1.25), inCap * prog);

    float refStr = clamp(uRefractionStrength, 0.0, 1.4);
    float moireLift = 0.85 + 0.15 * clamp(uMoireGain, 0.2, 1.6);
    float panBoost = 0.25 * clamp(uPanEnergy, 0.0, 1.0);
    float shimmer = 0.86 + (0.16 + 0.14 * refStr + panBoost) * sin(uTime * (2.4 * surgeSpeed) + vPhase * 12.566 + apexDot * 14.0);

    vec3 iceHue = vec3(0.50, 0.84, 0.98);
    vec3 goldHue = vec3(0.98, 0.74, 0.42);
    float twinMix = clamp(hitCounter / max(hitA + hitCounter, 0.001), 0.0, 1.0);
    vec3 capHue = mix(
      mix(iceHue, goldHue, smoothstep(0.1, 0.85, hitA)),
      mix(goldHue, iceHue, twinMix),
      isV4
    );

    intensity *= capDim * mix(1.0, shimmer * moireLift, inCap * prog * (0.48 + 0.36 * waveHit));
    tint = mix(tint, capHue, inCap * prog * (0.20 + 0.45 * waveHit) * (0.35 + 0.65 * (halo + spikes)));
  }

  // Keep Sol-Centauri and galactic reference uniforms referenced cleanly
  float refTouch = 1.0 + 0.0 * (uHumanity + uOpticalFidelity + dot(uSolDir, uGalAxis + uGalCenter));
  gl_FragColor = vec4(tint * intensity * refTouch, clamp(intensity, 0.0, 1.0));
}
`;

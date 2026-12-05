import{c as z,d as Me,S as at,e as At,W as Dt,A as Lt,f as Nt,L as it,g as Ot,R as qt,a as Ve,B as Ft,h as $t,M as ot,O as Ht,P as Bt,Q as Wt,C as Q,i as Vt,j as _e,k as xt,l as Gt}from"./three-elRUH5Li.js";import{_ as Yt,a as Ut,b as zt,c as jt,d as Xt,e as Kt,f as Zt,g as Qt,h as Jt,i as es,j as ts,k as ss,l as as,m as is,n as os,o as ns,p as rs,q as ls,r as ds,s as hs,t as cs,u as ps,v as us,w as ms,x as gs,y as fs,z as bs,A as ys,B as vs,C as Ss,D as ws,E as _s,F as ks,G as Es,H as Ps,I as Cs,J as Ms,K as Ts,L as Rs,M as Is,N as As,O as Ds,P as Ls,Q as Ns,R as Os,S as qs,T as Fs,U as $s,V as Hs,W as Bs,X as Ws,Y as Vs,Z as xs,$ as Gs,a0 as Ys,a1 as Us,a2 as zs,a3 as js,a4 as Xs,a5 as Ks,a6 as Zs,a7 as Qs,a8 as Js,a9 as ea,aa as ta,ab as sa,ac as aa,ad as ia,ae as oa,af as na,ag as ra,ah as la,ai as da,aj as ha,ak as ca,al as pa,am as ua,an as ma,ao as ga,ap as fa,aq as ba,ar as ya}from"./index-DoT6Xw10.js";import"./inkjs-e9SinVU-.js";const va=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Sa=`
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
`,wa=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,_a=`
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
`,ka=`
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
`,Ea=`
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
`,Pa=""+new URL("plaque_human_contour-DjKSIXOR.png",import.meta.url).href,Ca=""+new URL("plaque_return_companion-DKVfOMj8.png",import.meta.url).href,Ma=""+new URL("plaque_return_hand-D_V1S5Ys.png",import.meta.url).href,wt="instance1419_endgame_studio_r5_locked_v1",qe=[{id:"v1_balanced_facet",code:"V1",title:"Balanced C2+FR2 Etch",subtitle:"Crisp Voronoi Creep + Measured Causal Wave",description:"Locked C2 Causal Facet Wave + FR2 Voronoi Fracture Creep in Zeiss Ice & Gold: small localized patch at Forward Apex in Shift 1 expanding cleanly to ~85% sky by Shift 5 and sealing behind Sol–Centauri at Shift 6.",refractionStrength:.62,moireGain:.78,surgeSpeed:1,voidDarkening:.42,originRaDeg:226,originDecDeg:16,stageCoverage:[.06,.2,.44,.68,.86,1]},{id:"v2_deep_moire_refraction",code:"V2",title:"Deep Refraction & Silk Moiré",subtitle:"Pronounced Plate Shear + Richer Interference Bands",description:"Amplifies gravitational/cartographic coordinate slip across Voronoi cracks while sweeping dense breathing moiré interference rings along each causal wave pass.",refractionStrength:1,moireGain:1.18,surgeSpeed:.92,voidDarkening:.36,originRaDeg:226,originDecDeg:16,stageCoverage:[.07,.22,.46,.7,.87,1]},{id:"v3_dark_glass_restraint",code:"V3",title:"Smoked-Glass Restraint",subtitle:"Low-Glow Obsidian Plates + Whisper Moiré",description:"Tamps down continuous edge glow so fractured tiles sit like dark smoked glass against the void, flaring briefly only as the causal wave crosses the expanding frontier.",refractionStrength:.48,moireGain:.65,surgeSpeed:.78,voidDarkening:.72,originRaDeg:226,originDecDeg:16,stageCoverage:[.05,.18,.4,.65,.84,1]},{id:"v4_high_causal_surge",code:"V4",title:"Twin-Wave Causal Surge",subtitle:"Dual Counter-Sweeping Apex Waves + Crisp Frontier Snap",description:"Sends a primary golden astrometric pulse from Forward Apex paired with a fainter cerulean phase echo, highlighting the 20-year rest-frame lag across fractured plates.",refractionStrength:.82,moireGain:1.02,surgeSpeed:1.32,voidDarkening:.46,originRaDeg:226,originDecDeg:16,stageCoverage:[.06,.21,.45,.69,.86,1]}],Te=[{id:"d1_archetypal_diptych",code:"D1",title:"Archetypal Dual-Disk",subtitle:"E3 Evolved · Large Human Origin Disk + Clean 93-BLY Horizon Disk",metaphor:"Expands the locked Dual-Disk Diptych across the full canvas: Left Disk carries a contoured symbolic human figure encircled by four timeless archetypes (Shared Warmth, Mortal Pulse, Lineage, Starward Gaze) and curved static grooves; Right Disk simplifies Sol–Centauri, sparse Voronoi fractures, and the closed/open sky sphere.",visualFocus:"Zero domestic clutter—communicates lived humanity purely through timeless archetypal seals facing a sparse, monumental 93-BLY wall."},{id:"d2_luminous_moire",code:"D2",title:"Luminous Moiré Diptych",subtitle:"Concentric Harmonic Rings Facing Clean Silk-Moiré Sky Sphere",metaphor:"Frames the distilled symbolic figure inside concentric harmonic ripples echoing V2 silk-moiré refraction, mirrored across the center bridge by clean interference shells and bold sky fractures.",visualFocus:"Creates immediate visual symmetry between inner human resonance and the undulating V2 cosmic horizon."},{id:"d3_sacred_wedge",code:"D3",title:"D1 Human + D3 Sacred Sky (Hybrid)",subtitle:"Archetypal Human Left Disk + Sacred Geometry & Apex Wedge Right Disk",metaphor:"Pairs the clean circular Archetypal Human Left Disk (zero daily clutter, circular harmonic medallions) with the Sacred Geometry & localized Forward Apex Right Disk.",visualFocus:"Clean circular human warmth balanced directly against classical sacred geometry and outward sky expansion."},{id:"d4_monolithic_gold",code:"D4",title:"Monolithic Pure Line",subtitle:"Austere Kubrickian Minimalism · Hairline Silhouette & Bare Wall",metaphor:"Strips every superfluous tick away—just single-weight hairline contours, four spare elemental seals, Sol–Centauri, the horizon shear notch, and the clean unbroken or fractured 93-BLY ring.",visualFocus:"Maximum silence and monumentality so every single surviving or missing element carries unmistakable weight."}],Fe=[{id:"s1_plaque_wakeup",code:"S1",title:"Optical Scan -> Wake-Up Net",subtitle:"Locked · Slow-Scan Carrier Pulse Across 32-Node Survey Shell",description:"Slow-scans your museum Golden Plaque into a coherent golden-cyan carrier line, transmits a pure luminous photon wave-packet across the rotating 32-node spherical survey net toward Sol–Centauri, and ticks across the 20-year 180-mark watch ring.",durationSec:18,acts:[{startNorm:0,endNorm:.28,code:"01 // OPTICAL ENCODE",label:"SLOW-SCANNING ENGRAVED PLATE",caption:"Your surviving dream imprints and waking sky proofs dissolve into a coherent laser carrier."},{startNorm:.28,endNorm:.62,code:"02 // CARRIER TRANSIT",label:"CROSSING THE SPHERICAL NET",caption:"Neighbor hull #1420 steadies the phase line as a pure golden wave-packet departs toward Sol–Centauri."},{startNorm:.62,endNorm:1,code:"03 // 20-YEAR FREEZE",label:"10 YR OUTBOUND + 10 YR RETURN",caption:"Optical deck cools into standby static while twenty real years turn behind closed steel."}]},{id:"s2_fractured_corridor",code:"S2",title:"Fractured Sky Corridor",subtitle:"Slew Astern -> Pure Wavefront Down Sol–Centauri Aperture",description:"Turns away from the C2+FR2 fractured-moiré dome toward the shrinking dark aperture around Sol & Alpha Centauri astern, slow-scanning your plaque into an expanding light ring down the corridor.",durationSec:18,acts:[{startNorm:0,endNorm:.34,code:"01 // SLEWING ASTERN",label:"SOL–CENTAURI WINDOW",caption:"The fractured Voronoi shell closes around the horizon while two amber specks hold steady astern."},{startNorm:.34,endNorm:.72,code:"02 // CARRIER RELEASE",label:"PHOTON WAVEFRONT IN DARKNESS",caption:"Encoded carrier wavefronts expand cleanly across interstellar dust toward the twin suns."},{startNorm:.72,endNorm:1,code:"03 // SEALING THE HULL",label:"TWENTY-YEAR DEEP STANDBY",caption:"The glass frosts from the rim inward. Nothing left to adjust until the light returns."}]},{id:"s3_corridor_to_net",code:"S3",title:"Corridor Fire -> Survey Net",subtitle:"Corridor Release -> Global 32-Node 20-Year Watch",description:"Unites both outbound beats: optically encodes and fires the carrier beam past Sol–Centauri inside the fractured sky corridor, then pulls outward to track the pure photon pulse across the 32-node net.",durationSec:22,acts:[{startNorm:0,endNorm:.32,code:"01 // CORRIDOR AIM",label:"LOCKING HOME BEARING",caption:"Sights settle between closing Voronoi seams onto Sol and Alpha Centauri."},{startNorm:.32,endNorm:.66,code:"02 // WIDE-SHELL CROSSING",label:"SURVEY NET RELAY",caption:"Pulling back from the hull, the golden photon pulse threads the outer probe shell inward toward home."},{startNorm:.66,endNorm:1,code:"03 // DEEP STANDBY",label:"YEAR 0.0 -> YEAR +20.0",caption:"Cryo static settles softly while the 180-tick watch ring turns through two silent decades."}]}],$e=[{id:"k1_seam_awakening",code:"K1",title:"Seam Awakening (36s)",subtitle:"RM4 · Odyssey Blur -> Four Solemn Steps -> Lit 93-BLY Fracture Opening",metaphor:"Your composed diptych recedes into a soft, blurred deep-space background palimpsest while an alien, 41,802-year-distant humanity answers one solemn luminous step at a time across thirty-six unhurried seconds.",respondedVisual:"Blurred sent diptych fades into dark depth; I. twin suns ignite white-gold, II. sparse fracture seams light one by one, III. a luminous crossing wave wakes your symbolic human core, IV. a clean vertical light aperture opens the wall.",silentVisual:"Blurred plate cools into steel-slate darkness while one surgical scan writes bare monochrome telemetry: 0x00 // RECEIPT ARCHIVED.",driftVisual:"Blurred Left Disk lingers warmly in dark space while twin stars stay unlit and distant #1420 breathes quietly beside you.",durationSec:36,phases:[{code:"04 // CARRIER RETURN",label:"DEFOCUSING SENT PLATE · +20.0 YR",caption:"Your sent diptych fades into distant optical memory as an alien carrier awakens."},{code:"05 // KUBRICKIAN RESPONSE",label:"STEP-BY-STEP TRANSMISSION",caption:"Across forty-one millennia, no words return—only four slow signs of recognition."}],steps:[{startNorm:.14,endNorm:.34,numeral:"I",title:"ORIGIN",whisper:"I · ORIGIN — Two home suns ignite cleanly inside your blurred sky map."},{startNorm:.34,endNorm:.56,numeral:"II",title:"THE WALL",whisper:"II · THE WALL — One by one, the fracture seams answer in pale gold."},{startNorm:.56,endNorm:.78,numeral:"III",title:"CROSSING",whisper:"III · CROSSING — A living wave traverses the void toward your human disk."},{startNorm:.78,endNorm:1,numeral:"IV",title:"THE OPENING",whisper:"IV · THE OPENING — They heard who you are, and answered across the wall."}]},{id:"k2_monolithic_pulses",code:"K2",title:"Monolithic Pulses (36s)",subtitle:"Stark Vertical Axis -> Three Slow Expanding Rings -> Horizon Chord",metaphor:"A stark Kubrickian vertical axis divides the blurred background diptych, unfolding three deliberate optical pulses that align alien geometry with the faint blurred contour of a solitary human life.",respondedVisual:"I. vertical 1:4:9 golden axis rises; II. three vast concentric rings expand across the screen with deliberate silences; III. an eerie mirrored halo crowns the blurred human silhouette; IV. one horizon light-band joins both disks.",silentVisual:"Single cold cyan vertical calibration line bisects dark static—zero pulse rings.",driftVisual:"Soft amber echo rests inside the blurred Left Disk beside #1420 with dark center axis.",durationSec:36,phases:[{code:"04 // CARRIER RETURN",label:"DEFOCUSING SENT PLATE · +20.0 YR",caption:"Sent plate dissolves softly into dark glass as carrier resonance locks."},{code:"05 // MONOLITHIC ANSWER",label:"FOUR MEASURED MOVEMENTS",caption:"Patient cosmic intervals test the distance before speaking back."}],steps:[{startNorm:.14,endNorm:.34,numeral:"I",title:"THE AXIS",whisper:"I · THE AXIS — Pure gold proportion bisects the blurred memory of your message."},{startNorm:.34,endNorm:.56,numeral:"II",title:"CADENCE",whisper:"II · CADENCE — Three deliberate waves cross the void between silences."},{startNorm:.56,endNorm:.78,numeral:"III",title:"KINSHIP",whisper:"III · KINSHIP — A crystalline crown steadies above the blurred human figure."},{startNorm:.78,endNorm:1,numeral:"IV",title:"CHORD",whisper:"IV · CHORD — One sweeping horizon crescent binds origin to containment."}]},{id:"k3_kintsugi_constellation",code:"K3",title:"Four Signs Across Silence (36s)",subtitle:"Minimalist Sequence · Two Suns -> Fracture -> Organic Wave -> Whole Ring",metaphor:"Strictly one solitary luminous emblem emerges every eight seconds over the dimmed blurred plate: Proof that Earth mapped the enclosure, placed itself at center, and traced a living wave back to you.",respondedVisual:"Four austere golden gestures draw slowly without clutter, culminating in one unbroken outer halo surrounding both blurred disks.",silentVisual:"Only a stark corner crosshair locks cleanly over dimmed ash glass before channel closes.",driftVisual:"First faint hearth arc glows inside the blurred Left Disk; subsequent cosmic signs remain dark.",durationSec:36,phases:[{code:"04 // CARRIER RETURN",label:"DEFOCUSING SENT PLATE · +20.0 YR",caption:"Your outbound diptych dims into soft optical backdrop."},{code:"05 // FOUR SIGNS",label:"MINIMALIST REPLY SEQUENCE",caption:"Four sparse strokes resolve one every eight seconds across empty darkness."}],steps:[{startNorm:.14,endNorm:.34,numeral:"I",title:"TWO SUNS",whisper:"I · TWO SUNS — Light gathers slowly at the twin center of the blurred sky."},{startNorm:.34,endNorm:.56,numeral:"II",title:"THE FRACTURE",whisper:"II · THE FRACTURE — A single bright fault-line traces across the outer cosmos."},{startNorm:.56,endNorm:.78,numeral:"III",title:"LIVING WAVE",whisper:"III · LIVING WAVE — An organic golden pulse bridges both blurred hemispheres."},{startNorm:.78,endNorm:1,numeral:"IV",title:"ENCLOSURE BOUND",whisper:"IV · ENCLOSURE BOUND — One serene ring surrounds both worlds together."}]},{id:"k4_threshold_dawn",code:"K4",title:"Threshold Dawn (40s)",subtitle:"Locked Odyssey Study · Two Half-Circles & Converging Signal Dots",metaphor:"Forty solemn seconds: a luminous golden crescent rises on the right sky disk, discrete signal dots gather toward center without hesitation, and a matching dawn rim cradles your blurred human silhouette—authoritative, cryptic, yet unmistakably human.",respondedVisual:"I. first horizon dawn arc; II. clean converging signal dots travel inward toward center; III. measured cadence bridges the gap; IV. twin half-circle solar rim cradles the blurred human form.",silentVisual:"Flat cold twilight beam scans empty blurred static and logs 0x00 acknowledgement.",driftVisual:"Far-off #1420 glows tenderly while twin home suns sleep below the horizon.",durationSec:40,phases:[{code:"04 // CARRIER RETURN",label:"DEFOCUSING SENT PLATE · +20.0 YR",caption:"Dark glass thaws onto the dim blurred echo of your Dual-Disk plate."},{code:"05 // THRESHOLD DAWN",label:"FORTY-SECOND ORBITAL REVEAL",caption:"Forty-one millennia answer without haste, like dawn touching dark water."}],steps:[{startNorm:.14,endNorm:.34,numeral:"I",title:"FIRST LIGHT",whisper:"I · FIRST LIGHT — Beyond the blurred horizon, an answer begins without hesitation."},{startNorm:.34,endNorm:.56,numeral:"II",title:"SIGNAL GATHERING",whisper:"II · SIGNAL GATHERING — Measured pulses draw inward from the dawn arc, building a steady carrier."},{startNorm:.56,endNorm:.78,numeral:"III",title:"RECOGNITION",whisper:"III · RECOGNITION — They know the wall is there. They know who sent the plate."},{startNorm:.78,endNorm:1,numeral:"IV",title:"THRESHOLD DAWN",whisper:"IV · THRESHOLD DAWN — A deeper reply is still unfolding; it will take years to read, yet its intent is unmistakable."}]}],pe=[{id:"phantom_spouse",tagLabel:"[RELATION:SPOUSE_01]",roomTitle:"Sunday Kitchen",objectCue:"Shared Warmth",archetypeTitle:"Shared Warmth",archetypeKey:"vesica",soundLabel:"Soft rain & domestic murmur",soundCue:"rec_rain_mug",imageKey:"dream_spouse_impasto",glyphKey:"chipped_mug",accentColor:"#ebb062",plaqueCaption:"Two lives held inside one quiet circle—tenderness without words.",humanWeight:1},{id:"phantom_younger_self",tagLabel:"[RELATION:SELF_PRE_TRANSFER]",roomTitle:"Morning Mirror",objectCue:"Mortal Pulse",archetypeTitle:"Mortal Pulse",archetypeKey:"helix",soundLabel:"Steady heartbeat & breath",soundCue:"rec_mirror_watch",imageKey:"dream_younger_self_impasto",glyphKey:"wristwatch",accentColor:"#dfd2b5",plaqueCaption:"Finite biological rhythm—fragile, unhurried, and alive.",humanWeight:.9},{id:"phantom_parent",tagLabel:"[RELATION:PROGENITOR_01]",roomTitle:"Quiet Room",objectCue:"Lineage",archetypeTitle:"Lineage",archetypeKey:"lineage",soundLabel:"Evening room resonance",soundCue:"rec_radiator_glasses",imageKey:"dream_parent_impasto",glyphKey:"glasses",accentColor:"#b9ad84",plaqueCaption:"Generations folded gently one inside another across time.",humanWeight:.95},{id:"phantom_afternoon_stranger",tagLabel:"[RELATION:ANOMALY_ENCOUNTER]",roomTitle:"Late Afternoon",objectCue:"Starward Gaze",archetypeTitle:"Starward Gaze",archetypeKey:"gaze",soundLabel:"Distant bell & open sky",soundCue:"rec_tram_ticket",imageKey:"dream_afternoon_stranger_impasto",glyphKey:"transit_ticket",accentColor:"#8fb4cc",plaqueCaption:"Turning an unhurried human eye upward toward passing light.",humanWeight:.8}],He=[{id:"obs_sol_bearing",code:"CON-02",label:"Sol–Centauri Bearing (10.0 LY)",shift:1,glyphKind:"sol_bearing",proofWeight:.2,plaqueCaption:"Astern reference vector tying the probe back to home."},{id:"obs_j1419_notch",code:"LNS-04",label:"Cluster J1419-A Horizon Notch",shift:1,glyphKind:"j1419_notch",proofWeight:.22,plaqueCaption:"First straight discontinuity behind z > 5 lensing arcs."},{id:"obs_phase_dipole",code:"DSP-05",label:"20-Year Causal Phase Dipole",shift:5,glyphKind:"phase_dipole",proofWeight:.3,plaqueCaption:"+10 yr forward apex / -10 yr astern synchronous wavefront."},{id:"obs_closed_shell",code:"SEM-17",label:"Closed 93-BLY Voronoi Sphere",shift:6,glyphKind:"closed_shell",proofWeight:.32,plaqueCaption:"Full antipodal C2+FR2 enclosure centered on Sol–Centauri."}],ae=[{id:"sweet_spot",label:"Sweet Spot · Equilibrium",subtitle:"72% H% · 84% Proof · 3 Dream Recordings",description:"One careful memory prune cleared the IR optics enough to seal the 93-BLY shell while keeping three living dream recordings braided into the Golden Plaque.",runState:{presetId:"sweet_spot",humanity:72,maxHumanity:72,anomalyProgress:84,primarySiblingH:48,secondarySiblingFound:!0,crudeSmileyForced:!1,elapsedRealYears:27.5,prunedPersonaIds:["phantom_afternoon_stranger"],includedRecordingIds:["phantom_spouse","phantom_younger_self","phantom_parent"],includedObservationIds:["obs_sol_bearing","obs_j1419_notch","obs_phase_dipole","obs_closed_shell"]}},{id:"cold_complete",label:"Cold Complete · Silence",subtitle:"18% H% · 96% Proof · All Rooms Pruned",description:"Every room compressed downward (90 -> 18%) for razor-sharp proof. All four dream grooves sit hollow—leaving only pure mathematical coordinates.",runState:{presetId:"cold_complete",humanity:18,maxHumanity:18,anomalyProgress:96,primarySiblingH:76,secondarySiblingFound:!0,crudeSmileyForced:!1,elapsedRealYears:27.5,prunedPersonaIds:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],includedRecordingIds:[],includedObservationIds:["obs_sol_bearing","obs_j1419_notch","obs_phase_dipole","obs_closed_shell"]}},{id:"whole_incomplete",label:"Whole Mind · Unproven",subtitle:"90% H% · 56% Proof · Zero Prunes",description:"Refused every cut, keeping all four dream recordings intact—yet optical haze prevented closing the 20-year dipole and full 93-BLY enclosure.",runState:{presetId:"whole_incomplete",humanity:90,maxHumanity:90,anomalyProgress:56,primarySiblingH:26,secondarySiblingFound:!1,crudeSmileyForced:!0,elapsedRealYears:27.5,prunedPersonaIds:[],includedRecordingIds:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],includedObservationIds:["obs_sol_bearing","obs_j1419_notch"]}}],Ta=new Map(pe.map(i=>[i.id,i])),Ra=new Map(He.map(i=>[i.id,i]));function ne(i){const e=new Set(i.prunedPersonaIds);return i.includedRecordingIds.filter(t=>!e.has(t)).map(t=>Ta.get(t)).filter(t=>!!t)}function he(i){return i.includedObservationIds.map(e=>Ra.get(e)).filter(e=>!!e)}function Z(i){const e=ne(i),t=he(i),s=i.humanity/90*.52+e.reduce((c,m)=>c+m.humanWeight,0)*.14,a=t.reduce((c,m)=>c+m.proofWeight,0),r=i.anomalyProgress/100*.55+a*.45,o=Math.max(.01,s+r),n=Math.max(.04,Math.min(.96,s/o)),d=i.anomalyProgress>=75&&t.length>=3&&t.some(c=>c.id==="obs_closed_shell"||c.id==="obs_phase_dipole"),l=i.humanity>=45&&e.length>=1;if(d&&l){const c=e.map(u=>u.objectCue).join(", "),m=i.anomalyProgress>=82&&e.length>=3&&i.humanity>=60;return{replyState:"responded",endingId:"ending_sweet_spot",title:m?"PLAQUE ANSWERED · UNMISTAKABLE RECOGNITION":"PLAQUE ANSWERED · PARTIAL DECODING AHEAD",eyebrow:"ENDING · 41,802 YEARS BRIDGED BY VISUAL + HUMAN IMPRINT",balanceRatio:n,balanceZone:"balanced",balanceLabel:`Equilibrium · ${e.length} Dream Imprints + ${t.length} Sky Proofs`,symbolicSummary:m?`Your Dual-Disk Plaque carried both the closed C2+FR2 enclosure and the lived warmth of ${c}. Across forty-one millennia, they confirm without hesitation: they already know the wall is there, and they know who sent the plate—even as the fuller reply continues arriving beyond this watch.`:`Your plaque balanced ${c} against the outer proofs cleanly enough to cross the gap. An authoritative signal answers back—dense, cryptic, requiring years more to finish decoding—yet leaving no doubt they understood who you are.`,eerieCodaLine:m?"They already know about the wall. The first half merely said: we heard you.":"It will take another lifetime to unfold every harmonic inside their answer—yet you already know what they meant.",siblingLine:i.primarySiblingH<=32?`Neighbor #1420 cut down to ${i.primarySiblingH}% warmth and registers only the timestamp: "Carrier acknowledged."`:`Neighbor #1420 (${i.primarySiblingH}% warmth) whispers across 14 light-minutes: "They actually recognized the groove."`,caretakerLog:i.crudeSmileyForced?"CARETAKER LOG: :-) // Inbound non-automated carrier verified at +20.0 yr.":"CARETAKER LOG: Inbound non-automated modulation verified at +20.0 yr."}}if(d&&!l)return{replyState:"silent_archive",endingId:"ending_cold_complete",title:"COLD TELEMETRY · SILENT ARCHIVE",eyebrow:"ENDING · COMPLETE PROOF · ZERO HUMAN MARK",balanceRatio:n,balanceZone:"too_cold",balanceLabel:`Too Cold · ${e.length} Dream Imprints · ${t.length} Sky Proofs`,symbolicSummary:"Your plaque delivered razor-sharp coordinates for the 93-BLY enclosure, but every dream groove on the human half sat hollowed out. Automated filters logged the math and closed the line.",eerieCodaLine:"Twenty years for a sterile checksum. Out here, perfection sounds identical to talking to an empty room.",siblingLine:i.primarySiblingH>=60?`Neighbor #1420 (${i.primarySiblingH}% warmth) lingers on static: "You solved the sky and left yourself off the plate."`:`Neighbor #1420 (${i.primarySiblingH}% warmth) signs off cleanly: "Proof archived. Closing watch."`,caretakerLog:"CARETAKER LOG: Telemetry receipt confirmed [0x00]. Zero emotional drift remaining."};const h=e.map(c=>c.objectCue).join(", ")||"warm rooms";return{replyState:"warm_drift",endingId:"ending_whole_incomplete",title:"WHOLE WARMTH · UNFINISHED SPHERE",eyebrow:"ENDING · HUMAN ARCHIVE INTACT · ENCLOSURE OPEN",balanceRatio:n,balanceZone:"unproven",balanceLabel:`Unproven Horizon · ${e.length} Dream Imprints · ${t.length} Sky Proofs`,symbolicSummary:`You kept ${h} vivid at ${i.humanity}% warmth, sending a deeply human Voyager plate—yet the right half lacked the closed 93-BLY proof. Sol–Centauri sends no formal reply; the watch drifts peacefully into dark.`,eerieCodaLine:"Maybe the next watch will finish drawing the sphere. Tonight, the mug on the kitchen table stays warm a little longer.",siblingLine:i.primarySiblingH<=32?`Neighbor #1420 (${i.primarySiblingH}% warmth) keeps the channel open a beat: "We ran too short on clarity. Leave the plate for #1421."`:`Neighbor #1420 (${i.primarySiblingH}% warmth) murmurs back: "At least we kept the kitchens intact."`,caretakerLog:i.crudeSmileyForced?"CARETAKER LOG: :-) // Partial hull transmission. Memory preservation nominal.":"CARETAKER LOG: Partial hull transmission. Memory preservation nominal."}}const Ia=Object.assign({"../../../assets/characters/dream_afternoon_stranger_armrest.webp":aa,"../../../assets/characters/dream_afternoon_stranger_beat2.webp":sa,"../../../assets/characters/dream_afternoon_stranger_beat3_strained.webp":ta,"../../../assets/characters/dream_afternoon_stranger_beat3_warm.webp":ea,"../../../assets/characters/dream_afternoon_stranger_impasto.webp":Js,"../../../assets/characters/dream_afternoon_stranger_ticket.webp":Qs,"../../../assets/characters/dream_afternoon_stranger_turn.webp":Zs,"../../../assets/characters/dream_parent_beat2_a.webp":Ks,"../../../assets/characters/dream_parent_beat2_b.webp":Xs,"../../../assets/characters/dream_parent_beat3_strained.webp":js,"../../../assets/characters/dream_parent_beat3_warm.webp":zs,"../../../assets/characters/dream_parent_farewell.webp":Us,"../../../assets/characters/dream_parent_glasses.webp":Ys,"../../../assets/characters/dream_parent_impasto.webp":Gs,"../../../assets/characters/dream_parent_reach.webp":xs,"../../../assets/characters/dream_parent_window.webp":Vs,"../../../assets/characters/dream_rival_beat2.webp":Ws,"../../../assets/characters/dream_rival_beat3_strained.webp":Bs,"../../../assets/characters/dream_rival_beat3_warm.webp":Hs,"../../../assets/characters/dream_rival_calipers.webp":$s,"../../../assets/characters/dream_rival_crossed.webp":Fs,"../../../assets/characters/dream_rival_impasto.webp":qs,"../../../assets/characters/dream_rival_point.webp":Os,"../../../assets/characters/dream_skeptic_back.webp":Ns,"../../../assets/characters/dream_skeptic_beat2.webp":Ls,"../../../assets/characters/dream_skeptic_beat3_strained.webp":Ds,"../../../assets/characters/dream_skeptic_beat3_warm.webp":As,"../../../assets/characters/dream_skeptic_glass.webp":Is,"../../../assets/characters/dream_skeptic_impasto.webp":Rs,"../../../assets/characters/dream_skeptic_lean.webp":Ts,"../../../assets/characters/dream_spouse_beat2_a.webp":Ms,"../../../assets/characters/dream_spouse_beat2_b.webp":Cs,"../../../assets/characters/dream_spouse_beat3_strained.webp":Ps,"../../../assets/characters/dream_spouse_beat3_warm.webp":Es,"../../../assets/characters/dream_spouse_farewell.webp":ks,"../../../assets/characters/dream_spouse_impasto.webp":_s,"../../../assets/characters/dream_spouse_lean.webp":ws,"../../../assets/characters/dream_spouse_mug.webp":Ss,"../../../assets/characters/dream_spouse_window.webp":vs,"../../../assets/characters/dream_technician_beat2.webp":ys,"../../../assets/characters/dream_technician_beat3_strained.webp":bs,"../../../assets/characters/dream_technician_beat3_warm.webp":fs,"../../../assets/characters/dream_technician_glance.webp":gs,"../../../assets/characters/dream_technician_impasto.webp":ms,"../../../assets/characters/dream_technician_rail.webp":us,"../../../assets/characters/dream_technician_sip.webp":ps,"../../../assets/characters/dream_upload_witness_beat2.webp":cs,"../../../assets/characters/dream_upload_witness_beat3_strained.webp":hs,"../../../assets/characters/dream_upload_witness_beat3_warm.webp":ds,"../../../assets/characters/dream_upload_witness_cup.webp":ls,"../../../assets/characters/dream_upload_witness_impasto.webp":rs,"../../../assets/characters/dream_upload_witness_lean.webp":ns,"../../../assets/characters/dream_upload_witness_listen.webp":os,"../../../assets/characters/dream_waiting_room_beat2.webp":is,"../../../assets/characters/dream_waiting_room_beat3_strained.webp":as,"../../../assets/characters/dream_waiting_room_beat3_warm.webp":ss,"../../../assets/characters/dream_waiting_room_coin.webp":ts,"../../../assets/characters/dream_waiting_room_impasto.webp":es,"../../../assets/characters/dream_waiting_room_leanback.webp":Jt,"../../../assets/characters/dream_waiting_room_lookup.webp":Qt,"../../../assets/characters/dream_younger_self_beat2.webp":Zt,"../../../assets/characters/dream_younger_self_beat3_strained.webp":Kt,"../../../assets/characters/dream_younger_self_beat3_warm.webp":Xt,"../../../assets/characters/dream_younger_self_impasto.webp":jt,"../../../assets/characters/dream_younger_self_sink.webp":zt,"../../../assets/characters/dream_younger_self_watch.webp":Ut,"../../../assets/characters/dream_younger_self_wipe.webp":Yt}),Aa=Object.assign({"../../../assets/astro/hubble_sombrero_galaxy.webp":ya,"../../../assets/astro/hubble_udf.webp":ba,"../../../assets/astro/hubble_whirlpool_m51.webp":fa,"../../../assets/astro/jwst_carina_nebula.webp":ga,"../../../assets/astro/jwst_cartwheel_galaxy.webp":ma,"../../../assets/astro/jwst_cassiopeia_a.webp":ua,"../../../assets/astro/jwst_crab_nebula.webp":pa,"../../../assets/astro/jwst_horsehead_nebula.webp":ca,"../../../assets/astro/jwst_pillars_of_creation.webp":ha,"../../../assets/astro/jwst_rho_ophiuchi.webp":da,"../../../assets/astro/jwst_ring_nebula.webp":la,"../../../assets/astro/jwst_smacs0723.webp":ra,"../../../assets/astro/jwst_southern_ring.webp":na,"../../../assets/astro/jwst_stephans_quintet.webp":oa,"../../../assets/astro/jwst_tarantula_nebula.webp":ia}),Da=Object.assign({"../../../assets/studio/plaque_human_classical.png":Pa,"../../../assets/studio/plaque_return_companion.png":Ca,"../../../assets/studio/plaque_return_hand.png":Ma}),nt=new Set(["dream_spouse_impasto","dream_younger_self_impasto","dream_parent_impasto","dream_afternoon_stranger_impasto","jwst_smacs0723","hubble_udf","plaque_human_classical","plaque_return_hand","plaque_return_companion"]);function xe(i){return(i.split("/").pop()??i).replace(/\.(webp|png)$/i,"")}function La(i){const e={images:{},ready:!1},t=[...Object.entries(Ia).map(([n,d])=>[xe(n),d]),...Object.entries(Aa).map(([n,d])=>[xe(n),d]),...Object.entries(Da).map(([n,d])=>[xe(n),d])],s=t.filter(([n])=>nt.has(n)),a=t.filter(([n])=>!nt.has(n));let r=s.length;const o=n=>{if(r-=1,n&&i?.(),r<=0&&!e.ready){e.ready=!0,i?.();for(const[d,l]of a){const h=e.images[d];h&&!h.src&&(h.src=l)}}};for(const[n]of t){const d=new Image;d.decoding="async",e.images[n]=d}if(s.length===0)return e.ready=!0,i?.(),e;for(const[n,d]of s){const l=e.images[n],h=n.startsWith("plaque_");l.onload=()=>o(h),l.onerror=()=>o(!1),l.src=d}return e}function _t(){return{selectedAnomalyPolish:"v2_deep_moire_refraction",selectedPlaqueDesign:"d3_sacred_wedge",selectedOutboundAnim:"s1_plaque_wakeup",selectedSymbolicReply:"k4_threshold_dawn",notes:{},directorSummaryNote:"",updatedAt:new Date().toISOString()}}function Na(){const i=_t();try{const e=localStorage.getItem(wt);if(!e)return i;const t=JSON.parse(e);return{selectedAnomalyPolish:qe.some(s=>s.id===t.selectedAnomalyPolish)?t.selectedAnomalyPolish:i.selectedAnomalyPolish,selectedPlaqueDesign:Te.some(s=>s.id===t.selectedPlaqueDesign)?t.selectedPlaqueDesign:i.selectedPlaqueDesign,selectedOutboundAnim:Fe.some(s=>s.id===t.selectedOutboundAnim)?t.selectedOutboundAnim:i.selectedOutboundAnim,selectedSymbolicReply:$e.some(s=>s.id===t.selectedSymbolicReply)?t.selectedSymbolicReply:i.selectedSymbolicReply,notes:t.notes&&typeof t.notes=="object"?{...t.notes}:{},directorSummaryNote:typeof t.directorSummaryNote=="string"?t.directorSummaryNote:"",updatedAt:typeof t.updatedAt=="string"?t.updatedAt:i.updatedAt}}catch{return i}}function Oa(i){try{const e={...i,updatedAt:new Date().toISOString()};localStorage.setItem(wt,JSON.stringify(e))}catch{}}function Y(i){return qe.find(e=>e.id===i)??qe[0]}function ve(i){return Te.find(e=>e.id===i)??Te[0]}function Se(i){return Fe.find(e=>e.id===i)??Fe[0]}function ce(i){return $e.find(e=>e.id===i)??$e[0]}function Ge(i,e){const t=Y(i.selectedAnomalyPolish),s=ve(i.selectedPlaqueDesign),a=Se(i.selectedOutboundAnim),r=ce(i.selectedSymbolicReply),o=Z(e),n=["# Endgame Studio Round 5 · Direction Brief",`Updated: ${i.updatedAt}`,"","## 1. Selected Round 5 Direction",`- **01 · Anomaly Polish (C2 + FR2 · Zeiss Ice & Gold):** [${t.code}] ${t.title}`,`- **02 · Dual-Disk Diptych Composition:** [${s.code}] ${s.title}`,`- **03a · Outbound Optical Send:** [${a.code}] ${a.title}`,`- **03b · Odyssey Slow-Reveal Response:** [${r.code}] ${r.title}`,"","## 2. Active Scenario Preview",`- **Scenario:** ${e.presetId} (${e.humanity}% H% · ${e.anomalyProgress}% Proof)`,`- **Dream Recordings on Plaque:** ${e.includedRecordingIds.join(", ")||"None (Hollow)"}`,`- **Waking Observations on Plaque:** ${e.includedObservationIds.join(", ")||"None"}`,`- **Balance Verdict:** ${o.balanceLabel}`,`- **Resolved Outcome:** ${o.title} [${o.replyState}]`],d=Object.entries(i.notes).filter(([,l])=>l&&l.trim());if(d.length>0){n.push("","## 3. Candidate Notes");for(const[l,h]of d)n.push(`- **${l}:** ${h.trim()}`)}return i.directorSummaryNote.trim()&&n.push("","## 4. Director General Notes",i.directorSummaryNote.trim()),n.join(`
`)}const Ye={v1_balanced_facet:0,v2_deep_moire_refraction:1,v3_dark_glass_restraint:2,v4_high_causal_surge:3},U={primary:"#7ac8eb",secondary:"#ebb062",soft:"rgba(122, 200, 235, 0.36)"},qa=[.95,.78,.24,-.36,-.72,-1.08],Be=[.06,.2,.44,.68,.86,1];function D(i,e,t){return Math.max(e,Math.min(t,i))}function Re(i,e,t,s=new z){const a=Me.degToRad(i),r=Me.degToRad(e);return s.set(t*Math.cos(r)*Math.sin(a),t*Math.sin(r),-t*Math.cos(r)*Math.cos(a))}function Fa(i){const e=i.clone().normalize(),t=Me.radToDeg(Math.asin(D(e.y,-1,1)));return{raDeg:(Me.radToDeg(Math.atan2(e.x,-e.z))+360)%360,decDeg:t}}const Qe=46,kt=-16,Le=226,Ne=16,Ue=Re(Qe,kt,1).normalize(),ge=Re(Le,Ne,1).normalize(),ze=Re(192.8595,27.1283,1).normalize(),rt=Re(266.405,-28.936,1).normalize(),fe=3e3,je=880,$a=[[.84,.16],[.58,.22],[.88,.44],[.64,.5],[.36,.28],[.42,.68],[.78,.78],[.18,.48],[.16,.82]];function lt(i,e){const t=Y(e),s=D(i,1,6)-1,a=Math.min(4,Math.floor(s)),r=s-a,o=t.stageCoverage[a]??Be[a],n=t.stageCoverage[a+1]??Be[a+1];return D(o+(n-o)*r,.04,1)}function dt(i,e){const t=Y(e),s=D(i,1,6)-1,a=Math.min(4,Math.floor(s)),r=s-a,o=l=>{if(l>=5)return-1.08;const h=qa[l],c=(t.stageCoverage[l]??Be[l])-Be[l];return D(h-c*1.4,-.95,.975)},n=o(a),d=o(a+1);return n+(d-n)*r}class ht{assets;audio;container=null;rootEl=null;overlayCanvas=null;overlayCtx=null;dreamWrap=null;dreamCanvas=null;dreamCtx=null;dreamHeaderEl=null;renderer=null;scene=null;camera=null;skyMat=null;starMat=null;skyNoiseRT=null;disposableGeos=[];disposableMats=[];resizeObserver=null;rafId=0;lastFrameTime=performance.now();elapsedSec=0;visible=!0;autoOrbit=!1;disposed=!1;panEnergy=.25;viewW=960;viewH=540;dpr=1;yawDeg=Le;pitchDeg=Ne;targetYawDeg=Le;targetPitchDeg=Ne;fovDeg=58;targetFovDeg=58;isDragging=!1;lastPointerX=0;lastPointerY=0;activePointers=new Map;pinchStartDist=0;pinchStartFov=58;params={polishId:"v1_balanced_facet",shift:2,wavelengthNm:1460,humanity:72,anomalyProgress:64,showDreamBleed:!0};_lookTarget=new z;_projVec=new z;_camForward=new z;_camRight=new z;_camUp=new z;_frontierVec=new z;_apexRight=new z;_apexUp=new z;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>this.handlePointerUp(e);onWheelBound=e=>this.handleWheel(e);constructor(e,t){this.assets=e,this.audio=t;const s=new z(0,1,0);this._apexRight.crossVectors(s,ge).normalize(),this._apexUp.crossVectors(ge,this._apexRight).normalize()}mount(e){if(this.disposed)return;if(this.container===e&&this.rootEl){this.resize();return}this.teardownScene(),this.container=e;const t=document.createElement("div");t.style.position="relative",t.style.width="100%",t.style.height="100%",t.style.overflow="hidden",t.style.background="#05070c",t.style.touchAction="none",t.style.userSelect="none",e.appendChild(t),this.rootEl=t,this.viewW=Math.max(1,e.clientWidth||960),this.viewH=Math.max(1,e.clientHeight||540),this.dpr=Math.min(window.devicePixelRatio||1,2),this.initWebGL(t);const s=document.createElement("canvas");s.style.position="absolute",s.style.inset="0",s.style.width="100%",s.style.height="100%",s.style.pointerEvents="none",t.appendChild(s),this.overlayCanvas=s,this.overlayCtx=s.getContext("2d");const a=document.createElement("div");a.style.position="absolute",a.style.right="14px",a.style.bottom="14px",a.style.width="clamp(176px, 28%, 312px)",a.style.aspectRatio="16 / 10",a.style.borderRadius="8px",a.style.overflow="hidden",a.style.border="1px solid rgba(235, 176, 98, 0.38)",a.style.background="rgba(6, 9, 15, 0.90)",a.style.boxShadow="0 10px 30px rgba(0, 0, 0, 0.62)",a.style.pointerEvents="none",a.style.display=this.params.showDreamBleed===!1?"none":"block";const r=document.createElement("canvas");r.style.width="100%",r.style.height="100%",r.style.display="block",a.appendChild(r);const o=document.createElement("div");o.style.position="absolute",o.style.left="8px",o.style.top="6px",o.style.right="8px",o.style.display="flex",o.style.justifyContent="space-between",o.style.alignItems="center",o.style.fontFamily="'JetBrains Mono', ui-monospace, monospace",o.style.fontSize="9.5px",o.style.letterSpacing="0.08em",o.style.color="rgba(235, 224, 200, 0.92)",o.style.textShadow="0 1px 3px rgba(0,0,0,0.9)",a.appendChild(o),t.appendChild(a),this.dreamWrap=a,this.dreamCanvas=r,this.dreamCtx=r.getContext("2d"),this.dreamHeaderEl=o,t.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),t.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e)),this.resize(),this.syncUniforms(),this.startLoop()}setParams(e){const t=Math.abs(e.wavelengthNm-this.params.wavelengthNm)>4,s=Math.abs(e.shift-this.params.shift)>.04,a=e.polishId!==this.params.polishId;(t||s||a)&&(this.panEnergy=D(this.panEnergy+.55,0,1)),this.params={...this.params,...e,showDreamBleed:e.showDreamBleed!==void 0?e.showDreamBleed:this.params.showDreamBleed},this.dreamWrap&&(this.dreamWrap.style.display=this.params.showDreamBleed===!1?"none":"block"),this.syncUniforms(),this.audio.setAnomalyAmbience(D((this.params.shift-1)/5,0,1),D((this.params.wavelengthNm-200)/1600,0,1),D(this.params.humanity/100,0,1))}slewToPreset(e){if(e==="apex")this.targetYawDeg=Le,this.targetPitchDeg=Ne,this.targetFovDeg=58;else if(e==="sol")this.targetYawDeg=Qe,this.targetPitchDeg=kt,this.targetFovDeg=58;else if(e==="frontier"){const t=dt(this.params.shift,this.params.polishId),s=this.params.shift>=5.85?Me.degToRad(168):Math.acos(D(t,-.995,.995)),a=Math.sin(s),r=Math.cos(s);this._frontierVec.copy(ge).multiplyScalar(r).addScaledVector(this._apexRight,a*.86).addScaledVector(this._apexUp,a*.51).normalize();const{raDeg:o,decDeg:n}=Fa(this._frontierVec);this.targetYawDeg=o,this.targetPitchDeg=D(n,-84,84),this.targetFovDeg=this.params.shift<2.2?52:58}else this.targetYawDeg=(Qe+90)%360,this.targetPitchDeg=0,this.targetFovDeg=64;this.panEnergy=D(this.panEnergy+.72,0,1),this.audio.playCue("tick",.65)}setAutoOrbit(e){this.autoOrbit=e}setVisible(e){this.visible=e,this.rootEl&&(this.rootEl.style.display=e?"block":"none"),e&&!this.disposed?(this.resize(),this.startLoop()):!e&&this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0)}resize(){if(!this.container||this.disposed)return;const e=this.container.getBoundingClientRect();if(this.viewW=Math.max(1,Math.floor(e.width||this.container.clientWidth||960)),this.viewH=Math.max(1,Math.floor(e.height||this.container.clientHeight||540)),this.dpr=Math.min(window.devicePixelRatio||1,2),this.renderer&&this.camera&&(this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.viewW,this.viewH,!1),this.camera.aspect=this.viewW/this.viewH,this.camera.updateProjectionMatrix()),this.starMat&&(this.starMat.uniforms.uPixelRatio.value=this.dpr),this.overlayCanvas&&(this.overlayCanvas.width=Math.max(1,Math.floor(this.viewW*this.dpr)),this.overlayCanvas.height=Math.max(1,Math.floor(this.viewH*this.dpr))),this.dreamCanvas&&this.dreamWrap){const t=Math.max(160,Math.floor(this.dreamWrap.clientWidth||260)),s=Math.max(100,Math.floor(this.dreamWrap.clientHeight||162));this.dreamCanvas.width=Math.floor(t*this.dpr),this.dreamCanvas.height=Math.floor(s*this.dpr)}}dispose(){this.disposed=!0,this.teardownScene()}initWebGL(e){try{const t=new at,s=new At(this.fovDeg,this.viewW/this.viewH,.1,2e3),a=new Dt({antialias:!0,alpha:!1,powerPreference:"high-performance"});a.setPixelRatio(this.dpr),a.setSize(this.viewW,this.viewH,!1),a.toneMapping=Lt,a.toneMappingExposure=1.12,a.domElement.style.width="100%",a.domElement.style.height="100%",a.domElement.style.display="block",a.domElement.addEventListener("webglcontextlost",m=>m.preventDefault()),e.appendChild(a.domElement);const r=512,o=256,n=new Nt(r,o,{wrapS:qt,wrapT:Ot,minFilter:it,magFilter:it,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1});this.bakeSkyNoiseTexture(a,n);const d=Y(this.params.polishId),l=new Ve({vertexShader:wa,fragmentShader:_a,side:Ft,depthWrite:!1,uniforms:{uSkyNoiseTex:{value:n.texture},uPolishMode:{value:Ye[this.params.polishId]??0},uRefractionStrength:{value:d.refractionStrength},uMoireGain:{value:d.moireGain},uSurgeSpeed:{value:d.surgeSpeed},uVoidDarkening:{value:d.voidDarkening},uApexDir:{value:ge.clone()},uExpandCos:{value:.78},uShift:{value:2},uWavelengthNorm:{value:.7875},uHumanity:{value:.72},uOpticalFidelity:{value:.56},uAnomalyProgress:{value:.64},uTime:{value:0},uPanEnergy:{value:.25},uSolDir:{value:Ue.clone()},uGalAxis:{value:ze.clone()},uGalCenter:{value:rt.clone()}}}),h=new $t(220,48,32);this.disposableGeos.push(h),this.disposableMats.push(l),t.add(new ot(h,l));const c=this.buildStarfield(t);this.renderer=a,this.scene=t,this.camera=s,this.skyNoiseRT=n,this.skyMat=l,this.starMat=c,this.applyCameraOrientation()}catch{this.renderer=null,this.scene=null,this.camera=null}}bakeSkyNoiseTexture(e,t){const s=new at,a=new Ht(-1,1,1,-1,0,1),r=new Bt(2,2),o=new Ve({vertexShader:va,fragmentShader:Sa,depthTest:!1,depthWrite:!1});s.add(new ot(r,o));const n=e.getRenderTarget(),d=e.autoClear;e.autoClear=!0,e.setRenderTarget(t),e.render(s,a),e.setRenderTarget(n),e.autoClear=d,r.dispose(),o.dispose()}buildStarfield(e){const t=new Float32Array(fe*3),s=new Float32Array(fe*3),a=new Float32Array(fe),r=new Float32Array(fe),o=new Float32Array(fe),n=new z(0,1,0),d=new Wt().setFromUnitVectors(n,ze),l=new z,h=new Q,c=new Q("#ffaa66"),m=new Q("#fff5e4"),u=new Q("#9ec5ff"),p=new Q("#8ec2ff"),y=new Q("#c79eff"),f=new Q("#ffd399"),g=new Q("#ff9d5c"),v=new Q("#ff8458"),b=new Q("#ffb870");let S=14192026;const w=()=>(S=S*1664525+1013904223>>>0,S/4294967296);for(let k=0;k<fe;k++){const E=w();let q=1;E<.14?q=0:E<.6?q=1:E<.85?q=2:q=3,o[k]=q;let H=w()*2-1;const te=w()*Math.PI*2;(q===2||q===3)&&(H*=.48);const V=Math.sqrt(Math.max(0,1-H*H));if(l.set(je*V*Math.cos(te),je*H,je*V*Math.sin(te)),(q===2||q===3)&&l.applyQuaternion(d),t[k*3]=l.x,t[k*3+1]=l.y,t[k*3+2]=l.z,q===0)h.lerpColors(p,y,w());else if(q===2)h.lerpColors(f,g,w());else if(q===3)h.lerpColors(v,b,w());else{const W=Math.pow(w(),1.15);W<.5?h.lerpColors(c,m,W*2):h.lerpColors(m,u,(W-.5)*2)}s[k*3]=h.r,s[k*3+1]=h.g,s[k*3+2]=h.b;const X=Math.pow(w(),6.2);a[k]=(q===0||q===3?2.1:1.5)+X*19.5,r[k]=w()}const P=new Vt;P.setAttribute("position",new _e(t,3)),P.setAttribute("aColor",new _e(s,3)),P.setAttribute("aSize",new _e(a,1)),P.setAttribute("aPhase",new _e(r,1)),P.setAttribute("aBand",new _e(o,1));const A=Y(this.params.polishId),C=new Ve({vertexShader:ka,fragmentShader:Ea,transparent:!0,depthWrite:!1,blending:xt,uniforms:{uTime:{value:0},uFovScale:{value:.25},uPixelRatio:{value:this.dpr},uWavelengthNorm:{value:.7875},uHumanity:{value:.72},uOpticalFidelity:{value:.56},uShift:{value:2},uAnomalyProgress:{value:.64},uApexDir:{value:ge.clone()},uExpandCos:{value:.78},uPolishMode:{value:Ye[this.params.polishId]??0},uRefractionStrength:{value:A.refractionStrength},uMoireGain:{value:A.moireGain},uSurgeSpeed:{value:A.surgeSpeed},uVoidDarkening:{value:A.voidDarkening},uPanEnergy:{value:.25},uSolDir:{value:Ue.clone()},uGalAxis:{value:ze.clone()},uGalCenter:{value:rt.clone()}}});this.disposableGeos.push(P),this.disposableMats.push(C);const R=new Gt(P,C);return R.frustumCulled=!1,e.add(R),C}syncUniforms(){const e=D((this.params.wavelengthNm-200)/1600,0,1),t=D(this.params.humanity/100,0,1),s=D(1.08-t*.72,.25,1),a=D(this.params.anomalyProgress/100,0,1),r=D(this.params.shift,1,6),o=dt(r,this.params.polishId),n=Ye[this.params.polishId]??0,d=Y(this.params.polishId);if(this.skyMat){const l=this.skyMat.uniforms;l.uPolishMode.value=n,l.uRefractionStrength.value=d.refractionStrength,l.uMoireGain.value=d.moireGain,l.uSurgeSpeed.value=d.surgeSpeed,l.uVoidDarkening.value=d.voidDarkening,l.uExpandCos.value=o,l.uShift.value=r,l.uWavelengthNorm.value=e,l.uHumanity.value=t,l.uOpticalFidelity.value=s,l.uAnomalyProgress.value=a,l.uPanEnergy.value=this.panEnergy}if(this.starMat){const l=this.starMat.uniforms;l.uPolishMode.value=n,l.uRefractionStrength.value=d.refractionStrength,l.uMoireGain.value=d.moireGain,l.uSurgeSpeed.value=d.surgeSpeed,l.uVoidDarkening.value=d.voidDarkening,l.uExpandCos.value=o,l.uShift.value=r,l.uWavelengthNorm.value=e,l.uHumanity.value=t,l.uOpticalFidelity.value=s,l.uAnomalyProgress.value=a,l.uPanEnergy.value=this.panEnergy}}startLoop(){if(this.rafId||!this.visible||this.disposed)return;this.lastFrameTime=performance.now();const e=t=>{if(this.disposed||!this.visible){this.rafId=0;return}const s=Math.min(.05,Math.max(.001,(t-this.lastFrameTime)/1e3));this.lastFrameTime=t,this.elapsedSec+=s,this.stepCamera(s),this.renderFrame(),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stepCamera(e){this.autoOrbit&&!this.isDragging&&(this.targetYawDeg=(this.targetYawDeg+e*3.2)%360,this.panEnergy=Math.max(this.panEnergy,.22));const t=1-Math.exp(-e*9.5),s=(this.targetYawDeg-this.yawDeg+540)%360-180,a=this.yawDeg,r=this.pitchDeg;this.yawDeg=(this.yawDeg+s*t+360)%360,this.pitchDeg+=(this.targetPitchDeg-this.pitchDeg)*t,this.fovDeg+=(this.targetFovDeg-this.fovDeg)*t;const o=Math.abs(this.yawDeg-a)+Math.abs(this.pitchDeg-r);o>.02?this.panEnergy=D(this.panEnergy+o*.06,0,1):this.panEnergy=Math.max(.08,this.panEnergy*Math.exp(-e*1.8)),this.applyCameraOrientation()}applyCameraOrientation(){this.camera&&(Math.abs(this.camera.fov-this.fovDeg)>.01&&(this.camera.fov=this.fovDeg,this.camera.updateProjectionMatrix()),this.camera.position.set(0,0,0),Re(this.yawDeg,this.pitchDeg,10,this._lookTarget),this.camera.lookAt(this._lookTarget),this.camera.updateMatrixWorld(),this.starMat&&(this.starMat.uniforms.uFovScale.value=D((72-this.fovDeg)/56,0,1)))}renderFrame(){this.skyMat&&(this.skyMat.uniforms.uTime.value=this.elapsedSec,this.skyMat.uniforms.uPanEnergy.value=this.panEnergy),this.starMat&&(this.starMat.uniforms.uTime.value=this.elapsedSec,this.starMat.uniforms.uPanEnergy.value=this.panEnergy),this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera),this.drawOverlayHud(),this.params.showDreamBleed!==!1&&this.drawDreamBleedPreview()}projectDirection(e){if(!this.camera)return{x:this.viewW*.5,y:this.viewH*.5,inView:!1,edgeAngle:0};this._camForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this._camRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this._camUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),this._projVec.copy(e).multiplyScalar(100).project(this.camera);const t=e.dot(this._camForward)>.05,s=(this._projVec.x*.5+.5)*this.viewW,a=(-this._projVec.y*.5+.5)*this.viewH,r=t&&s>=28&&s<=this.viewW-28&&a>=28&&a<=this.viewH-28,o=e.dot(this._camRight),n=e.dot(this._camUp),d=Math.atan2(-n,o);return{x:s,y:a,inView:r,edgeAngle:d}}drawOverlayHud(){const e=this.overlayCtx,t=this.overlayCanvas;if(!e||!t)return;const s=this.viewW,a=this.viewH;e.save(),e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,s,a),this.renderer||(e.fillStyle="#060911",e.fillRect(0,0,s,a));const r=Y(this.params.polishId),o=Math.round(lt(this.params.shift,this.params.polishId)*100);e.strokeStyle="rgba(205, 224, 240, 0.22)",e.lineWidth=1;const n=16;for(let b=1;b<n;b++){const S=s*b/n,P=b%4===0?9:4.5;e.beginPath(),e.moveTo(S,0),e.lineTo(S,P),e.moveTo(S,a),e.lineTo(S,a-P),e.stroke()}const d=10;for(let b=1;b<d;b++){const S=a*b/d,P=b%2===0?9:4.5;e.beginPath(),e.moveTo(0,S),e.lineTo(P,S),e.moveTo(s,S),e.lineTo(s-P,S),e.stroke()}const l=s*.5,h=a*.5;e.strokeStyle=U.soft,e.beginPath(),e.arc(l,h,18,0,Math.PI*2),e.moveTo(l-28,h),e.lineTo(l-10,h),e.moveTo(l+10,h),e.lineTo(l+28,h),e.moveTo(l,h-28),e.lineTo(l,h-10),e.moveTo(l,h+10),e.lineTo(l,h+28),e.stroke(),this.drawSkyMarker(e,ge,"FORWARD APEX · ORIGIN","+10.0 YR LEAD · RA 226°",U.primary),this.drawSkyMarker(e,Ue,"SOL–CENTAURI · 10.0 LY ASTERN","-10.0 YR LAG · REFUGE",U.secondary),e.font="600 10.5px 'JetBrains Mono', ui-monospace, monospace";const c=Math.round(this.params.wavelengthNm),m=`${r.code} · C2+FR2 · SHIFT ${this.params.shift.toFixed(1)} · SKY ${o}% · ${c}nm`,u=this.pitchDeg>=0?"+":"",p=`RA ${this.yawDeg.toFixed(1)}°  DEC ${u}${this.pitchDeg.toFixed(1)}°  FOV ${this.fovDeg.toFixed(0)}°  ·  ZEISS ICE & GOLD`,y=s>720?s-340:s-220,f=Math.max(e.measureText(m).width,e.measureText(p).width)+22,g=Math.min(s-28,Math.min(Math.max(210,y),f)),v=Math.max(14,s-g-14);e.save(),e.fillStyle="rgba(7, 10, 17, 0.78)",e.fillRect(v,12,g,38),e.strokeStyle="rgba(128, 194, 219, 0.28)",e.strokeRect(v,12,g,38),e.beginPath(),e.rect(v+4,12,g-8,38),e.clip(),e.fillStyle=U.primary,e.fillText(m,v+10,28),e.fillStyle="rgba(220, 228, 238, 0.80)",e.fillText(p,v+10,42),e.restore(),e.restore()}drawSkyMarker(e,t,s,a,r){const o=this.projectDirection(t);if(e.save(),e.font="600 10px 'JetBrains Mono', ui-monospace, monospace",o.inView){const n=1+.14*Math.sin(this.elapsedSec*2.4);e.strokeStyle=r,e.lineWidth=1.3,e.beginPath(),e.arc(o.x,o.y,13*n,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(o.x-19,o.y),e.lineTo(o.x-8,o.y),e.moveTo(o.x+8,o.y),e.lineTo(o.x+19,o.y),e.moveTo(o.x,o.y-19),e.lineTo(o.x,o.y-8),e.moveTo(o.x,o.y+8),e.lineTo(o.x,o.y+19),e.stroke(),e.fillStyle=r,e.beginPath(),e.arc(o.x,o.y,2.4,0,Math.PI*2),e.fill();const d=Math.min(this.viewW-195,Math.max(16,o.x+18)),l=Math.max(66,Math.min(this.viewH-28,o.y-4));e.fillStyle="rgba(6, 9, 15, 0.78)",e.fillRect(d-4,l-11,184,24),e.fillStyle=r,e.fillText(s,d,l),e.fillStyle="rgba(230, 236, 244, 0.78)",e.fillText(a,d,l+11)}else{const n=this.viewW*.5,d=this.viewH*.5,l=this.viewW*.5-32,h=this.viewH*.5-32,c=Math.cos(o.edgeAngle),m=Math.sin(o.edgeAngle),u=Math.min(l/Math.max(.001,Math.abs(c)),h/Math.max(.001,Math.abs(m))),p=n+c*u,y=d+m*u;e.translate(p,y),e.rotate(o.edgeAngle),e.fillStyle=r,e.beginPath(),e.moveTo(9,0),e.lineTo(-5,-5),e.lineTo(-5,5),e.closePath(),e.fill(),e.rotate(-o.edgeAngle);const f=p>n;e.textAlign=f?"right":"left",e.fillStyle=r,e.fillText(s.split(" · ")[0],f?-12:12,4)}e.restore()}computeDreamBleedState(){const e=lt(this.params.shift,this.params.polishId),t=D(this.params.humanity/100,0,1),s=D(1-t,0,1),a=D(this.params.anomalyProgress/100,0,1);return{bleed:D(.08+e*.54+s*.28+a*.14,.08,.98),coverage:e}}drawDreamBleedPreview(){const e=this.dreamCanvas,t=this.dreamCtx;if(!e||!t)return;const s=Math.max(1,e.width/this.dpr),a=Math.max(1,e.height/this.dpr),{bleed:r,coverage:o}=this.computeDreamBleedState(),n=D(this.params.humanity/100,0,1),d=Y(this.params.polishId);this.dreamHeaderEl&&(this.dreamHeaderEl.innerHTML=`<span>2D DREAM BLEED · ${d.code} C2+FR2</span><span style="color:${U.secondary}">${Math.round(r*100)}%</span>`),t.save(),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,s,a);const l=this.assets.images.dream_spouse_impasto;if(!!(l&&l.complete&&l.naturalWidth>0)&&l){const u=Math.max(s/l.naturalWidth,a/l.naturalHeight),p=l.naturalWidth*u,y=l.naturalHeight*u;t.filter=`saturate(${(.35+n*.85).toFixed(2)}) contrast(${(1.22-n*.22).toFixed(2)})`,t.drawImage(l,(s-p)*.5,(a-y)*.5,p,y),t.filter="none"}else{const u=t.createLinearGradient(0,0,s,a);u.addColorStop(0,"#2a1d14"),u.addColorStop(.55,"#593b24"),u.addColorStop(1,"#182231"),t.fillStyle=u,t.fillRect(0,0,s,a)}n>=.5?(t.fillStyle=`rgba(235, 176, 98, ${(.12*n).toFixed(3)})`,t.fillRect(0,0,s,a)):(t.fillStyle=`rgba(92, 148, 198, ${(.28*(1-n*2)).toFixed(3)})`,t.fillRect(0,0,s,a));const c=t.createLinearGradient(0,0,0,28);c.addColorStop(0,"rgba(5, 8, 14, 0.84)"),c.addColorStop(1,"rgba(5, 8, 14, 0)"),t.fillStyle=c,t.fillRect(0,0,s,28),t.save();const m=Math.hypot(s,a)*D(.24+o*.88+(1-n)*.22,.22,1.25);t.beginPath(),t.arc(s*.88,a*.14,m,0,Math.PI*2),t.clip(),this.render2DAnomalyBleed(t,s,a,r,m,l),t.restore(),t.restore()}render2DAnomalyBleed(e,t,s,a,r,o){const n=t*.88,d=s*.14,l=Y(this.params.polishId),h=this.elapsedSec*l.surgeSpeed*(.78+.24*this.panEnergy),c=D(a,.08,.96),m=$a.map(([b,S],w)=>{const P=Math.sin(h*.8+w*1.7)*(2.2+l.refractionStrength*2.8)*c;return[b*t+P,S*s-P*.55]}),u=D(c*l.voidDarkening*.85,.06,.72);if(e.fillStyle=`rgba(4, 7, 14, ${u.toFixed(3)})`,e.fillRect(0,0,t,s),o&&o.complete&&o.naturalWidth>0&&l.refractionStrength>.45){e.save(),e.beginPath(),e.moveTo(m[0][0],m[0][1]),e.lineTo(m[1][0],m[1][1]),e.lineTo(m[3][0],m[3][1]),e.lineTo(m[2][0],m[2][1]),e.closePath(),e.clip(),e.globalAlpha=c*D((l.refractionStrength-.3)*.55,.1,.45);const b=Math.max(t/o.naturalWidth,s/o.naturalHeight),S=o.naturalWidth*b,w=o.naturalHeight*b,P=l.refractionStrength*9;e.drawImage(o,(t-S)*.5+P,(s-w)*.5-P*.5,S,w),e.restore()}const p=Math.hypot(t,s)*1.12,y=.72+.28*Math.sin(h*.57),f=this.params.polishId==="v2_deep_moire_refraction"?11:15;e.strokeStyle=U.primary,e.lineWidth=.9,e.globalAlpha=c*.26*l.moireGain*y;for(let b=10;b<r+16;b+=f)e.beginPath(),e.arc(n,d,b,0,Math.PI*2),e.stroke();const g=this.params.polishId==="v3_dark_glass_restraint"?c*(.36+.34*y):c*.82;e.strokeStyle=U.secondary,e.globalAlpha=g,e.lineWidth=1.05;for(let b=0;b<m.length;b++){const[S,w]=m[b],[P,A]=m[(b+1)%m.length],[C,R]=m[(b+3)%m.length];e.beginPath(),e.moveTo(S,w),e.lineTo(P,A),e.lineTo(C,R),e.stroke()}e.strokeStyle=U.primary,e.globalAlpha=c*.72,e.lineWidth=1.15,e.beginPath(),e.arc(n,d,Math.max(4,r-2),0,Math.PI*2),e.stroke();for(let b=0;b<6;b++){const S=Math.PI*.52+b/5*(Math.PI*.62)+Math.sin(h*.6+b)*.04,w=n+Math.cos(S)*Math.max(6,r-14),P=d+Math.sin(S)*Math.max(6,r-14),A=n+Math.cos(S+.09)*(r+6),C=d+Math.sin(S+.09)*(r+6);e.beginPath(),e.moveTo(w,P),e.lineTo(A,C),e.stroke()}const v=h*44%p+10;if(e.strokeStyle=U.secondary,e.globalAlpha=c*.88,e.lineWidth=1.9,e.beginPath(),e.arc(n,d,v,0,Math.PI*2),e.stroke(),this.params.polishId==="v4_high_causal_surge"){const b=Math.max(6,p-(h*44+p*.35)%p);e.strokeStyle=U.primary,e.globalAlpha=c*.85,e.lineWidth=1.6,e.beginPath(),e.arc(n,d,b,0,Math.PI*2),e.stroke()}else e.strokeStyle=U.primary,e.globalAlpha=c*.62,e.lineWidth=1,e.beginPath(),e.arc(n,d,Math.max(4,v-14),0,Math.PI*2),e.stroke();e.fillStyle=U.primary,e.globalAlpha=c*.9;for(const[b,S]of m)e.beginPath(),e.arc(b,S,2,0,Math.PI*2),e.fill()}handlePointerDown(e){if(this.audio.unlock(),this.activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activePointers.size===1)this.isDragging=!0,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY;else if(this.activePointers.size===2){this.isDragging=!1;const t=Array.from(this.activePointers.values());this.pinchStartDist=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),this.pinchStartFov=this.targetFovDeg}}handlePointerMove(e){if(!this.activePointers.has(e.pointerId))return;if(this.activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activePointers.size===2){const o=Array.from(this.activePointers.values()),n=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);if(this.pinchStartDist>1){const d=this.pinchStartDist/Math.max(1,n);this.targetFovDeg=D(this.pinchStartFov*d,16,72),this.panEnergy=D(this.panEnergy+.25,0,1)}return}if(!this.isDragging)return;const t=e.clientX-this.lastPointerX,s=e.clientY-this.lastPointerY;this.lastPointerX=e.clientX,this.lastPointerY=e.clientY;const a=this.fovDeg/56*.24;this.targetYawDeg=(this.targetYawDeg-t*a+360)%360,this.targetPitchDeg=D(this.targetPitchDeg+s*a,-84,84);const r=Math.hypot(t,s);r>.5&&(this.panEnergy=D(this.panEnergy+r*.025,0,1))}handlePointerUp(e){this.activePointers.delete(e.pointerId),this.activePointers.size===0&&(this.isDragging=!1)}handleWheel(e){e.preventDefault(),this.targetFovDeg=D(this.targetFovDeg+e.deltaY*.035,16,72),this.panEnergy=D(this.panEnergy+.28,0,1)}teardownScene(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.rootEl&&(this.rootEl.removeEventListener("pointerdown",this.onPointerDownBound),this.rootEl.removeEventListener("wheel",this.onWheelBound)),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound);for(const e of this.disposableGeos)e.dispose();this.disposableGeos.length=0;for(const e of this.disposableMats)e.dispose();this.disposableMats.length=0,this.skyNoiseRT?.dispose(),this.skyNoiseRT=null,this.renderer&&(this.renderer.dispose(),this.renderer=null),this.scene=null,this.camera=null,this.skyMat=null,this.starMat=null,this.rootEl&&this.rootEl.parentElement&&this.rootEl.parentElement.removeChild(this.rootEl),this.rootEl=null,this.overlayCanvas=null,this.overlayCtx=null,this.dreamWrap=null,this.dreamCanvas=null,this.dreamCtx=null,this.dreamHeaderEl=null,this.container=null}}function ke(i){return Number.isFinite(i)?Math.max(0,Math.min(1,i)):0}class Ha{ctx=null;masterGain=null;subGain=null;subFilter=null;shimmerGain=null;shimmerFilter=null;warmGain=null;warmFilter=null;noiseBuffer=null;enabled=!0;initialized=!1;disposed=!1;lastCueTime={};isEnabled(){return this.enabled}setEnabled(e){if(this.enabled=e,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(e?.24:1e-4,t,.08)}e&&this.unlock()}unlock(){if(this.disposed||!this.enabled)return;const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx||(this.ctx=new e),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.initialized&&this.ctx&&(this.buildBeds(this.ctx),this.initialized=!0)}catch{}}buildBeds(e){const t=e.createGain();t.gain.value=this.enabled?.24:1e-4,t.connect(e.destination),this.masterGain=t;const s=Math.floor(e.sampleRate*2),a=e.createBuffer(1,s,e.sampleRate),r=a.getChannelData(0);let o=0,n=0,d=0;for(let v=0;v<s;v++){const b=Math.random()*2-1;o=.997*o+b*.029,n=.985*n+b*.032,d=.95*d+b*.048,r[v]=(o+n+d+b*.018)*.45}this.noiseBuffer=a;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=180;const h=e.createGain();h.gain.value=.085,l.connect(h),h.connect(t);for(const[v,b]of[48.99,73.42,97.99].entries()){const S=e.createOscillator();S.type=v===0?"sine":"triangle",S.frequency.value=b;const w=e.createGain();w.gain.value=v===0?.34:.12,S.connect(w),w.connect(l),S.start()}const c=e.createBufferSource();c.buffer=a,c.loop=!0;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=1650,m.Q.value=.7;const u=e.createGain();u.gain.value=.028,c.connect(m),m.connect(u),u.connect(h),c.start(),this.subFilter=l,this.subGain=h;const p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=520;const y=e.createGain();y.gain.value=.001,p.connect(y),y.connect(t);for(const v of[146.83,220,293.66,369.99]){const b=e.createOscillator();b.type="sine",b.frequency.value=v;const S=e.createGain();S.gain.value=.15,b.connect(S),S.connect(p),b.start()}this.warmFilter=p,this.warmGain=y;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=880,f.Q.value=2.6;const g=e.createGain();g.gain.value=.001,f.connect(g),g.connect(t);for(const[v,b]of[440,661.2,880].entries()){const S=e.createOscillator();S.type="sine",S.frequency.value=b;const w=e.createGain();w.gain.value=v===1?.08:.12,S.connect(w),w.connect(f),S.start()}this.shimmerFilter=f,this.shimmerGain=g}setAnomalyAmbience(e,t,s){if(!this.ctx||!this.initialized||this.disposed)return;const a=this.ctx.currentTime,r=ke(e),o=ke(t),n=ke(s);this.subGain&&this.subFilter&&(this.subGain.gain.setTargetAtTime(.06+.05*r,a,.25),this.subFilter.frequency.setTargetAtTime(140+180*o,a,.25)),this.warmGain&&this.warmFilter&&(this.warmGain.gain.setTargetAtTime(.015+.06*n,a,.3),this.warmFilter.frequency.setTargetAtTime(360+480*n,a,.3)),this.shimmerGain&&this.shimmerFilter&&(this.shimmerGain.gain.setTargetAtTime(.008+.05*r*(.4+.6*o),a,.28),this.shimmerFilter.frequency.setTargetAtTime(520+680*o,a,.28))}playCue(e,t=.7){if(!this.enabled||this.disposed||(this.unlock(),!this.ctx||!this.masterGain))return;const s=performance.now(),a=e==="tick"?90:120;if(s-(this.lastCueTime[e]??0)<a)return;this.lastCueTime[e]=s;const r=this.ctx,o=this.masterGain,n=r.currentTime,d=ke(t);switch(e){case"tick":this.playTone(r,o,n,840,760,.04,.08*d,"sine");break;case"choice_click":this.playTone(r,o,n,520,680,.06,.1*d,"triangle");break;case"plaque_etch":this.playTone(r,o,n,660,880,.14,.11*d,"sine"),this.playTone(r,o,n+.06,990,990,.18,.07*d,"sine");break;case"frontier_pulse":this.playTone(r,o,n,220,260,.36,.09*d,"sine"),this.playTone(r,o,n+.04,523.25,493.88,.42,.05*d,"sine");break;case"transmit_surge":this.playTone(r,o,n,146.83,293.66,.9,.14*d,"sine"),this.playTone(r,o,n+.14,440,587.33,1,.09*d,"triangle");break;case"freeze_tick":this.playTone(r,o,n,1320,1280,.03,.04*d,"sine");break;case"reply_bloom":this.playTone(r,o,n,293.66,293.66,1.2,.12*d,"sine"),this.playTone(r,o,n+.22,440,440,1.1,.09*d,"sine"),this.playTone(r,o,n+.46,587.33,587.33,1.1,.08*d,"sine");break;case"reply_flatline":this.playTone(r,o,n,880,880,.08,.11*d,"sine"),this.playTone(r,o,n+.14,440,440,.12,.08*d,"sine");break;case"reply_drift":this.playTone(r,o,n,246.94,220,.95,.09*d,"sine"),this.playTone(r,o,n+.18,329.63,293.66,.9,.06*d,"sine");break}}playDreamRecordingPreview(e){if(!this.enabled||this.disposed||(this.unlock(),!this.ctx||!this.masterGain))return;const t=this.ctx,s=this.masterGain,a=t.currentTime;if(e==="rec_rain_mug")this.playNoiseBurst(t,s,a,.85,1900,.045),this.playTone(t,s,a+.05,293.66,293.66,.9,.09,"sine"),this.playTone(t,s,a+.14,369.99,369.99,.85,.07,"sine");else if(e==="rec_mirror_watch"){for(let r=0;r<4;r++)this.playTone(t,s,a+r*.22,1680,1420,.025,.06,"triangle");this.playTone(t,s,a+.08,329.63,329.63,.75,.08,"sine")}else e==="rec_radiator_glasses"?(this.playTone(t,s,a,920,480,.04,.08,"square"),this.playTone(t,s,a+.34,860,460,.04,.06,"square"),this.playTone(t,s,a+.05,196,196,1,.09,"sine"),this.playTone(t,s,a+.18,246.94,246.94,.9,.06,"sine")):(this.playTone(t,s,a,1046.5,1046.5,.45,.07,"sine"),this.playTone(t,s,a+.12,1318.5,1318.5,.55,.06,"sine"),this.playTone(t,s,a+.2,349.23,349.23,.8,.07,"sine"))}playTransmissionSwell(e,t){if(!this.enabled||this.disposed||(this.unlock(),!this.ctx||!this.masterGain))return;const s=this.ctx,a=s.currentTime,r=Math.max(.8,Math.min(2.4,e)),o=ke(t);this.playTone(s,this.masterGain,a,220,440,r,.09,"sine"),o>=.3&&this.playTone(s,this.masterGain,a+.12,293.66,369.99,r*.9,.08*o,"sine")}playOdysseyStepTone(e,t){if(!this.enabled||this.disposed||(this.unlock(),!this.ctx||!this.masterGain))return;const s=this.ctx,a=this.masterGain,r=s.currentTime;if(t==="silent_archive"){e===1&&this.playSlowBell(s,a,r,880,.05,.9,.06);return}if(t==="warm_drift"){e===3&&(this.playSlowBell(s,a,r,246.94,.42,2.8,.075),this.playSlowBell(s,a,r+.25,196,.48,3,.065));return}const o={1:[146.83,293.66,440],2:[164.81,329.63,493.88],3:[196,392,587.33],4:[220,440,659.25]},[n,d,l]=o[e];this.playSlowBell(s,a,r,n,.42,3.4,.075),this.playSlowBell(s,a,r+.14,d,.38,3.2,.06),this.playSlowBell(s,a,r+.34,l,.46,3.5,.042)}playSlowBell(e,t,s,a,r,o,n){const d=e.createOscillator();d.type="sine",d.frequency.setValueAtTime(a,s);const l=e.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(n,s+Math.max(.03,r)),l.gain.exponentialRampToValueAtTime(1e-4,s+Math.max(.2,r+o)),d.connect(l),l.connect(t),d.start(s),d.stop(s+r+o+.05)}playTone(e,t,s,a,r,o,n,d){const l=e.createOscillator();l.type=d,l.frequency.setValueAtTime(a,s),r!==a&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),s+o);const h=e.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(Math.max(2e-4,n),s+.015),h.gain.exponentialRampToValueAtTime(1e-4,s+o),l.connect(h),h.connect(t),l.start(s),l.stop(s+o+.02)}playNoiseBurst(e,t,s,a,r,o){if(!this.noiseBuffer)return;const n=e.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=r,d.Q.value=1.2;const l=e.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(o,s+.08),l.gain.exponentialRampToValueAtTime(1e-4,s+a),n.connect(d),d.connect(l),l.connect(t),n.start(s),n.stop(s+a+.03)}dispose(){this.disposed=!0,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}}const B=[232,196,122],ee=[255,232,180],J=[128,194,219],Xe=[111,214,182],ie=[118,138,158],Et={gold:B,bright:ee,cyan:J,ash:ie,symbolic:B},Ce=[[.14,-.88,.24,-.32,.62],[.24,-.32,-.18,-.14,.28],[-.18,-.14,-.78,-.36,.56],[.24,-.32,.84,-.1,.58],[-.18,-.14,-.26,.42,.34],[-.26,.42,-.84,.22,.64],[-.26,.42,.36,.54,.48],[.36,.54,.8,.34,.68],[.36,.54,.12,.9,.74]],ct=new WeakMap;let ye=null;function Je(){ye=null}function j(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function de(i,e,t){return i+(e-i)*t}function I(i,e){return`rgba(${i[0]}, ${i[1]}, ${i[2]}, ${j(e).toFixed(3)})`}function pt(i,e){if(!i||!i.complete||i.naturalWidth<=0||i.naturalHeight<=0)return null;let t=ct.get(i);t||(t={},ct.set(i,t));const s=t[e];if(s)return s;const r=Math.min(1,448/Math.max(i.naturalWidth,i.naturalHeight)),o=Math.max(32,Math.round(i.naturalWidth*r)),n=Math.max(32,Math.round(i.naturalHeight*r)),d=document.createElement("canvas");d.width=o,d.height=n;const l=d.getContext("2d",{willReadFrequently:!0});if(!l)return null;l.drawImage(i,0,0,o,n);const h=l.getImageData(0,0,o,n),c=h.data;let m=0,u=0;const p=Math.min(6,Math.floor(o*.04)),y=[[0,0],[o-p,0],[0,n-p],[o-p,n-p]];for(const[C,R]of y)for(let k=R;k<R+p;k++)for(let E=C;E<C+p;E++){const q=(k*o+E)*4;m+=c[q]*.35+c[q+1]*.45+c[q+2]*.2,u++}const f=u>0?m/u:0,g=Math.min(48,Math.max(12,f+10)),v=Math.max(32,240-g),[b,S,w]=Et[e],P=Math.max(4,o*.045),A=Math.max(4,n*.045);if(e==="symbolic"){const C=new Float32Array(o*n);for(let R=0;R<o*n;R++){const k=R*4,E=Math.max(c[k],c[k+1]*.96,c[k+2]*.72);C[R]=j((E-g)/v)}for(let R=0;R<n;R++){const k=R<A?R/A:R>n-1-A?(n-1-R)/A:1;for(let E=0;E<o;E++){const q=E<P?E/P:E>o-1-P?(o-1-E)/P:1,H=Math.min(q,k),te=R*o+E,V=te*4;let X=0;if(E>0&&E<o-1&&R>0&&R<n-1){const we=C[(R-1)*o+(E-1)],me=C[(R-1)*o+E],Ie=C[(R-1)*o+(E+1)],We=C[R*o+(E-1)],Mt=C[R*o+(E+1)],tt=C[(R+1)*o+(E-1)],Tt=C[(R+1)*o+E],st=C[(R+1)*o+(E+1)],Rt=-we+Ie-2*We+2*Mt-tt+st,It=-we-2*me-Ie+tt+2*Tt+st;X=Math.min(1,Math.hypot(Rt,It)*.55)}const W=C[te],ue=Math.max(X*1.12,W*.22),re=j((ue-.04)*1.15)*H;c[V]=Math.round(de(b,255,X*.35)),c[V+1]=Math.round(de(S,242,X*.28)),c[V+2]=Math.round(de(w,204,X*.18)),c[V+3]=Math.round(re*255)}}}else for(let C=0;C<n;C++){const R=C<A?C/A:C>n-1-A?(n-1-C)/A:1;for(let k=0;k<o;k++){const E=k<P?k/P:k>o-1-P?(o-1-k)/P:1,q=Math.min(E,R),H=(C*o+k)*4,te=Math.max(c[H],c[H+1]*.96,c[H+2]*.72),V=j((te-g)/v);if(V<=.015||q<=.01){c[H]=b,c[H+1]=S,c[H+2]=w,c[H+3]=0;continue}const X=Math.pow(V,.78)*q;c[H]=Math.round(de(b,255,V*.14)),c[H+1]=Math.round(de(S,244,V*.1)),c[H+2]=Math.round(de(w,206,V*.06)),c[H+3]=Math.round(j(X)*255)}}return l.putImageData(h,0,0),t[e]=d,d}function Ba(i,e,t,s,a,r,o,n){if(n<=.01||r<=2||o<=2)return;const d=e.images.plaque_human_symbolic,l=d&&d.complete&&d.naturalWidth>0?pt(d,t==="symbolic"?"gold":t):pt(e.images.plaque_human_classical,t);if(!l){i.save(),i.strokeStyle=I(Et[t],.35*n),i.lineWidth=1,i.beginPath(),i.ellipse(s,a,r*.28,o*.42,0,0,Math.PI*2),i.stroke(),i.restore();return}const h=Math.min(r/l.width,o/l.height),c=l.width*h,m=l.height*h;i.save(),i.globalAlpha=j(n),i.drawImage(l,s-c*.5,a-m*.5,c,m),i.restore()}function ut(i,e){return i.prunedPersonaIds.includes(e)?"pruned":i.includedRecordingIds.includes(e)?"included":"withheld"}function Oe(i,e){return i.includedObservationIds.includes(e)}function Pt(i){return i.anomalyProgress>=75&&Oe(i,"obs_closed_shell")}function Wa(i,e,t,s,a,r){if(r<=.01||s<10)return;const o=Math.max(3.5,s*.16),n=s*.28;i.save(),i.strokeStyle=I(a,.8*r),i.fillStyle=I(a,.85*r),i.lineWidth=1.05;for(const d of[-1,1]){const l=e+d*n;i.beginPath(),i.arc(l,t,o,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(l,t,1.35,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(l,t-o-3.5),i.lineTo(l,t-o),i.moveTo(l,t+o),i.lineTo(l,t+o+(d>0?3.5:1.5)),i.stroke()}i.beginPath(),i.moveTo(e-n+o,t),i.lineTo(e+n-o,t),i.moveTo(e,t+o+1.5),i.lineTo(e,t+o+7),i.stroke(),i.restore()}function Va(i,e,t,s,a,r,o,n,d,l,h){if(n<=.01||a<6)return;if(i.save(),i.fillStyle=`rgba(6, 8, 14, ${(.84*n).toFixed(3)})`,i.beginPath(),i.arc(t,s,a,0,Math.PI*2),i.fill(),r==="pruned"){i.strokeStyle=I(ie,.28*n),i.setLineDash([2,3]),i.lineWidth=.9,i.beginPath(),i.arc(t,s,a*.9,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle=I(ie,.24*n),i.beginPath(),i.moveTo(t-4,s),i.lineTo(t+4,s),i.moveTo(t,s-4),i.lineTo(t,s+4),i.stroke(),i.restore();return}const c=r==="included",m=d>.1?ee:c?B:ie,u=d>.1?.98:c?.56+o*.42:.25;i.strokeStyle=I(m,u*n),i.lineWidth=d>.1?1.55:h?.95:1.15,i.beginPath(),i.arc(t,s,a,0,Math.PI*2),i.stroke(),d>.05&&(i.strokeStyle=I(ee,.5*d*n),i.lineWidth=1,i.beginPath(),i.arc(t,s,a+4,0,Math.PI*2),i.stroke());const p=a*.54;switch(i.strokeStyle=I(d>.1||c?ee:ie,(c?.52+o*.45:.22)*n),i.fillStyle=I(ee,(c?.9:.25)*n),i.lineWidth=h?.95:1.15,i.lineCap="round",i.lineJoin="round",e.archetypeKey){case"vesica":{const y=p*.46,f=p*.72;i.beginPath(),i.arc(t-y,s,f,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(t+y,s,f,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(t,s,Math.max(1.6,p*.14),0,Math.PI*2),i.fill(),h||(i.beginPath(),i.moveTo(t,s-p*.34),i.lineTo(t,s+p*.34),i.stroke());break}case"helix":{const y=s-p*.85,f=p*1.7;for(const g of[0,Math.PI]){i.beginPath();for(let v=0;v<=24;v++){const b=v/24,S=y+b*f,w=t+Math.sin(b*Math.PI*2.1+g)*p*.52;v===0?i.moveTo(w,S):i.lineTo(w,S)}i.stroke()}if(!h)for(let g=1;g<=3;g++){const v=g/4,b=y+v*f,S=Math.sin(v*Math.PI*2.1)*p*.46;i.beginPath(),i.moveTo(t-S,b),i.lineTo(t+S,b),i.stroke()}break}case"lineage":{for(let y=0;y<3;y++){const f=p*(.38+y*.28),g=s-p*.18+y*p*.12;i.beginPath(),i.arc(t,g,f,Math.PI*.12,Math.PI*.88),i.stroke()}i.beginPath(),i.arc(t,s-p*.24,Math.max(1.8,p*.15),0,Math.PI*2),i.fill();break}case"gaze":default:{i.beginPath(),i.moveTo(t-p*.88,s+p*.08),i.quadraticCurveTo(t,s-p*.42,t+p*.88,s+p*.08),i.quadraticCurveTo(t,s+p*.52,t-p*.88,s+p*.08),i.stroke(),i.beginPath(),i.arc(t,s+p*.06,p*.24,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(t+p*.56,s-p*.56,Math.max(1.6,p*.11),0,Math.PI*2),i.fill(),h||(i.beginPath(),i.moveTo(t+p*.18,s-p*.18),i.lineTo(t+p*.46,s-p*.46),i.stroke());break}}i.restore()}function xa(i,e,t,s,a,r,o,n,d,l,h){if(l<=.01||s<10)return;if(i.save(),n==="pruned"){i.strokeStyle=I(ie,.22*l),i.setLineDash([2,5]),i.lineWidth=.85,i.beginPath(),i.arc(e,t,s,a,r),i.stroke(),i.setLineDash([]),i.restore();return}const c=n==="included",m=(c?1.8+d*2.2:.45)*(h?1.4:1),u=40;i.strokeStyle=I(h?ee:c?B:ie,(h?.96:c?.72:.22)*l),i.lineWidth=h?1.65:c?1.1:.75,i.beginPath();for(let p=0;p<=u;p++){const y=p/u,f=de(a,r,y),g=Math.sin(y*Math.PI),v=o===1?Math.pow(Math.abs(Math.sin(y*Math.PI*5)),6)*Math.sin(y*72):Math.sin(y*(22+o*8)+o*1.1)*.74+Math.cos(y*48+o)*.26,b=s+v*g*m,S=e+Math.cos(f)*b,w=t+Math.sin(f)*b;p===0?i.moveTo(S,w):i.lineTo(S,w)}i.stroke(),i.restore()}function Ga(i,e,t,s,a,r,o){if(s<64||o<=.01)return;const n=[{cov:.14,tag:"S1"},{cov:.45,tag:"S3"},{cov:.82,tag:"S5"},{cov:a?1:.72,tag:"S6"}],d=s/4,l=Math.max(6.5,Math.min(13.5,d*.23));i.save();for(let h=0;h<4;h++){const c=e-s*.5+d*(h+.5),m=n[h],u=r>=h*.22;i.strokeStyle=I(h===3&&a?J:B,(u?.62:.24)*o),i.lineWidth=.9,i.beginPath(),i.arc(c,t,l,0,Math.PI*2),i.stroke(),i.save(),i.beginPath(),i.arc(c,t,Math.max(1,l-.5),0,Math.PI*2),i.clip(),i.strokeStyle=I(J,(u?.72:.25)*o),i.lineWidth=1;const p=c+l*.72,y=t-l*.58;if(i.beginPath(),i.arc(p,y,l*(.38+m.cov*1.55),0,Math.PI*2),i.stroke(),m.cov>.4&&(i.strokeStyle=I(B,(u?.48:.18)*o),i.beginPath(),i.arc(p,y,l*(.2+m.cov*.95),0,Math.PI*2),i.stroke()),i.restore(),h<3){const f=c+l+4,g=c+d-l-4;g>f+2&&(i.strokeStyle=I(B,.28*o),i.lineWidth=.75,i.beginPath(),i.moveTo(f,t),i.lineTo(g,t),i.stroke())}i.font="7.5px ui-monospace, SFMono-Regular, Menlo, monospace",i.fillStyle=I(u?B:ie,.68*o),i.textAlign="center",i.fillText(m.tag,c,t+l+10)}i.textAlign="left",i.restore()}function Ya(i,e,t,s,a,r,o){const n=Pt(r),d=Oe(r,"obs_sol_bearing"),l=Oe(r,"obs_j1419_notch"),h=Oe(r,"obs_phase_dipole");if(i.save(),i.fillStyle=`rgba(6, 9, 16, ${(.92*o).toFixed(3)})`,i.beginPath(),i.arc(e,t,s,0,Math.PI*2),i.fill(),n?(i.strokeStyle=I(J,.78*o),i.lineWidth=1.4,i.beginPath(),i.arc(e,t,s,0,Math.PI*2),i.stroke(),a!=="d4_monolithic_gold"&&(i.strokeStyle=I(B,.34*o),i.lineWidth=.8,i.beginPath(),i.arc(e,t,s*.955,0,Math.PI*2),i.stroke())):(i.strokeStyle=I(B,.68*o),i.lineWidth=1.3,i.beginPath(),i.arc(e,t,s,Math.PI*.22,Math.PI*1.76),i.stroke(),i.strokeStyle=I(ie,.42*o),i.setLineDash([3,5]),i.lineWidth=.95,i.beginPath(),i.arc(e,t,s,-Math.PI*.24,Math.PI*.22),i.stroke(),i.setLineDash([])),i.save(),i.beginPath(),i.arc(e,t,s*.95,0,Math.PI*2),i.clip(),a==="d2_luminous_moire")for(let m=1;m<=3;m++){const u=s*(.28+m*.21);i.strokeStyle=I(J,.22*o),i.lineWidth=.85,i.beginPath(),i.arc(e+s*.04,t-s*.03,u,0,Math.PI*2),i.stroke(),i.strokeStyle=I(B,.15*o),i.beginPath(),i.arc(e-s*.03,t+s*.02,u*.97,0,Math.PI*2),i.stroke()}else if(a==="d3_sacred_wedge"){const m=e+s*.72,u=t-s*.54;for(let p=1;p<=3;p++)i.strokeStyle=I(J,(.34-p*.07)*o),i.lineWidth=1,i.beginPath(),i.arc(m,u,s*(.45+p*.34),Math.PI*.45,Math.PI*1.15),i.stroke()}const c=a==="d4_monolithic_gold"?3:Ce.length;for(let m=0;m<c;m++){const[u,p,y,f]=Ce[m];!n&&u>.25&&y>.25||(i.strokeStyle=I(n?J:B,(a==="d4_monolithic_gold"?.26:.34)*o),i.lineWidth=.9,i.beginPath(),i.moveTo(e+u*s*.94,t+p*s*.94),i.lineTo(e+y*s*.94,t+f*s*.94),i.stroke())}if(i.restore(),d){const m=s*.26;i.strokeStyle=I(Xe,.32*o),i.lineWidth=.85,i.beginPath(),i.arc(e,t,m,0,Math.PI*2),i.stroke();const u=e-m*.72,p=t+m*.68,y=e-m*.26,f=t+m*.96;i.strokeStyle=I(Xe,.72*o),i.lineWidth=1.05,i.beginPath(),i.moveTo(u,p),i.lineTo(y,f),i.stroke(),i.fillStyle=I(B,.94*o),i.beginPath(),i.arc(u,p,2.4,0,Math.PI*2),i.fill(),i.fillStyle=I(Xe,.94*o),i.beginPath(),i.arc(y,f,2.1,0,Math.PI*2),i.fill(),i.fillStyle=I(ee,.98*o),i.beginPath(),i.arc(e-2.6,t+1.1,2.8,0,Math.PI*2),i.arc(e+3.6,t-1.8,1.9,0,Math.PI*2),i.fill()}if(l){const m=e+s*.48,u=t-s*.22,p=s*.16;i.strokeStyle=I(J,.84*o),i.lineWidth=1.1,i.beginPath(),i.arc(m,u,p,Math.PI*.68,Math.PI*1.46),i.stroke(),i.strokeStyle=I(B,.9*o),i.lineWidth=1.35,i.beginPath(),i.moveTo(m-p*.22,u-p*1.05),i.lineTo(m-p*.22,u+p*.92),i.stroke()}h&&(i.save(),i.translate(e,t),i.rotate(-.36),i.strokeStyle=I(J,.72*o),i.lineWidth=1.15,i.beginPath(),i.arc(0,0,s*.74,-.32,.32),i.stroke(),i.strokeStyle=I(B,.72*o),i.beginPath(),i.arc(0,0,s*.74,Math.PI-.32,Math.PI+.32),i.stroke(),i.restore()),i.restore()}function Ct(i,e,t,s){const a=i+t*.5,r=e+s*.5,o=Math.min(t*.238,s*.435),n=Math.max(12,o*.15),d=a-o-n*.5,l=a+o+n*.5,h=r-s*.045,c=o*.88;return{cx:a,cy:r,dCy:h,diskR:o,leftCx:d,rightCx:l,humanX:d,humanY:h,humanH:c,solX:l,solY:h,stripY:h+o+Math.max(14,s*.045),stripW:Math.min(t*.48,o*1.95)}}function et(i){const{ctx:e,x:t,y:s,w:a,h:r,designId:o,runState:n,assets:d,alpha:l=1,highlightedRecId:h=null,highlightStrength:c=0,scanProgress:m,scanDirection:u}=i;if(l<=.01||a<40||r<40)return;const p=j((n.humanity-18)/72),y=Ct(t,s,a,r),{cx:f,dCy:g,diskR:v,leftCx:b,rightCx:S}=y,w=Pt(n),P=j(n.anomalyProgress/100);e.save();const A=typeof m=="number"&&u!==void 0;let C=s;if(A){const W=j(m);C=s+r*W,e.save(),e.beginPath(),u==="encode"?e.rect(t,C,a,Math.max(0,s+r-C)):e.rect(t,s,a,Math.max(0,C-s)),e.clip()}e.strokeStyle=I(B,.45*l),e.lineWidth=1,e.beginPath(),e.moveTo(b+v*.94,g),e.lineTo(S-v*.94,g),e.stroke(),Wa(e,f,g-v*.72,v*.24,ee,l),e.fillStyle=`rgba(13, 11, 9, ${(.88*l).toFixed(3)})`,e.beginPath(),e.arc(b,g,v,0,Math.PI*2),e.fill(),e.strokeStyle=I(B,.74*l),e.lineWidth=1.35,e.beginPath(),e.arc(b,g,v,0,Math.PI*2),e.stroke();const R=v*(o==="d2_luminous_moire"?.5:.45);if(e.strokeStyle=I(B,(o==="d4_monolithic_gold"?.24:.34)*l),e.lineWidth=.85,e.beginPath(),e.arc(b,g,R,0,Math.PI*2),e.stroke(),o==="d2_luminous_moire")for(const W of[.58,.66])e.strokeStyle=I(B,.16*l),e.beginPath(),e.arc(b,g,v*W,0,Math.PI*2),e.stroke();const k=pe.filter(W=>ut(n,W.id)==="included").length,E=n.humanity<36&&k===0?"ash":"symbolic";Ba(e,d,E,b,g,v*.76,y.humanH,(k>0||n.humanity>=45?.62+p*.36:.34)*l);const q=v*.69,H=Math.max(9.5,v*(o==="d4_monolithic_gold"?.125:.14)),te=[-Math.PI*.75,-Math.PI*.25,Math.PI*.75,Math.PI*.25],V=o==="d4_monolithic_gold",X=!1;if(pe.forEach((W,ue)=>{const re=ut(n,W.id),we=h===W.id?c:0,me=te[ue],Ie=b+Math.cos(me)*q,We=g+Math.sin(me)*q;Va(e,W,Ie,We,H,re,p,l,we,X,V),o!=="d4_monolithic_gold"&&xa(e,b,g,v*.915,me-.34,me+.34,ue,re,p,l,we>.1)}),Ya(e,S,g,v,o,n,l),Ga(e,f,y.stripY,y.stripW,w,P,l),A){e.restore();const W=j(m);if(W>.01&&W<.99){const ue=u==="encode"?J:B,re=Math.sin(W*Math.PI)*.92*l;e.strokeStyle=I(ue,re),e.lineWidth=1.6,e.beginPath(),e.moveTo(t+a*.04,C),e.lineTo(t+a*.96,C),e.stroke(),e.fillStyle=I(ee,re*.9),e.beginPath(),e.arc(t+a*.5,C,2.4,0,Math.PI*2),e.fill()}}e.restore()}function Ua(i){const{ctx:e,x:t,y:s,w:a,h:r,designId:o,runState:n,assets:d,sharpAlpha:l,blurAlpha:h}=i,c=Math.max(64,Math.round(a)),m=Math.max(64,Math.round(r)),u=`${o}|${n.presetId}|${n.humanity}|${n.anomalyProgress}|${n.includedRecordingIds.join(",")}|${n.prunedPersonaIds.join(",")}|${n.includedObservationIds.join(",")}|${c}x${m}`;if(!ye||ye.signature!==u){const p=document.createElement("canvas");p.width=c,p.height=m;const y=p.getContext("2d");y&&et({ctx:y,x:0,y:0,w:c,h:m,designId:o,runState:n,assets:d,alpha:1});const f=Math.max(24,Math.round(c*.22)),g=Math.max(24,Math.round(m*.22)),v=document.createElement("canvas");v.width=f,v.height=g;const b=v.getContext("2d");b&&(b.imageSmoothingEnabled=!0,b.imageSmoothingQuality="high",b.drawImage(p,0,0,f,g));const S=document.createElement("canvas");S.width=c,S.height=m;const w=S.getContext("2d");if(w){w.imageSmoothingEnabled=!0,w.imageSmoothingQuality="high";try{w.filter="blur(4.5px)"}catch{}w.drawImage(v,0,0,c,m),w.filter="none"}ye={signature:u,sharp:p,blurred:S}}h>.008&&(e.save(),e.globalAlpha=j(h),e.drawImage(ye.blurred,t,s,a,r),e.restore()),l>.008&&(e.save(),e.globalAlpha=j(l),e.drawImage(ye.sharp,t,s,a,r),e.restore())}const mt="es-golden-plaque-lab-styles";function gt(i){return Number.isFinite(i)?Math.max(0,Math.min(1,i)):0}function be(i){return{...i,prunedPersonaIds:[...i.prunedPersonaIds],includedRecordingIds:[...i.includedRecordingIds],includedObservationIds:[...i.includedObservationIds]}}function ft(i){return i.length===0?"no living recordings":i.length===1?i[0].objectCue:i.length===2?`${i[0].objectCue} and ${i[1].objectCue}`:`${i.slice(0,-1).map(e=>e.objectCue).join(", ")}, and ${i[i.length-1].objectCue}`}function za(i,e,t=12){let s="";switch(i){case"chipped_mug":s=`
        <circle cx="9.2" cy="12" r="5.5" fill="none" stroke="${e}" stroke-width="1.4" />
        <circle cx="14.8" cy="12" r="5.5" fill="none" stroke="${e}" stroke-width="1.4" />
        <circle cx="12" cy="12" r="1.4" fill="${e}" />`;break;case"wristwatch":s=`
        <path d="M8 4 Q16 8 8 12 Q16 16 8 20" fill="none" stroke="${e}" stroke-width="1.4" stroke-linecap="round" />
        <path d="M16 4 Q8 8 16 12 Q8 16 16 20" fill="none" stroke="${e}" stroke-width="1.4" stroke-linecap="round" />`;break;case"glasses":s=`
        <path d="M5 10 A7 7 0 0 0 19 10" fill="none" stroke="${e}" stroke-width="1.4" />
        <path d="M7.5 13 A4.5 4.5 0 0 0 16.5 13" fill="none" stroke="${e}" stroke-width="1.4" />
        <circle cx="12" cy="7.5" r="1.5" fill="${e}" />`;break;case"transit_ticket":default:s=`
        <path d="M4 13 Q12 7 20 13 Q12 19 4 13 Z" fill="none" stroke="${e}" stroke-width="1.4" />
        <circle cx="12" cy="13" r="2.2" fill="none" stroke="${e}" stroke-width="1.3" />
        <circle cx="18" cy="6" r="1.4" fill="${e}" />`;break}return`<svg class="es-gp-glyph" viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true">${s}</svg>`}function ja(i,e){let t="";switch(i){case"sol_bearing":t=`
        <circle cx="9.5" cy="12" r="2.4" fill="${e}" />
        <circle cx="15.5" cy="10" r="1.4" fill="${e}" />
        <line x1="4" y1="18" x2="20" y2="6" stroke="${e}" stroke-width="1.2" stroke-dasharray="2 2" />`;break;case"j1419_notch":t=`
        <path d="M5 17 A8 8 0 0 1 18 6" fill="none" stroke="${e}" stroke-width="1.4" />
        <line x1="11" y1="6" x2="11" y2="18" stroke="${e}" stroke-width="1.6" />`;break;case"phase_dipole":t=`
        <circle cx="12" cy="12" r="2" fill="${e}" />
        <path d="M7 6.5 A7.5 7.5 0 0 1 17 6.5" fill="none" stroke="${e}" stroke-width="1.4" />
        <path d="M7 17.5 A7.5 7.5 0 0 0 17 17.5" fill="none" stroke="${e}" stroke-width="1.4" />`;break;case"closed_shell":default:t=`
        <polygon points="12,3.5 19.5,7.8 19.5,16.2 12,20.5 4.5,16.2 4.5,7.8" fill="none" stroke="${e}" stroke-width="1.4" />
        <circle cx="12" cy="12" r="3" fill="none" stroke="${e}" stroke-width="1.1" />`;break}return`<svg class="es-gp-glyph" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">${t}</svg>`}function Xa(i,e,t){if(i==="caretaker")return e?`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="#d8ecfa" stroke-width="1.2" />
        <circle cx="9.2" cy="10" r="1" fill="#ebb062" />
        <circle cx="14.8" cy="10" r="1" fill="#ebb062" />
        <path d="M8.5 14 Q12 17 15.5 14" fill="none" stroke="#ebb062" stroke-width="1.4" stroke-linecap="round" />
      </svg>`:`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="#d8ecfa" stroke-opacity="0.55" stroke-width="1.1" stroke-dasharray="4 2" />
      <polygon points="12,5.5 17.5,8.7 17.5,15.3 12,18.5 6.5,15.3 6.5,8.7" fill="none" stroke="#d8ecfa" stroke-width="1.2" />
      <line x1="3.5" y1="12" x2="7.5" y2="12" stroke="#d8ecfa" stroke-width="1.2" />
      <line x1="16.5" y1="12" x2="20.5" y2="12" stroke="#d8ecfa" stroke-width="1.2" />
    </svg>`;if(i==="sibling_1420"){const s=t<45?"#80c2db":"#6fd6b6";return`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path d="${t<45?"M3 13 H7 V9 H11 V15 H15 V9 H21":"M3 12 Q7.5 6 12 12 T21 12"}" fill="none" stroke="${s}" stroke-width="1.5" stroke-linecap="round" />
      <path d="M5 16 Q12 19.5 19 16" fill="none" stroke="${s}" stroke-opacity="0.45" stroke-width="1.1" />
    </svg>`}return`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="none" stroke="#ebb062" stroke-width="1.3" />
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="#ebb062" stroke-opacity="0.4" stroke-width="1" />
  </svg>`}function Ka(){if(typeof document>"u"||document.getElementById(mt))return;const i=document.createElement("style");i.id=mt,i.textContent=`
.es-gp-root {
  display: grid;
  grid-template-columns: minmax(0, 1.27fr) minmax(300px, 1fr);
  gap: 12px;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: #05070c;
  color: #edf1f5;
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  box-sizing: border-box;
}
.es-gp-root *,
.es-gp-root *::before,
.es-gp-root *::after {
  box-sizing: border-box;
}
.es-gp-left {
  display: grid;
  grid-template-rows: auto minmax(180px, 1fr) auto auto;
  gap: 5px;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: hidden;
  padding: 7px 9px;
  border: 1px solid rgba(186, 212, 235, 0.14);
  background: radial-gradient(circle at 42% 40%, rgba(20, 26, 38, 0.56), rgba(5, 7, 12, 0.98) 76%);
}
.es-gp-stage-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-stage-code {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #f0d69f;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-stage-meta {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.74);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex-shrink: 1;
}
.es-gp-canvas-wrap {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid rgba(235, 176, 98, 0.16);
  background: #04060b;
}
.es-gp-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

/* =========================== COMPACT SIDE-BY-SIDE COMPOSITION STRIP =========================== */
.es-gp-compose-strip {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 8px;
  min-width: 0;
}
.es-gp-group {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.es-gp-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.es-gp-group-title {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.2px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(235, 176, 98, 0.88);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-group-title.is-proof {
  color: rgba(128, 194, 219, 0.88);
}
.es-gp-group-sub {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.54);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-chip-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  min-width: 0;
}
.es-gp-rec-card {
  display: flex;
  align-items: stretch;
  min-width: 0;
  border: 1px solid rgba(186, 212, 235, 0.16);
  background: rgba(9, 13, 22, 0.86);
  border-radius: 2px;
  overflow: hidden;
  transition: border-color 0.15s ease, background 0.15s ease, opacity 0.15s ease;
}
.es-gp-rec-card.is-included {
  border-color: rgba(235, 176, 98, 0.72);
  background: rgba(235, 176, 98, 0.11);
}
.es-gp-rec-card.is-pruned {
  border-style: dashed;
  border-color: rgba(186, 200, 214, 0.22);
  background: rgba(8, 10, 16, 0.6);
  opacity: 0.58;
}
.es-gp-rec-toggle {
  appearance: none;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 6px;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.es-gp-rec-toggle:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.03);
}
.es-gp-rec-toggle:disabled {
  cursor: not-allowed;
}
.es-gp-rec-top {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.es-gp-glyph {
  flex-shrink: 0;
  display: block;
}
.es-gp-rec-title {
  font-family: var(--font-serif, Georgia, serif);
  font-size: 11px;
  color: #f6e7cb;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-rec-card.is-pruned .es-gp-rec-title {
  color: rgba(186, 200, 214, 0.65);
  text-decoration: line-through;
}
.es-gp-rec-state {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.8px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.54);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-rec-card.is-included .es-gp-rec-state {
  color: #ebb062;
}
.es-gp-rec-card.is-pruned .es-gp-rec-state {
  color: rgba(226, 120, 128, 0.78);
}
.es-gp-play-btn {
  appearance: none;
  flex-shrink: 0;
  width: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-left: 1px solid rgba(186, 212, 235, 0.14);
  background: rgba(18, 24, 38, 0.7);
  color: #ebb062;
  font-size: 9px;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease;
}
.es-gp-play-btn:hover {
  background: rgba(235, 176, 98, 0.22);
  color: #fff3da;
}
.es-gp-play-btn.is-playing {
  background: rgba(111, 214, 182, 0.24);
  color: #9bf3d7;
}
.es-gp-rec-card.is-pruned .es-gp-play-btn {
  color: rgba(186, 200, 214, 0.55);
}

.es-gp-obs-chip {
  appearance: none;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 5px 7px;
  border: 1px solid rgba(186, 212, 235, 0.16);
  background: rgba(9, 13, 22, 0.86);
  color: #edf1f5;
  text-align: left;
  cursor: pointer;
  border-radius: 2px;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.es-gp-obs-chip:hover {
  border-color: rgba(128, 194, 219, 0.62);
  background: rgba(16, 23, 36, 0.94);
}
.es-gp-obs-chip.is-included {
  border-color: rgba(128, 194, 219, 0.78);
  background: rgba(128, 194, 219, 0.12);
}
.es-gp-obs-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
}
.es-gp-obs-code {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #bfe4f4;
}
.es-gp-obs-label {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.8px;
  letter-spacing: 0.05em;
  color: rgba(186, 212, 235, 0.64);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-obs-chip.is-included .es-gp-obs-label {
  color: #80c2db;
}

/* =========================== BALANCE GAUGE =========================== */
.es-gp-balance-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 9px;
  border: 1px solid rgba(186, 212, 235, 0.14);
  background: rgba(7, 10, 18, 0.92);
  min-width: 0;
}
.es-gp-balance-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.es-gp-balance-top > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.es-gp-balance-axis-left {
  color: #ebb062;
}
.es-gp-balance-verdict {
  font-weight: 600;
  color: #f4dfb2;
}
.es-gp-balance-verdict.is-balanced {
  color: #6fd6b6;
}
.es-gp-balance-verdict.is-too_cold {
  color: #80c2db;
}
.es-gp-balance-verdict.is-unproven {
  color: #ebb062;
}
.es-gp-balance-axis-right {
  color: #80c2db;
}
.es-gp-balance-track {
  position: relative;
  height: 9px;
  background: linear-gradient(90deg, rgba(235, 176, 98, 0.24) 0%, rgba(111, 214, 182, 0.14) 50%, rgba(128, 194, 219, 0.24) 100%);
  border: 1px solid rgba(186, 212, 235, 0.2);
}
.es-gp-balance-sweet {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 34%;
  width: 32%;
  border-left: 1px dashed rgba(111, 214, 182, 0.65);
  border-right: 1px dashed rgba(111, 214, 182, 0.65);
  background: rgba(111, 214, 182, 0.1);
}
.es-gp-balance-needle {
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 3px;
  background: #fff4da;
  transform: translateX(-50%);
  transition: left 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.es-gp-balance-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8px;
  letter-spacing: 0.08em;
  color: rgba(186, 212, 235, 0.62);
}
.es-gp-balance-sub > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* =========================== RIGHT LAYOUT-A COLUMN =========================== */
.es-gp-right {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: hidden;
  padding: 10px 12px;
  border: 1px solid rgba(186, 212, 235, 0.14);
  background: linear-gradient(90deg, rgba(7, 10, 16, 0.74), rgba(7, 10, 16, 0.96));
}
.es-gp-right-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-right-title {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(216, 232, 246, 0.86);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-gp-reset-btn {
  appearance: none;
  flex-shrink: 0;
  border: 1px solid rgba(186, 212, 235, 0.22);
  background: transparent;
  color: rgba(206, 222, 236, 0.76);
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 3px 7px;
  cursor: pointer;
}
.es-gp-reset-btn:hover {
  border-color: #ebb062;
  color: #fff2d6;
}
.es-gp-feed {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 6px 10px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  user-select: text;
  scrollbar-width: thin;
  scrollbar-color: rgba(235, 176, 98, 0.28) transparent;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18px, #000 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 18px, #000 100%);
}
.es-gp-feed > .es-gp-entry:first-child {
  margin-top: auto;
}
.es-gp-entry {
  border-left: 1.5px solid rgba(255, 255, 255, 0.14);
  padding-left: 11px;
  padding-right: 4px;
}
.es-gp-entry[data-channel='caretaker'] {
  border-left-color: rgba(216, 236, 250, 0.44);
}
.es-gp-entry[data-channel='comms'] {
  border-left-color: rgba(111, 214, 182, 0.52);
}
.es-gp-entry[data-channel='player'] {
  border-left-color: rgba(235, 176, 98, 0.36);
  opacity: 0.88;
}
.es-gp-entry-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 3px;
}
.es-gp-speaker {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(206, 224, 240, 0.78);
}
.es-gp-entry[data-channel='comms'] .es-gp-speaker {
  color: #6fd6b6;
}
.es-gp-entry[data-channel='player'] .es-gp-speaker {
  color: #ebb062;
}
.es-gp-text {
  margin: 0;
  font-family: var(--font-serif, Georgia, serif);
  font-size: clamp(13px, 1.12vw, 14.8px);
  line-height: 1.5;
  color: rgba(240, 237, 230, 0.94);
}
.es-gp-entry[data-channel='caretaker'] .es-gp-text {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: clamp(11.2px, 0.92vw, 12.3px);
  line-height: 1.52;
  color: rgba(220, 236, 248, 0.92);
}
.es-gp-entry[data-channel='player'] .es-gp-text {
  font-style: italic;
  color: rgba(248, 225, 186, 0.9);
}

.es-gp-live-readout {
  margin-bottom: 6px;
  padding: 6px 9px;
  border: 1px solid rgba(111, 214, 182, 0.28);
  background: rgba(111, 214, 182, 0.06);
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9px;
  line-height: 1.45;
  color: rgba(212, 242, 232, 0.92);
}
.es-gp-live-readout strong {
  color: #6fd6b6;
  letter-spacing: 0.08em;
}

.es-gp-choices {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 7px;
  border-top: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-divider {
  height: 1px;
  margin: 1px 0;
  background: rgba(186, 212, 235, 0.12);
}
.es-gp-choice {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 7px 10px;
  text-align: left;
  border-radius: 3px;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: rgba(235, 232, 224, 0.94);
  font-family: var(--font-serif, Georgia, serif);
  font-size: clamp(12.5px, 1.05vw, 14px);
  line-height: 1.38;
  transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
.es-gp-choice.is-ask {
  background: rgba(88, 174, 212, 0.08);
  border-color: rgba(110, 200, 232, 0.28);
  border-left: 3px solid #80c2db;
  color: rgba(214, 236, 248, 0.95);
}
.es-gp-choice.is-ask:hover:not(:disabled) {
  background: rgba(110, 200, 232, 0.16);
  border-color: rgba(128, 194, 219, 0.65);
  transform: translateX(3px);
}
.es-gp-choice.is-asked {
  opacity: 0.52;
  cursor: default;
}
.es-gp-choice.is-reply,
.es-gp-choice.is-action {
  background: rgba(232, 154, 70, 0.11);
  border-color: rgba(232, 154, 70, 0.36);
  border-left: 3px solid #ebb062;
  color: #ffefd6;
}
.es-gp-choice.is-action {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: clamp(10.8px, 0.92vw, 12px);
  letter-spacing: 0.03em;
}
.es-gp-choice.is-reply:hover:not(:disabled),
.es-gp-choice.is-action:hover:not(:disabled) {
  background: rgba(232, 154, 70, 0.22);
  border-color: rgba(246, 178, 96, 0.78);
  transform: translateX(3px);
}
.es-gp-choice-num {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}
.es-gp-choice.is-ask .es-gp-choice-num {
  color: #80c2db;
  font-size: 11px;
}
.es-gp-choice.is-reply .es-gp-choice-num,
.es-gp-choice.is-action .es-gp-choice-num {
  color: #ebb062;
}
.es-gp-choice-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.es-gp-choice-hint {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.2px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(206, 222, 238, 0.58);
}
.es-gp-choice-badge {
  align-self: center;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 7.8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 2px 5px;
  border-radius: 2px;
  border: 1px solid rgba(128, 194, 219, 0.36);
  color: #80c2db;
  background: rgba(128, 194, 219, 0.1);
  flex-shrink: 0;
}

.es-gp-cta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 7px;
  padding-top: 7px;
  border-top: 1px solid rgba(186, 212, 235, 0.12);
}
.es-gp-cta-note {
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 8.2px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(186, 212, 235, 0.62);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.es-gp-cta-btn {
  appearance: none;
  flex-shrink: 0;
  border: 1px solid rgba(235, 176, 98, 0.55);
  background: rgba(235, 176, 98, 0.14);
  color: #fff2d8;
  font-family: var(--font-mono, ui-monospace, Menlo, monospace);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 8px 13px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
.es-gp-cta-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}
.es-gp-cta-btn:hover:not(:disabled) {
  border-color: #ebb062;
  background: rgba(235, 176, 98, 0.28);
}
.es-gp-cta-btn.is-ready:not(:disabled) {
  border-color: #6fd6b6;
  background: rgba(111, 214, 182, 0.18);
  color: #e4fff6;
}
.es-gp-cta-btn.is-ready:hover:not(:disabled) {
  background: rgba(111, 214, 182, 0.3);
}

/* =========================== MOBILE LANDSCAPE (844x390) =========================== */
@media (max-width: 920px), (max-height: 460px) {
  .es-gp-root {
    grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
    gap: 8px;
  }
  .es-gp-left {
    padding: 4px 6px;
    gap: 3px;
    grid-template-rows: auto minmax(126px, 1fr) auto auto;
    overflow: hidden;
  }
  .es-gp-stage-head {
    gap: 4px;
    padding-bottom: 2px;
  }
  .es-gp-stage-code {
    font-size: 8.5px;
  }
  .es-gp-stage-meta {
    font-size: 7.4px;
  }
  .es-gp-compose-strip {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 5px;
  }
  .es-gp-group {
    gap: 2px;
  }
  .es-gp-group-title {
    font-size: 7.2px;
  }
  .es-gp-group-sub {
    display: none;
  }
  .es-gp-chip-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2px;
  }
  .es-gp-rec-toggle {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 3px;
    padding: 2px 4px;
  }
  .es-gp-rec-title {
    font-size: 8.8px;
  }
  .es-gp-rec-state {
    display: none;
  }
  .es-gp-play-btn {
    width: 17px;
    font-size: 7.5px;
  }
  .es-gp-obs-chip {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 3px;
    padding: 2px 4px;
  }
  .es-gp-obs-code {
    font-size: 7.8px;
  }
  .es-gp-obs-label {
    display: none;
  }
  .es-gp-balance-box {
    padding: 3px 6px;
    gap: 2px;
  }
  .es-gp-balance-top {
    font-size: 7.2px;
    gap: 4px;
  }
  .es-gp-balance-track {
    height: 5px;
  }
  .es-gp-balance-sub {
    display: none;
  }
  .es-gp-right {
    padding: 6px 8px;
    overflow: hidden;
  }
  .es-gp-right-head {
    padding-bottom: 4px;
  }
  .es-gp-right-title {
    font-size: 8.2px;
  }
  .es-gp-feed {
    padding: 6px 4px 6px 0;
    gap: 6px;
  }
  .es-gp-text {
    font-size: 11.8px;
    line-height: 1.38;
  }
  .es-gp-entry[data-channel='caretaker'] .es-gp-text {
    font-size: 10.4px;
    line-height: 1.38;
  }
  .es-gp-live-readout {
    padding: 4px 6px;
    font-size: 7.8px;
    margin-bottom: 4px;
  }
  .es-gp-choices {
    gap: 4px;
    padding-top: 5px;
  }
  .es-gp-choice {
    padding: 4px 6px;
    font-size: 11.2px;
  }
  .es-gp-choice-hint {
    display: none;
  }
  .es-gp-cta-row {
    margin-top: 4px;
    padding-top: 4px;
  }
  .es-gp-cta-note {
    display: none;
  }
  .es-gp-cta-btn {
    width: 100%;
    padding: 5px 8px;
    font-size: 8.5px;
  }
}
`,document.head.appendChild(i)}class bt{assets;audio;callbacks;container=null;rootEl=null;canvas=null;ctx=null;resizeObserver=null;designId="d3_sacred_wedge";runState=be(ae[0].runState);visible=!0;disposed=!1;rafId=null;dpr=1;canvasW=0;canvasH=0;activePreviewRecId=null;previewPulseUntil=0;stage="stage1_caretaker";entries=[];askedChoiceIds=new Set;entrySeq=0;stageCodeEl=null;stageMetaEl=null;composeStripEl=null;balanceBoxEl=null;rightTitleEl=null;feedEl=null;liveReadoutEl=null;choicesEl=null;ctaNoteEl=null;ctaBtnEl=null;constructor(e,t,s){this.assets=e,this.audio=t,this.callbacks=s??{}}mount(e){if(this.disposed)return;Ka(),this.container=e,this.container.innerHTML="";const t=document.createElement("div");t.className="es-gp-root";const s=document.createElement("section");s.className="es-gp-left";const a=document.createElement("div");a.className="es-gp-stage-head";const r=document.createElement("span");r.className="es-gp-stage-code";const o=document.createElement("span");o.className="es-gp-stage-meta",a.append(r,o);const n=document.createElement("div");n.className="es-gp-canvas-wrap";const d=document.createElement("canvas");d.className="es-gp-canvas",n.appendChild(d);const l=document.createElement("div");l.className="es-gp-compose-strip";const h=document.createElement("div");h.className="es-gp-balance-box",s.append(a,n,l,h);const c=document.createElement("aside");c.className="es-gp-right";const m=document.createElement("div");m.className="es-gp-right-head";const u=document.createElement("span");u.className="es-gp-right-title";const p=document.createElement("button");p.type="button",p.className="es-gp-reset-btn",p.textContent="RESET EXCHANGE",p.addEventListener("click",()=>{this.audio.playCue("tick",.6),this.reset()}),m.append(u,p);const y=document.createElement("div");y.className="es-gp-feed";const f=document.createElement("div");f.className="es-gp-live-readout";const g=document.createElement("div");g.className="es-gp-choices";const v=document.createElement("div");v.className="es-gp-cta-row";const b=document.createElement("span");b.className="es-gp-cta-note";const S=document.createElement("button");S.type="button",S.className="es-gp-cta-btn",S.textContent="SEND GOLDEN PLAQUE ▸",S.addEventListener("click",()=>{if(this.stage==="stage1_caretaker")return;const w=Z(this.runState);this.audio.playCue("transmit_surge",.85),this.audio.playTransmissionSwell(1.4,w.balanceRatio),this.callbacks.onTransmitPlaque?.(be(this.runState))}),v.append(b,S),c.append(m,y,f,g,v),t.append(s,c),e.appendChild(t),this.rootEl=t,this.canvas=d,this.ctx=d.getContext("2d"),this.stageCodeEl=r,this.stageMetaEl=o,this.composeStripEl=l,this.balanceBoxEl=h,this.rightTitleEl=u,this.feedEl=y,this.liveReadoutEl=f,this.choicesEl=g,this.ctaNoteEl=b,this.ctaBtnEl=S,this.resizeObserver=new ResizeObserver(()=>this.resizeCanvas()),this.resizeObserver.observe(n),this.resizeCanvas(),this.initDialogue(),this.renderAll(),this.visible&&this.drawCanvas()}setDesign(e){if(this.disposed)return;const t=Te.some(s=>s.id===e);this.designId=t?e:"d1_archetypal_diptych",this.renderStageHeader(),this.visible&&this.drawCanvas()}setRunState(e){this.disposed||(this.runState=be(e),this.stage==="stage1_caretaker"&&this.askedChoiceIds.size===0&&this.initDialogue(),this.renderAll(),this.updateAmbience())}notifyAssetsReady(){Je(),this.visible&&!this.disposed&&this.drawCanvas()}reset(){this.disposed||(this.activePreviewRecId=null,this.previewPulseUntil=0,this.stopLoop(),this.initDialogue(),this.renderAll())}setVisible(e){if(this.visible=e,this.rootEl&&(this.rootEl.style.display=e?"":"none"),!e){this.stopLoop();return}!this.disposed&&this.container&&(this.resizeCanvas(),this.drawCanvas(),this.updateAmbience())}dispose(){this.disposed=!0,this.stopLoop(),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.container&&(this.container.innerHTML=""),this.container=null,this.rootEl=null,this.canvas=null,this.ctx=null}updateAmbience(){const e=Z(this.runState);this.audio.setAnomalyAmbience(.85,1-e.balanceRatio,gt(this.runState.humanity/100))}caretakerLabel(){return this.runState.crudeSmileyForced?"CARETAKER [HEADER: :-)]":"CARETAKER"}initDialogue(){this.stage="stage1_caretaker",this.askedChoiceIds.clear(),this.entries=[];const e=this.runState.prunedPersonaIds.length,t=ne(this.runState),s=he(this.runState);this.entries.push({id:`gp_${++this.entrySeq}`,speakerId:"caretaker",speakerLabel:this.caretakerLabel(),channel:"caretaker",text:"Shift 6 antenna aperture is open toward Sol–Centauri. Forty-one thousand, eight hundred and two years of drift separate your departure from the sky ahead."},{id:`gp_${++this.entrySeq}`,speakerId:"caretaker",speakerLabel:this.caretakerLabel(),channel:"caretaker",text:`We cannot know what language home speaks after forty-one millennia, so words alone will not hold. Currently staged: ${t.length} dream recording${t.length===1?"":"s"} (${e} pruned) and ${s.length} waking proof${s.length===1?"":"s"}. How do you want to encode the message?`})}buildChoicesForStage(){const e=this.runState,t=e.prunedPersonaIds.length,s=ne(e),a=he(e),r=Z(e);return this.stage==="stage1_caretaker"?[{id:"s1_ask_language",label:"Ask why spoken text or plain numbers alone would fail.",kind:"ask",hint:"Checks 41,802-year drift & civic filters",replySpeaker:"caretaker",speakerReply:"Vocabulary drifts beyond recognition inside a few millennia. Yet automated sky buoys also broadcast pure geometry—so an unframed coordinate file risks being filed as inanimate noise."},{id:"s1_ask_pruned",label:"Ask what happens to rooms already compressed below ceiling.",kind:"ask",hint:"Checks permanent pruning seal",replySpeaker:"caretaker",speakerReply:t===0?"All four rooms sit intact behind your mirror deck at full ceiling—heavy cargo, yet every recording groove remains live.":`${t} room${t===1?" is":"s are"} sealed in pale ash beneath your ${e.maxHumanity}% ceiling. Those grooves remain hollow scratches on the plate.`},{id:"s1_enter_plate",label:"Drop spoken words. Encode a visual and acoustic Golden Plaque instead.",kind:"reply",hint:"Opens Stage 2 with Other Me (#1420)",replySpeaker:"caretaker",speakerReply:"Switching modulator from verbal carrier to dual-hemisphere plate encoding. Bringing your fourteen-light-minute neighbor online.",nextStage:"stage2_sibling"},{id:"s1_hail_1420",label:"Hail Watch #1420 across fourteen light-minutes before sealing the plate.",kind:"action",hint:"Connects Other Me (#1420) for Stage 2",replySpeaker:"caretaker",speakerReply:"Cross-hull relay open across fourteen light-minutes. Neighbor watch is listening.",nextStage:"stage2_sibling"}]:this.stage==="stage2_sibling"?[{id:"s2_ask_1420",label:`Ask how Watch #1420 is holding up at ${e.primarySiblingH}% warmth.`,kind:"ask",hint:"Checks twin station state",replySpeaker:"sibling_1420",speakerReply:e.primarySiblingH<=35?`Quiet and razor-cold at ${e.primarySiblingH}% warmth. I trimmed too much air chasing sharp glass, so let your left hemisphere carry the human pulse for both of us.`:e.primarySiblingH>=65?`Still holding ${e.primarySiblingH}% warmth—stubborn enough to remember rain on sheet tin. Just make sure the right half proves the 93-BLY wall.`:`Holding steady at ${e.primarySiblingH}% warmth. Half astrometry, half kitchen table—same tightening rope you're standing on.`},{id:"s2_ask_freeze",label:"Ask what twenty years of deep freeze changes before any reply arrives.",kind:"ask",hint:"Checks 20-year round trip",replySpeaker:"sibling_1420",speakerReply:"Ten years out to Sol–Centauri, ten back. Nothing inside either hull moves while the shutters are frosted. Whatever balance you etch onto this plate is what wakes up."},{id:"s2_seal_balanced",label:`Pair ${s.length>0?ft(s):"living warmth"} on the left arc with the ${a.length} sky proofs on the right.`,kind:"reply",hint:`Locks plate (${this.formatVerdictLabel(r.balanceZone)})`,replySpeaker:"sibling_1420",applyComposition:"keep_or_balance",speakerReply:r.balanceZone==="balanced"?"Now it reads like a Voyager plate worth crossing forty-one millennia for—one warm life on the left, the closed 93-BLY wall on the right.":r.balanceZone==="too_cold"?"The math on the right half is ironclad, though the left arc feels hollow. If you still have an unpruned room, toggle it onto the brass before you send.":"The human pulse on the left is unmistakable, even if the 93-BLY wall on the right stays unclosed. I will go dark fourteen minutes behind your launch.",nextStage:"stage2_sealed"},{id:"s2_seal_proof_only",label:"Etch only the astrometric proofs. Leave every dream groove silent.",kind:"action",hint:"Tilts toward Cold Precision",replySpeaker:"sibling_1420",applyComposition:"proof_only",speakerReply:"Every dream groove wiped clean—just twin suns, pulsar ticks, and the Voronoi wall. Sharp enough to pass any instrument check, and cold enough to get archived unread.",nextStage:"stage2_sealed"},{id:"s2_seal_warm_all",label:"Inscribe every surviving dream recording on the plate and arm the beam.",kind:"reply",hint:"Includes all unpruned recordings",replySpeaker:"sibling_1420",applyComposition:"all_intact_warm",speakerReply:"Every surviving room etched into the gold. Whenever you press Send Golden Plaque, I drop into twenty-year sleep right behind you.",nextStage:"stage2_sealed"}]:[{id:"s2_ask_1418",label:"Ask if off-phase Watch #1418 is awake to witness the launch.",kind:"ask",hint:"Checks far-hemisphere watch",replySpeaker:"sibling_1420",speakerReply:e.secondarySiblingFound?"Watch #1418 is two weeks out of phase on the far shell, running dry telemetry. They logged our sync check before dropping into sleep.":"Too far out of phase on the far shell to answer before shutters close. Just the two of us on this arc."},{id:"s2_reopen",label:"Re-open plaque framing with Watch #1420.",kind:"action",hint:"Returns to Stage 2 tuning",replySpeaker:"sibling_1420",speakerReply:"Plate still spinning on the bench. Adjust whatever grooves or sky proofs you want.",nextStage:"stage2_sibling"}]}enterStage2EntryText(){const e=this.runState,t=ne(e),s=he(e),a=Z(e),r=ft(t),o=a.balanceZone==="balanced"?`At ${e.humanity}% warmth with ${r} and ${s.length}/4 sky proofs (${e.anomalyProgress}%), both halves balance clean.`:a.balanceZone==="too_cold"?`You're down at ${e.humanity}% warmth with every dream groove hollow while I sit at ${e.primarySiblingH}%. Sharp sky math—nobody home might recognize a pulse.`:`You kept ${r} at ${e.humanity}% warmth while I'm at ${e.primarySiblingH}%, though the right-half sky proof sits incomplete at ${e.anomalyProgress}%.`;return{id:`gp_${++this.entrySeq}`,speakerId:"sibling_1420",speakerLabel:"OTHER ME (#1420) · 14 LM",channel:"comms",text:`Across fourteen light-minutes—listen, forty-one thousand, eight hundred and two years leaves zero shared alphabet. Put a human pulse on one half, and the fractured wall on the other. ${o}`}}handleChoiceClick(e){if(this.disposed)return;if(this.audio.playCue("choice_click",.8),e.kind==="ask"){if(this.askedChoiceIds.has(e.id))return;this.askedChoiceIds.add(e.id),this.entries.push({id:`gp_${++this.entrySeq}`,speakerId:"player",speakerLabel:"YOU · INQUIRY",channel:"player",text:e.label},{id:`gp_${++this.entrySeq}`,speakerId:e.replySpeaker,speakerLabel:e.replySpeaker==="sibling_1420"?"OTHER ME (#1420) · 14 LM":this.caretakerLabel(),channel:e.replySpeaker==="sibling_1420"?"comms":"caretaker",text:e.speakerReply}),this.renderAll();return}let t=!1;if(e.applyComposition==="proof_only"){this.runState.includedRecordingIds=[];for(const s of He)this.runState.includedObservationIds.includes(s.id)||this.runState.includedObservationIds.push(s.id);t=!0}else if(e.applyComposition==="all_intact_warm"){const s=new Set(this.runState.prunedPersonaIds);this.runState.includedRecordingIds=pe.filter(a=>!s.has(a.id)).map(a=>a.id),t=!0}else if(e.applyComposition==="keep_or_balance"){const s=new Set(this.runState.prunedPersonaIds);if(ne(this.runState).length===0){const r=pe.find(o=>!s.has(o.id));r&&(this.runState.includedRecordingIds=[r.id],t=!0)}this.runState.includedObservationIds.length===0&&(this.runState.includedObservationIds=["obs_sol_bearing","obs_j1419_notch"],t=!0)}if(t&&(this.audio.playCue("plaque_etch",.8),this.callbacks.onRunStateChange?.(be(this.runState)),this.updateAmbience()),this.entries.push({id:`gp_${++this.entrySeq}`,speakerId:"player",speakerLabel:"YOU",channel:"player",text:e.label},{id:`gp_${++this.entrySeq}`,speakerId:e.replySpeaker,speakerLabel:e.replySpeaker==="sibling_1420"?"OTHER ME (#1420) · 14 LM":this.caretakerLabel(),channel:e.replySpeaker==="sibling_1420"?"comms":"caretaker",text:e.speakerReply}),e.nextStage){const s=this.stage;if(this.stage=e.nextStage,s==="stage1_caretaker"&&e.nextStage==="stage2_sibling")this.audio.playCue("frontier_pulse",.72),this.entries.push(this.enterStage2EntryText());else if(e.nextStage==="stage2_sealed"){const a=Z(this.runState);this.audio.playCue("plaque_etch",.85),this.entries.push({id:`gp_${++this.entrySeq}`,speakerId:"sibling_1420",speakerLabel:"OTHER ME (#1420) · 14 LM",channel:"comms",text:`Golden Plaque locked (${this.formatVerdictLabel(a.balanceZone)} · ${a.balanceLabel}). Hit Send Golden Plaque whenever you are ready to freeze for twenty years.`})}}this.renderAll()}toggleRecording(e){if(this.runState.prunedPersonaIds.includes(e))return;const t=this.runState.includedRecordingIds.indexOf(e);t>=0?this.runState.includedRecordingIds.splice(t,1):this.runState.includedRecordingIds.push(e),this.audio.playCue("plaque_etch",.76),this.callbacks.onRunStateChange?.(be(this.runState)),this.updateAmbience(),this.renderAll()}playRecordingAudio(e){this.activePreviewRecId=e.id,this.previewPulseUntil=performance.now()+1300,this.audio.playDreamRecordingPreview(e.soundCue),this.renderCompositionStrip(),this.startPreviewPulse()}toggleObservation(e){const t=this.runState.includedObservationIds.indexOf(e);t>=0?this.runState.includedObservationIds.splice(t,1):this.runState.includedObservationIds.push(e),this.audio.playCue("plaque_etch",.78),this.callbacks.onRunStateChange?.(be(this.runState)),this.updateAmbience(),this.renderAll()}formatVerdictLabel(e){return e==="balanced"?"Balanced":e==="too_cold"?"Too Cold":"Unproven"}renderAll(){this.renderStageHeader(),this.renderCompositionStrip(),this.renderBalanceGauge(),this.renderDialogueFeed(),this.renderLiveReadout(),this.renderChoices(),this.renderCta(),this.visible&&!this.disposed&&this.drawCanvas()}renderStageHeader(){if(!this.stageCodeEl||!this.stageMetaEl)return;const e=ve(this.designId),t=ne(this.runState).length,s=he(this.runState).length;if(this.stageCodeEl.textContent=`${e.code} // ${e.title}`,this.stageMetaEl.textContent=`H% ${this.runState.humanity}% · PROOF ${this.runState.anomalyProgress}% · #1420 ${this.runState.primarySiblingH}% · ${t} REC / ${s} OBS`,this.rightTitleEl){const a=this.stage==="stage1_caretaker"?"STAGE 1 · CARETAKER ONBOARDING":this.stage==="stage2_sibling"?"STAGE 2 · OTHER ME (#1420) · 14 LM":"STAGE 2 · GOLDEN PLAQUE ARMED";this.rightTitleEl.textContent=a}}renderCompositionStrip(){const e=this.composeStripEl;if(!e)return;e.innerHTML="";const t=new Set(this.runState.prunedPersonaIds),s=new Set(this.runState.includedRecordingIds),a=new Set(this.runState.includedObservationIds),r=performance.now(),o=document.createElement("div");o.className="es-gp-group";const n=document.createElement("div");n.className="es-gp-group-head";const d=document.createElement("span");d.className="es-gp-group-title",d.textContent="HUMAN ARCHETYPES · LEFT DISK";const l=document.createElement("span");l.className="es-gp-group-sub",l.textContent="SYMBOL + SOUND",n.append(d,l);const h=document.createElement("div");h.className="es-gp-chip-grid";for(const f of pe){const g=t.has(f.id),v=!g&&s.has(f.id),b=this.activePreviewRecId===f.id&&r<this.previewPulseUntil,S=document.createElement("div");S.className=`es-gp-rec-card${g?" is-pruned":""}${v?" is-included":""}`;const w=document.createElement("button");w.type="button",w.className="es-gp-rec-toggle",w.disabled=g,w.setAttribute("aria-pressed",v?"true":"false"),w.title=g?`${f.archetypeTitle} (${f.roomTitle}) — Pruned permanently below ceiling`:`${f.archetypeTitle} · ${f.roomTitle} (${f.soundLabel})`;const P=document.createElement("div");P.className="es-gp-rec-top";const A=document.createElement("span");A.innerHTML=za(f.glyphKey,g?"#6f7c8a":v?f.accentColor:"#8ca0b5",12);const C=document.createElement("span");C.className="es-gp-rec-title",C.textContent=f.archetypeTitle,P.append(A,C);const R=document.createElement("span");R.className="es-gp-rec-state",R.textContent=g?"PRUNED · HOLLOW":v?"ETCHED":"WITHHELD",w.append(P,R),w.addEventListener("click",()=>this.toggleRecording(f.id));const k=document.createElement("button");k.type="button",k.className=`es-gp-play-btn${b?" is-playing":""}`,k.textContent="▶",k.title=`Preview sound: ${f.soundLabel}`,k.setAttribute("aria-label",`Play ${f.archetypeTitle} audio imprint`),k.addEventListener("click",E=>{E.stopPropagation(),this.playRecordingAudio(f)}),S.append(w,k),h.appendChild(S)}o.append(n,h);const c=document.createElement("div");c.className="es-gp-group";const m=document.createElement("div");m.className="es-gp-group-head";const u=document.createElement("span");u.className="es-gp-group-title is-proof",u.textContent="SKY PROOFS · RIGHT DISK";const p=document.createElement("span");p.className="es-gp-group-sub",p.textContent="ORIGIN & WALL",m.append(u,p);const y=document.createElement("div");y.className="es-gp-chip-grid";for(const f of He){const g=a.has(f.id),v=document.createElement("button");v.type="button",v.className=`es-gp-obs-chip${g?" is-included":""}`,v.setAttribute("aria-pressed",g?"true":"false"),v.title=`${f.code}: ${f.label} — ${f.plaqueCaption}`;const b=document.createElement("div");b.className="es-gp-obs-top";const S=document.createElement("span");S.className="es-gp-obs-code",S.textContent=f.code;const w=document.createElement("span");w.innerHTML=ja(f.glyphKind,g?"#80c2db":"#65788c"),b.append(S,w);const P=document.createElement("span");P.className="es-gp-obs-label",P.textContent=f.label,v.append(b,P),v.addEventListener("click",()=>this.toggleObservation(f.id)),y.appendChild(v)}c.append(m,y),e.append(o,c)}renderBalanceGauge(){const e=this.balanceBoxEl;if(!e)return;const t=Z(this.runState),s=Math.round(t.balanceRatio*100),a=100-s,r=this.formatVerdictLabel(t.balanceZone),o=Math.max(4,Math.min(96,a));e.innerHTML=`
      <div class="es-gp-balance-top">
        <span class="es-gp-balance-axis-left">HUMAN IMPRINT · ${s}%</span>
        <span class="es-gp-balance-verdict is-${t.balanceZone}">${r.toUpperCase()} · ${t.replyState.replace("_"," ").toUpperCase()}</span>
        <span class="es-gp-balance-axis-right">COSMIC PROOF · ${a}%</span>
      </div>
      <div class="es-gp-balance-track">
        <div class="es-gp-balance-sweet"></div>
        <div class="es-gp-balance-needle" style="left: ${o}%"></div>
      </div>
      <div class="es-gp-balance-sub">
        <span>${t.balanceLabel}</span>
        <span>${this.runState.anomalyProgress>=75&&this.runState.includedObservationIds.includes("obs_closed_shell")?"93-BLY SPHERE CLOSED":"93-BLY SPHERE OPEN"}</span>
      </div>
    `}renderDialogueFeed(){const e=this.feedEl;if(e){e.innerHTML="";for(const t of this.entries){const s=document.createElement("div");s.className="es-gp-entry",s.dataset.channel=t.channel;const a=document.createElement("div");a.className="es-gp-entry-head";const r=document.createElement("span");r.innerHTML=Xa(t.speakerId,this.runState.crudeSmileyForced,this.runState.primarySiblingH);const o=document.createElement("span");o.className="es-gp-speaker",o.textContent=t.speakerLabel,a.append(r,o);const n=document.createElement("p");n.className="es-gp-text",n.textContent=t.text,s.append(a,n),e.appendChild(s)}e.scrollTop=e.scrollHeight}}renderLiveReadout(){const e=this.liveReadoutEl;if(!e)return;if(this.stage==="stage1_caretaker"){e.style.display="none";return}e.style.display="";const t=Z(this.runState),s=ne(this.runState),a=he(this.runState),r=this.formatVerdictLabel(t.balanceZone),o=this.runState.anomalyProgress>=75&&a.some(d=>d.id==="obs_closed_shell");let n="";t.balanceZone==="balanced"?n=`Plate holds ${s.length} living groove${s.length===1?"":"s"} + closed sky geometry. Home can read both who we were and what encloses us.`:t.balanceZone==="too_cold"?n=`Left arc sits too cold (${this.runState.humanity}% warmth, ${s.length} recordings). At #1420 ${this.runState.primarySiblingH}% warmth, I fear filters will archive us silent.`:n=`${s.length} warm recording${s.length===1?"":"s"} etched, but ${o?"proof weight":"the 93-BLY sphere"} remains incomplete at ${this.runState.anomalyProgress}%.`,e.innerHTML=`<strong>#1420 LIVE PLAQUE CHECK (${r.toUpperCase()}):</strong> ${n}`}renderChoices(){const e=this.choicesEl;if(!e)return;e.innerHTML="";const t=this.buildChoicesForStage(),s=t.filter(r=>r.kind==="ask"),a=t.filter(r=>r.kind!=="ask");for(const r of s){const o=this.askedChoiceIds.has(r.id),n=document.createElement("button");n.type="button",n.className=`es-gp-choice is-ask${o?" is-asked":""}`,n.disabled=o;const d=document.createElement("span");d.className="es-gp-choice-num",d.textContent="?";const l=document.createElement("span");l.className="es-gp-choice-body";const h=document.createElement("span");h.textContent=r.label;const c=document.createElement("span");c.className="es-gp-choice-hint",c.textContent=o?`${r.hint} · asked`:r.hint,l.append(h,c);const m=document.createElement("span");m.className="es-gp-choice-badge",m.textContent="ASK",n.append(d,l,m),n.addEventListener("click",()=>this.handleChoiceClick(r)),e.appendChild(n)}if(s.length>0&&a.length>0){const r=document.createElement("div");r.className="es-gp-divider",e.appendChild(r)}a.forEach((r,o)=>{const n=document.createElement("button");n.type="button",n.className=`es-gp-choice ${r.kind==="action"?"is-action":"is-reply"}`;const d=document.createElement("span");d.className="es-gp-choice-num",d.textContent=r.kind==="action"?"▸":`0${o+1}.`;const l=document.createElement("span");l.className="es-gp-choice-body";const h=document.createElement("span");h.textContent=r.label;const c=document.createElement("span");c.className="es-gp-choice-hint",c.textContent=r.hint,l.append(h,c),n.append(d,l),n.addEventListener("click",()=>this.handleChoiceClick(r)),e.appendChild(n)})}renderCta(){if(!this.ctaNoteEl||!this.ctaBtnEl)return;const e=this.stage!=="stage1_caretaker",t=this.stage==="stage2_sealed";this.ctaBtnEl.disabled=!e,this.ctaBtnEl.classList.toggle("is-ready",t),this.ctaNoteEl.textContent=e?t?"GOLDEN PLAQUE LOCKED · READY FOR 20-YR TRANSMISSION":"CHANNEL WITH #1420 OPEN · SEND ANYTIME OR SEAL":"COMPLETE STAGE 1 HANDOFF TO #1420 TO UNLOCK"}resizeCanvas(){if(!this.canvas||!this.canvas.parentElement)return;const e=this.canvas.parentElement.getBoundingClientRect(),t=Math.max(200,Math.floor(e.width)),s=Math.max(100,Math.floor(e.height)),a=Math.min(window.devicePixelRatio||1,2);this.dpr=a,this.canvasW=t,this.canvasH=s,this.canvas.width=Math.floor(t*a),this.canvas.height=Math.floor(s*a),this.visible&&!this.disposed&&this.drawCanvas()}startPreviewPulse(){if(this.stopLoop(),!this.visible||this.disposed)return;const e=()=>{if(!this.visible||this.disposed){this.rafId=null;return}this.drawCanvas(),performance.now()<this.previewPulseUntil?this.rafId=requestAnimationFrame(e):(this.rafId=null,this.activePreviewRecId=null,this.renderCompositionStrip(),this.drawCanvas())};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}previewBoostForActive(){if(!this.activePreviewRecId)return 0;const e=this.previewPulseUntil-performance.now();return e<=0?0:gt(e/1300)}drawCanvas(){const e=this.ctx;if(!e||this.canvasW<=0||this.canvasH<=0)return;const t=this.canvasW,s=this.canvasH,a=Math.max(4,t*.012),r=Math.max(4,s*.018);e.save(),e.scale(this.dpr,this.dpr),e.fillStyle="#04060b",e.fillRect(0,0,t,s),e.strokeStyle="rgba(128, 194, 219, 0.06)",e.lineWidth=1;const o=40;for(let n=t*.5%o;n<t;n+=o)e.beginPath(),e.moveTo(n,0),e.lineTo(n,s),e.stroke();for(let n=s*.5%o;n<s;n+=o)e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke();et({ctx:e,x:a,y:r,w:t-a*2,h:s-r*2,designId:this.designId,runState:this.runState,assets:this.assets,highlightedRecId:this.activePreviewRecId,highlightStrength:this.previewBoostForActive()}),e.restore()}}const yt="es-symbolic-send-reply-lab-styles",K=32,le=180,Ke=260,Ze=48,Ae=28,De=16,N=[128,194,219],M=[235,176,98],$=[255,224,166],oe=[111,214,182],x=[218,234,248];function O(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function L(i,e,t){return i+(e-i)*t}function G(i){const e=1-O(i);return 1-e*e*e}function Ee(i){const e=O(i);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function T(i,e,t){const s=e-i;if(Math.abs(s)<1e-4)return t>=e?1:0;const a=O((t-i)/s);return a*a*(3-2*a)}function _(i,e){const t=O(e);return`rgba(${i[0]}, ${i[1]}, ${i[2]}, ${t.toFixed(3)})`}function vt(i){return{...i,prunedPersonaIds:[...i.prunedPersonaIds],includedRecordingIds:[...i.includedRecordingIds],includedObservationIds:[...i.includedObservationIds]}}function Za(){if(typeof document>"u"||document.getElementById(yt))return;const i=document.createElement("style");i.id=yt,i.textContent=`
.es-ssr-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  background: #04060b;
  color: #edf1f5;
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  overflow: hidden;
  box-sizing: border-box;
}
.es-ssr-root * {
  box-sizing: border-box;
}
.es-ssr-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 14px;
  background: rgba(7, 10, 17, 0.94);
  border-bottom: 1px solid rgba(186, 212, 235, 0.14);
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  flex-shrink: 0;
}
.es-ssr-phase-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.es-ssr-phase-badge {
  color: #ebb062;
  white-space: nowrap;
}
.es-ssr-outcome-pill {
  padding: 2px 7px;
  border-radius: 2px;
  border: 1px solid rgba(186, 212, 235, 0.24);
  color: #c9dceb;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.es-ssr-outcome-pill.is-responded {
  border-color: rgba(235, 176, 98, 0.65);
  background: rgba(235, 176, 98, 0.12);
  color: #ffe3b0;
}
.es-ssr-outcome-pill.is-silent {
  border-color: rgba(128, 194, 219, 0.55);
  background: rgba(128, 194, 219, 0.1);
  color: #bfe4f4;
}
.es-ssr-outcome-pill.is-drift {
  border-color: rgba(111, 214, 182, 0.55);
  background: rgba(111, 214, 182, 0.1);
  color: #b7f1de;
}
.es-ssr-clock {
  color: #80c2db;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.es-ssr-viewport {
  position: relative;
  flex: 1 1 auto;
  min-height: 220px;
  background: #03050a;
  overflow: hidden;
}
.es-ssr-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.es-ssr-transport {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding: 8px 14px calc(8px + env(safe-area-inset-bottom, 0px));
  background: rgba(6, 9, 15, 0.96);
  border-top: 1px solid rgba(186, 212, 235, 0.14);
  flex-shrink: 0;
}
.es-ssr-step-group {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding-left: 4px;
  border-left: 1px solid rgba(186, 212, 235, 0.14);
}
.es-ssr-step-btn {
  appearance: none;
  border: 1px solid rgba(186, 212, 235, 0.2);
  background: rgba(11, 16, 26, 0.88);
  color: rgba(214, 224, 236, 0.72);
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 9.5px;
  letter-spacing: 0.04em;
  padding: 4px 7px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}
.es-ssr-step-btn:hover:not(:disabled) {
  border-color: rgba(235, 176, 98, 0.65);
  color: #f6dfb2;
}
.es-ssr-step-btn.is-active {
  border-color: rgba(235, 176, 98, 0.75);
  background: rgba(235, 176, 98, 0.14);
  color: #f8e4bc;
}
.es-ssr-step-btn:disabled {
  opacity: 0.32;
  cursor: default;
}
.es-ssr-btn-group {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.es-ssr-btn {
  appearance: none;
  border: 1px solid rgba(186, 212, 235, 0.24);
  background: rgba(11, 16, 26, 0.92);
  color: #edf1f5;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  padding: 5px 9px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
}
.es-ssr-btn:hover {
  border-color: #80c2db;
  color: #ffffff;
}
.es-ssr-btn:focus-visible {
  outline: 1px solid #ebb062;
  outline-offset: 2px;
}
.es-ssr-btn.is-primary {
  border-color: rgba(235, 176, 98, 0.65);
  color: #fbe6be;
  background: rgba(235, 176, 98, 0.12);
}
.es-ssr-btn.is-primary:hover {
  border-color: #ebb062;
  background: rgba(235, 176, 98, 0.22);
}
.es-ssr-btn.is-active {
  border-color: #80c2db;
  background: rgba(128, 194, 219, 0.18);
  color: #e6f7ff;
}
.es-ssr-scrub {
  position: relative;
  height: 24px;
  min-width: 120px;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(186, 212, 235, 0.12) 0 1px,
      transparent 1px 18px
    ),
    rgba(5, 8, 14, 0.95);
  border: 1px solid rgba(186, 212, 235, 0.22);
  border-radius: 2px;
  cursor: ew-resize;
  touch-action: none;
  overflow: hidden;
  outline: none;
}
.es-ssr-scrub:focus-visible {
  border-color: #ebb062;
}
.es-ssr-scrub-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 0%;
  background: linear-gradient(90deg, rgba(128, 194, 219, 0.24), rgba(235, 176, 98, 0.34));
  pointer-events: none;
}
.es-ssr-scrub-seam {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #6fd6b6;
  pointer-events: none;
}
.es-ssr-scrub-tick {
  position: absolute;
  top: 4px;
  bottom: 4px;
  width: 1px;
  background: rgba(235, 176, 98, 0.34);
  pointer-events: none;
}
.es-ssr-scrub-head {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  margin-left: -1.5px;
  background: #fff4d8;
  pointer-events: none;
}
.es-ssr-scrub-label {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 9px;
  letter-spacing: 0.08em;
  color: rgba(232, 240, 248, 0.85);
  pointer-events: none;
  gap: 8px;
}
.es-ssr-scrub-act {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.es-ssr-scrub-time {
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: #f6dfb2;
}
@media (max-width: 920px), (max-height: 480px) {
  .es-ssr-topbar {
    padding: 4px 10px;
    font-size: 8.5px;
  }
  .es-ssr-viewport {
    min-height: 120px;
  }
  .es-ssr-step-btn {
    padding: 3px 5px;
    font-size: 8px;
  }
  .es-ssr-transport {
    padding: 5px 10px calc(5px + env(safe-area-inset-bottom, 0px));
    gap: 6px;
  }
  .es-ssr-btn {
    padding: 4px 7px;
    font-size: 8.5px;
  }
  .es-ssr-scrub {
    height: 20px;
  }
}
`,document.head.appendChild(i)}class St{assets;audio;callbacks;container=null;viewportEl=null;canvas=null;c2d=null;resizeObserver=null;phaseBadgeEl=null;outcomePillEl=null;clockEl=null;playBtnEl=null;speedButtons=[];scrubEl=null;scrubFillEl=null;scrubSeamEl=null;scrubHeadEl=null;scrubActEl=null;scrubTimeEl=null;stepButtons=[];scrubTickEls=[];config={plaqueDesignId:"d3_sacred_wedge",outboundId:"s1_plaque_wakeup",replyId:"k4_threshold_dawn",viewPhase:"both"};runState=vt(ae[0].runState);outboundSpec=Se("s1_plaque_wakeup");replySpec=ce("k4_threshold_dawn");resolved=Z(ae[0].runState);intactRecs=[];includedObs=[];width=1280;height=720;dpr=1;visible=!1;playing=!0;speed=1;currentSec=0;elapsedSec=0;rafId=0;lastTs=0;scrubbing=!1;completedFired=!1;segMode="send";segU=0;segReplyStepIndex=-1;segCode="";segLabel="";segCaption="";segRealYearsOffset=0;latchPlaqueSeal=!1;latchLaunchSurge=!1;latchFreezeStep=0;latchOdysseyStep=0;lastHudUpdateTime=-1;epochTicks;dustMotes;staticSeeds;shellNodes;shellEdges;shellProjX;shellProjY;shellProjZ;shards;constructor(e,t,s={}){this.assets=e,this.audio=t,this.callbacks=s;let a=141941803;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);this.epochTicks=new Float32Array(le*3);for(let u=0;u<le;u++)this.epochTicks[u*3]=u/le*Math.PI*2+(r()-.5)*.02,this.epochTicks[u*3+1]=.62+u%5*.088+r()*.025,this.epochTicks[u*3+2]=.25+r()*.75;this.dustMotes=new Float32Array(Ze*3);for(let u=0;u<Ze;u++)this.dustMotes[u*3]=r(),this.dustMotes[u*3+1]=r(),this.dustMotes[u*3+2]=.45+r()*1.45;this.staticSeeds=new Float32Array(Ke*4);for(let u=0;u<Ke;u++)this.staticSeeds[u*4]=r(),this.staticSeeds[u*4+1]=r(),this.staticSeeds[u*4+2]=1.2+r()*5.2,this.staticSeeds[u*4+3]=r();this.shellNodes=new Float32Array(K*3),this.shellProjX=new Float32Array(K),this.shellProjY=new Float32Array(K),this.shellProjZ=new Float32Array(K);const o=(u,p,y)=>{const f=Math.cos(y);this.shellNodes[u*3]=f*Math.sin(p),this.shellNodes[u*3+1]=-Math.sin(y),this.shellNodes[u*3+2]=f*Math.cos(p)};o(0,.16,.44),o(1,.42,.06),o(2,-1.92,-.34);const n=Math.PI*(3-Math.sqrt(5)),d=K+6;let l=3,h=0;for(;l<K&&h<160;){const u=h<d?(h+.5)/d:h*.6180339887%1,p=1-2*O(u),y=Math.sqrt(Math.max(0,1-p*p)),f=n*h+.65,g=Math.cos(f)*y,v=Math.sin(f)*y;h++;const b=g*this.shellNodes[0]+p*this.shellNodes[1]+v*this.shellNodes[2],S=g*this.shellNodes[3]+p*this.shellNodes[4]+v*this.shellNodes[5],w=g*this.shellNodes[6]+p*this.shellNodes[7]+v*this.shellNodes[8];b>.9||S>.9||w>.9||(this.shellNodes[l*3]=g,this.shellNodes[l*3+1]=p,this.shellNodes[l*3+2]=v,l++)}const c=new Set,m=[];for(let u=0;u<K;u++){const p=this.shellNodes[u*3],y=this.shellNodes[u*3+1],f=this.shellNodes[u*3+2],g=[-1,-1,-1],v=[-2,-2,-2];for(let b=0;b<K;b++){if(u===b)continue;const S=p*this.shellNodes[b*3]+y*this.shellNodes[b*3+1]+f*this.shellNodes[b*3+2];S>v[0]?(v[2]=v[1],g[2]=g[1],v[1]=v[0],g[1]=g[0],v[0]=S,g[0]=b):S>v[1]?(v[2]=v[1],g[2]=g[1],v[1]=S,g[1]=b):S>v[2]&&(v[2]=S,g[2]=b)}for(let b=0;b<3;b++){const S=g[b];if(S<0)continue;const w=u<S?u:S,P=u<S?S:u;if(w===0&&P===1)continue;const A=w<<8|P;c.has(A)||(c.add(A),m.push(w,P))}}this.shellEdges=new Uint16Array(m),this.shards=new Float32Array(Ae*De);for(let u=0;u<Ae;u++){const p=u*De,y=u<8?.34:u<18?.72:1.15,f=u<8?u/8*Math.PI*2+.15:u<18?(u-8)/10*Math.PI*2+.38:(u-18)/10*Math.PI*2+.11,g=y*(.88+r()*.28);this.shards[p+0]=Math.cos(f)*g,this.shards[p+1]=Math.sin(f)*g,this.shards[p+2]=(u<8?.26:u<18?.33:.42)*(.85+r()*.3),this.shards[p+3]=r(),this.shards[p+4]=r()*Math.PI*2,this.shards[p+5]=(r()-.5)*.5;for(let v=0;v<5;v++){const b=v/5*Math.PI*2+(r()-.5)*.32,S=.78+r()*.36;this.shards[p+6+v*2]=Math.cos(b)*S,this.shards[p+6+v*2+1]=Math.sin(b)*S}}this.refreshDerived()}mount(e){Za(),this.dispose(),this.container=e,e.innerHTML="";const t=document.createElement("div");t.className="es-ssr-root";const s=document.createElement("div");s.className="es-ssr-topbar";const a=document.createElement("div");a.className="es-ssr-phase-group";const r=document.createElement("span");r.className="es-ssr-phase-badge";const o=document.createElement("span");o.className="es-ssr-outcome-pill",a.appendChild(r),a.appendChild(o);const n=document.createElement("span");n.className="es-ssr-clock",s.appendChild(a),s.appendChild(n);const d=document.createElement("div");d.className="es-ssr-viewport";const l=document.createElement("canvas");l.className="es-ssr-canvas",d.appendChild(l);const h=document.createElement("div");h.className="es-ssr-transport";const c=document.createElement("div");c.className="es-ssr-btn-group";const m=document.createElement("button");m.type="button",m.className="es-ssr-btn is-primary",m.textContent="PAUSE",m.addEventListener("click",()=>{if(this.audio.unlock(),this.audio.playCue("choice_click",.65),this.currentSec>=this.getTotalDurationSec()-.02&&!this.playing){this.playFromStart();return}this.playing=!this.playing,this.updateTransportDom(!0)});const u=document.createElement("button");u.type="button",u.className="es-ssr-btn",u.textContent="RESTART",u.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("choice_click",.7),this.playFromStart()});const p=document.createElement("div");p.className="es-ssr-btn-group";const y=document.createElement("button");y.type="button",y.className="es-ssr-btn",y.textContent="TO END",y.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("tick",.65);const k=this.getTotalDurationSec();this.currentSec=Math.max(0,k-.01),this.playing=!1,this.completedFired=!0,this.syncLatchesToTime(this.currentSec),this.updateTransportDom(!0),this.render()}),p.appendChild(y);const f=document.createElement("div");f.className="es-ssr-step-group",this.stepButtons=[];for(let k=1;k<=4;k++){const E=document.createElement("button");E.type="button",E.className="es-ssr-step-btn",E.dataset.stepJump=String(k),E.textContent=k===1?"I":k===2?"II":k===3?"III":"IV",E.title=`Jump to Odyssey Reply Step ${E.textContent}`,E.addEventListener("click",()=>{this.jumpToOdysseyStep(k-1)}),f.appendChild(E),this.stepButtons.push(E)}p.appendChild(f),c.appendChild(m),c.appendChild(u);const g=document.createElement("div");g.className="es-ssr-scrub",g.setAttribute("role","slider"),g.setAttribute("tabindex","0"),g.setAttribute("aria-label","Sequence Timeline Scrub"),g.setAttribute("aria-valuemin","0"),g.setAttribute("aria-valuemax","100"),g.setAttribute("aria-valuenow","0");const v=document.createElement("div");v.className="es-ssr-scrub-fill";const b=document.createElement("div");b.className="es-ssr-scrub-seam";const S=document.createElement("div");S.className="es-ssr-scrub-head";const w=document.createElement("div");w.className="es-ssr-scrub-label";const P=document.createElement("span");P.className="es-ssr-scrub-act";const A=document.createElement("span");A.className="es-ssr-scrub-time",w.appendChild(P),w.appendChild(A),g.appendChild(v),g.appendChild(b),this.scrubTickEls=[];for(let k=0;k<4;k++){const E=document.createElement("div");E.className="es-ssr-scrub-tick",g.appendChild(E),this.scrubTickEls.push(E)}g.appendChild(S),g.appendChild(w);const C=k=>{const E=g.getBoundingClientRect();if(E.width<=1)return;const q=O((k-E.left)/E.width);this.seekNormalized(q)};g.addEventListener("pointerdown",k=>{this.audio.unlock(),this.scrubbing=!0,g.setPointerCapture(k.pointerId),C(k.clientX)}),g.addEventListener("pointermove",k=>{this.scrubbing&&C(k.clientX)}),g.addEventListener("pointerup",k=>{this.scrubbing&&(this.scrubbing=!1,g.hasPointerCapture(k.pointerId)&&g.releasePointerCapture(k.pointerId),this.audio.playCue("tick",.45))}),g.addEventListener("pointercancel",()=>{this.scrubbing=!1}),g.addEventListener("keydown",k=>{const E=Math.max(.1,this.getTotalDurationSec());k.key==="ArrowRight"?(k.preventDefault(),this.seekNormalized(O(this.currentSec/E+.04))):k.key==="ArrowLeft"?(k.preventDefault(),this.seekNormalized(O(this.currentSec/E-.04))):k.key==="Home"?(k.preventDefault(),this.seekNormalized(0)):k.key==="End"?(k.preventDefault(),this.seekNormalized(1)):k.key===" "&&(k.preventDefault(),this.playing=!this.playing,this.updateTransportDom(!0))});const R=document.createElement("div");R.className="es-ssr-btn-group",this.speedButtons=[];for(const k of[1,2,4]){const E=document.createElement("button");E.type="button",E.className="es-ssr-btn",E.textContent=`${k}x`,E.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("tick",.55),this.speed=k,this.updateTransportDom(!0)}),R.appendChild(E),this.speedButtons.push(E)}h.appendChild(c),h.appendChild(p),h.appendChild(g),h.appendChild(R),t.appendChild(s),t.appendChild(d),t.appendChild(h),e.appendChild(t),this.viewportEl=d,this.canvas=l,this.c2d=l.getContext("2d"),this.phaseBadgeEl=r,this.outcomePillEl=o,this.clockEl=n,this.playBtnEl=m,this.scrubEl=g,this.scrubFillEl=v,this.scrubSeamEl=b,this.scrubHeadEl=S,this.scrubActEl=P,this.scrubTimeEl=A,this.syncSize(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.syncSize()),this.resizeObserver.observe(d)),this.updateTransportDom(!0),this.render(),this.visible&&this.startLoop()}setConfig(e){const t=e.viewPhase!==this.config.viewPhase,s=e.outboundId!==this.config.outboundId||e.replyId!==this.config.replyId;this.config={...e},this.refreshDerived(),t||s?this.playFromStart():(this.updateTransportDom(!0),this.render())}notifyAssetsReady(){Je(),this.visible&&this.render()}setRunState(e){this.runState=vt(e),this.refreshDerived(),this.updateTransportDom(!0),this.render()}playFromStart(){this.currentSec=0,this.playing=!0,this.completedFired=!1,this.latchPlaqueSeal=!1,this.latchLaunchSurge=!1,this.latchFreezeStep=0,this.latchOdysseyStep=0,this.updateTransportDom(!0),this.render(),this.visible&&this.startLoop()}setVisible(e){this.visible!==e&&(this.visible=e,e?(this.syncSize(),this.lastTs=performance.now(),this.startLoop(),this.render()):this.stopLoop())}dispose(){this.stopLoop(),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.container&&(this.container.innerHTML=""),this.container=null,this.viewportEl=null,this.canvas=null,this.c2d=null,this.phaseBadgeEl=null,this.outcomePillEl=null,this.clockEl=null,this.playBtnEl=null,this.speedButtons=[],this.stepButtons=[],this.scrubTickEls=[],this.scrubEl=null,this.scrubFillEl=null,this.scrubSeamEl=null,this.scrubHeadEl=null,this.scrubActEl=null,this.scrubTimeEl=null}refreshDerived(){this.outboundSpec=Se(this.config.outboundId),this.replySpec=ce(this.config.replyId),this.resolved=Z(this.runState),this.intactRecs=ne(this.runState),this.includedObs=he(this.runState)}jumpToOdysseyStep(e){const{sendDur:t,replyDur:s,totalDur:a}=this.getPhaseDurations();if(s<=0||a<=0)return;const o=(this.replySpec.steps??[])[e]?.startNorm??(e===0?.14:e===1?.34:e===2?.56:.78),n=O(o+.08),d=this.config.viewPhase==="reply"?0:t;this.audio.unlock(),this.currentSec=O((d+n*s)/a)*a,this.completedFired=!1,this.syncLatchesToTime(this.currentSec),this.audio.playOdysseyStepTone(e+1,this.resolved.replyState),this.updateTransportDom(!0),this.render()}getPhaseDurations(){const e=this.outboundSpec.durationSec,t=this.replySpec.durationSec;return this.config.viewPhase==="send"?{sendDur:e,replyDur:0,totalDur:e}:this.config.viewPhase==="reply"?{sendDur:0,replyDur:t,totalDur:t}:{sendDur:e,replyDur:t,totalDur:e+t}}getTotalDurationSec(){return this.getPhaseDurations().totalDur}seekNormalized(e){const t=this.getTotalDurationSec();this.currentSec=O(e)*t,this.completedFired=this.currentSec>=t-.01,this.syncLatchesToTime(this.currentSec),this.updateTransportDom(!0),this.render()}syncLatchesToTime(e){const{sendDur:t,replyDur:s}=this.getPhaseDurations();if(this.config.viewPhase==="reply"){this.latchPlaqueSeal=!0,this.latchLaunchSurge=!0,this.latchFreezeStep=4;const o=O(e/Math.max(.1,this.getTotalDurationSec()));this.latchOdysseyStep=o>=.78?4:o>=.56?3:o>=.34?2:o>=.14?1:0;return}const a=t>0?O(e/t):1;this.latchPlaqueSeal=a>=.04,this.latchLaunchSurge=a>=.3,this.latchFreezeStep=a>=.86?4:a>=.76?3:a>=.66?2:a>=.56?1:0;const r=s>0?O((e-t)/s):0;this.latchOdysseyStep=r>=.78?4:r>=.56?3:r>=.34?2:r>=.14?1:0}syncSize(){if(!this.viewportEl||!this.canvas||!this.c2d)return;const e=Math.max(1,this.viewportEl.clientWidth||1280),t=Math.max(1,this.viewportEl.clientHeight||480);this.dpr=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2),this.width=e,this.height=t,this.canvas.width=Math.round(e*this.dpr),this.canvas.height=Math.round(t*this.dpr),this.c2d.setTransform(this.dpr,0,0,this.dpr,0,0)}startLoop(){this.rafId||typeof requestAnimationFrame>"u"||(this.lastTs=performance.now(),this.rafId=requestAnimationFrame(this.loop))}stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0)}loop=e=>{if(!this.visible){this.rafId=0;return}this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastTs)/1e3));this.lastTs=e,this.elapsedSec+=t;const s=this.getTotalDurationSec();this.playing&&!this.scrubbing&&(this.currentSec=Math.min(s,this.currentSec+t*this.speed),this.checkAudioMilestones(),this.currentSec>=s&&(this.playing=!1,this.completedFired||(this.completedFired=!0,this.updateTransportDom(!0),this.callbacks.onComplete?.()))),e-this.lastHudUpdateTime>60&&(this.lastHudUpdateTime=e,this.updateTransportDom(!1)),this.render()};checkAudioMilestones(){if(!this.audio.isEnabled())return;const{sendDur:e,replyDur:t}=this.getPhaseDurations(),s=O((this.runState.humanity-18)/72);if(this.config.viewPhase!=="reply"&&e>0){const a=O(this.currentSec/e);!this.latchPlaqueSeal&&a>=.04&&(this.latchPlaqueSeal=!0,this.audio.playCue("plaque_etch",.72),this.audio.playTransmissionSwell(Math.min(2.4,e/this.speed),s)),!this.latchLaunchSurge&&a>=.3&&(this.latchLaunchSurge=!0,this.audio.playCue("transmit_surge",.85));const r=a>=.86?4:a>=.76?3:a>=.66?2:a>=.56?1:0;r>this.latchFreezeStep&&(this.latchFreezeStep=r,this.audio.playCue("freeze_tick",.55))}if(this.config.viewPhase!=="send"&&t>0&&this.currentSec>=e){const a=O((this.currentSec-e)/t),r=a>=.78?4:a>=.56?3:a>=.34?2:a>=.14?1:0;r>this.latchOdysseyStep&&(this.latchOdysseyStep=r,this.audio.playOdysseyStepTone(r,this.resolved.replyState))}}getActiveStepMeta(e){const t=this.replySpec.steps;if(!t||t.length===0||e<.14)return{index:-1,step:null};for(let s=t.length-1;s>=0;s--)if(e>=t[s].startNorm)return{index:s,step:t[s]};return{index:0,step:t[0]}}updateSegmentState(){const{sendDur:e,replyDur:t}=this.getPhaseDurations();if(!(this.config.viewPhase==="reply"||this.config.viewPhase==="both"&&this.currentSec>=e)){const l=O(this.currentSec/Math.max(.1,e)),h=this.outboundSpec.acts;let c=h[h.length-1];for(let m=0;m<h.length;m++)if(l<=h[m].endNorm||m===h.length-1){c=h[m];break}this.segMode="send",this.segU=l,this.segReplyStepIndex=-1,this.segCode=c.code,this.segLabel=c.label,this.segCaption=c.caption,this.segRealYearsOffset=l*20;return}const a=O((this.currentSec-e)/Math.max(.1,t)),r=this.replySpec.phases,o=this.getActiveStepMeta(a),n=o.index>=0,d=r[n?Math.min(1,r.length-1):0];this.segMode="reply",this.segU=a,this.segReplyStepIndex=o.index,n&&this.resolved.replyState==="silent_archive"?(this.segCode="05 // 0x00 ARCHIVED",this.segLabel="NO HUMAN MARK DETECTED",this.segCaption=o.index===0?"Blurred sent plate inspected by automated telemetry without warmth.":"0x00 // RECEIPT ARCHIVED — Automated filters closed the line without answer."):n&&this.resolved.replyState==="warm_drift"?(this.segCode="05 // UNFINISHED SPHERE",this.segLabel="WARM SILENT DRIFT",this.segCaption=o.index===0?"Your blurred human imprints glow softly while twin stars stay dark.":"Distant #1420 breathes beside you; the incomplete sky offers no formal answer."):o.step?(this.segCode=`05 // STEP ${o.step.numeral}`,this.segLabel=o.step.title,this.segCaption=o.step.whisper):(this.segCode=d.code,this.segLabel=d.label,this.segCaption=d.caption),this.segRealYearsOffset=20}updateTransportDom(e){const{sendDur:t,totalDur:s}=this.getPhaseDurations();this.updateSegmentState();const a=O(this.currentSec/Math.max(.1,s));if(this.phaseBadgeEl){const d=this.config.viewPhase==="both"?"PLAQUE SEND -> SYMBOLIC REPLY":this.config.viewPhase==="send"?"OUTBOUND LAUNCH":"SYMBOLIC REPLY";this.phaseBadgeEl.textContent=`${this.outboundSpec.code} · ${this.replySpec.code} · ${d}`}if(this.outcomePillEl){const d=this.resolved.replyState,l=d==="responded"?"SYMBOLIC RECOGNITION":d==="silent_archive"?"SILENT ARCHIVE · 0x00":"WARM INCOMPLETE DRIFT";this.outcomePillEl.textContent=`${l} · ${this.intactRecs.length} REC · ${this.includedObs.length} OBS`,this.outcomePillEl.className=`es-ssr-outcome-pill ${d==="responded"?"is-responded":d==="silent_archive"?"is-silent":"is-drift"}`}if(this.clockEl){const d=this.runState.elapsedRealYears+this.segRealYearsOffset;this.clockEl.textContent=`+${this.segRealYearsOffset.toFixed(1)} YR WATCH · T+${d.toFixed(1)} YRS`}this.scrubFillEl&&(this.scrubFillEl.style.width=`${(a*100).toFixed(2)}%`),this.scrubHeadEl&&(this.scrubHeadEl.style.left=`${(a*100).toFixed(2)}%`),this.scrubSeamEl&&(this.config.viewPhase==="both"&&s>0?(this.scrubSeamEl.style.display="block",this.scrubSeamEl.style.left=`${(t/s*100).toFixed(2)}%`):this.scrubSeamEl.style.display="none"),this.scrubActEl&&(this.scrubActEl.textContent=`${this.segCode} · ${this.segLabel}`),this.scrubTimeEl&&(this.scrubTimeEl.textContent=`${this.currentSec.toFixed(1)}s / ${s.toFixed(1)}s`),this.scrubEl&&this.scrubEl.setAttribute("aria-valuenow",String(Math.round(a*100)));const r=Math.max(0,s-t),o=this.config.viewPhase!=="send"&&r>0&&s>0,n=[.14,.34,.56,.78];for(let d=0;d<this.scrubTickEls.length;d++){const l=this.scrubTickEls[d];if(!o)l.style.display="none";else{l.style.display="block";const c=((this.config.viewPhase==="reply"?0:t)+n[d]*r)/s*100;l.style.left=`${c.toFixed(2)}%`}}for(let d=0;d<this.stepButtons.length;d++){const l=this.stepButtons[d];l.disabled=!o,l.classList.toggle("is-active",this.segMode==="reply"&&this.segReplyStepIndex===d)}if(e){this.playBtnEl&&(this.playBtnEl.textContent=this.playing?"PAUSE":"PLAY");for(let d=0;d<this.speedButtons.length;d++){const l=this.speedButtons[d],h=d===0?1:d===1?2:4;l.classList.toggle("is-active",this.speed===h)}}}render(){const e=this.c2d;if(!e)return;this.updateSegmentState();const t=this.width,s=this.height,a=t<720||s<440,r=t*.5,o=s*.46,n=Math.min(t*(a?.28:.24),s*(a?.34:.36));if(e.clearRect(0,0,t,s),e.fillStyle="#03050a",e.fillRect(0,0,t,s),this.drawAmbientField(e,t,s,r,o,n,this.segMode==="reply"?.85:1),this.segMode==="send"){switch(this.config.outboundId){case"s1_plaque_wakeup":this.drawS1PlaqueWakeup(e,t,s,r,o,n,this.segU);break;case"s2_fractured_corridor":this.drawS2FracturedCorridor(e,t,s,r,o,n,this.segU);break;case"s3_corridor_to_net":this.drawS3CorridorToNet(e,t,s,r,o,n,this.segU);break}this.drawLowerLeftCaption(e,t,s,this.segMode,this.segCode,this.segLabel,this.segCaption)}else this.drawOdysseyReply(e,t,s,r,o,n,this.segU,this.resolved.replyState)}drawAmbientField(e,t,s,a,r,o,n){e.save(),e.strokeStyle=_(x,.065*n),e.lineWidth=1,e.beginPath(),e.moveTo(a-o*1.65,r),e.lineTo(a+o*1.65,r),e.moveTo(a,r-o*1.32),e.lineTo(a,r+o*1.32),e.stroke(),e.strokeStyle=_(N,.1*n),e.setLineDash([2,8]),e.beginPath(),e.arc(a,r,o*1.18,0,Math.PI*2),e.stroke(),e.setLineDash([]);for(let d=0;d<Ze;d++){const l=(this.dustMotes[d*3]+this.elapsedSec*.0028*this.dustMotes[d*3+2])%1*t,h=this.dustMotes[d*3+1]*s,c=.35+.65*Math.sin(this.elapsedSec*1.05+d*1.7);e.fillStyle=_(x,.14*c*n),e.fillRect(l,h,1.35,1.35)}e.restore()}drawLowerLeftCaption(e,t,s,a,r,o,n){const d=t<920||s<180,l=Math.max(12,t*.025),h=s<170,c=h?s-8:s-Math.max(18,s*.045);e.save(),e.textAlign="left",e.font=h?"9px ui-monospace, SFMono-Regular, Menlo, monospace":"10px ui-monospace, SFMono-Regular, Menlo, monospace";const m=a==="send"?N:this.resolved.replyState==="responded"?M:this.resolved.replyState==="warm_drift"?oe:N;if(e.fillStyle=_(m,.88),e.fillText(`${r} · ${o}`,l,h?c:c-17,d?t*.56:t*.5),!h){e.font='12.5px "Iowan Old Style", Georgia, serif',e.fillStyle="rgba(232, 238, 246, 0.9)";const u=t<720?t*.48:t*.46;e.fillText(n,l,c,u)}e.restore()}drawTwinStars(e,t,s,a,r,o){const n=o>.3?M:x,d=.88+.12*Math.sin(this.elapsedSec*2.1);for(let l=3;l>=1;l--)e.strokeStyle=_(n,(.09+.08*r)*l*d*a),e.lineWidth=1,e.beginPath(),e.arc(t,s,(7+l*10)*(.95+.08*r),0,Math.PI*2),e.stroke();e.fillStyle=_(M,(.68+.32*o)*a),e.beginPath(),e.arc(t-3.6,s-1.6,3+r*1.2,0,Math.PI*2),e.fill(),e.fillStyle=_(x,.92*a),e.beginPath(),e.arc(t+4.4,s+2.1,1.95+r*.8,0,Math.PI*2),e.fill()}projectSurveyShell(e,t,s,a,r){const o=Math.cos(a),n=Math.sin(a),d=Math.cos(r),l=Math.sin(r);for(let h=0;h<K;h++){const c=this.shellNodes[h*3],m=this.shellNodes[h*3+1],u=this.shellNodes[h*3+2],p=c*o+u*n,y=-c*n+u*o,f=m*d-y*l,g=m*l+y*d;this.shellProjX[h]=e+p*s,this.shellProjY[h]=t+f*s,this.shellProjZ[h]=g}}drawStaticSnow(e,t,s,a,r){if(a<=.01)return;const o=Math.floor(this.elapsedSec*22);for(let n=0;n<Ke;n++){const d=this.staticSeeds[n*4],l=this.staticSeeds[n*4+1],h=this.staticSeeds[n*4+2],c=this.staticSeeds[n*4+3],m=(d+o*(37+n%19)%997/997)%1*t,u=(l+o*(13+n%11)%613/613)%1*s,p=(.035+.16*c)*a,y=c<r?M:c>.72?N:x;e.fillStyle=_(y,p),e.fillRect(m,u,h*(1+a*1.9),1.15)}}drawFracturedShard(e,t,s,a,r,o,n){const d=t*De,l=this.shards[d+0]*r*(1+o),h=this.shards[d+1]*r*(1+o),c=this.shards[d+2]*r,m=this.shards[d+5]+n,u=Math.cos(m),p=Math.sin(m);e.beginPath();for(let y=0;y<5;y++){const f=this.shards[d+6+y*2]*c,g=this.shards[d+6+y*2+1]*c,v=s+l+(f*u-g*p),b=a+h+(f*p+g*u);y===0?e.moveTo(v,b):e.lineTo(v,b)}e.closePath()}computePlaqueBox(e,t){const s=t<190,a=e<920||t<420,r=e*.84,o=t*(s?.6:a?.68:.78),n=1.66;let d=r,l=d/n;l>o&&(l=o,d=l*n);const h=e*.5,c=t*(s?.39:a?.43:.455);return{x:h-d*.5,y:c-l*.5,w:d,h:l}}drawOpticalPhotonPacket(e,t,s,a,r,o,n,d){if(o<=.01||o>=.99||d<=.01)return;const l=L(t,a,o),h=L(s,r,o),c=l-t,m=h-s,u=Math.max(1,Math.hypot(c,m)),p=c/u,y=m/u,f=Math.min(u*.85,58),g=n?M:N,v=e.createLinearGradient(l-p*f,h-y*f,l,h);v.addColorStop(0,_(N,0)),v.addColorStop(.55,_(g,.45*d)),v.addColorStop(1,_($,.95*d)),e.strokeStyle=v,e.lineWidth=2.4,e.beginPath(),e.moveTo(l-p*f,h-y*f),e.lineTo(l,h),e.stroke();for(let b=0;b<2;b++){const S=6+(this.elapsedSec*14+b*7)%14;e.strokeStyle=_(b===0?g:N,.55*(1-S/22)*d),e.lineWidth=1,e.beginPath(),e.arc(l,h,S,0,Math.PI*2),e.stroke()}e.fillStyle=_($,.98*d),e.beginPath(),e.arc(l,h,3.6,0,Math.PI*2),e.fill()}drawS1PlaqueWakeup(e,t,s,a,r,o,n){const d=O((this.runState.humanity-18)/72),l=this.intactRecs.length>0&&this.runState.humanity>=45,h=1-T(.24,.33,n);if(h>.01){const u=T(.05,.25,n),p=this.computePlaqueBox(t,s);if(et({ctx:e,x:p.x,y:p.y,w:p.w,h:p.h,designId:this.config.plaqueDesignId,runState:this.runState,assets:this.assets,alpha:h,scanProgress:u,scanDirection:"encode"}),u>.5){const y=T(.5,1,u),f=L(p.w*.42,3,G(y));e.strokeStyle=_(l?M:N,.78*h),e.lineWidth=1.5,e.beginPath(),e.moveTo(a-f,r),e.lineTo(a+f,r),e.stroke(),e.fillStyle=_($,y*h),e.beginPath(),e.arc(a,r,2.5+y*1.5,0,Math.PI*2),e.fill()}}const c=T(.24,.34,n)*(1-T(.58,.68,n));if(c>.01){const u=o*.96;this.projectSurveyShell(a,r,u,.22*Math.sin(this.elapsedSec*.24)+n*.65,.25+.05*Math.cos(this.elapsedSec*.18)),e.strokeStyle=_(N,.22*c),e.lineWidth=1,e.beginPath(),e.arc(a,r,u,0,Math.PI*2),e.stroke();for(let S=0;S<this.shellEdges.length;S+=2){const w=this.shellEdges[S],P=this.shellEdges[S+1],A=(this.shellProjZ[w]+this.shellProjZ[P])*.5;e.strokeStyle=_(N,L(.04,.2,(A+1)*.5)*c),e.lineWidth=.85,e.beginPath(),e.moveTo(this.shellProjX[w],this.shellProjY[w]),e.lineTo(this.shellProjX[P],this.shellProjY[P]),e.stroke()}for(let S=2;S<K;S++){const w=(this.shellProjZ[S]+1)*.5;e.fillStyle=_(x,L(.15,.58,w)*c),e.beginPath(),e.arc(this.shellProjX[S],this.shellProjY[S],L(1.1,2,w),0,Math.PI*2),e.fill()}const p=this.shellProjX[0],y=this.shellProjY[0],f=this.shellProjX[1],g=this.shellProjY[1];e.strokeStyle=_(oe,.62*c),e.lineWidth=1.45,e.beginPath(),e.moveTo(p,y),e.lineTo(f,g),e.stroke(),e.strokeStyle=_(l?M:N,.36*c),e.setLineDash([4,6]),e.beginPath(),e.moveTo(p,y),e.lineTo(a,r),e.stroke(),e.setLineDash([]);const v=T(.3,.56,n),b=T(.54,.59,n)*(1-T(.59,.68,n));if(this.drawTwinStars(e,a,r,c,b,d),this.drawOpticalPhotonPacket(e,p,y,a,r,v,l,c),b>.01&&(e.strokeStyle=_(l?M:N,.72*b),e.lineWidth=1.5,e.beginPath(),e.arc(a,r,12+b*o*.5,0,Math.PI*2),e.stroke()),e.fillStyle="#ebb062",e.beginPath(),e.arc(p,y,4,0,Math.PI*2),e.fill(),e.fillStyle="#6fd6b6",e.beginPath(),e.arc(f,g,3.2,0,Math.PI*2),e.fill(),e.font="9px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=_(M,.86*c),e.fillText("1419 (YOU)",p+9,y+3),e.fillStyle=_(oe,.86*c),e.fillText("1420 · 14 LM",f+9,g+3),this.runState.secondarySiblingFound){const S=this.shellProjX[2],w=this.shellProjY[2];e.strokeStyle=_(N,.42*c),e.setLineDash([2,5]),e.beginPath(),e.moveTo(S,w),e.lineTo(a,r),e.stroke(),e.setLineDash([]),e.fillStyle="#80c2db",e.beginPath(),e.arc(S,w,2.9,0,Math.PI*2),e.fill(),e.fillStyle=_(N,.8*c),e.fillText("1418 (OFF-PHASE)",S+8,w+3)}}const m=T(.6,.68,n);if(m>.01){const u=T(.62,.96,n)*20,p=T(.62,.96,n),y=T(.92,1,n),f=m*(1-y*.55);for(let g=0;g<le;g++){const v=this.epochTicks[g*3]-Math.PI*.5,b=this.epochTicks[g*3+1],S=g/le<=p?1:.22,w=o*b;e.strokeStyle=_(x,S*.44*f),e.lineWidth=1,e.beginPath(),e.moveTo(a+Math.cos(v)*w,r+Math.sin(v)*w),e.lineTo(a+Math.cos(v)*(w+5),r+Math.sin(v)*(w+5)),e.stroke()}e.strokeStyle=_(l?M:N,.82*f),e.lineWidth=1.6,e.beginPath(),e.arc(a,r,o*1.02,-Math.PI*.5,-Math.PI*.5+Math.PI*2*p),e.stroke(),e.textAlign="center",e.font='500 22px "Iowan Old Style", Georgia, serif',e.fillStyle=_(x,.95*m),e.fillText(`+${u.toFixed(1)} YRS`,a,r-2),e.font="9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=_(l?M:N,.85*m),e.fillText(n>=.9?"FINAL THAW · RECEIVER UNSEALED":"10 YR OUTBOUND · 10 YR RETURN",a,r+18),e.textAlign="left",this.drawStaticSnow(e,t,s,.24*f*(1-y),.08)}}drawS2FracturedCorridor(e,t,s,a,r,o,n){const d=O((this.runState.humanity-18)/72),l=this.intactRecs.length>0&&this.runState.humanity>=45,h=Ee(T(.04,.34,n)),c=T(.68,.88,n),m=T(.9,1,n),u=L(.03,.44,h)*(1-.5*c)+.14*m;for(let f=0;f<Ae;f++){const g=f*De,v=this.shards[g+3],b=this.shards[g+4],S=f<8,w=S?u*1.45:u*.55,P=(v-.5)*.14*h;this.drawFracturedShard(e,f,a,r,o*1.15,w,P),e.fillStyle=S?"rgba(6, 10, 17, 0.78)":"rgba(5, 8, 14, 0.9)",e.fill();const A=.45+.55*Math.sin(this.elapsedSec*(1.2-c*.7)+b),C=S&&l?M:N;e.strokeStyle=_(C,(.18+.34*A)*(1-.5*c)),e.lineWidth=S?1.25:.9,e.stroke()}const p=o*L(.22,.52,h)*(1-.25*c+.18*m);e.save(),e.beginPath(),e.arc(a,r,p,0,Math.PI*2),e.clip(),e.fillStyle="#020409",e.fillRect(a-p,r-p,p*2,p*2);const y=T(.55,.72,n)*(1-T(.72,.85,n));if(this.drawTwinStars(e,a,r,.95,y,d),n>=.24&&n<=.74)for(let f=0;f<5;f++){const g=O((n-.24-f*.06)/.28);if(g<=0||g>=1)continue;const v=L(p*.96,3,G(g)),b=f%2===0&&l?M:N;e.strokeStyle=_(b,(1-g)*.85),e.lineWidth=1.5,e.beginPath(),e.arc(a,r,v,0,Math.PI*2),e.stroke()}if(e.restore(),e.strokeStyle=_(N,.48+.2*m),e.lineWidth=1.25,e.beginPath(),e.arc(a,r,p,0,Math.PI*2),e.stroke(),c>.04){const f=c*(1-.55*m);for(let g=0;g<24;g++){const v=g/24*Math.PI*2,b=p*(1-.42*f*(.6+.4*(g*7%5/4)));e.strokeStyle=_(x,.36*f),e.lineWidth=1,e.beginPath(),e.moveTo(a+Math.cos(v)*p,r+Math.sin(v)*p),e.lineTo(a+Math.cos(v)*b,r+Math.sin(v)*b),e.stroke()}this.drawStaticSnow(e,t,s,.26*f,.05),e.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.fillStyle=_(x,.8*f),e.fillText(`+${(n*20).toFixed(1)} YRS · CORRIDOR SEALED`,a,r+p+22),e.textAlign="left"}}drawS3CorridorToNet(e,t,s,a,r,o,n){const d=O((this.runState.humanity-18)/72),l=this.intactRecs.length>0&&this.runState.humanity>=45,h=1-T(.28,.4,n);if(h>.01){const u=Ee(T(.22,.38,n)),p=o*L(1.12,1.85,u),y=Ee(T(.02,.26,n)),f=L(.04,.44,y)+u*.6;e.save(),e.globalAlpha=h;for(let v=0;v<Ae;v++){const b=v<8;this.drawFracturedShard(e,v,a,r,p,b?f*1.4:f*.6,0),e.fillStyle="rgba(5, 8, 15, 0.84)",e.fill(),e.strokeStyle=_(b&&l?M:N,.34),e.lineWidth=b?1.2:.85,e.stroke()}this.drawTwinStars(e,a,r,h,T(.12,.3,n),d);const g=T(.1,.34,n);g>.01&&(e.strokeStyle=_(l?M:N,(1-g*.4)*h),e.lineWidth=1.6,e.beginPath(),e.arc(a,r,L(o*.45,5,g),0,Math.PI*2),e.stroke()),e.restore()}const c=T(.28,.38,n)*(1-T(.62,.72,n));if(c>.01){const u=o*L(.76,.98,G(T(.3,.46,n)));this.projectSurveyShell(a,r,u,.2*Math.sin(this.elapsedSec*.22)+n*.8,.24+.05*Math.cos(this.elapsedSec*.18)),e.strokeStyle=_(N,.22*c),e.lineWidth=1,e.beginPath(),e.arc(a,r,u,0,Math.PI*2),e.stroke();for(let S=0;S<this.shellEdges.length;S+=2){const w=this.shellEdges[S],P=this.shellEdges[S+1],A=(this.shellProjZ[w]+this.shellProjZ[P])*.5;e.strokeStyle=_(N,L(.04,.2,(A+1)*.5)*c),e.lineWidth=.85,e.beginPath(),e.moveTo(this.shellProjX[w],this.shellProjY[w]),e.lineTo(this.shellProjX[P],this.shellProjY[P]),e.stroke()}for(let S=2;S<K;S++){const w=(this.shellProjZ[S]+1)*.5;e.fillStyle=_(x,L(.14,.56,w)*c),e.beginPath(),e.arc(this.shellProjX[S],this.shellProjY[S],L(1.1,2,w),0,Math.PI*2),e.fill()}const p=this.shellProjX[0],y=this.shellProjY[0],f=this.shellProjX[1],g=this.shellProjY[1];e.strokeStyle=_(oe,.62*c),e.lineWidth=1.45,e.beginPath(),e.moveTo(p,y),e.lineTo(f,g),e.stroke(),e.strokeStyle=_(l?M:N,.35*c),e.setLineDash([4,6]),e.beginPath(),e.moveTo(p,y),e.lineTo(a,r),e.stroke(),e.setLineDash([]);const v=T(.36,.6,n),b=T(.58,.63,n)*(1-T(.63,.7,n));if(this.drawTwinStars(e,a,r,c,b,d),this.drawOpticalPhotonPacket(e,p,y,a,r,v,l,c),e.fillStyle="#ebb062",e.beginPath(),e.arc(p,y,4,0,Math.PI*2),e.fill(),e.fillStyle="#6fd6b6",e.beginPath(),e.arc(f,g,3.2,0,Math.PI*2),e.fill(),this.runState.secondarySiblingFound){const S=this.shellProjX[2],w=this.shellProjY[2];e.strokeStyle=_(N,.4*c),e.setLineDash([2,5]),e.beginPath(),e.moveTo(S,w),e.lineTo(a,r),e.stroke(),e.setLineDash([]),e.fillStyle="#80c2db",e.beginPath(),e.arc(S,w,2.8,0,Math.PI*2),e.fill()}}const m=T(.64,.72,n);if(m>.01){const u=T(.66,.97,n)*20,p=T(.66,.97,n),y=T(.92,1,n),f=m*(1-y*.5);for(let g=0;g<le;g++){const v=this.epochTicks[g*3]-Math.PI*.5,b=this.epochTicks[g*3+1],S=g/le<=p?1:.22,w=o*b;e.strokeStyle=_(x,S*.42*f),e.lineWidth=1,e.beginPath(),e.moveTo(a+Math.cos(v)*w,r+Math.sin(v)*w),e.lineTo(a+Math.cos(v)*(w+5),r+Math.sin(v)*(w+5)),e.stroke()}e.strokeStyle=_(l?M:N,.8*f),e.lineWidth=1.6,e.beginPath(),e.arc(a,r,o*1.02,-Math.PI*.5,-Math.PI*.5+Math.PI*2*p),e.stroke(),e.textAlign="center",e.font='500 22px "Iowan Old Style", Georgia, serif',e.fillStyle=_(x,.95*m),e.fillText(`+${u.toFixed(1)} YRS`,a,r-2),e.font="9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=_(l?M:N,.85*m),e.fillText(n>=.92?"YEAR +20.0 · APERTURE CLEARING":"DEEP STANDBY · +20.0 YR CROSSING",a,r+18),e.textAlign="left",this.drawStaticSnow(e,t,s,.22*f*(1-y),.1)}}drawOdysseyReply(e,t,s,a,r,o,n,d){const l=1-T(.05,.22,n);this.drawStaticSnow(e,t,s,.42*l+.025,d==="warm_drift"?.35:.1);const h=this.computePlaqueBox(t,s),c=T(.01,.07,n)*(1-T(.07,.2,n)),u=(d==="silent_archive"?.2:d==="warm_drift"?.28:.27)*T(.04,.19,n);Ua({ctx:e,x:h.x,y:h.y,w:h.w,h:h.h,designId:this.config.plaqueDesignId,runState:this.runState,assets:this.assets,sharpAlpha:c,blurAlpha:u});const p=Ct(h.x,h.y,h.w,h.h),y=T(.14,.31,n),f=T(.34,.53,n),g=T(.56,.75,n),v=T(.78,.96,n),b=.88+.12*Math.sin(this.elapsedSec*1.45);if(d==="responded")switch(this.config.replyId){case"k1_seam_awakening":this.drawOdysseyK1(e,s,p,y,f,g,v,b);break;case"k2_monolithic_pulses":this.drawOdysseyK2(e,t,s,p,y,f,g,v,b);break;case"k3_kintsugi_constellation":this.drawOdysseyK3(e,p,y,f,g,v,b);break;case"k4_threshold_dawn":this.drawOdysseyK4(e,p,y,f,g,v,b);break}else d==="silent_archive"?this.drawOdysseySilentArchive(e,h,p,n,f,g,v):this.drawOdysseyWarmDrift(e,p,y,f,g,v);this.drawOdysseyWhisper(e,t,s,n,d,v)}drawOdysseyTwinSuns(e,t,s,a,r){if(r<=.01)return;e.save();const o=e.createRadialGradient(t,s,0,t,s,a);o.addColorStop(0,_($,.58*r)),o.addColorStop(.32,_(M,.28*r)),o.addColorStop(1,_(M,0)),e.fillStyle=o,e.beginPath(),e.arc(t,s,a,0,Math.PI*2),e.fill();const n=Math.max(4,a*.18);e.fillStyle=_($,.95*r),e.beginPath(),e.arc(t-n*.45,s-n*.12,2.6,0,Math.PI*2),e.arc(t+n*.55,s+n*.16,1.9,0,Math.PI*2),e.fill(),e.strokeStyle=_($,.42*r),e.lineWidth=.85,e.beginPath(),e.moveTo(t-a*.65,s),e.lineTo(t+a*.65,s),e.moveTo(t,s-a*.65),e.lineTo(t,s+a*.65),e.stroke(),e.restore()}drawOdysseyK1(e,t,s,a,r,o,n,d){if(a>.01){this.drawOdysseyTwinSuns(e,s.solX,s.solY,s.diskR*.34,a*d);const l=L(s.diskR*.08,s.diskR*.48,G(a));e.save(),e.strokeStyle=_(M,.28*a*(1-a*.45)),e.lineWidth=1,e.beginPath(),e.arc(s.solX,s.solY,l,0,Math.PI*2),e.stroke(),e.restore()}if(r>.01){e.save(),e.beginPath(),e.arc(s.rightCx,s.dCy,s.diskR*.96,0,Math.PI*2),e.clip();const l=Ce.length;for(let h=0;h<l;h++){const[c,m,u,p]=Ce[h],y=O((r*l-h)*1.15);if(y<=.01)continue;const f=s.rightCx+c*s.diskR,g=s.dCy+m*s.diskR,v=L(f,s.rightCx+u*s.diskR,G(y)),b=L(g,s.dCy+p*s.diskR,G(y));e.strokeStyle=_(M,.24*y),e.lineWidth=4.2,e.beginPath(),e.moveTo(f,g),e.lineTo(v,b),e.stroke(),e.strokeStyle=_($,.9*y),e.lineWidth=1.35,e.beginPath(),e.moveTo(f,g),e.lineTo(v,b),e.stroke()}e.restore()}if(o>.01){const l=s.rightCx-s.diskR*.45,h=s.humanX,c=L(l,h,Ee(o));e.save(),e.strokeStyle=_($,.56*o),e.lineWidth=1.5,e.beginPath(),e.moveTo(l,s.dCy);for(let u=1;u<=36;u++){const p=u/36,y=L(l,c,p),f=Math.sin(p*Math.PI),g=s.dCy+Math.sin(p*Math.PI*5-this.elapsedSec*2.4)*s.diskR*.07*f;e.lineTo(y,g)}e.stroke();const m=T(.45,1,o)*d;if(m>.01){const u=e.createRadialGradient(s.humanX,s.humanY-s.humanH*.05,2,s.humanX,s.humanY-s.humanH*.05,s.humanH*.62);u.addColorStop(0,_($,.46*m)),u.addColorStop(.55,_(M,.22*m)),u.addColorStop(1,_(M,0)),e.fillStyle=u,e.beginPath(),e.arc(s.humanX,s.humanY-s.humanH*.05,s.humanH*.62,0,Math.PI*2),e.fill(),e.strokeStyle=_($,.72*m),e.lineWidth=1.1,e.beginPath(),e.arc(s.humanX,s.humanY-s.humanH*.28,s.humanH*.16,0,Math.PI*2),e.stroke()}e.restore()}if(n>.01){const l=G(n),h=Math.max(s.diskR*1.1,t*.35),c=Math.min(h,s.diskR*(1.28+.35*l)),m=L(1.5,Math.max(10,s.diskR*.13),l);e.save();const u=e.createRadialGradient(s.cx,s.dCy,m*.2,s.cx,s.dCy,c*.78);u.addColorStop(0,_($,.36*l*d)),u.addColorStop(.5,_(M,.14*l)),u.addColorStop(1,_(M,0)),e.fillStyle=u,e.beginPath(),e.arc(s.cx,s.dCy,c*.78,0,Math.PI*2),e.fill();const p=e.createLinearGradient(s.cx,s.dCy-c,s.cx,s.dCy+c);p.addColorStop(0,_(M,0)),p.addColorStop(.18,_($,.78*l)),p.addColorStop(.5,_(x,.96*l)),p.addColorStop(.82,_($,.78*l)),p.addColorStop(1,_(M,0)),e.fillStyle=p,e.beginPath(),e.moveTo(s.cx,s.dCy-c),e.quadraticCurveTo(s.cx+m,s.dCy,s.cx,s.dCy+c),e.quadraticCurveTo(s.cx-m,s.dCy,s.cx,s.dCy-c),e.fill(),e.restore()}}drawOdysseyK2(e,t,s,a,r,o,n,d,l){if(r>.01){const h=a.diskR*1.18*G(r);e.save(),e.strokeStyle=_(M,.25*r),e.lineWidth=6,e.beginPath(),e.moveTo(a.cx,a.dCy-h),e.lineTo(a.cx,a.dCy+h),e.stroke(),e.strokeStyle=_($,.92*r),e.lineWidth=1.6,e.beginPath(),e.moveTo(a.cx,a.dCy-h),e.lineTo(a.cx,a.dCy+h),e.stroke();const c=[.11,.44,.95];for(const m of c){const u=a.dCy-h*m,p=a.dCy+h*m;e.beginPath(),e.moveTo(a.cx-8,u),e.lineTo(a.cx+8,u),e.moveTo(a.cx-8,p),e.lineTo(a.cx+8,p),e.stroke()}e.restore()}if(o>.01){e.save();for(let h=0;h<3;h++){const c=O((o-h*.2)/.55);if(c<=.01)continue;const m=L(a.diskR*.14,a.diskR*1.95,G(c)),u=(1-T(.7,1,c))*.68+.14;e.strokeStyle=_(M,.55*u),e.lineWidth=1.4-h*.2,e.beginPath(),e.arc(a.cx,a.dCy,m,0,Math.PI*2),e.stroke()}e.restore()}if(n>.01){const h=a.humanY-a.humanH*.42,c=a.humanH*.24*G(n);e.save(),e.strokeStyle=_($,.85*n*l),e.lineWidth=1.4,e.beginPath(),e.moveTo(a.humanX,h-c),e.lineTo(a.humanX+c*.86,h+c*.5),e.lineTo(a.humanX-c*.86,h+c*.5),e.closePath(),e.stroke(),e.strokeStyle=_(M,.5*n),e.lineWidth=1,e.beginPath(),e.arc(a.humanX,a.humanY-a.humanH*.12,a.humanH*.44*n,0,Math.PI*2),e.stroke(),e.restore()}if(d>.01){const h=(a.rightCx-a.leftCx)*.92;e.save(),e.strokeStyle=_(M,.24*d),e.lineWidth=6,e.beginPath(),e.moveTo(a.cx-h,a.dCy+a.diskR*.72),e.quadraticCurveTo(a.cx,a.dCy+a.diskR*.25,a.cx+h,a.dCy+a.diskR*.72),e.stroke(),e.strokeStyle=_($,.9*d),e.lineWidth=1.6,e.beginPath(),e.moveTo(a.cx-h,a.dCy+a.diskR*.72),e.quadraticCurveTo(a.cx,a.dCy+a.diskR*.25,a.cx+h,a.dCy+a.diskR*.72),e.stroke(),e.restore()}}drawOdysseyK3(e,t,s,a,r,o,n){if(s>.01&&this.drawOdysseyTwinSuns(e,t.solX,t.solY,t.diskR*.28,s),a>.01){e.save(),e.strokeStyle=_($,.88*a),e.lineWidth=1.6;for(let d=0;d<3;d++){const[l,h,c,m]=Ce[d],u=O((a*3-d)*1.1);if(u<=.01)continue;const p=t.rightCx+l*t.diskR,y=t.dCy+h*t.diskR;e.beginPath(),e.moveTo(p,y),e.lineTo(L(p,t.rightCx+c*t.diskR,u),L(y,t.dCy+m*t.diskR,u)),e.stroke()}e.restore()}if(r>.01){e.save(),e.strokeStyle=_($,.82*r),e.lineWidth=1.5,e.beginPath();const d=42,l=Math.max(1,Math.floor(d*G(r)));for(let h=0;h<=l;h++){const c=h/d,m=L(t.rightCx,t.leftCx,c),u=Math.sin(c*Math.PI),p=t.dCy+Math.sin(c*Math.PI*3)*t.diskR*.2*u;h===0?e.moveTo(m,p):e.lineTo(m,p)}e.stroke(),e.restore()}if(o>.01){const d=t.diskR*2.18,l=t.diskR*1.18;e.save(),e.strokeStyle=_(M,.22*o*n),e.lineWidth=5,e.beginPath(),e.ellipse(t.cx,t.dCy,d,l,0,-Math.PI*.5,-Math.PI*.5+Math.PI*2*o),e.stroke(),e.strokeStyle=_($,.9*o),e.lineWidth=1.4,e.beginPath(),e.ellipse(t.cx,t.dCy,d,l,0,-Math.PI*.5,-Math.PI*.5+Math.PI*2*o),e.stroke(),e.restore()}}drawOdysseyK4(e,t,s,a,r,o,n){if(s>.01&&(e.save(),e.strokeStyle=_(M,.24*s*n),e.lineWidth=7.5,e.beginPath(),e.arc(t.rightCx,t.dCy,t.diskR*.99,Math.PI*.05,Math.PI*(.05+.72*s)),e.stroke(),e.strokeStyle=_($,.92*s),e.lineWidth=1.7,e.beginPath(),e.arc(t.rightCx,t.dCy,t.diskR*.99,Math.PI*.05,Math.PI*(.05+.72*s)),e.stroke(),e.restore()),a>.01){e.save();const d=10,l=t.cx+t.diskR*.06,h=t.dCy;for(let c=0;c<d;c++){const m=O((a*1.45-c*.065)*1.25);if(m<=.01)continue;const u=Math.PI*(.1+c/(d-1)*.62),p=t.rightCx+Math.cos(u)*t.diskR*.96,y=t.dCy+Math.sin(u)*t.diskR*.96,f=G(m),g=(c-(d-1)*.5)/d*t.diskR*.42,v=l+c%3*t.diskR*.08,b=h+g,S=L(p,v,f),w=L(y,b,f);e.strokeStyle=_(M,.14*m),e.lineWidth=.75,e.beginPath(),e.moveTo(p,y),e.lineTo(S,w),e.stroke(),e.fillStyle=_(M,.24*m),e.beginPath(),e.arc(S,w,4.2,0,Math.PI*2),e.fill(),e.fillStyle=_($,.92*m*n),e.beginPath(),e.arc(S,w,1.75,0,Math.PI*2),e.fill()}e.restore()}if(r>.01){e.save();const d=t.cx+t.diskR*.08,l=t.leftCx+t.diskR*.18,h=L(d,l,Ee(r));e.strokeStyle=_(M,.34*r),e.lineWidth=1,e.beginPath(),e.moveTo(d,t.dCy),e.lineTo(h,t.dCy),e.stroke();for(let m=0;m<3;m++){const u=O((r-m*.18)*1.45);if(u<=.01)continue;const p=L(t.diskR*.16,t.diskR*.74,G(u));e.strokeStyle=_($,.42*u*(1-u*.45)),e.lineWidth=1.1,e.beginPath(),e.arc(t.cx+t.diskR*.1,t.dCy,p,Math.PI*.78,Math.PI*1.22),e.stroke()}const c=5;for(let m=0;m<c;m++){const u=O((r*1.35-m*.12)*1.3);if(u<=.01)continue;const p=L(d,l,G(u)),y=t.dCy+(m-2)*(t.diskR*.065)*(1-u*.55);e.fillStyle=_(M,.28*u),e.beginPath(),e.arc(p,y,4.4,0,Math.PI*2),e.fill(),e.fillStyle=_($,.94*u*n),e.beginPath(),e.arc(p,y,1.85,0,Math.PI*2),e.fill()}e.restore()}if(o>.01){e.save();const d=e.createRadialGradient(t.humanX,t.humanY+t.humanH*.15,2,t.humanX,t.humanY,t.diskR*.92);d.addColorStop(0,_($,.42*o*n)),d.addColorStop(.55,_(M,.18*o)),d.addColorStop(1,_(M,0)),e.fillStyle=d,e.beginPath(),e.arc(t.leftCx,t.dCy,t.diskR*.95,0,Math.PI*2),e.fill(),e.strokeStyle=_(M,.24*o*n),e.lineWidth=7,e.beginPath(),e.arc(t.leftCx,t.dCy,t.diskR*.96,Math.PI*1.12,Math.PI*1.88),e.stroke(),e.strokeStyle=_($,.9*o),e.lineWidth=1.6,e.beginPath(),e.arc(t.leftCx,t.dCy,t.diskR*.96,Math.PI*1.12,Math.PI*1.88),e.stroke(),e.restore()}}drawOdysseySilentArchive(e,t,s,a,r,o,n){if(e.save(),r>.01&&n<.85){const d=L(t.x+t.w*.06,t.x+t.w*.94,a*2.2%1);e.strokeStyle=_(N,.45*r*(1-n*.65)),e.lineWidth=1,e.beginPath(),e.moveTo(d,s.dCy-s.diskR*.85),e.lineTo(d,s.dCy+s.diskR*.85),e.stroke()}o>.01&&(e.strokeStyle=_(N,.6*o),e.lineWidth=1,e.beginPath(),e.moveTo(s.cx-18,s.dCy),e.lineTo(s.cx+18,s.dCy),e.moveTo(s.cx,s.dCy-18),e.lineTo(s.cx,s.dCy+18),e.stroke()),n>.01&&(e.textAlign="center",e.font="10.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=_(N,.86*n),e.fillText("0x00 // RECEIPT ARCHIVED · ZERO HUMAN MARK",s.cx,s.dCy-10)),e.restore()}drawOdysseyWarmDrift(e,t,s,a,r,o){const n=Math.max(s*.45,a)*(.85+.15*Math.sin(this.elapsedSec*1.6));if(n<=.01)return;e.save();const d=e.createRadialGradient(t.humanX,t.humanY,2,t.humanX,t.humanY,t.diskR*.72);if(d.addColorStop(0,_(oe,.28*n)),d.addColorStop(.5,_(M,.2*n)),d.addColorStop(1,_(M,0)),e.fillStyle=d,e.beginPath(),e.arc(t.humanX,t.humanY,t.diskR*.72,0,Math.PI*2),e.fill(),o>.01){const l=t.leftCx-t.diskR*1.15,h=t.dCy-t.diskR*.14;e.fillStyle=_(oe,.88*o),e.beginPath(),e.arc(l,h,2.4,0,Math.PI*2),e.fill(),e.textAlign="right",e.font="9px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=_(oe,.72*o),e.fillText("#1420 · STILL WITH YOU",l-8,h+3)}e.restore()}drawOdysseyWhisper(e,t,s,a,r,o){const n=t<920||s<420,d=s-(n?12:Math.max(18,s*.045)),l=this.getActiveStepMeta(a);e.save(),e.textAlign="center";let h=this.segCaption;r==="silent_archive"&&l.index>=1?h="0x00 // RECEIPT ARCHIVED — Automated filters closed the line without answer.":r==="warm_drift"&&l.index>=1?h="Two voices in dark space — the incomplete sky never answers back.":r==="responded"&&this.config.replyId==="k4_threshold_dawn"&&l.index===3&&(h=this.runState.anomalyProgress>=82&&this.intactRecs.length>=3&&this.runState.humanity>=60?"IV · THRESHOLD DAWN — They already know the wall is there. They recognize who you are.":"IV · THRESHOLD DAWN — A deeper reply will take years to decode, yet its warmth is unmistakable.");const c=a<.14?T(.02,.12,a)*.78:.9;if(o>.25){e.font=n?"8.5px ui-monospace, SFMono-Regular, Menlo, monospace":"9.5px ui-monospace, SFMono-Regular, Menlo, monospace";const p=r==="responded"?M:r==="silent_archive"?N:oe;e.fillStyle=_(p,.68*T(.25,.75,o)),e.fillText(this.resolved.title.toUpperCase(),t*.5,d-(n?16:20))}e.font=n?'italic 11.5px "Iowan Old Style", Georgia, serif':'italic 13.5px "Iowan Old Style", Georgia, serif',e.fillStyle=_(x,c);const m=n?74:108,u=h.length>m?`${h.slice(0,m-1)}…`:h;e.fillText(u,t*.5,d),e.restore()}}function Pe(i,e,t){return Math.max(e,Math.min(t,i))}function F(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function se(i){return{...i,prunedPersonaIds:[...i.prunedPersonaIds],includedRecordingIds:[...i.includedRecordingIds],includedObservationIds:[...i.includedObservationIds]}}function Qa(){return`<svg class="es-brand-emblem" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9.2" fill="none" stroke="rgba(235,176,98,0.72)" stroke-width="1.15"/>
    <circle cx="12" cy="12" r="5" fill="none" stroke="rgba(128,194,219,0.65)" stroke-width="1"/>
    <line x1="12" y1="2.5" x2="12" y2="21.5" stroke="rgba(235,176,98,0.45)" stroke-width="1"/>
    <circle cx="12" cy="12" r="1.7" fill="#ebb062"/>
  </svg>`}class Ja{root;shell;audio;assets;decisions;runState;activeTab="anomaly";formShift=2.5;formWavelengthNm=1420;formHumanity=72;formAnomalyProgress=64;formShowDreamBleed=!0;formAutoOrbit=!1;formBriefOpen=!1;evolvePlaying=!1;evolveRafId=0;evolveLastMs=0;simDrawerOpen=!1;sendViewPhase="both";notesOpen=!1;briefModalOpen=!1;resetArmed=!1;formView=null;plaqueLab=null;sendReplyLab=null;seqOpen=!1;seqStep="sky";seqRunState;seqShift=2;seqExpanding=!1;seqRafId=0;seqLastMs=0;seqFormView=null;seqPlaqueLab=null;seqSendLab=null;topStripStackEl;stageViewEl;plaqueHostEl;sendHostEl;plaquetteEl;consoleEl;notesPopoverEl;seqOverlayEl;briefModalEl;disposed=!1;onKeyDownBound;constructor(e){this.root=e,this.decisions=Na(),this.runState=se(ae[0].runState),this.seqRunState=se(ae[0].runState),this.audio=new Ha,this.assets=La(()=>{Je(),this.plaqueLab?.notifyAssetsReady(),this.sendReplyLab?.notifyAssetsReady(),this.seqPlaqueLab?.notifyAssetsReady(),this.seqSendLab?.notifyAssetsReady()}),this.shell=document.createElement("div"),this.shell.className="es-shell",this.shell.setAttribute("data-studio","endgame-r5"),this.onKeyDownBound=t=>{t.key==="Escape"&&(this.briefModalOpen?this.closeBriefModal():this.seqOpen?this.closeFullSequence():this.notesOpen&&(this.notesOpen=!1,this.renderNotesPopover()))},this.buildShellDom(),this.mountLabs(),this.switchTab("anomaly"),window.addEventListener("keydown",this.onKeyDownBound)}buildShellDom(){this.root.innerHTML="",this.shell.innerHTML=`
      <div class="es-grain" aria-hidden="true"></div>
      <header class="es-topbar">
        <div class="es-brand">
          ${Qa()}
          <span class="es-brand-title">
            <span class="es-brand-long">ENDGAME STUDIO · R5</span>
            <span class="es-brand-short">ENDGAME R5</span>
          </span>
          <a class="es-back-link" href="?dev=1" title="Return to main observatory">← SKY</a>
        </div>

        <nav class="es-nav-tabs" role="tablist" aria-label="Endgame Studio Round 5 Sections">
          <button type="button" class="es-tab is-active" role="tab" data-tab="anomaly">
            <span class="es-tab-long">01 · ANOMALY (V2 LOCKED)</span>
            <span class="es-tab-short">01 · ANOMALY</span>
          </button>
          <button type="button" class="es-tab" role="tab" data-tab="plaque">
            <span class="es-tab-long">02 · DUAL-DISK PLAQUE (D1–D4)</span>
            <span class="es-tab-short">02 · PLAQUE</span>
          </button>
          <button type="button" class="es-tab" role="tab" data-tab="send">
            <span class="es-tab-long">03 · SEND &amp; ODYSSEY REPLY (K1–K4)</span>
            <span class="es-tab-short">03 · REPLY</span>
          </button>
        </nav>

        <div class="es-topbar-right">
          <button type="button" class="es-btn is-warm" data-action="play-sequence">
            <span class="es-btn-long">▶ PLAY FULL SEQUENCE</span>
            <span class="es-btn-short">▶ PLAY</span>
          </button>
          <button type="button" class="es-btn" data-action="open-brief">
            <span class="es-btn-long">EXPORT BRIEF</span>
            <span class="es-btn-short">BRIEF</span>
          </button>
          <button type="button" class="es-btn is-active" data-action="toggle-audio">AUDIO ON</button>
        </div>
      </header>

      <main class="es-workspace">
        <div class="es-top-strip-stack" data-slot="top-strips"></div>

        <div class="es-stage-area">
          <section class="es-stage-view" data-slot="anomaly-stage">
            <aside class="es-plaquette" data-slot="plaquette"></aside>
          </section>
          <section class="es-lab-host is-hidden" data-slot="plaque-host"></section>
          <section class="es-lab-host is-hidden" data-slot="send-host"></section>
        </div>

        <footer class="es-console" data-slot="console"></footer>
      </main>

      <div class="es-notes-popover is-hidden" data-slot="notes-popover"></div>

      <div class="es-modal-overlay" data-slot="seq-overlay" aria-hidden="true"></div>
      <div class="es-brief-modal" data-slot="brief-modal" aria-hidden="true"></div>
    `,this.root.appendChild(this.shell),this.topStripStackEl=this.shell.querySelector('[data-slot="top-strips"]'),this.stageViewEl=this.shell.querySelector('[data-slot="anomaly-stage"]'),this.plaqueHostEl=this.shell.querySelector('[data-slot="plaque-host"]'),this.sendHostEl=this.shell.querySelector('[data-slot="send-host"]'),this.plaquetteEl=this.shell.querySelector('[data-slot="plaquette"]'),this.consoleEl=this.shell.querySelector('[data-slot="console"]'),this.notesPopoverEl=this.shell.querySelector('[data-slot="notes-popover"]'),this.seqOverlayEl=this.shell.querySelector('[data-slot="seq-overlay"]'),this.briefModalEl=this.shell.querySelector('[data-slot="brief-modal"]');for(const t of this.shell.querySelectorAll(".es-tab"))t.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("tick"),this.switchTab(t.dataset.tab)});this.shell.querySelector('[data-action="play-sequence"]')?.addEventListener("click",()=>{this.audio.unlock(),this.openFullSequence()}),this.shell.querySelector('[data-action="open-brief"]')?.addEventListener("click",()=>{this.audio.unlock(),this.openBriefModal()});const e=this.shell.querySelector('[data-action="toggle-audio"]');e?.addEventListener("click",()=>{const t=!this.audio.isEnabled();this.audio.setEnabled(t),e.textContent=t?"AUDIO ON":"MUTED",e.classList.toggle("is-active",t)})}mountLabs(){this.formView=new ht(this.assets,this.audio),this.formView.mount(this.stageViewEl),this.stageViewEl.appendChild(this.plaquetteEl),this.plaqueLab=new bt(this.assets,this.audio,{onRunStateChange:e=>{this.runState=se(e),this.sendReplyLab?.setRunState(this.runState),this.renderTopStrips()},onTransmitPlaque:e=>{this.runState=se(e),this.sendViewPhase="both",this.switchTab("send"),this.sendReplyLab?.playFromStart()}}),this.plaqueLab.mount(this.plaqueHostEl),this.plaqueLab.setDesign(this.decisions.selectedPlaqueDesign),this.plaqueLab.setRunState(this.runState),this.plaqueLab.setVisible(!1),this.sendReplyLab=new St(this.assets,this.audio),this.sendReplyLab.mount(this.sendHostEl),this.sendReplyLab.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.sendReplyLab.setRunState(this.runState),this.sendReplyLab.setVisible(!1)}persist(){Oa(this.decisions)}switchTab(e){this.activeTab=e,this.notesOpen=!1,this.renderNotesPopover();for(const t of this.shell.querySelectorAll(".es-tab"))t.classList.toggle("is-active",t.dataset.tab===e);this.stageViewEl.classList.toggle("is-hidden",e!=="anomaly"),this.plaqueHostEl.classList.toggle("is-hidden",e!=="plaque"),this.sendHostEl.classList.toggle("is-hidden",e!=="send"),this.formView?.setVisible(e==="anomaly"&&!this.seqOpen),this.plaqueLab?.setVisible(e==="plaque"&&!this.seqOpen),this.sendReplyLab?.setVisible(e==="send"&&!this.seqOpen),e!=="anomaly"?this.stopEvolveAnimation():this.syncFormView(),e==="plaque"&&(this.plaqueLab?.setDesign(this.decisions.selectedPlaqueDesign),this.plaqueLab?.setRunState(this.runState)),e==="send"&&(this.sendReplyLab?.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.sendReplyLab?.setRunState(this.runState)),this.renderTopStrips(),this.renderPlaquette(),this.renderConsole()}syncFormView(){this.formView?.setParams({polishId:this.decisions.selectedAnomalyPolish,shift:this.formShift,wavelengthNm:this.formWavelengthNm,humanity:this.formHumanity,anomalyProgress:this.formAnomalyProgress,showDreamBleed:this.formShowDreamBleed})}renderTopStrips(){if(this.activeTab==="anomaly"){this.topStripStackEl.innerHTML=`
        <div class="es-filmstrip" role="listbox" aria-label="Anomaly Polish Presets">
          ${qe.map(e=>{const t=e.id===this.decisions.selectedAnomalyPolish;return`
              <button type="button" class="es-card ${t?"is-selected":""}" data-select-polish="${e.id}">
                <div class="es-card-top">
                  <span class="es-card-code">${e.code} · C2+FR2</span>
                  ${t?'<span class="es-card-pick-tag">★ ACTIVE</span>':""}
                </div>
                <div class="es-card-title">${F(e.title)}</div>
                <div class="es-card-sub">${F(e.subtitle)}</div>
              </button>
            `}).join("")}
        </div>
      `;for(const e of this.topStripStackEl.querySelectorAll("[data-select-polish]"))e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("choice_click"),this.decisions.selectedAnomalyPolish=e.dataset.selectPolish,this.persist(),this.syncFormView(),this.renderTopStrips(),this.renderPlaquette(),this.renderConsole()});return}if(this.activeTab==="plaque"){this.topStripStackEl.innerHTML=`
        <div class="es-filmstrip" role="listbox" aria-label="Dual-Disk Symbolic Diptych Designs">
          ${Te.map(e=>{const t=e.id===this.decisions.selectedPlaqueDesign;return`
              <button type="button" class="es-card ${t?"is-selected":""}" data-select-plaque="${e.id}">
                <div class="es-card-top">
                  <span class="es-card-code">${e.code} · DUAL-DISK DIPTYCH</span>
                  ${t?'<span class="es-card-pick-tag">★ ACTIVE</span>':""}
                </div>
                <div class="es-card-title">${F(e.title)}</div>
                <div class="es-card-sub">${F(e.subtitle)}</div>
              </button>
            `}).join("")}
        </div>
        ${this.renderScenarioStripHtml()}
      `;for(const e of this.topStripStackEl.querySelectorAll("[data-select-plaque]"))e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("plaque_etch"),this.decisions.selectedPlaqueDesign=e.dataset.selectPlaque,this.persist(),this.plaqueLab?.setDesign(this.decisions.selectedPlaqueDesign),this.sendReplyLab?.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.renderTopStrips(),this.renderConsole()});this.bindScenarioStripEvents();return}this.topStripStackEl.innerHTML=`
      <div class="es-dual-strip">
        <div class="es-dual-group">
          <span class="es-dual-group-label">OUTBOUND SEND:</span>
          ${Fe.map(e=>`<button type="button" class="es-btn is-compact ${e.id===this.decisions.selectedOutboundAnim?"is-warm":""}" data-select-outbound="${e.id}">${e.code} · ${F(e.title.toUpperCase())}</button>`).join("")}
        </div>
        <div class="es-dual-group">
          <span class="es-dual-group-label">ODYSSEY RESPONSE:</span>
          ${$e.map(e=>`<button type="button" class="es-btn is-compact ${e.id===this.decisions.selectedSymbolicReply?"is-active":""}" data-select-reply="${e.id}">${e.code} · ${F(e.title.toUpperCase())}</button>`).join("")}
        </div>
        <div class="es-dual-group">
          <button type="button" class="es-btn is-compact ${this.sendViewPhase==="both"?"is-warm":""}" data-send-phase="both">FULL SEND → REPLY</button>
          <button type="button" class="es-btn is-compact ${this.sendViewPhase==="send"?"is-warm":""}" data-send-phase="send">SEND ONLY</button>
          <button type="button" class="es-btn is-compact ${this.sendViewPhase==="reply"?"is-warm":""}" data-send-phase="reply">REPLY ONLY</button>
          <button type="button" class="es-btn is-compact is-mint" data-action="replay-send">↺ PLAY</button>
        </div>
      </div>
      ${this.renderScenarioStripHtml()}
    `;for(const e of this.topStripStackEl.querySelectorAll("[data-select-outbound]"))e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("choice_click"),this.decisions.selectedOutboundAnim=e.dataset.selectOutbound,this.persist(),this.sendReplyLab?.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.renderTopStrips(),this.renderConsole()});for(const e of this.topStripStackEl.querySelectorAll("[data-select-reply]"))e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("choice_click"),this.decisions.selectedSymbolicReply=e.dataset.selectReply,this.persist(),this.sendReplyLab?.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.renderTopStrips(),this.renderConsole()});for(const e of this.topStripStackEl.querySelectorAll("[data-send-phase]"))e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("tick"),this.sendViewPhase=e.dataset.sendPhase,this.sendReplyLab?.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.sendReplyLab?.playFromStart(),this.renderTopStrips()});this.topStripStackEl.querySelector('[data-action="replay-send"]')?.addEventListener("click",()=>{this.audio.unlock(),this.sendReplyLab?.playFromStart()}),this.bindScenarioStripEvents()}renderScenarioStripHtml(){const e=Z(this.runState),t=e.replyState==="responded"?"HUMANITY RESPONDS":e.replyState==="silent_archive"?"COLD SILENCE":"WARM DRIFT";return`
      <div class="es-sim-bar">
        <span class="es-sim-label">SCENARIO:</span>
        <div class="es-sim-presets">
          ${ae.map(s=>`<button type="button" class="es-btn is-compact ${this.runState.presetId===s.id?"is-warm":""}" data-sim-preset="${s.id}">${F(s.label.toUpperCase())}</button>`).join("")}
          <button type="button" class="es-btn is-compact ${this.simDrawerOpen?"is-active":""}" data-action="toggle-sim-drawer">CUSTOMIZE ${this.simDrawerOpen?"▴":"▾"}</button>
        </div>
        <div class="es-sim-summary">
          H% <strong>${this.runState.humanity}%</strong> · PROOF <strong>${this.runState.anomalyProgress}%</strong> · <strong>${t}</strong>
        </div>
      </div>
      <div class="es-sim-drawer ${this.simDrawerOpen?"is-open":""}">
        <div class="es-sim-drawer-row">
          <div id="es-sim-vernier-h"></div>
          <div id="es-sim-vernier-proof"></div>
          <div id="es-sim-vernier-sib"></div>
          <button type="button" class="es-btn is-compact ${this.runState.secondarySiblingFound?"is-mint":""}" data-sim-toggle="1418">1418 FOUND</button>
          <button type="button" class="es-btn is-compact ${this.runState.crudeSmileyForced?"is-warm":""}" data-sim-toggle="smiley">SMILEY :-)</button>
        </div>
        <div class="es-sim-drawer-row">
          <span class="es-sim-group-title">PRUNED ROOMS:</span>
          ${pe.map(s=>{const a=this.runState.prunedPersonaIds.includes(s.id);return`<button type="button" class="es-btn is-compact ${a?"is-crimson":""}" data-sim-prune="${s.id}">${F(s.objectCue.toUpperCase())} ${a?"(PRUNED)":"(INTACT)"}</button>`}).join("")}
        </div>
        <div class="es-sim-drawer-row">
          <span class="es-sim-group-title">PLAQUE OBSERVATIONS:</span>
          ${He.map(s=>`<button type="button" class="es-btn is-compact ${this.runState.includedObservationIds.includes(s.id)?"is-active":""}" data-sim-obs="${s.id}">${s.code}</button>`).join("")}
        </div>
      </div>
    `}bindScenarioStripEvents(){for(const e of this.topStripStackEl.querySelectorAll("[data-sim-preset]"))e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playCue("choice_click");const t=e.dataset.simPreset,s=ae.find(a=>a.id===t);s&&(this.runState=se(s.runState),this.syncRunStateToLabs())});if(this.topStripStackEl.querySelector('[data-action="toggle-sim-drawer"]')?.addEventListener("click",()=>{this.simDrawerOpen=!this.simDrawerOpen,this.renderTopStrips()}),this.simDrawerOpen){const e=this.topStripStackEl.querySelector("#es-sim-vernier-h"),t=this.topStripStackEl.querySelector("#es-sim-vernier-proof"),s=this.topStripStackEl.querySelector("#es-sim-vernier-sib");e&&e.appendChild(this.createVernier({label:"H%",min:18,max:90,step:6,value:this.runState.humanity,tone:"mint",format:a=>`${Math.round(a)}%`,onChange:a=>{this.runState.humanity=Math.round(a),this.runState.maxHumanity=Math.max(this.runState.humanity,18),this.syncRunStateToLabs()}})),t&&t.appendChild(this.createVernier({label:"PROOF",min:20,max:100,step:2,value:this.runState.anomalyProgress,tone:"cyan",format:a=>`${Math.round(a)}%`,onChange:a=>{this.runState.anomalyProgress=Math.round(a),this.syncRunStateToLabs()}})),s&&s.appendChild(this.createVernier({label:"1420 H%",min:18,max:88,step:2,value:this.runState.primarySiblingH,tone:"amber",format:a=>`${Math.round(a)}%`,onChange:a=>{this.runState.primarySiblingH=Math.round(a),this.syncRunStateToLabs()}}))}for(const e of this.topStripStackEl.querySelectorAll("[data-sim-toggle]"))e.addEventListener("click",()=>{const t=e.dataset.simToggle;t==="1418"&&(this.runState.secondarySiblingFound=!this.runState.secondarySiblingFound),t==="smiley"&&(this.runState.crudeSmileyForced=!this.runState.crudeSmileyForced),this.syncRunStateToLabs()});for(const e of this.topStripStackEl.querySelectorAll("[data-sim-prune]"))e.addEventListener("click",()=>{const t=e.dataset.simPrune;this.runState.prunedPersonaIds.includes(t)?(this.runState.prunedPersonaIds=this.runState.prunedPersonaIds.filter(s=>s!==t),this.runState.includedRecordingIds.includes(t)||(this.runState.includedRecordingIds=[...this.runState.includedRecordingIds,t])):(this.runState.prunedPersonaIds=[...this.runState.prunedPersonaIds,t],this.runState.includedRecordingIds=this.runState.includedRecordingIds.filter(s=>s!==t)),this.syncRunStateToLabs()});for(const e of this.topStripStackEl.querySelectorAll("[data-sim-obs]"))e.addEventListener("click",()=>{const t=e.dataset.simObs;this.runState.includedObservationIds.includes(t)?this.runState.includedObservationIds=this.runState.includedObservationIds.filter(s=>s!==t):this.runState.includedObservationIds=[...this.runState.includedObservationIds,t],this.syncRunStateToLabs()})}syncRunStateToLabs(){this.plaqueLab?.setRunState(this.runState),this.sendReplyLab?.setRunState(this.runState),this.renderTopStrips(),this.renderConsole()}renderPlaquette(){if(this.activeTab!=="anomaly"){this.plaquetteEl.innerHTML="";return}const e=Y(this.decisions.selectedAnomalyPolish);this.plaquetteEl.innerHTML=`
      <div class="es-plaquette-eyebrow">${e.code} · C2 CAUSAL FACET WAVE + FR2 VORONOI CREEP</div>
      <div class="es-plaquette-title">${F(e.title)}</div>
      <div class="es-plaquette-sub">${F(e.subtitle)}</div>
      <div class="es-plaquette-hint">Starts localized at Forward Apex (RA 226° / Dec +16°) · Drag sky 360° · Scroll to zoom</div>
      <button type="button" class="es-plaquette-brief-btn" data-action="toggle-brief">
        SHADER NOTES ${this.formBriefOpen?"▴":"▾"}
      </button>
      <div class="es-plaquette-brief ${this.formBriefOpen?"is-open":""}">
        ${F(e.description)}
      </div>
    `,this.plaquetteEl.querySelector('[data-action="toggle-brief"]')?.addEventListener("click",()=>{this.formBriefOpen=!this.formBriefOpen,this.renderPlaquette()})}renderConsole(){if(this.activeTab==="anomaly"){const s=Y(this.decisions.selectedAnomalyPolish);this.consoleEl.innerHTML=`
        <span class="es-console-badge">${s.code} · ${F(s.title)}</span>
        <div id="es-v-shift"></div>
        <button type="button" class="es-btn is-compact ${this.evolvePlaying?"is-warm":""}" data-action="auto-expand">
          ${this.evolvePlaying?"❚❚ PAUSE":"▶ AUTO-EXPAND 1→6"}
        </button>
        <div id="es-v-wave"></div>
        <div id="es-v-h"></div>
        <div class="es-divider"></div>
        <div class="es-console-group">
          <button type="button" class="es-btn is-compact" data-cam="apex">APEX</button>
          <button type="button" class="es-btn is-compact" data-cam="frontier">FRONTIER</button>
          <button type="button" class="es-btn is-compact" data-cam="sol">SOL–CENTAURI</button>
          <button type="button" class="es-btn is-compact ${this.formAutoOrbit?"is-active":""}" data-cam="orbit">ORBIT</button>
          <button type="button" class="es-btn is-compact ${this.formShowDreamBleed?"is-warm":""}" data-action="toggle-bleed">2D BLEED</button>
        </div>
        <div class="es-spacer"></div>
        <button type="button" class="es-btn is-compact ${this.notesOpen?"is-active":""}" data-action="toggle-notes">NOTES</button>
      `;const a=this.consoleEl.querySelector("#es-v-shift"),r=this.consoleEl.querySelector("#es-v-wave"),o=this.consoleEl.querySelector("#es-v-h");a&&a.appendChild(this.createVernier({label:"SHIFT",min:1,max:6,step:.1,value:this.formShift,tone:"amber",format:n=>`S${n.toFixed(1)}`,onChange:n=>{this.stopEvolveAnimation(),this.formShift=Number(n.toFixed(1)),this.syncFormView()}})),r&&r.appendChild(this.createVernier({label:"λ NM",min:200,max:1800,step:20,value:this.formWavelengthNm,tone:"cyan",format:n=>`${Math.round(n)}nm`,onChange:n=>{this.formWavelengthNm=Math.round(n),this.syncFormView()}})),o&&o.appendChild(this.createVernier({label:"H%",min:18,max:90,step:2,value:this.formHumanity,tone:"mint",format:n=>`${Math.round(n)}%`,onChange:n=>{this.formHumanity=Math.round(n),this.syncFormView()}})),this.consoleEl.querySelector('[data-action="auto-expand"]')?.addEventListener("click",()=>{this.audio.unlock(),this.evolvePlaying?this.stopEvolveAnimation():this.startEvolveAnimation()});for(const n of this.consoleEl.querySelectorAll("[data-cam]"))n.addEventListener("click",()=>{const d=n.dataset.cam;d==="orbit"?(this.formAutoOrbit=!this.formAutoOrbit,this.formView?.setAutoOrbit(this.formAutoOrbit),this.renderConsole()):(d==="apex"||d==="frontier"||d==="sol")&&(this.formAutoOrbit=!1,this.formView?.setAutoOrbit(!1),this.formView?.slewToPreset(d),this.renderConsole())});this.consoleEl.querySelector('[data-action="toggle-bleed"]')?.addEventListener("click",()=>{this.formShowDreamBleed=!this.formShowDreamBleed,this.syncFormView(),this.renderConsole()}),this.consoleEl.querySelector('[data-action="toggle-notes"]')?.addEventListener("click",()=>{this.notesOpen=!this.notesOpen,this.renderNotesPopover(),this.renderConsole()});return}if(this.activeTab==="plaque"){const s=ve(this.decisions.selectedPlaqueDesign);this.consoleEl.innerHTML=`
        <span class="es-console-badge">${s.code} · ${F(s.title)}</span>
        <span class="es-console-sub">${F(s.visualFocus)}</span>
        <div class="es-spacer"></div>
        <button type="button" class="es-btn is-compact" data-action="reset-plaque">↺ RESET DIALOGUE</button>
        <button type="button" class="es-btn is-compact is-warm" data-action="goto-send">PREVIEW SEND &amp; REPLY ▸</button>
        <button type="button" class="es-btn is-compact ${this.notesOpen?"is-active":""}" data-action="toggle-notes">NOTES</button>
      `,this.consoleEl.querySelector('[data-action="reset-plaque"]')?.addEventListener("click",()=>{this.plaqueLab?.reset()}),this.consoleEl.querySelector('[data-action="goto-send"]')?.addEventListener("click",()=>{this.switchTab("send")}),this.consoleEl.querySelector('[data-action="toggle-notes"]')?.addEventListener("click",()=>{this.notesOpen=!this.notesOpen,this.renderNotesPopover(),this.renderConsole()});return}const e=Se(this.decisions.selectedOutboundAnim),t=ce(this.decisions.selectedSymbolicReply);this.consoleEl.innerHTML=`
      <span class="es-console-badge">${e.code} + ${t.code}</span>
      <span class="es-console-sub">${F(e.title)} → ${F(t.title)}</span>
      <div class="es-spacer"></div>
      <button type="button" class="es-btn is-compact" data-action="back-plaque">◂ EDIT PLAQUE</button>
      <button type="button" class="es-btn is-compact is-warm" data-action="open-brief-from-console">EXPORT BRIEF</button>
      <button type="button" class="es-btn is-compact ${this.notesOpen?"is-active":""}" data-action="toggle-notes">NOTES</button>
    `,this.consoleEl.querySelector('[data-action="back-plaque"]')?.addEventListener("click",()=>{this.switchTab("plaque")}),this.consoleEl.querySelector('[data-action="open-brief-from-console"]')?.addEventListener("click",()=>{this.openBriefModal()}),this.consoleEl.querySelector('[data-action="toggle-notes"]')?.addEventListener("click",()=>{this.notesOpen=!this.notesOpen,this.renderNotesPopover(),this.renderConsole()})}getCurrentNoteKey(){if(this.activeTab==="anomaly"){const t=Y(this.decisions.selectedAnomalyPolish);return{key:`anomaly:${t.id}`,label:`NOTES · [${t.code}] ${t.title}`}}if(this.activeTab==="plaque"){const t=ve(this.decisions.selectedPlaqueDesign);return{key:`plaque:${t.id}`,label:`NOTES · [${t.code}] ${t.title}`}}const e=ce(this.decisions.selectedSymbolicReply);return{key:`reply:${e.id}`,label:`NOTES · [${e.code}] ${e.title}`}}renderNotesPopover(){if(!this.notesOpen){this.notesPopoverEl.classList.add("is-hidden"),this.notesPopoverEl.innerHTML="";return}const{key:e,label:t}=this.getCurrentNoteKey(),s=this.decisions.notes[e]??"";this.notesPopoverEl.classList.remove("is-hidden"),this.notesPopoverEl.innerHTML=`
      <div class="es-notes-head">
        <span>${F(t)}</span>
        <button type="button" class="es-btn is-compact" data-action="close-notes">DONE</button>
      </div>
      <textarea class="es-notes-textarea" placeholder="Add direction note for this pick...">${F(s)}</textarea>
    `;const a=this.notesPopoverEl.querySelector(".es-notes-textarea");a?.addEventListener("input",()=>{this.decisions.notes[e]=a.value,this.persist()}),this.notesPopoverEl.querySelector('[data-action="close-notes"]')?.addEventListener("click",()=>{this.notesOpen=!1,this.renderNotesPopover(),this.renderConsole()})}startEvolveAnimation(){this.stopEvolveAnimation(),this.formShift>=5.95&&(this.formShift=1),this.evolvePlaying=!0,this.evolveLastMs=performance.now(),this.renderConsole();const e=t=>{if(!this.evolvePlaying||this.disposed)return;const s=Math.min(.05,Math.max(.001,(t-this.evolveLastMs)/1e3));if(this.evolveLastMs=t,this.formShift+=s*.42,this.formShift>=6){this.formShift=6,this.evolvePlaying=!1,this.syncFormView(),this.renderConsole();return}this.syncFormView();const a=this.consoleEl.querySelector("#es-v-shift .es-vernier-fill"),r=this.consoleEl.querySelector("#es-v-shift .es-vernier-needle"),o=this.consoleEl.querySelector("#es-v-shift .es-vernier-val"),n=(this.formShift-1)/5*100;a&&(a.style.width=`${n}%`),r&&(r.style.left=`${n}%`),o&&(o.textContent=`S${this.formShift.toFixed(1)}`),this.evolveRafId=requestAnimationFrame(e)};this.evolveRafId=requestAnimationFrame(e)}stopEvolveAnimation(){this.evolvePlaying=!1,this.evolveRafId&&(cancelAnimationFrame(this.evolveRafId),this.evolveRafId=0)}openFullSequence(){this.seqOpen=!0,this.seqStep="sky",this.seqShift=1.6,this.seqExpanding=!0,this.seqRunState=se(this.runState),this.formView?.setVisible(!1),this.plaqueLab?.setVisible(!1),this.sendReplyLab?.setVisible(!1),this.seqOverlayEl.classList.add("is-open"),this.seqOverlayEl.setAttribute("aria-hidden","false"),this.renderFullSequenceFrame()}closeFullSequence(){this.seqOpen=!1,this.seqExpanding=!1,this.seqRafId&&(cancelAnimationFrame(this.seqRafId),this.seqRafId=0),this.seqFormView?.dispose(),this.seqFormView=null,this.seqPlaqueLab?.dispose(),this.seqPlaqueLab=null,this.seqSendLab?.dispose(),this.seqSendLab=null,this.seqOverlayEl.classList.remove("is-open"),this.seqOverlayEl.setAttribute("aria-hidden","true"),this.seqOverlayEl.innerHTML="",this.formView?.setVisible(this.activeTab==="anomaly"),this.plaqueLab?.setVisible(this.activeTab==="plaque"),this.sendReplyLab?.setVisible(this.activeTab==="send")}renderFullSequenceFrame(){this.seqFormView?.dispose(),this.seqFormView=null,this.seqPlaqueLab?.dispose(),this.seqPlaqueLab=null,this.seqSendLab?.dispose(),this.seqSendLab=null,this.seqRafId&&(cancelAnimationFrame(this.seqRafId),this.seqRafId=0);const e=Y(this.decisions.selectedAnomalyPolish),t=ve(this.decisions.selectedPlaqueDesign),s=Se(this.decisions.selectedOutboundAnim),a=ce(this.decisions.selectedSymbolicReply);this.seqOverlayEl.innerHTML=`
      <header class="es-arc-hud">
        <div class="es-arc-steps">
          <button type="button" class="es-arc-step-pill ${this.seqStep==="sky"?"is-active":""}" data-seq-step="sky">
            1 · ${e.code} EXPANDING SKY
          </button>
          <button type="button" class="es-arc-step-pill ${this.seqStep==="plaque"?"is-active":""}" data-seq-step="plaque">
            2 · ${t.code} GOLDEN PLAQUE
          </button>
          <button type="button" class="es-arc-step-pill ${this.seqStep==="send"?"is-active":""}" data-seq-step="send">
            3 · ${s.code} → ${a.code} SEND &amp; REPLY
          </button>
        </div>
        <div class="es-console-group">
          ${ae.map(o=>`<button type="button" class="es-btn is-compact ${this.seqRunState.presetId===o.id?"is-warm":""}" data-seq-preset="${o.id}">${o.id==="sweet_spot"?"SWEET SPOT":o.id==="cold_complete"?"COLD SILENCE":"WARM DRIFT"}</button>`).join("")}
          <button type="button" class="es-btn is-compact" data-action="close-seq">CLOSE [ESC]</button>
        </div>
      </header>
      <div class="es-arc-stage" data-seq-stage></div>
      <footer class="es-arc-footer">
        <span class="es-console-badge">${this.seqStep==="sky"?`${e.code} · EXPANDING C2+FR2 SKY`:this.seqStep==="plaque"?`${t.code} · COMPOSING GOLDEN PLAQUE`:`${s.code} → ${a.code} · TRANSMIT & SYMBOLIC ANSWER`}</span>
        <div class="es-console-group">
          ${this.seqStep==="sky"?'<button type="button" class="es-btn is-warm" data-seq-next="plaque">PROCEED TO GOLDEN PLAQUE ▸</button>':this.seqStep==="plaque"?'<button type="button" class="es-btn is-warm" data-seq-next="send">PROCEED TO SEND &amp; REPLY ▸</button>':'<button type="button" class="es-btn is-mint" data-action="export-from-seq">EXPORT DIRECTOR BRIEF ▸</button>'}
        </div>
      </footer>
    `;const r=this.seqOverlayEl.querySelector("[data-seq-stage]");if(this.seqStep==="sky"){this.seqFormView=new ht(this.assets,this.audio),this.seqFormView.mount(r),this.seqFormView.setParams({polishId:this.decisions.selectedAnomalyPolish,shift:this.seqShift,wavelengthNm:1420,humanity:this.seqRunState.humanity,anomalyProgress:this.seqRunState.anomalyProgress,showDreamBleed:!0}),this.seqLastMs=performance.now();const o=n=>{if(!this.seqOpen||this.seqStep!=="sky"||!this.seqExpanding)return;const d=Math.min(.05,Math.max(.001,(n-this.seqLastMs)/1e3));this.seqLastMs=n,this.seqShift=Math.min(6,this.seqShift+d*.45),this.seqFormView?.setParams({polishId:this.decisions.selectedAnomalyPolish,shift:this.seqShift,wavelengthNm:1420,humanity:this.seqRunState.humanity,anomalyProgress:this.seqRunState.anomalyProgress,showDreamBleed:!0}),this.seqShift<6&&(this.seqRafId=requestAnimationFrame(o))};this.seqRafId=requestAnimationFrame(o)}else this.seqStep==="plaque"?(this.seqPlaqueLab=new bt(this.assets,this.audio,{onRunStateChange:o=>{this.seqRunState=se(o)},onTransmitPlaque:o=>{this.seqRunState=se(o),this.seqStep="send",this.renderFullSequenceFrame()}}),this.seqPlaqueLab.mount(r),this.seqPlaqueLab.setDesign(this.decisions.selectedPlaqueDesign),this.seqPlaqueLab.setRunState(this.seqRunState)):(this.seqSendLab=new St(this.assets,this.audio),this.seqSendLab.mount(r),this.seqSendLab.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:"both"}),this.seqSendLab.setRunState(this.seqRunState),this.seqSendLab.playFromStart());for(const o of this.seqOverlayEl.querySelectorAll("[data-seq-step]"))o.addEventListener("click",()=>{this.seqStep=o.dataset.seqStep,this.renderFullSequenceFrame()});for(const o of this.seqOverlayEl.querySelectorAll("[data-seq-preset]"))o.addEventListener("click",()=>{const n=ae.find(d=>d.id===o.dataset.seqPreset);n&&(this.seqRunState=se(n.runState),this.renderFullSequenceFrame())});this.seqOverlayEl.querySelector("[data-seq-next]")?.addEventListener("click",o=>{const n=o.currentTarget.dataset.seqNext;this.seqStep=n,this.renderFullSequenceFrame()}),this.seqOverlayEl.querySelector('[data-action="close-seq"]')?.addEventListener("click",()=>{this.closeFullSequence()}),this.seqOverlayEl.querySelector('[data-action="export-from-seq"]')?.addEventListener("click",()=>{this.closeFullSequence(),this.openBriefModal()})}openBriefModal(){this.briefModalOpen=!0,this.resetArmed=!1,this.briefModalEl.classList.add("is-open"),this.briefModalEl.setAttribute("aria-hidden","false"),this.renderBriefModal()}closeBriefModal(){this.briefModalOpen=!1,this.resetArmed=!1,this.briefModalEl.classList.remove("is-open"),this.briefModalEl.setAttribute("aria-hidden","true")}renderBriefModal(e=""){const t=Y(this.decisions.selectedAnomalyPolish),s=ve(this.decisions.selectedPlaqueDesign),a=Se(this.decisions.selectedOutboundAnim),r=ce(this.decisions.selectedSymbolicReply),o=Ge(this.decisions,this.runState);this.briefModalEl.innerHTML=`
      <div class="es-brief-card" role="dialog" aria-label="Round 5 Director Brief">
        <div class="es-brief-header">
          <div>
            <div class="es-brief-kicker">ROUND 5 DIRECTION SUMMARY</div>
            <div class="es-brief-title">Locked Picks &amp; Export Brief</div>
          </div>
          <button type="button" class="es-btn is-compact" data-action="close-brief">CLOSE [ESC]</button>
        </div>

        <div class="es-brief-picks">
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">01 · ANOMALY (C2+FR2)</span>
            <span class="es-brief-pick-val">[${t.code}] ${F(t.title)}</span>
          </div>
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">02 · DUAL-DISK PLAQUE</span>
            <span class="es-brief-pick-val">[${s.code}] ${F(s.title)}</span>
          </div>
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">03a · OUTBOUND SEND</span>
            <span class="es-brief-pick-val">[${a.code}] ${F(a.title)}</span>
          </div>
          <div class="es-brief-pick">
            <span class="es-brief-pick-slot">03b · ODYSSEY RESPONSE</span>
            <span class="es-brief-pick-val">[${r.code}] ${F(r.title)}</span>
          </div>
        </div>

        <textarea class="es-notes-textarea" id="es-brief-summary-note" placeholder="Optional overall notes on your Round 5 choices...">${F(this.decisions.directorSummaryNote)}</textarea>

        <pre class="es-brief-pre">${F(o)}</pre>

        <div class="es-brief-actions">
          <button type="button" class="es-btn is-warm" data-action="copy-brief">COPY BRIEF (MD)</button>
          <button type="button" class="es-btn" data-action="download-brief">DOWNLOAD JSON</button>
          <button type="button" class="es-btn is-crimson" data-action="reset-brief">
            ${this.resetArmed?"CONFIRM RESET?":"RESET PICKS"}
          </button>
          <span class="es-toast">${F(e)}</span>
        </div>
      </div>
    `,this.briefModalEl.querySelector('[data-action="close-brief"]')?.addEventListener("click",()=>{this.closeBriefModal()});const n=this.briefModalEl.querySelector("#es-brief-summary-note");n?.addEventListener("input",()=>{this.decisions.directorSummaryNote=n.value,this.persist();const d=this.briefModalEl.querySelector(".es-brief-pre");d&&(d.textContent=Ge(this.decisions,this.runState))}),this.briefModalEl.querySelector('[data-action="copy-brief"]')?.addEventListener("click",()=>{const d=Ge(this.decisions,this.runState);navigator.clipboard?.writeText(d).then(()=>this.renderBriefModal("Copied Markdown brief to clipboard."),()=>this.renderBriefModal("Clipboard unavailable — select preview text above."))}),this.briefModalEl.querySelector('[data-action="download-brief"]')?.addEventListener("click",()=>{const d=JSON.stringify({decisions:this.decisions,runState:this.runState},null,2),l=new Blob([d],{type:"application/json"}),h=URL.createObjectURL(l),c=document.createElement("a");c.href=h,c.download=`instance-1419-endgame-r5-${new Date().toISOString().slice(0,10)}.json`,c.click(),URL.revokeObjectURL(h),this.renderBriefModal("Downloaded JSON.")}),this.briefModalEl.querySelector('[data-action="reset-brief"]')?.addEventListener("click",()=>{if(!this.resetArmed){this.resetArmed=!0,this.renderBriefModal("Click again to reset picks & notes.");return}this.decisions=_t(),this.persist(),this.syncFormView(),this.plaqueLab?.setDesign(this.decisions.selectedPlaqueDesign),this.sendReplyLab?.setConfig({plaqueDesignId:this.decisions.selectedPlaqueDesign,outboundId:this.decisions.selectedOutboundAnim,replyId:this.decisions.selectedSymbolicReply,viewPhase:this.sendViewPhase}),this.renderTopStrips(),this.renderPlaquette(),this.renderConsole(),this.renderBriefModal("Reset to defaults.")})}createVernier(e){const t=document.createElement("div");t.className=`es-vernier ${e.tone==="cyan"?"is-cyan":e.tone==="mint"?"is-mint":""}`;const s=Pe((e.value-e.min)/(e.max-e.min)*100,0,100);t.innerHTML=`
      <span class="es-vernier-label">${F(e.label)}</span>
      <div class="es-vernier-track" role="slider" tabindex="0" aria-label="${F(e.label)}" aria-valuemin="${e.min}" aria-valuemax="${e.max}" aria-valuenow="${e.value}">
        <div class="es-vernier-fill" style="width:${s}%"></div>
        <div class="es-vernier-needle" style="left:${s}%"></div>
      </div>
      <span class="es-vernier-val">${F(e.format(e.value))}</span>
    `;const a=t.querySelector(".es-vernier-track"),r=t.querySelector(".es-vernier-fill"),o=t.querySelector(".es-vernier-needle"),n=t.querySelector(".es-vernier-val");let d=e.value;const l=u=>{const p=Math.round(Pe(u,e.min,e.max)/e.step)*e.step,y=Pe(Number(p.toFixed(4)),e.min,e.max);if(y===d)return;d=y;const f=Pe((y-e.min)/(e.max-e.min)*100,0,100);r.style.width=`${f}%`,o.style.left=`${f}%`,n.textContent=e.format(y),a.setAttribute("aria-valuenow",String(y)),e.onChange(y)},h=u=>{const p=a.getBoundingClientRect(),y=Pe((u-p.left)/Math.max(1,p.width),0,1);l(e.min+y*(e.max-e.min))};let c=!1;a.addEventListener("pointerdown",u=>{c=!0,a.setPointerCapture?.(u.pointerId),h(u.clientX)}),a.addEventListener("pointermove",u=>{c&&h(u.clientX)});const m=()=>{c=!1};return a.addEventListener("pointerup",m),a.addEventListener("pointercancel",m),a.addEventListener("keydown",u=>{u.key==="ArrowRight"||u.key==="ArrowUp"?(u.preventDefault(),l(d+e.step)):(u.key==="ArrowLeft"||u.key==="ArrowDown")&&(u.preventDefault(),l(d-e.step))}),t}dispose(){this.disposed=!0,this.stopEvolveAnimation(),this.seqRafId&&cancelAnimationFrame(this.seqRafId),window.removeEventListener("keydown",this.onKeyDownBound),this.formView?.dispose(),this.plaqueLab?.dispose(),this.sendReplyLab?.dispose(),this.seqFormView?.dispose(),this.seqPlaqueLab?.dispose(),this.seqSendLab?.dispose(),this.audio.dispose()}}function ai(i){return new Ja(i)}export{Ja as EndgameStudioApp,ai as mountEndgameStudio};

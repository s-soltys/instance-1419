import { drawInclinedAstrometryRing, type CosmicPalette } from '../../render/OpticalDrawUtils';
import { drawLimbDarkenedStar, drawOpticalStar } from '../../render/StarPSFAtlas';
import { clamp, lerp } from '../../tactilePhysics';
import type { SpectralClass } from '../../types';

type ResolvedTargetKind = 'binary' | 'supergiant' | 'disk_cavity' | 'quasar_step';

export interface MichelsonVariantProfile {
  wavelengthNm: number;
  bandLabel: string;
  targetKind: ResolvedTargetKind;
  fringeFreq: number;
  driftAmp: number;
  driftOmega: number;
  starClassA: SpectralClass;
  starClassB: SpectralClass;
}

export function drawResolvedTarget(
  profile: MichelsonVariantProfile,
  palette: CosmicPalette,
  locked: boolean,
  c2d: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  plateR: number,
  contrast: number
): void {
  // Below contrast 0.52, render ONE single soft unspiked blurred star core;
  // above 0.52, cleanly resolve into the curated astrophysical target with rotated delicate spikes!
  const resolveT = clamp((contrast - 0.52) / 0.44, 0, 1);
  const kind = profile.targetKind;

  if (resolveT <= 0.02) {
    drawOpticalStar(c2d, cx, cy, lerp(14, 10, contrast), {
      spectralClass: profile.starClassA,
      spikes: 0,
      alpha: lerp(0.32, 0.72, contrast),
      vibeMode: palette.mode,
    });
    return;
  }

  if (kind === 'supergiant') {
    drawLimbDarkenedStar(c2d, cx, cy, lerp(9, plateR * 0.22, resolveT), 'M', 0.45 + resolveT * 0.52);
    drawInclinedAstrometryRing(
      c2d,
      cx,
      cy,
      plateR * 0.38,
      plateR * 0.24,
      0.28,
      '255, 178, 120',
      { backAlpha: 0.08 * resolveT, frontAlpha: 0.28 * resolveT, ticks: 0 }
    );
    drawOpticalStar(c2d, cx, cy, 7.5, {
      spectralClass: contrast > 0.88 ? 'LOCK' : 'K',
      spikes: 4,
      rotationRad: 0.42,
      alpha: resolveT * 0.85,
      vibeMode: palette.mode,
    });
  } else if (kind === 'disk_cavity') {
    drawInclinedAstrometryRing(
      c2d,
      cx,
      cy,
      plateR * 0.4,
      plateR * 0.19,
      -0.34,
      contrast > 0.88 ? palette.lockRgb : palette.accentRgb,
      { backAlpha: 0.18 * resolveT, frontAlpha: 0.65 * resolveT, lineWidth: 2.2, ticks: 0 }
    );
    drawOpticalStar(c2d, cx, cy, 7.2, {
      spectralClass: profile.starClassA,
      spikes: 4,
      rotationRad: 0.38,
      alpha: 0.65 + resolveT * 0.35,
      vibeMode: palette.mode,
    });
  } else if (kind === 'quasar_step') {
    drawOpticalStar(c2d, cx, cy, 8.5, {
      spectralClass: contrast > 0.88 ? 'LOCK' : 'O',
      spikes: 4,
      rotationRad: 0.4,
      alpha: 0.7 + resolveT * 0.3,
      vibeMode: palette.mode,
    });
    // Subtle anomalous right-angle enclosure step revealed inside coherent quasar core
    c2d.save();
    c2d.strokeStyle = contrast > 0.88 ? palette.lockHex : '#9ee8ff';
    c2d.globalAlpha = resolveT * 0.78;
    c2d.lineWidth = 1.4;
    const s = plateR * 0.24;
    c2d.beginPath();
    c2d.moveTo(cx - s, cy + s * 0.5);
    c2d.lineTo(cx, cy + s * 0.5);
    c2d.lineTo(cx, cy - s * 0.5);
    c2d.lineTo(cx + s, cy - s * 0.5);
    c2d.stroke();
    c2d.restore();
  } else {
    // Close Binary Pair cleanly separated diagonally with rotated non-colliding spikes
    const sep = lerp(2.5, plateR * 0.22, resolveT);
    const ang = -0.48; // Diagonal axis prevents spike collision
    const dx = Math.cos(ang) * sep;
    const dy = Math.sin(ang) * sep;
    const useSpikes: 0 | 4 = resolveT > 0.45 ? 4 : 0;
    drawOpticalStar(c2d, cx - dx, cy - dy, lerp(10, 13, resolveT), {
      spectralClass: locked ? 'LOCK' : profile.starClassA,
      spikes: useSpikes,
      rotationRad: 0.46,
      alpha: 0.62 + resolveT * 0.38,
      vibeMode: palette.mode,
    });
    drawOpticalStar(c2d, cx + dx, cy + dy, lerp(8, 10.2, resolveT), {
      spectralClass: profile.starClassB,
      spikes: useSpikes,
      rotationRad: 0.46,
      alpha: 0.54 + resolveT * 0.42,
      vibeMode: palette.mode,
    });
  }
}


import { endgame as endgameData } from '../../content';
import plaqueContourUrl from '../../../assets/endgame/plaque_human_contour.png';
import type { GameState } from '../../engine/StateStore';

type RGB = readonly [number, number, number];
type ArchetypeKey = 'vesica' | 'helix' | 'lineage' | 'gaze';
type GlyphKind = 'sol_bearing' | 'j1419_notch' | 'phase_dipole' | 'closed_shell';

export interface PlaqueArchetypeSlot {
  slotIdx: number;
  personaId: string;
  archetypeKey: ArchetypeKey;
  title: string;
  subtitle: string;
  whisper: string;
  status: 'included' | 'pruned' | 'withheld';
  humanWeight: number;
}

export interface PlaqueProofSlot {
  id: string;
  targetId: string;
  code: string;
  label: string;
  glyphKind: GlyphKind;
  unlocked: boolean;
  included: boolean;
  proofWeight: number;
}

export interface PlaqueRuntimeModel {
  humanity: number;
  anomalyProgress: number;
  primarySiblingH: number;
  secondarySiblingFound: boolean;
  elapsedRealYears: number;
  crudeSmileyForced: boolean;
  archetypes: PlaqueArchetypeSlot[];
  proofs: PlaqueProofSlot[];
}

export interface PlaqueOutcomeEvaluation {
  replyState: 'responded' | 'silent_archive' | 'warm_drift';
  strongEquilibrium: boolean;
  balanceRatio: number;
  humanCount: number;
  proofCount: number;
}

export interface DualDiskMetrics {
  cx: number;
  cy: number;
  dCy: number;
  diskR: number;
  leftCx: number;
  rightCx: number;
  humanX: number;
  humanY: number;
  humanH: number;
  solX: number;
  solY: number;
  stripY: number;
  stripW: number;
}

const RGB_GOLD: RGB = [235, 176, 98];
const RGB_BRIGHT: RGB = [255, 224, 166];
const RGB_CYAN: RGB = [128, 194, 219];
const RGB_MINT: RGB = [111, 214, 182];
const RGB_ASH: RGB = [150, 162, 178];

const ARCHETYPE_WEIGHTS = [0.3, 0.25, 0.25, 0.2] as const;
const PROOF_WEIGHTS = [0.22, 0.24, 0.26, 0.28] as const;

let cachedContourImg: HTMLImageElement | null = null;
let cachedContourListeners = new Set<() => void>();
const spriteCache = new WeakMap<HTMLImageElement, Partial<Record<'symbolic' | 'ash', HTMLCanvasElement>>>();

let blurredPalimpsestCanvas: HTMLCanvasElement | null = null;
let blurredPalimpsestKey = '';

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function rgba(rgb: RGB, alpha: number): string {
  const a = clamp01(alpha);
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a.toFixed(3)})`;
}

export function invalidateRuntimePalimpsestCache(): void {
  blurredPalimpsestKey = '';
}

export function ensureRuntimeContourImage(onReady?: () => void): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  if (onReady) {
    cachedContourListeners.add(onReady);
  }
  if (!cachedContourImg) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      invalidateRuntimePalimpsestCache();
      for (const cb of cachedContourListeners) cb();
    };
    img.src = plaqueContourUrl;
    cachedContourImg = img;
  }
  return cachedContourImg;
}

function getDistilledSprite(variant: 'symbolic' | 'ash'): HTMLCanvasElement | null {
  const img = ensureRuntimeContourImage();
  if (!img || !img.complete || img.naturalWidth === 0 || typeof document === 'undefined') {
    return null;
  }
  let map = spriteCache.get(img);
  if (!map) {
    map = {};
    spriteCache.set(img, map);
  }
  const hit = map[variant];
  if (hit) return hit;

  const maxSide = 440;
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const sw = Math.max(12, Math.round(img.naturalWidth * scale));
  const sh = Math.max(12, Math.round(img.naturalHeight * scale));

  const out = document.createElement('canvas');
  out.width = sw;
  out.height = sh;
  const octx = out.getContext('2d', { willReadFrequently: true });
  if (!octx) return null;

  octx.drawImage(img, 0, 0, sw, sh);
  const imageData = octx.getImageData(0, 0, sw, sh);
  const d = imageData.data;

  const [tr, tg, tb] = variant === 'ash' ? RGB_ASH : RGB_GOLD;
  const blackFloor = 16;
  const span = 255 - blackFloor;
  const featherX = Math.max(4, sw * 0.045);
  const featherY = Math.max(4, sh * 0.045);

  if (variant === 'symbolic') {
    const lum = new Float32Array(sw * sh);
    for (let i = 0; i < sw * sh; i++) {
      const idx = i * 4;
      const ch = Math.max(d[idx], d[idx + 1] * 0.96, d[idx + 2] * 0.72);
      lum[i] = clamp01((ch - blackFloor) / span);
    }

    for (let y = 0; y < sh; y++) {
      const wy =
        y < featherY ? y / featherY : y > sh - 1 - featherY ? (sh - 1 - y) / featherY : 1;
      for (let x = 0; x < sw; x++) {
        const wx =
          x < featherX ? x / featherX : x > sw - 1 - featherX ? (sw - 1 - x) / featherX : 1;
        const edgeMask = Math.min(wx, wy);
        const pIdx = y * sw + x;
        const idx = pIdx * 4;

        let edgeMag = 0;
        if (x > 0 && x < sw - 1 && y > 0 && y < sh - 1) {
          const nw = lum[(y - 1) * sw + (x - 1)];
          const nn = lum[(y - 1) * sw + x];
          const ne = lum[(y - 1) * sw + (x + 1)];
          const ww = lum[y * sw + (x - 1)];
          const ee = lum[y * sw + (x + 1)];
          const swP = lum[(y + 1) * sw + (x - 1)];
          const ss = lum[(y + 1) * sw + x];
          const se = lum[(y + 1) * sw + (x + 1)];
          const gx = -nw + ne - 2 * ww + 2 * ee - swP + se;
          const gy = -nw - 2 * nn - ne + swP + 2 * ss + se;
          edgeMag = Math.min(1, Math.hypot(gx, gy) * 0.55);
        }

        const distilled = Math.max(edgeMag * 1.12, lum[pIdx] * 0.22);
        const alpha = clamp01((distilled - 0.04) * 1.15) * edgeMask;

        d[idx] = Math.round(lerp(tr, 255, edgeMag * 0.35));
        d[idx + 1] = Math.round(lerp(tg, 242, edgeMag * 0.28));
        d[idx + 2] = Math.round(lerp(tb, 204, edgeMag * 0.18));
        d[idx + 3] = Math.round(alpha * 255);
      }
    }
  } else {
    for (let y = 0; y < sh; y++) {
      const wy =
        y < featherY ? y / featherY : y > sh - 1 - featherY ? (sh - 1 - y) / featherY : 1;
      for (let x = 0; x < sw; x++) {
        const wx =
          x < featherX ? x / featherX : x > sw - 1 - featherX ? (sw - 1 - x) / featherX : 1;
        const edgeMask = Math.min(wx, wy);
        const idx = (y * sw + x) * 4;
        const maxCh = Math.max(d[idx], d[idx + 1] * 0.96, d[idx + 2] * 0.72);
        const norm = clamp01((maxCh - blackFloor) / span);
        const alpha = norm <= 0.015 ? 0 : Math.pow(norm, 0.78) * edgeMask;
        d[idx] = Math.round(lerp(tr, 255, norm * 0.14));
        d[idx + 1] = Math.round(lerp(tg, 244, norm * 0.1));
        d[idx + 2] = Math.round(lerp(tb, 206, norm * 0.06));
        d[idx + 3] = Math.round(clamp01(alpha) * 255);
      }
    }
  }

  octx.putImageData(imageData, 0, 0);
  map[variant] = out;
  return out;
}

export function buildPlaqueModelFromState(
  state: GameState,
  selectedPersonaIds?: ReadonlySet<string>,
  selectedProofIds?: ReadonlySet<string>
): PlaqueRuntimeModel {
  const prunedSet = new Set(state.prunedPersonas ?? []);
  const decodedSet = new Set(state.decodedMinigameTargets ?? []);
  const cache = (state.dreamPersonaCache ?? ['phantom_spouse', 'phantom_younger_self', 'phantom_parent']).filter(
    (id) => id !== 'phantom_upload_witness'
  );
  const sigSignal = state.composedSignal;
  const fallbackPersonaIds = sigSignal?.transmitted ? new Set(sigSignal.personaMotifIds) : null;
  const fallbackProofIds = sigSignal?.transmitted ? new Set(sigSignal.proofArcIds) : null;

  const archetypes: PlaqueArchetypeSlot[] = endgameData.archetypes.map((spec, idx) => {
    const personaId = cache[idx] ?? spec.defaultPersonaId;
    const isPruned = prunedSet.has(personaId);
    const activeSet = selectedPersonaIds ?? fallbackPersonaIds;
    const included =
      !isPruned && (activeSet ? activeSet.has(personaId) || activeSet.has(spec.defaultPersonaId) : true);
    return {
      slotIdx: idx,
      personaId,
      archetypeKey: spec.archetypeKey as ArchetypeKey,
      title: spec.title,
      subtitle: spec.subtitle,
      whisper: spec.whisper,
      status: isPruned ? 'pruned' : included ? 'included' : 'withheld',
      humanWeight: ARCHETYPE_WEIGHTS[idx] ?? 0.25,
    };
  });

  const proofs: PlaqueProofSlot[] = endgameData.skyProofs.map((spec, idx) => {
    const unlockedByTarget = decodedSet.has(spec.targetId) || state.anomalyProgress >= 75;
    const activeProofSet = selectedProofIds ?? fallbackProofIds;
    const proofKey = `proof_${spec.targetId}`;
    const included =
      unlockedByTarget &&
      (activeProofSet
        ? activeProofSet.has(spec.id) || activeProofSet.has(proofKey) || activeProofSet.has(spec.targetId)
        : true);
    return {
      id: spec.id,
      targetId: spec.targetId,
      code: spec.code,
      label: spec.label,
      glyphKind: spec.glyphKind as GlyphKind,
      unlocked: unlockedByTarget,
      included,
      proofWeight: PROOF_WEIGHTS[idx] ?? 0.25,
    };
  });

  return {
    humanity: state.humanity,
    anomalyProgress: state.anomalyProgress,
    primarySiblingH: state.primarySiblingH,
    secondarySiblingFound: state.secondarySiblingFound,
    elapsedRealYears: state.elapsedRealYears,
    crudeSmileyForced: state.crudeSmileyForced,
    archetypes,
    proofs,
  };
}

export function evaluatePlaqueOutcome(model: PlaqueRuntimeModel): PlaqueOutcomeEvaluation {
  const intactArchs = model.archetypes.filter((a) => a.status === 'included');
  const includedProofs = model.proofs.filter((p) => p.included);

  const humanScore =
    (model.humanity / 90) * 0.52 +
    intactArchs.reduce((s, a) => s + a.humanWeight, 0) * 0.14;
  const proofScore =
    (model.anomalyProgress / 100) * 0.55 +
    includedProofs.reduce((s, p) => s + p.proofWeight, 0) * 0.45;
  const total = Math.max(0.01, humanScore + proofScore);
  const balanceRatio = clamp01(humanScore / total);

  const hasClosedOrPhase = model.proofs.some(
    (p) => p.included && (p.id === 'obs_closed_shell' || p.id === 'obs_phase_dipole')
  );
  const proofClosed =
    model.anomalyProgress >= 75 && (includedProofs.length >= 3 || (includedProofs.length >= 2 && hasClosedOrPhase));
  const humanPresent = model.humanity >= 45 && intactArchs.length >= 1;

  if (proofClosed && humanPresent) {
    return {
      replyState: 'responded',
      strongEquilibrium:
        model.anomalyProgress >= 82 && intactArchs.length >= 3 && model.humanity >= 60,
      balanceRatio,
      humanCount: intactArchs.length,
      proofCount: includedProofs.length,
    };
  }
  if (proofClosed && !humanPresent) {
    return {
      replyState: 'silent_archive',
      strongEquilibrium: false,
      balanceRatio,
      humanCount: intactArchs.length,
      proofCount: includedProofs.length,
    };
  }
  return {
    replyState: 'warm_drift',
    strongEquilibrium: false,
    balanceRatio,
    humanCount: intactArchs.length,
    proofCount: includedProofs.length,
  };
}

export function getDualDiskLayoutMetrics(
  x: number,
  y: number,
  w: number,
  h: number
): DualDiskMetrics {
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const dCy = y + h * 0.44;
  const diskR = Math.min(w * 0.215, h * 0.4);
  const gap = Math.max(14, Math.min(w * 0.04, diskR * 0.24));
  const leftCx = cx - diskR - gap * 0.5;
  const rightCx = cx + diskR + gap * 0.5;
  return {
    cx,
    cy,
    dCy,
    diskR,
    leftCx,
    rightCx,
    humanX: leftCx,
    humanY: dCy + diskR * 0.02,
    humanH: diskR * 0.78,
    solX: rightCx,
    solY: dCy,
    stripY: dCy + diskR + Math.max(16, diskR * 0.16),
    stripW: Math.min(w * 0.46, diskR * 2.15),
  };
}

function drawArchetypeEmblem(
  ctx: CanvasRenderingContext2D,
  slot: PlaqueArchetypeSlot,
  cx: number,
  cy: number,
  r: number,
  hNorm: number,
  alpha: number,
  hl: number
): void {
  if (alpha <= 0.01 || r < 6) return;
  ctx.save();

  ctx.fillStyle = `rgba(6, 8, 14, ${(0.84 * alpha).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  if (slot.status === 'pruned') {
    ctx.strokeStyle = rgba(RGB_ASH, 0.28 * alpha);
    ctx.setLineDash([2, 3]);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy);
    ctx.lineTo(cx + 4, cy);
    ctx.moveTo(cx, cy - 4);
    ctx.lineTo(cx, cy + 4);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const inc = slot.status === 'included';
  const strokeRgb = hl > 0.1 ? RGB_BRIGHT : inc ? RGB_GOLD : RGB_ASH;
  const strokeA = (hl > 0.1 ? 0.98 : inc ? 0.48 + hNorm * 0.46 : 0.28) * alpha;

  ctx.strokeStyle = rgba(strokeRgb, strokeA * 0.65);
  ctx.lineWidth = hl > 0.1 ? 1.5 : inc ? 1.05 : 0.7;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
  ctx.stroke();

  const s = r * 0.56;
  ctx.strokeStyle = rgba(strokeRgb, strokeA);
  ctx.fillStyle = rgba(hl > 0.1 ? RGB_BRIGHT : RGB_GOLD, strokeA * 0.85);
  ctx.lineWidth = hl > 0.1 ? 1.35 : 1.05;

  switch (slot.archetypeKey) {
    case 'vesica': {
      const d = s * 0.46;
      const cr = s * 0.72;
      ctx.beginPath();
      ctx.arc(cx - d, cy, cr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + d, cy, cr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1.6, s * 0.14), 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.34);
      ctx.lineTo(cx, cy + s * 0.34);
      ctx.stroke();
      break;
    }
    case 'helix': {
      const top = cy - s * 0.85;
      const hSpan = s * 1.7;
      for (const phase of [0, Math.PI]) {
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const py = top + t * hSpan;
          const px = cx + Math.sin(t * Math.PI * 2.1 + phase) * s * 0.52;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      for (let rung = 1; rung <= 3; rung++) {
        const t = rung / 4;
        const py = top + t * hSpan;
        const spanX = Math.sin(t * Math.PI * 2.1) * s * 0.46;
        ctx.beginPath();
        ctx.moveTo(cx - spanX, py);
        ctx.lineTo(cx + spanX, py);
        ctx.stroke();
      }
      break;
    }
    case 'lineage': {
      for (let k = 0; k < 3; k++) {
        const cr = s * (0.38 + k * 0.28);
        const oy = cy - s * 0.18 + k * s * 0.12;
        ctx.beginPath();
        ctx.arc(cx, oy, cr, Math.PI * 0.12, Math.PI * 0.88);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy - s * 0.24, Math.max(1.8, s * 0.15), 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'gaze':
    default: {
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.88, cy + s * 0.08);
      ctx.quadraticCurveTo(cx, cy - s * 0.42, cx + s * 0.88, cy + s * 0.08);
      ctx.quadraticCurveTo(cx, cy + s * 0.52, cx - s * 0.88, cy + s * 0.08);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + s * 0.06, s * 0.24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + s * 0.56, cy - s * 0.56, Math.max(1.6, s * 0.11), 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx + s * 0.18, cy - s * 0.18);
      ctx.lineTo(cx + s * 0.46, cy - s * 0.46);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

function drawStaticGrooveArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
  slotIdx: number,
  status: 'included' | 'pruned' | 'withheld',
  hNorm: number,
  alpha: number,
  hl: boolean
): void {
  if (alpha <= 0.01 || r < 10) return;
  ctx.save();
  if (status === 'pruned') {
    ctx.strokeStyle = rgba(RGB_ASH, 0.22 * alpha);
    ctx.setLineDash([2, 5]);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }
  const inc = status === 'included';
  const amp = (inc ? 1.8 + hNorm * 2.2 : 0.45) * (hl ? 1.4 : 1);
  ctx.strokeStyle = rgba(hl ? RGB_BRIGHT : inc ? RGB_GOLD : RGB_ASH, (hl ? 0.96 : inc ? 0.72 : 0.22) * alpha);
  ctx.lineWidth = hl ? 1.65 : inc ? 1.1 : 0.75;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const ang = lerp(a0, a1, t);
    const env = Math.sin(t * Math.PI);
    const harm =
      slotIdx === 1
        ? Math.pow(Math.abs(Math.sin(t * Math.PI * 5)), 6) * Math.sin(t * 72)
        : Math.sin(t * (22 + slotIdx * 8) + slotIdx * 1.1) * 0.74 + Math.cos(t * 48 + slotIdx) * 0.26;
    const rr = r + harm * env * amp;
    const px = cx + Math.cos(ang) * rr;
    const py = cy + Math.sin(ang) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders the Director-Locked Round 5 D3 Hybrid Dual-Disk Copperplate Diptych:
 * - Left Disk: D1 clean circular harmonic frame + Sobel human contour + 4 timeless symbolic archetypes
 * - Right Disk: D3 Sacred Geometry + Forward Apex growth wedge + orbital net ring & Horizon sphere
 */
export function renderLockedHybridPlaque(opts: {
  ctx: CanvasRenderingContext2D;
  x: number;
  y: number;
  w: number;
  h: number;
  model: PlaqueRuntimeModel;
  alpha?: number;
  highlightedSlotIdx?: number | null;
  highlightStrength?: number;
  scanProgress?: number;
  scanDirection?: 'encode' | 'decode';
}): void {
  const {
    ctx,
    x,
    y,
    w,
    h,
    model,
    alpha = 1,
    highlightedSlotIdx = null,
    highlightStrength = 0,
    scanProgress,
    scanDirection = 'encode',
  } = opts;
  if (alpha <= 0.01 || w < 24 || h < 24) return;

  const hNorm = clamp01((model.humanity - 18) / 72);
  const closed =
    model.anomalyProgress >= 75 &&
    model.proofs.some((p) => p.id === 'obs_closed_shell' && p.included);
  const showSol = model.proofs.some((p) => p.id === 'obs_sol_bearing' && p.included);
  const showNotch = model.proofs.some((p) => p.id === 'obs_j1419_notch' && p.included);
  const showDipole = model.proofs.some((p) => p.id === 'obs_phase_dipole' && p.included);

  const m = getDualDiskLayoutMetrics(x, y, w, h);
  const { dCy, diskR, leftCx, rightCx } = m;

  ctx.save();

  // Subtle etching hairline grid
  ctx.strokeStyle = rgba(RGB_CYAN, 0.032 * alpha);
  ctx.lineWidth = 1;
  const gStep = Math.max(24, w * 0.045);
  for (let gx = x + gStep * 0.5; gx < x + w; gx += gStep) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y + gStep * 0.5; gy < y + h; gy += gStep) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  // Bridge Hydrogen metrology icon + connector
  const bridgeMidY = dCy - diskR * 0.72;
  const hw = Math.max(12, Math.min(24, diskR * 0.16));
  const hr = Math.max(3.5, hw * 0.16);
  const hdx = hw * 0.28;
  ctx.strokeStyle = rgba(RGB_GOLD, 0.78 * alpha);
  ctx.fillStyle = rgba(RGB_GOLD, 0.84 * alpha);
  ctx.lineWidth = 1.05;
  for (const sign of [-1, 1]) {
    const sx = m.cx + sign * hdx;
    ctx.beginPath();
    ctx.arc(sx, bridgeMidY, hr, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx, bridgeMidY, 1.35, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(m.cx - hdx + hr, bridgeMidY);
  ctx.lineTo(m.cx + hdx - hr, bridgeMidY);
  ctx.moveTo(leftCx + diskR, dCy);
  ctx.lineTo(rightCx - diskR, dCy);
  ctx.stroke();

  // ---------------- LEFT DISK (D1 Clean Circular Human Origin) ----------------
  const leftBg = ctx.createRadialGradient(leftCx, dCy, diskR * 0.1, leftCx, dCy, diskR);
  leftBg.addColorStop(0, `rgba(38, 28, 18, ${(0.42 * alpha).toFixed(3)})`);
  leftBg.addColorStop(1, `rgba(6, 9, 14, ${(0.9 * alpha).toFixed(3)})`);
  ctx.fillStyle = leftBg;
  ctx.beginPath();
  ctx.arc(leftCx, dCy, diskR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rgba(RGB_GOLD, (0.58 + hNorm * 0.28) * alpha);
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.arc(leftCx, dCy, diskR, 0, Math.PI * 2);
  ctx.stroke();

  const coreRingR = diskR * 0.45;
  ctx.strokeStyle = rgba(RGB_GOLD, 0.34 * alpha);
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(leftCx, dCy, coreRingR, 0, Math.PI * 2);
  ctx.stroke();

  const intactCount = model.archetypes.filter((a) => a.status === 'included').length;
  const sprite = getDistilledSprite(model.humanity < 36 && intactCount === 0 ? 'ash' : 'symbolic');
  const figAlpha = (intactCount > 0 || model.humanity >= 45 ? 0.62 + hNorm * 0.36 : 0.34) * alpha;
  if (sprite) {
    const sc = Math.min((diskR * 0.76) / sprite.width, m.humanH / sprite.height);
    const dw = sprite.width * sc;
    const dh = sprite.height * sc;
    ctx.save();
    ctx.globalAlpha = clamp01(figAlpha);
    ctx.drawImage(sprite, leftCx - dw * 0.5, dCy - dh * 0.5, dw, dh);
    ctx.restore();
  } else {
    ctx.strokeStyle = rgba(RGB_GOLD, 0.38 * alpha);
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.ellipse(leftCx, dCy, diskR * 0.22, m.humanH * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  const cardOrbit = diskR * 0.69;
  const cardR = Math.max(9.5, diskR * 0.14);
  const cardAngles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.75, Math.PI * 0.25];
  model.archetypes.forEach((slot, idx) => {
    const hl = highlightedSlotIdx === idx ? highlightStrength : 0;
    const ang = cardAngles[idx];
    drawArchetypeEmblem(
      ctx,
      slot,
      leftCx + Math.cos(ang) * cardOrbit,
      dCy + Math.sin(ang) * cardOrbit,
      cardR,
      hNorm,
      alpha,
      hl
    );
    drawStaticGrooveArc(
      ctx,
      leftCx,
      dCy,
      diskR * 0.94,
      ang - 0.32,
      ang + 0.32,
      idx,
      slot.status,
      hNorm,
      alpha,
      hl > 0.1
    );
  });

  // ---------------- RIGHT DISK (D3 Sacred Geometry & Apex Wedge) ----------------
  const rightBg = ctx.createRadialGradient(rightCx, dCy, diskR * 0.1, rightCx, dCy, diskR);
  rightBg.addColorStop(0, `rgba(14, 24, 38, ${(0.44 * alpha).toFixed(3)})`);
  rightBg.addColorStop(1, `rgba(5, 8, 14, ${(0.92 * alpha).toFixed(3)})`);
  ctx.fillStyle = rightBg;
  ctx.beginPath();
  ctx.arc(rightCx, dCy, diskR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rgba(closed ? RGB_CYAN : RGB_ASH, (closed ? 0.78 : 0.28) * alpha);
  ctx.lineWidth = closed ? 1.45 : 1.0;
  if (!closed) ctx.setLineDash([4, 5]);
  ctx.beginPath();
  ctx.arc(rightCx, dCy, diskR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.save();
  ctx.beginPath();
  ctx.arc(rightCx, dCy, diskR * 0.95, 0, Math.PI * 2);
  ctx.clip();

  // D3 Localized Forward Apex fracture wedge sweeping across upper-right sky
  const ax = rightCx + diskR * 0.72;
  const ay = dCy - diskR * 0.54;
  for (let wIdx = 1; wIdx <= 3; wIdx++) {
    ctx.strokeStyle = rgba(RGB_CYAN, (0.34 - wIdx * 0.07) * alpha);
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(ax, ay, diskR * (0.45 + wIdx * 0.34), Math.PI * 0.45, Math.PI * 1.15);
    ctx.stroke();
  }
  ctx.restore();

  if (showSol) {
    const netR = diskR * 0.26;
    ctx.strokeStyle = rgba(RGB_MINT, 0.34 * alpha);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(rightCx, dCy, netR, 0, Math.PI * 2);
    ctx.stroke();

    const p1419X = rightCx - netR * 0.72;
    const p1419Y = dCy + netR * 0.68;
    const p1420X = rightCx - netR * 0.26;
    const p1420Y = dCy + netR * 0.96;
    ctx.strokeStyle = rgba(RGB_MINT, 0.72 * alpha);
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(p1419X, p1419Y);
    ctx.lineTo(p1420X, p1420Y);
    ctx.stroke();

    ctx.fillStyle = rgba(RGB_BRIGHT, 0.95 * alpha);
    ctx.beginPath();
    ctx.arc(rightCx - 2, dCy - 1, 2.5, 0, Math.PI * 2);
    ctx.arc(rightCx + 4, dCy + 2, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rgba(RGB_MINT, 0.92 * alpha);
    ctx.beginPath();
    ctx.arc(p1419X, p1419Y, 2.0, 0, Math.PI * 2);
    ctx.arc(p1420X, p1420Y, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  if (showNotch) {
    const nx = rightCx + diskR * 0.44;
    const ny = dCy - diskR * 0.16;
    ctx.strokeStyle = rgba(RGB_CYAN, 0.56 * alpha);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(nx, ny, diskR * 0.18, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    ctx.strokeStyle = rgba(RGB_GOLD, 0.8 * alpha);
    ctx.beginPath();
    ctx.moveTo(nx, ny - diskR * 0.24);
    ctx.lineTo(nx, ny + diskR * 0.24);
    ctx.stroke();
  }

  if (showDipole) {
    ctx.strokeStyle = rgba(RGB_GOLD, 0.38 * alpha);
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.arc(rightCx, dCy, diskR * 0.66, -Math.PI * 0.22, Math.PI * 0.22);
    ctx.stroke();
    ctx.strokeStyle = rgba(RGB_CYAN, 0.34 * alpha);
    ctx.beginPath();
    ctx.arc(rightCx, dCy, diskR * 0.66, Math.PI * 0.78, Math.PI * 1.22);
    ctx.stroke();
  }

  // Quiet 4-crescent anomaly strip S1 -> S3 -> S5 -> S6 beneath the bridge
  const slotW = m.stripW / 4;
  const crR = Math.max(6.5, Math.min(13.5, slotW * 0.23));
  const stages = [0.14, 0.45, 0.82, closed ? 1.0 : 0.72];
  const tags = ['S1', 'S3', 'S5', 'S6'];
  const prog01 = clamp01(model.anomalyProgress / 100);

  for (let i = 0; i < 4; i++) {
    const sx = m.cx - m.stripW * 0.5 + slotW * (i + 0.5);
    const sy = m.stripY;
    const lit = prog01 >= i * 0.22;
    ctx.strokeStyle = rgba(i === 3 && closed ? RGB_CYAN : RGB_GOLD, (lit ? 0.62 : 0.24) * alpha);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(sx, sy, crR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(1, crR - 0.5), 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = rgba(RGB_CYAN, (lit ? 0.72 : 0.25) * alpha);
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(sx + crR * 0.72, sy - crR * 0.58, crR * (0.38 + stages[i] * 1.55), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    if (i < 3) {
      const lx0 = sx + crR + 4;
      const lx1 = sx + slotW - crR - 4;
      if (lx1 > lx0 + 2) {
        ctx.strokeStyle = rgba(RGB_GOLD, 0.28 * alpha);
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(lx0, sy);
        ctx.lineTo(lx1, sy);
        ctx.stroke();
      }
    }

    ctx.font = '7.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = rgba(lit ? RGB_GOLD : RGB_ASH, 0.68 * alpha);
    ctx.textAlign = 'center';
    ctx.fillText(tags[i], sx, sy + crR + 10);
  }
  ctx.textAlign = 'left';

  if (typeof scanProgress === 'number') {
    const p = clamp01(scanProgress);
    const lineY =
      scanDirection === 'encode' ? lerp(y + 4, y + h - 4, p) : lerp(y + h - 4, y + 4, p);
    if (p > 0.01 && p < 0.99) {
      ctx.strokeStyle = rgba(RGB_BRIGHT, 0.85 * alpha);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + 8, lineY);
      ctx.lineTo(x + w - 8, lineY);
      ctx.stroke();
    }
  }

  ctx.restore();
}

export function renderBlurredPlaquePalimpsest(opts: {
  ctx: CanvasRenderingContext2D;
  x: number;
  y: number;
  w: number;
  h: number;
  model: PlaqueRuntimeModel;
  sharpAlpha: number;
  blurAlpha: number;
}): void {
  const { ctx, x, y, w, h, model, sharpAlpha, blurAlpha } = opts;
  if (w < 24 || h < 24) return;

  if (sharpAlpha > 0.01) {
    renderLockedHybridPlaque({ ctx, x, y, w, h, model, alpha: sharpAlpha });
  }
  if (blurAlpha <= 0.005 || typeof document === 'undefined') return;

  const cw = Math.max(64, Math.round(w));
  const ch = Math.max(48, Math.round(h));
  const archSig = model.archetypes.map((a) => `${a.personaId}:${a.status}`).join(',');
  const proofSig = model.proofs.map((p) => `${p.id}:${p.included ? 1 : 0}`).join(',');
  const key = `${cw}x${ch}|${model.humanity}|${model.anomalyProgress}|${archSig}|${proofSig}`;

  if (!blurredPalimpsestCanvas) {
    blurredPalimpsestCanvas = document.createElement('canvas');
  }
  if (blurredPalimpsestKey !== key || blurredPalimpsestCanvas.width !== cw || blurredPalimpsestCanvas.height !== ch) {
    const rawCanvas = document.createElement('canvas');
    rawCanvas.width = cw;
    rawCanvas.height = ch;
    const rawCtx = rawCanvas.getContext('2d');
    const bCtx = blurredPalimpsestCanvas.getContext('2d');
    if (rawCtx && bCtx) {
      renderLockedHybridPlaque({ ctx: rawCtx, x: 0, y: 0, w: cw, h: ch, model, alpha: 1 });
      blurredPalimpsestCanvas.width = cw;
      blurredPalimpsestCanvas.height = ch;
      bCtx.clearRect(0, 0, cw, ch);
      bCtx.save();
      if (typeof (bCtx as CanvasRenderingContext2D).filter === 'string') {
        bCtx.filter = 'blur(14px)';
        bCtx.drawImage(rawCanvas, 0, 0);
      } else {
        const ctxFallback = bCtx as CanvasRenderingContext2D;
        ctxFallback.globalAlpha = 0.28;
        ctxFallback.drawImage(rawCanvas, -4, -3);
        ctxFallback.drawImage(rawCanvas, 4, 3);
      }
      bCtx.restore();
      blurredPalimpsestKey = key;
    }
  }

  if (blurredPalimpsestCanvas) {
    ctx.save();
    ctx.globalAlpha = clamp01(blurAlpha);
    ctx.drawImage(blurredPalimpsestCanvas, x, y, w, h);
    ctx.restore();
  }
}

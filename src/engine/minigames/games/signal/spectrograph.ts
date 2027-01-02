import type { CosmicPalette } from '../../render/OpticalDrawUtils';
import { clamp } from '../../tactilePhysics';
import { bloom, circle, MONO, rule, lazySurface } from './optics';

export type ElementId = 'H' | 'He' | 'C' | 'O' | 'Fe' | 'Na';

export interface ElementSpec {
  id: ElementId;
  name: string;
  /** Authentic rest-frame visible emission/absorption wavelengths in nanometers (380–700 nm). */
  wavelengthsNm: readonly number[];
  color: string;
}

export interface TileRect {
  id: ElementId;
  x: number;
  y: number;
  w: number;
  h: number;
}

const LAMBDA_MIN = 360;
const LAMBDA_MAX = 760;
export const DOPPLER_Z_MIN = -0.10;
export const DOPPLER_Z_MAX = 0.15;
const C_KM_S = 299792;

export const ELEMENTS: readonly ElementSpec[] = [
  { id: 'H', name: 'HYDROGEN', wavelengthsNm: [410.2, 434.0, 486.1, 656.3], color: '#ff8a7a' },
  { id: 'He', name: 'HELIUM', wavelengthsNm: [447.1, 501.6, 587.6, 667.8], color: '#ffd97d' },
  { id: 'C', name: 'CARBON', wavelengthsNm: [426.7, 464.7, 569.6], color: '#9ee8ff' },
  { id: 'O', name: 'OXYGEN', wavelengthsNm: [495.9, 500.7, 630.0], color: '#8be9c0' },
  { id: 'Fe', name: 'IRON', wavelengthsNm: [438.4, 527.0, 614.8], color: '#ffb86c' },
  // Real Na I lines: 568.8 nm + Fraunhofer D2/D1 doublet (589.0 / 589.6 nm)
  { id: 'Na', name: 'SODIUM', wavelengthsNm: [568.8, 589.0, 589.6], color: '#ffe570' },
];

interface PrismView {
  detail?: import('../../types').OpticalDetail;
  palette: CosmicPalette;
  selected: Set<ElementId>;
  target: Set<ElementId>;
  available: ElementSpec[];
  hovered: ElementId | null;
  dragging: boolean;
  userZ: number;
  targetZ: number;
  matched: boolean;
  exact: boolean;
  absorption: boolean;
  detailed: boolean;
  tiles: TileRect[];
  slider: string;
  time: number;
}

export function prismLayout(w: number, h: number, slide: boolean) {
  const compact = h < 540;
  const barW = Math.round(Math.min(w * .80, 1100));
  const barX = Math.floor((w - barW) / 2);
  const barH = compact ? 34 : Math.round(clamp(h * .09, 48, 96));
  const topY = compact ? Math.round(h * .18) : Math.round(h * .225);
  const midY = topY + barH + (compact ? 27 : 49);
  const railY = midY + barH + (compact ? 12 : 23);
  const tileY = midY + barH + (slide ? compact ? 42 : 75 : compact ? 22 : 42);
  const tileH = compact ? 52 : Math.round(clamp(h * .135, 72, 126));
  const lockRadius = compact ? 24 : Math.round(clamp(h * .048, 20, 45));
  const lockCy = tileY + tileH + lockRadius + (compact ? 10 : 24);
  return { compact, barW, barX, barH, topY, midY, railY, tileY, tileH, lockCy, lockRadius, slide };
}

type Layout = ReturnType<typeof prismLayout>;

// Simulate the shoulder of photographic emulsion. Raise the exposure at violet
// wavelengths so a weak violet line remains legible next to a strong red one.
const colors = [
  [360, 116, 73, 198], [410, 154, 90, 255], [455, 76, 151, 255], [490, 55, 222, 243],
  [520, 99, 240, 178], [565, 232, 240, 109], [589, 255, 195, 79], [640, 255, 105, 74],
  [700, 238, 75, 96], [760, 153, 57, 91]
];
function channel(nm: number, ch: number) {
  let stop = 1;
  while (stop < colors.length - 1 && nm > colors[stop][0]) stop++;
  const a = colors[stop - 1], b = colors[stop];
  return Math.round(a[ch] + clamp((nm - a[0]) / (b[0] - a[0]), 0, 1) * (b[ch] - a[ch]));
}
const getExposure = lazySurface(1200, 96, (p, i, u, v) => {
  const nm = LAMBDA_MIN + u * (LAMBDA_MAX - LAMBDA_MIN);
  const grain = .04 * Math.sin(i * 5.61 + Math.sin(i * 1.53) * 161);
  const edge = Math.min(1, u * 14, (1 - u) * 12);
  const slit = Math.sin(v * Math.PI);
  const intensity = (.35 + .5 * slit + .09 * slit ** 20 + grain + .025 * Math.sin(u * 7461)) * (.15 + .85 * edge);
  for (let k = 0; k < 3; k++) p[i + k] = channel(nm, k + 1) * intensity;
  p[i + 3] = 255;
});

function nmX(nm: number, x: number, width: number) {
  return x + clamp((nm - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN), .008, .992) * width;
}

function bed(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, absorption: boolean) {
  c.fillStyle = '#030814ed';
  c.fillRect(x, y, w, h);
  const exposure = getExposure();
  if (!exposure) return;
  c.globalAlpha = absorption ? .85 : .22;
  c.drawImage(exposure, x, y, w, h);
  c.globalAlpha = 1;
}

function spectralLine(c: CanvasRenderingContext2D, x: number, y: number, h: number, nm: number, absorption: boolean, small: boolean) {
  if (absorption) {
    c.fillStyle = '#fff4cc66';
    c.fillRect(x - 2, y + 1, 4, h - 2);
    c.fillStyle = '#02030a';
    c.fillRect(x - 1.4, y, 2.8, h);
    return;
  }
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.fillStyle = `rgb(${channel(nm,1)},${channel(nm,2)},${channel(nm,3)})`;
  for (let i = 3; i >= 0; i--) {
    const d = (small ? .78 : 1.15) * 2 ** i;
    c.globalAlpha = i ? .44 / (i * i) : .93;
    c.fillRect(x - d, y + 1, 2 * d, h - 2);
  }
  c.fillStyle = '#fffae7';
  c.globalAlpha = .63;
  c.fillRect(x - .5, y + 3, 1, h - 6);
  c.restore();
}

function plate(c: CanvasRenderingContext2D, l: Layout, p: PrismView, top: boolean) {
  const { topY, midY, barW: w, barX: x, barH: h, compact } = l;
  const y = top ? topY : midY, z = top ? p.targetZ : p.userZ;
  const elements = top ? p.target : p.selected;
  bed(c, x, y, w, h, p.absorption);
  if (p.detail) {
    const lines: number[] = [];
    for (const el of ELEMENTS) if (elements.has(el.id)) {
      for (const rest of el.wavelengthsNm) lines.push(nmX(rest * (1 + z), 0, w));
    }
    p.detail(c, p.time, x, y, w, h, z, lines);
  }
  c.strokeStyle = '#afdcfd55';
  c.lineWidth = 1;
  c.strokeRect(x + .5, y + .5, w - 1, h - 1);
  // Opposing brackets frame the entrance and exit slits.
  for (const sign of [-1, 1]) {
    const ox = sign < 0 ? x - 5.5 : x + w + 5.5;
    c.strokeStyle = '#aac2d0ba';
    c.beginPath();
    c.moveTo(ox - sign * 11, y - 3.5);
    c.lineTo(ox, y - 3.5);
    c.lineTo(ox, y + h + 3.5);
    c.lineTo(ox - sign * 11, y + h + 3.5);
    c.stroke();
  }
  c.textAlign = 'center';
  c.font = `500 ${compact ? 9 : 11}px ${MONO}`;
  c.fillStyle = '#c9deebd9';
  for (let nm = 370; nm < 760; nm += 10) {
    const tx = Math.floor(nmX(nm, x, w)) + .5;
    const major = nm % 100 === 0;
    c.strokeStyle = major ? '#def5ff8a' : '#bad2eb52';
    const ty = top ? y : y + h;
    rule(c, tx, ty, tx, ty + (top ? 1 : -1) * (major ? 8 : nm % 50 ? 3 : 5));
    if (major && !top && !l.slide) c.fillText(`${nm} nm`, tx, ty + (compact ? 13 : 20));
  }
  for (const el of ELEMENTS) {
    const preview = !top && p.hovered === el.id && !elements.has(el.id);
    if (!elements.has(el.id) && !preview) continue;
    const matched = p.matched && p.target.has(el.id) && p.selected.has(el.id);
    for (const rest of el.wavelengthsNm) {
      const nm = rest * (1 + z);
      const sx = nmX(nm, x, w);
      if (preview) {
        c.setLineDash([3, 3]);
        c.strokeStyle = '#faffff9c';
        rule(c, sx, y + 2, sx, y + h - 2);
        c.setLineDash([]);
        continue;
      }
      spectralLine(c, sx, y, h, nm, p.absorption, false);
      if (top) {
        c.strokeStyle = matched ? p.palette.lockHex : '#ffe4ba';
        c.beginPath();
        c.moveTo(sx - 3, y + h + 6);
        c.lineTo(sx, y + h + 3);
        c.lineTo(sx + 3, y + h + 6);
        c.stroke();
      } else {
        // Only homologous lines may lock. A passing redshift coincidence between
        // different atoms must never certify the wrong element.
        if (matched || p.exact) {
          const ax = nmX(rest * (1 + p.targetZ), x, w);
          c.strokeStyle = matched ? `rgba(${p.palette.lockRgb},.86)` : '#ffd19e96';
          if (!matched) c.setLineDash([2, 4]);
          rule(c, ax, topY + h + 5, sx, y - 6);
          c.setLineDash([]);
        }
        circle(c, sx, y - 6, 3.2);
        if (matched) {
          c.fillStyle = p.palette.lockHex;
          c.fill();
        } else {
          c.strokeStyle = '#ffb485';
          c.lineWidth = 1.5;
          c.stroke();
          c.lineWidth = 1;
        }
      }
    }
  }
}

function elements(c: CanvasRenderingContext2D, l: Layout, p: PrismView) {
  const { tileY: y, tileH: h, barX, barW, compact } = l;
  const n = p.available.length, gap = compact ? 7 : 12;
  const w = Math.floor(Math.min(194, (barW - gap * (n - 1)) / n));
  const x0 = Math.round(barX + (barW - (w + gap) * n + gap) / 2);
  p.tiles.length = n;
  for (let i = 0; i < n; i++) {
    const el = p.available[i], x = x0 + i * (w + gap);
    const tile = p.tiles[i] ??= { x, y, w, h, id: el.id };
    tile.x = x; tile.y = y; tile.w = w; tile.h = h; tile.id = el.id;
    const selected = p.selected.has(el.id), hover = p.hovered === el.id;
    const color = selected ? p.exact ? p.palette.lockHex : el.color : hover ? '#ffffff' : '#cce0f2a0';
    if (selected || hover) bloom(c, x + w / 2, y + h * .23, w, h, p.palette.accentRgb, .15);
    c.fillStyle = selected ? '#152635f5' : hover ? '#192330ef' : '#060d19cb';
    c.fillRect(x, y, w, h);
    c.fillStyle = color;
    c.fillRect(x, y, w, selected ? 2 : 1);
    c.fillRect(x, y + h - 1, w, 1);
    const pad = compact ? 6 : 9, off = compact ? 21 : 35;
    c.textAlign = 'left';
    c.font = `600 ${compact ? 15 : 21}px Georgia, serif`;
    c.fillStyle = hover || selected ? el.color : '#f5f6f7';
    c.fillText(el.id, x + pad, y + off - (compact ? 5 : 10));
    c.font = `500 ${compact ? 9 : 11}px ${MONO}`;
    c.textAlign = 'right';
    c.fillStyle = '#d7e5f5';
    c.fillText(w < (compact ? 100 : 126) ? `${i + 1}` : `${i + 1} · ${el.name}`, x + w - pad, y + off - (compact ? 6 : 11));
    const bx = x + pad, by = y + off, bw = w - pad * 2, bh = h - off - pad;
    bed(c, bx, by, bw, bh, p.absorption);
    for (const rest of el.wavelengthsNm) {
      const nm = rest * (1 + p.userZ);
      spectralLine(c, nmX(nm, bx, bw), by, bh, nm, p.absorption, true);
    }
    if (selected) {
      c.strokeStyle = color;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + w * .5 - 4, y + h + 3);
      c.lineTo(x + w * .5, y + h + 7);
      c.lineTo(x + w * .5 + 4, y + h + 3);
      c.stroke();
      c.lineWidth = 1;
    }
  }
}

function vernier(c: CanvasRenderingContext2D, l: Layout, p: PrismView) {
  const { barX: x, barW: w, railY: y, compact } = l;
  const base = p.matched ? p.palette.lockHex : p.userZ < 0 ? '#99d6ff' : p.userZ > 0 ? '#ff9385' : p.palette.accentHex;
  const rail = (z: number) => x + (z - DOPPLER_Z_MIN) / (DOPPLER_Z_MAX - DOPPLER_Z_MIN) * w;
  const dx = rail(p.userZ);
  c.fillStyle = '#061124e6';
  c.fillRect(x, y - 3, w, 6);
  c.fillStyle = '#c8e3fc88';
  for (let i = 0; i <= 50; i++) {
    const dy = i % 10 === 0 ? 7 : i % 5 === 0 ? 5 : 2;
    c.fillRect(Math.round(x + w * i / 50), y - dy, 1, 2 * dy);
  }
  c.fillStyle = base;
  c.fillRect(rail(0), y - 1, dx - rail(0), 2);
  if (p.exact && !p.matched) {
    const dir = p.targetZ > p.userZ ? 1 : -1;
    c.strokeStyle = dir > 0 ? '#ffa988' : '#9ddbff';
    c.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      const tx = dx + dir * (18 + 7 * i + 2 * Math.sin(p.time * 4));
      c.beginPath();
      c.moveTo(tx, y - 5);
      c.lineTo(tx + 4 * dir, y);
      c.lineTo(tx, y + 5);
      c.stroke();
    }
  }
  const r = compact ? 8 : 11;
  bloom(c, dx, y, r * 4, r * 3, p.matched ? p.palette.lockRgb : p.palette.accentRgb, p.dragging || p.exact ? .45 : .24);
  circle(c, dx, y, r);
  c.fillStyle = '#08111d';
  c.fill();
  c.strokeStyle = base;
  c.lineWidth = 1.6;
  c.stroke();
  c.lineWidth = 1;
  for (let k = -1; k <= 1; k++) rule(c, dx + 3 * k, y - 4, dx + 3 * k, y + 4);
  c.textAlign = 'left';
  c.font = `600 ${compact ? 9 : 11}px ${MONO}`;
  c.fillStyle = '#d9e8f4';
  const labelY = y + (compact ? 20 : 29);
  c.fillText(p.slider, x, labelY);
  c.textAlign = 'right';
  c.fillStyle = base;
  const z = p.userZ;
  const sign = z >= 0 ? '+' : '';
  const speed = p.detailed && w >= 520 ? ` · ${sign}${Math.round(z * C_KM_S)} km/s` : '';
  c.fillText(`Δλ ${sign}${(z * 550).toFixed(1)} nm · z=${sign}${z.toFixed(3)}${speed}${p.matched ? ' ✓' : ''}`, x + w, labelY);
}

export function drawSpectrograph(c: CanvasRenderingContext2D, l: Layout, p: PrismView) {
  c.save();
  c.lineWidth = 1;
  plate(c, l, p, true);
  plate(c, l, p, false);
  const y = l.topY - (l.compact ? 9 : 15);
  c.font = `600 ${l.compact ? 10 : 12}px ${MONO}`;
  c.textAlign = 'left';
  c.fillStyle = '#d5e7f7';
  c.fillText(p.absorption ? 'OBSERVED   /   FRAUNHOFER ABSORPTION' : 'OBSERVED   /   EMISSION SPECTRUM', l.barX, y);
  c.textAlign = 'right';
  c.fillStyle = p.exact ? p.palette.lockHex : p.palette.accentHex;
  c.fillText(`YOUR PRISM MIX   ${p.selected.size} / ${p.target.size}${p.exact ? '  ✓' : ''}`, l.barX + l.barW, y);
  if (l.slide) vernier(c, l, p);
  elements(c, l, p);
  c.restore();
}

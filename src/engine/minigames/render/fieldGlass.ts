import type { CosmicPalette } from './OpticalDrawUtils';
import type { VibeMode } from '../types';

/**
 * Perimeter of the eyepiece. Keep the centre optically clear. Bake only a narrow
 * strip per side, at device resolution, when the lens size or coating changes.
 */
export class FieldGlass {
  private strip?: HTMLCanvasElement;
  private height = 0;
  private coating?: VibeMode;
  private density = 0;

  private bake(h: number, palette: CosmicPalette, dpr: number): void {
    this.height = h;
    this.coating = palette.mode;
    this.density = dpr;
    const plate = this.strip ??= document.createElement('canvas');
    const width = Math.min(108, h * 0.1);
    plate.width = Math.ceil(width * dpr);
    plate.height = Math.ceil(h * dpr);
    const c = plate.getContext('2d');
    if (!c || !c.createLinearGradient) return;
    c.scale(dpr, dpr);

    const r = h * 1.48;
    const rim = 13;
    const y = h / 2;
    const sweep = 0.245;
    const center = r + rim;
    const arc = (delta: number, start: number, end: number, alpha: number, line: number, ink: string) => {
      c.beginPath();
      c.arc(center, y, r + delta, Math.PI + start, Math.PI + end);
      c.lineWidth = line;
      c.globalAlpha = alpha;
      c.strokeStyle = ink;
      c.stroke();
    };
    const gradient = c.createLinearGradient(0, y - h * .38, 0, y + h * .38);
    gradient.addColorStop(0, '#9ccaff00');
    gradient.addColorStop(.22, '#9ccaff5a');
    gradient.addColorStop(.49, '#eafaff20');
    gradient.addColorStop(.74, palette.accentHex + '5a');
    gradient.addColorStop(1, '#9ccaff00');
    c.strokeStyle = gradient;
    for (const [shift, line, alpha] of [[2, 9, .09], [0, 1, .9], [-3, 1, .25]]) {
      c.beginPath();
      c.arc(center, y, r + shift, Math.PI - sweep, Math.PI + sweep);
      c.lineWidth = line;
      c.globalAlpha = alpha;
      c.stroke();
    }
    const ink = palette.accentHex;
    for (const side of [-1, 1]) {
      const t = side * 0.156;
      arc(-3, t - .019, t + .019, .3, 1, ink);
      arc(-3, t - .004, t + .004, .65, 1, ink);
    }
    c.strokeStyle = '#d5e8ff';
    c.lineWidth = 1;
    for (let i = -18; i <= 18; i++) {
      const a = i * .008;
      const len = i % 5 === 0 ? 8 : 3;
      c.globalAlpha = (i % 5 === 0 ? .43 : .23) * (1 - (i / 19) ** 2);
      c.beginPath();
      c.moveTo(center - Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5));
      c.lineTo(center - Math.cos(a) * (r - 5 - len), y + Math.sin(a) * (r - 5 - len));
      c.stroke();
    }
    c.fillStyle = ink;
    c.globalAlpha = .8;
    c.beginPath();
    c.moveTo(6, y - 3);
    c.lineTo(10, y);
    c.lineTo(6, y + 3);
    c.fill();
  }

  draw(c: CanvasRenderingContext2D, w: number, h: number, palette: CosmicPalette, dpr: number): void {
    if (h < 480 || w < 940) return;
    if (this.height !== h || palette.mode !== this.coating || dpr !== this.density) this.bake(h, palette, dpr);
    if (!this.strip || !c.drawImage) return;
    c.save();
    c.drawImage(this.strip, 0, 0, this.strip.width / dpr, h);
    c.translate(w, h);
    c.scale(-1, -1);
    c.drawImage(this.strip, 0, 0, this.strip.width / dpr, h);
    c.restore();
  }
}

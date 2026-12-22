import { clamp01 } from '../../shared/math';

const TAU = Math.PI * 2;
const sector = TAU / 6;
const sweep = (u: number) => u * u * (3 - 2 * u);

/** Front elevation of the aperture. The empty pupil looks through to the live sky. */
export class MechanicalIris {
  private opening = 0;
  private start = 0;
  private finish?: CanvasGradient;
  private coating?: CanvasGradient;

  dismiss(): void {
    this.start = this.opening;
  }

  draw(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, time: number, dismissing: boolean): void {
    const t = sweep(clamp01(time / (dismissing ? 1.45 : 3.2)));
    this.opening = this.start + ((dismissing ? 1 : .72) - this.start) * t;
    const u = this.opening;
    const exit = dismissing ? t : 0;
    if (exit >= 1) return;
    ctx.save();
    ctx.globalAlpha *= 1 - exit;
    ctx.translate(cx, cy);
    const scale = radius * (1 + exit * 1.12);
    ctx.scale(scale, scale);
    this.finish ??= this.bladeFinish(ctx);
    this.coating ??= this.glassCoating(ctx);
    const arc = (r: number, color: string, width: number, a = 0, b = TAU) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width / radius;
      ctx.beginPath();
      ctx.arc(0, 0, r, a, b);
      ctx.stroke();
    };

    // The rear glass is stationary. Only its coated rim catches the light.
    ctx.fillStyle = this.coating;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, TAU);
    ctx.fill();
    arc(.83, '#67b7cc5a', 1);
    arc(.86, '#efb66550', .85, 3.8, 5.3);
    const hole = .06 + .91 * u;
    const swivel = .87 - .6 * u;
    ctx.save();
    ctx.rotate(.58 * u - .22);
    for (let i = 0; i < 6; i++) {
      // Adjacent blades share a curved edge, including during a fast dialogue skip.
      const bend = .54 + .46 * hole;
      const a = swivel * .68;
      ctx.beginPath();
      ctx.moveTo(hole, 0);
      ctx.quadraticCurveTo(bend * Math.cos(a), bend * Math.sin(a), Math.cos(swivel), Math.sin(swivel));
      ctx.arc(0, 0, 1, swivel, swivel + sector);
      ctx.quadraticCurveTo(bend * Math.cos(a + sector), bend * Math.sin(a + sector),
        hole * .5, hole * Math.sin(sector));
      ctx.quadraticCurveTo(hole * .83, hole * .48, hole, 0);
      ctx.closePath();
      ctx.fillStyle = this.finish;
      ctx.fill();
      ctx.strokeStyle = '#0a121b';
      ctx.lineWidth = 2 / radius;
      ctx.stroke();
      ctx.strokeStyle = i % 3 === 0 ? '#efb971b8' : '#b0ddfc75';
      ctx.lineWidth = .85 / radius;
      ctx.stroke();
      ctx.save();
      ctx.clip();
      // Fine turning marks and the recessed drive pin follow the blade.
      for (let j = 0; j < 5; j++) arc(.89 + j * .009, '#bde3fc18', .65);
      const pin = swivel + .36;
      ctx.translate(.856 * Math.cos(pin), .856 * Math.sin(pin));
      ctx.fillStyle = '#09121d';
      ctx.beginPath();
      ctx.arc(0, 0, .018, 0, TAU);
      ctx.fill();
      arc(.018, '#b3d4eb85', .9, .18, 3.28);
      arc(.01, '#537084', 1);
      ctx.restore();
      ctx.rotate(sector);
    }
    ctx.restore();

    // Machined barrel, opposing scale and six fixed registration marks.
    arc(1.015, '#060c15', radius * .082);
    arc(.98, '#a2c6e4aa', 1);
    arc(1.048, '#d6e8fe64', .8);
    arc(1.128, '#8cb0cd53', .9);
    ctx.save();
    ctx.rotate(-u * .44);
    ctx.beginPath();
    for (let n = 0; n < 180; n++) {
      const r = n % 15 === 0 ? 1.116 : n % 5 === 0 ? 1.094 : 1.078;
      ctx.moveTo(1.06, 0);
      ctx.lineTo(r, 0);
      ctx.rotate(TAU / 180);
    }
    ctx.lineWidth = .95 / radius;
    ctx.strokeStyle = '#a4cce794';
    ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 6; i++) {
      arc(1.014, '#fbc378bd', 1.6, .04, .04 + .89 * u);
      arc(1.13, '#ffcb82', 2, -.018, .018);
      arc(1.15, '#81a8c194', .85, -.16, .16);
      ctx.rotate(sector);
    }
    ctx.restore();
  }

  private bladeFinish(ctx: CanvasRenderingContext2D): CanvasGradient {
    const g = ctx.createLinearGradient(-.12, .48, .92, .8);
    g.addColorStop(0, '#050911');
    g.addColorStop(.33, '#172535');
    g.addColorStop(.65, '#2b4051');
    g.addColorStop(.92, '#0f1b28');
    g.addColorStop(1, '#080d16');
    return g;
  }

  private glassCoating(ctx: CanvasRenderingContext2D): CanvasGradient {
    const g = ctx.createRadialGradient(0, 0, .08, 0, 0, 1);
    g.addColorStop(0, '#00000000');
    g.addColorStop(.55, '#15395521');
    g.addColorStop(.85, '#539eba45');
    g.addColorStop(1, '#000000a6');
    return g;
  }
}

import { RenderLoop } from '../../../engine/render/RenderLoop';
import type { Study, StudyFrame } from './studyTypes';

/** A disposable Director experiment. Never writes to the running instrument. */
export class InstrumentStudy {
  private host = document.createElement('div');
  private canvas = document.createElement('canvas');
  private loop = new RenderLoop();
  private observer = new ResizeObserver(() => this.resize());
  private frame: StudyFrame = {
    c: this.canvas.getContext('2d')!, x: 300, y: 200, t: 0, dt: 0, down: false, state: {},
  };
  private previous = 0;
  private pointer: number | null = null;
  private stars = document.createElement('canvas');
  private score = document.createElement('output');
  private lastPercent = -1;
  private scale = 1;

  constructor(parent: HTMLElement, readonly study: Study, code: string) {
    this.host.className = 'instrument-study';
    const name = document.createElement('strong');
    name.textContent = code + '  /  ' + study.name;
    const hint = document.createElement('div');
    hint.textContent = study.hint;
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = 'Reset';
    reset.onclick = () => {
      Object.assign(this.frame, { x: 300, y: 200, t: 0, down: false, state: {} });
      this.pointer = null;
    };
    this.host.append(this.canvas, name, this.score, hint, reset);
    parent.append(this.host);
    this.canvas.setAttribute('aria-label', study.hint);
    this.canvas.onpointerdown = e => {
      if (this.pointer !== null) return;
      this.pointer = e.pointerId;
      this.canvas.setPointerCapture(e.pointerId);
      this.move(e);
      this.frame.down = true;
      // Preserve short taps even between animation frames.
      this.paint(0);
    };
    this.canvas.onpointermove = e => {
      if (e.pointerId === this.pointer) this.move(e);
    };
    this.canvas.onlostpointercapture = this.canvas.onpointercancel = this.canvas.onpointerup = e => {
      if (this.pointer !== e.pointerId) return;
      this.pointer = null;
      this.frame.down = false;
      this.paint(0);
    };
    this.resize();
    this.observer.observe(this.host);
    this.loop.start(now => {
      this.paint(this.previous ? Math.min((now - this.previous) / 1000, 0.075) : 0);
      this.previous = now;
    });
  }

  private move(e: PointerEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / 1000, rect.height / 500);
    this.frame.x = Math.max(0, Math.min(1000, 500 + (e.clientX - rect.left - rect.width / 2) / scale));
    this.frame.y = Math.max(0, Math.min(500, 250 + (e.clientY - rect.top - rect.height / 2) / scale));
  }

  private resize(): void {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = this.canvas.width = this.stars.width = Math.max(1, Math.round(this.host.clientWidth * dpr));
    const h = this.canvas.height = this.stars.height = Math.max(1, Math.round(this.host.clientHeight * dpr));
    this.scale = Math.min(w / 1000, h / 500);
    const sky = this.stars.getContext('2d')!;
    const wash = sky.createRadialGradient(w*.45, h*.46, 0, w*.5, h*.5, w*.6);
    wash.addColorStop(0, '#112435');
    wash.addColorStop(.64, '#070f19');
    wash.addColorStop(1, '#02050a');
    sky.fillStyle = wash;
    sky.fillRect(0, 0, w, h);
    for (let i = 1; i < 1050; i++) {
      const px = (i * .618033989 % 1) * w, py = (i * .414213562 % 1) * h;
      sky.fillStyle = i % 8 ? '#b1daff55' : '#f8d39e77';
      const size = (.4 + (i % 7) * .17) * dpr;
      sky.fillRect(px, py, size, size);
    }
  }

  private paint(dt: number): void {
    const f = this.frame;
    f.t += dt;
    f.dt = dt;
    const { c } = f;
    c.drawImage(this.stars, 0, 0);
    c.save();
    c.translate(this.canvas.width / 2, this.canvas.height / 2);
    c.scale(this.scale, this.scale);
    c.translate(-500, -250);
    const percent = Math.floor(Math.min(1, Math.max(0, this.study.draw(f))) * 100);
    c.restore();
    if (percent !== this.lastPercent) {
      this.score.textContent = percent >= 100 ? '✓ LOCKED' : percent + '%';
      this.lastPercent = percent;
    }
  }

  dispose(): void {
    this.loop.stop();
    this.observer.disconnect();
    this.host.remove();
  }
}

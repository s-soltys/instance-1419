import * as THREE from 'three';
import {
  MINIGAME_LAYOUT_SHELLS,
  findMinigameViewEntry,
  type MinigameViewChoice,
} from './minigameViewCatalog';
import { createMinigame3DConceptRig } from './mg3dRegistry';
import type { Minigame3DConceptRig } from './mg3dTypes';
import { Minigame2DConceptCanvas } from './Minigame2DConceptCanvas';

export interface QuadCompareCallbacks {
  onSelectChoice: (choice: MinigameViewChoice) => void;
  onPickChoice: (choice: MinigameViewChoice) => void;
  onClose: () => void;
}

/**
 * Live 60 FPS 2x2 Quad Comparison Matrix for any of the 21 minigames inside ?minigamestudio=1.
 * Uses ONE shared WebGL2 renderer (with scissor rects) for Choices B & C side-by-side in top row,
 * a live Choice D 2D Scientific Lab canvas in bottom-left, and an interactive Choice A Layout card
 * in bottom-right — all synchronized to shared live tuning sliders!
 */
export class MinigameQuadCompare {
  private readonly backdrop: HTMLElement;
  private readonly glHost: HTMLElement;
  private readonly canvas2DHost: HTMLElement;
  private readonly layoutCardBody: HTMLElement;
  private readonly titleEl: HTMLElement;
  private readonly subEl: HTMLElement;
  private readonly slA: HTMLInputElement;
  private readonly slB: HTMLInputElement;
  private readonly outA: HTMLOutputElement;
  private readonly outB: HTMLOutputElement;
  private readonly labelB: HTMLElement;
  private readonly labelC: HTMLElement;
  private readonly labelD: HTMLElement;
  private readonly labelA: HTMLElement;

  private renderer: THREE.WebGLRenderer | null = null;
  private sceneB: THREE.Scene | null = null;
  private sceneC: THREE.Scene | null = null;
  private camB = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
  private camC = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
  private rigB: Minigame3DConceptRig | null = null;
  private rigC: Minigame3DConceptRig | null = null;
  private canvas2D: Minigame2DConceptCanvas | null = null;

  private minigameId = 'wave_shaper';
  private warmth01 = 0.85;
  private tune01 = 0.56;
  private tuneB01 = 0.48;
  private open = false;
  private disposed = false;
  private rafId = 0;
  private elapsed = 0;
  private lastMs = 0;
  private readonly onResizeBound: () => void;

  constructor(private readonly parent: HTMLElement, private readonly cb: QuadCompareCallbacks) {
    this.backdrop = document.createElement('aside');
    this.backdrop.className = 'mgs-quad-modal';
    this.backdrop.hidden = true;
    this.backdrop.innerHTML = `
      <div class="mgs-quad-sheet">
        <header class="mgs-quad-head">
          <div>
            <small data-q-sub>LIVE 4-UP VIEW MATRIX</small>
            <h2 data-q-title>Compare 3D &amp; 2D Directions Side-by-Side</h2>
          </div>
          <div class="mgs-quad-sliders">
            <label class="mgs-concept-slider">
              <span>Tune A</span>
              <input type="range" min="0" max="100" value="56" data-q-sl-a />
              <output data-q-out-a>56%</output>
            </label>
            <label class="mgs-concept-slider">
              <span>Tune B</span>
              <input type="range" min="0" max="100" value="48" data-q-sl-b />
              <output data-q-out-b>48%</output>
            </label>
            <button type="button" class="mgs-pick-btn" data-q-snap title="Download a high-resolution composite PNG of this 4-Up sheet">📸 Save 4-Up PNG</button>
            <button type="button" class="mgs-choice-btn" data-q-close>Close (Esc)</button>
          </div>
        </header>
        <div class="mgs-quad-grid">
          <div class="mgs-quad-top-gl" data-q-gl-host>
            <div class="mgs-quad-cell-overlay is-left" data-q-open="b">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">B</span> <strong data-q-lbl-b>3D Concept I</strong></div>
              <button type="button" class="mgs-pick-btn" data-q-pick="b">★ Pick B</button>
            </div>
            <div class="mgs-quad-cell-overlay is-right" data-q-open="c">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">C</span> <strong data-q-lbl-c>3D Concept II</strong></div>
              <button type="button" class="mgs-pick-btn" data-q-pick="c">★ Pick C</button>
            </div>
          </div>
          <div class="mgs-quad-bot-row">
            <div class="mgs-quad-bot-cell" data-q-open="d">
              <div class="mgs-quad-2d-host" data-q-2d-host></div>
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">D</span> <strong data-q-lbl-d>2D Scientific Lab</strong></div>
              <button type="button" class="mgs-pick-btn mgs-quad-pick-abs" data-q-pick="d">★ Pick D</button>
            </div>
            <div class="mgs-quad-bot-cell mgs-quad-layout-cell">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">A</span> <strong data-q-lbl-a>Live Playable Layout</strong></div>
              <div class="mgs-quad-layout-body" data-q-layout-body></div>
              <div class="mgs-quad-layout-actions">
                <button type="button" class="mgs-choice-btn" data-q-open="0">Open 0 · Original</button>
                <button type="button" class="mgs-choice-btn" data-q-open="a">Open A · Layout Shell</button>
                <button type="button" class="mgs-pick-btn" data-q-pick="a">★ Pick A</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    this.parent.appendChild(this.backdrop);

    this.glHost = this.backdrop.querySelector('[data-q-gl-host]')!;
    this.canvas2DHost = this.backdrop.querySelector('[data-q-2d-host]')!;
    this.layoutCardBody = this.backdrop.querySelector('[data-q-layout-body]')!;
    this.titleEl = this.backdrop.querySelector('[data-q-title]')!;
    this.subEl = this.backdrop.querySelector('[data-q-sub]')!;
    this.slA = this.backdrop.querySelector('[data-q-sl-a]')!;
    this.slB = this.backdrop.querySelector('[data-q-sl-b]')!;
    this.outA = this.backdrop.querySelector('[data-q-out-a]')!;
    this.outB = this.backdrop.querySelector('[data-q-out-b]')!;
    this.labelB = this.backdrop.querySelector('[data-q-lbl-b]')!;
    this.labelC = this.backdrop.querySelector('[data-q-lbl-c]')!;
    this.labelD = this.backdrop.querySelector('[data-q-lbl-d]')!;
    this.labelA = this.backdrop.querySelector('[data-q-lbl-a]')!;

    this.backdrop.querySelector<HTMLButtonElement>('[data-q-close]')!.onclick = () => this.close();
    this.backdrop.querySelector<HTMLButtonElement>('[data-q-snap]')!.onclick = () => this.exportQuadPng();
    this.slA.oninput = () => {
      this.tune01 = Number(this.slA.value) / 100;
      this.outA.textContent = `${Math.round(this.tune01 * 100)}%`;
      this.canvas2D?.setParams(this.tune01, this.tuneB01, this.warmth01);
    };
    this.slB.oninput = () => {
      this.tuneB01 = Number(this.slB.value) / 100;
      this.outB.textContent = `${Math.round(this.tuneB01 * 100)}%`;
      this.canvas2D?.setParams(this.tune01, this.tuneB01, this.warmth01);
    };
    this.backdrop.querySelectorAll<HTMLElement>('[data-q-pick]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const c = btn.dataset.qPick as MinigameViewChoice;
        this.close();
        this.cb.onPickChoice(c);
      };
    });
    this.backdrop.querySelectorAll<HTMLElement>('[data-q-open]').forEach((el) => {
      el.onclick = () => {
        const c = el.dataset.qOpen as MinigameViewChoice;
        this.close();
        this.cb.onSelectChoice(c);
      };
    });

    this.onResizeBound = () => this.resize();
    window.addEventListener('resize', this.onResizeBound);
  }

  isOpen(): boolean {
    return this.open;
  }

  show(minigameId: string, warmth01: number): void {
    if (this.disposed) return;
    this.minigameId = minigameId;
    this.warmth01 = warmth01;
    const entry = findMinigameViewEntry(minigameId);
    const shellSpec = MINIGAME_LAYOUT_SHELLS.find((s) => s.id === entry.choices[1].recommendedShell);

    this.subEl.textContent = `${entry.code} · LIVE 4-UP COMPARISON MATRIX (SHARED 60 FPS WEBGL2 + 2D LAB)`;
    this.titleEl.textContent = `${entry.title} — All Directions Side-by-Side`;
    this.labelB.textContent = entry.choices[2].name;
    this.labelC.textContent = entry.choices[3].name;
    this.labelD.textContent = entry.choices[4].name;
    this.labelA.textContent = entry.choices[1].name;
    this.layoutCardBody.innerHTML = `
      <p><strong>Recommended Live Playable Shell (${shellSpec?.badge ?? 'L1'} · ${shellSpec?.label ?? ''}):</strong> ${entry.choices[1].summary}</p>
      <p style="margin-top:8px;opacity:.85"><strong>Choice 0 (Original):</strong> ${entry.choices[0].summary}</p>
      <p style="margin-top:8px;color:#8be9c0;font-family:var(--font-mono);font-size:10.5px">CLICK ANY QUADRANT TO OPEN FULLSCREEN · DRAG SLIDERS TO TUNE ALL 3 VISUALIZATIONS AT ONCE</p>
    `;

    this.backdrop.hidden = false;
    this.open = true;
    this.ensureRenderers();
    this.loadRigs();
    this.resize();
    this.canvas2D?.setInstrument(minigameId);
    this.canvas2D?.setParams(this.tune01, this.tuneB01, this.warmth01);
    this.canvas2D?.setActive(true);
    this.lastMs = performance.now();
    this.loop(this.lastMs);
  }

  close(): void {
    if (!this.open) return;
    this.open = false;
    cancelAnimationFrame(this.rafId);
    this.canvas2D?.setActive(false);
    this.disposeRigs();
    this.backdrop.hidden = true;
    this.cb.onClose();
  }

  private ensureRenderers(): void {
    if (!this.renderer) {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;
      this.renderer.setScissorTest(true);
      this.glHost.prepend(this.renderer.domElement);
      this.sceneB = this.makeLitScene();
      this.sceneC = this.makeLitScene();
    }
    if (!this.canvas2D) {
      this.canvas2D = new Minigame2DConceptCanvas(this.canvas2DHost);
    }
  }

  private makeLitScene(): THREE.Scene {
    const s = new THREE.Scene();
    s.add(new THREE.AmbientLight(0x7088ac, 0.8));
    const key = new THREE.DirectionalLight(0xffe0b2, 1.8);
    key.position.set(5, 7, 6);
    const rim = new THREE.PointLight(0x74d8ff, 2.1, 26);
    rim.position.set(-5, 3, -5);
    s.add(key, rim);
    return s;
  }

  private loadRigs(): void {
    this.disposeRigs();
    this.rigB = createMinigame3DConceptRig(this.minigameId, 'b');
    this.rigC = createMinigame3DConceptRig(this.minigameId, 'c');
    this.sceneB?.add(this.rigB.root);
    this.sceneC?.add(this.rigC.root);
    this.camB.fov = this.rigB.fov;
    this.camC.fov = this.rigC.fov;
  }

  private disposeRigs(): void {
    if (this.rigB) {
      this.sceneB?.remove(this.rigB.root);
      this.rigB.dispose();
      this.rigB = null;
    }
    if (this.rigC) {
      this.sceneC?.remove(this.rigC.root);
      this.rigC.dispose();
      this.rigC = null;
    }
  }

  private resize(): void {
    if (!this.open || !this.renderer) return;
    const w = Math.max(2, this.glHost.clientWidth || 1040);
    const h = Math.max(2, this.glHost.clientHeight || 360);
    this.renderer.setSize(w, h, false);
    const halfAspect = Math.max(0.5, (w * 0.5) / h);
    this.camB.aspect = halfAspect;
    this.camB.updateProjectionMatrix();
    this.camC.aspect = halfAspect;
    this.camC.updateProjectionMatrix();
    this.canvas2D?.resize();
  }

  private loop = (nowMs: number): void => {
    if (!this.open || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.06, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    if (!this.renderer || !this.sceneB || !this.sceneC || !this.rigB || !this.rigC) return;
    const w = Math.max(2, this.glHost.clientWidth || 1040);
    const h = Math.max(2, this.glHost.clientHeight || 360);
    const half = Math.floor(w * 0.5);

    const orbit = Math.sin(this.elapsed * 0.42) * 0.24;
    const updateCam = (cam: THREE.PerspectiveCamera, rig: Minigame3DConceptRig, yawBias: number) => {
      const look = new THREE.Vector3(...rig.cameraLookAt);
      const off = new THREE.Vector3(...rig.cameraPos).sub(look);
      const sph = new THREE.Spherical().setFromVector3(off);
      sph.theta += orbit + yawBias;
      off.setFromSpherical(sph);
      cam.position.copy(look).add(off);
      cam.lookAt(look);
    };
    updateCam(this.camB, this.rigB, 0);
    updateCam(this.camC, this.rigC, 0.14);

    const shared = {
      t: this.elapsed,
      tune01: this.tune01,
      tuneB01: this.tuneB01,
      warmth01: this.warmth01,
      pointerX: 0,
      pointerY: 0,
      reducedMotion: false,
    };
    this.rigB.update(shared);
    this.rigC.update(shared);

    this.renderer.setClearColor(0x050912, 1);
    this.renderer.setViewport(0, 0, half, h);
    this.renderer.setScissor(0, 0, half, h);
    this.renderer.render(this.sceneB, this.camB);

    this.renderer.setViewport(half, 0, w - half, h);
    this.renderer.setScissor(half, 0, w - half, h);
    this.renderer.render(this.sceneC, this.camC);
  };

  private exportQuadPng(): void {
    if (!this.renderer || !this.canvas2DHost) return;
    const entry = findMinigameViewEntry(this.minigameId);
    const out = document.createElement('canvas');
    out.width = 1600;
    out.height = 960;
    const ctx = out.getContext('2d')!;
    ctx.fillStyle = '#050912';
    ctx.fillRect(0, 0, out.width, out.height);
    // Header strip
    ctx.fillStyle = '#0a121f';
    ctx.fillRect(0, 0, out.width, 62);
    ctx.font = '600 13px ui-monospace, monospace';
    ctx.fillStyle = '#efbd7c';
    ctx.fillText(`INSTANCE-1419 · ${entry.code} · ${entry.title.toUpperCase()} · 4-UP VISUAL DIRECTION SHEET`, 28, 37);
    // Top row: shared WebGL2 canvas (Choices B & C)
    ctx.drawImage(this.renderer.domElement, 0, 62, 1600, 480);
    // Bottom-left: 2D Scientific Lab canvas (Choice D)
    const c2d = this.canvas2DHost.querySelector('canvas');
    if (c2d) ctx.drawImage(c2d, 0, 542, 800, 418);
    // Bottom-right: Choice A + 0 editorial spec card
    ctx.fillStyle = '#09101c';
    ctx.fillRect(800, 542, 800, 418);
    ctx.strokeStyle = 'rgba(239,189,124,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 542); ctx.lineTo(1600, 542); ctx.moveTo(800, 62); ctx.lineTo(800, 960); ctx.stroke();
    ctx.fillStyle = '#efbd7c';
    ctx.font = '600 14px ui-monospace, monospace';
    ctx.fillText(`B · ${entry.choices[2].name}`, 24, 92);
    ctx.fillText(`C · ${entry.choices[3].name}`, 824, 92);
    ctx.fillText(`D · ${entry.choices[4].name}`, 24, 574);
    ctx.fillText(`A · ${entry.choices[1].name}`, 824, 574);
    ctx.fillStyle = '#c8d8e8';
    ctx.font = '400 15px system-ui, sans-serif';
    ctx.fillText(entry.choices[1].summary.slice(0, 74), 824, 622);
    ctx.fillText(entry.choices[1].summary.slice(74), 824, 646);
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `instance-1419-${entry.id}-4up-sheet.png`;
    a.click();
  }

  dispose(): void {
    this.disposed = true;
    this.close();
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas2D?.dispose();
    this.renderer?.dispose();
    this.backdrop.remove();
  }
}

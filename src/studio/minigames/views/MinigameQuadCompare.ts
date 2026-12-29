import * as THREE from 'three';
import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  findMinigameViewEntry,
  type MinigameOpticalGradeId,
  type MinigameViewChoice,
} from './minigameViewCatalog';
import { createMinigame3DConceptRig } from './mg3dRegistry';
import type { Minigame3DConceptRig } from './mg3dTypes';
import { Minigame2DConceptCanvas } from './Minigame2DConceptCanvas';
import { MG3D_POST_FRAGMENT, MG3D_POST_VERTEX } from './mg3dPostShader';

export interface QuadCompareCallbacks {
  onSelectChoice: (choice: MinigameViewChoice) => void;
  onPickChoice: (choice: MinigameViewChoice) => void;
  onSelectGrade?: (grade: MinigameOpticalGradeId) => void;
  onClose: () => void;
}

const LENS_QUARTETS: ReadonlyArray<{ label: string; modes: [number, number, number, number] }> = [
  { label: '1/6 · Scientific & Optics', modes: [0, 1, 2, 3] },
  { label: '2/6 · Psychedelic & Sacred', modes: [4, 5, 8, 9] },
  { label: '3/6 · Artisanal & Phosphor', modes: [6, 7, 10, 11] },
  { label: '4/6 · Iridescent & Gouache', modes: [12, 13, 14, 15] },
  { label: '5/6 · Sci-Fi & Dimensional', modes: [16, 17, 18, 19] },
  { label: '6/6 · Chiaroscuro & Escher', modes: [20, 21, 22, 23] },
];

/**
 * Dual-Mode Live 60 FPS 2x2 Quad Comparison Matrix inside ?minigamestudio=1:
 * - Mode 1 ("4 Directions"): B (3D I) + C (3D II) + D (2D Lab) + A (Live Layout) side-by-side!
 * - Mode 2 ("4 GPU Lenses"): Same 3D sculpture rendered live in 4 simultaneous WebGL2 post-processing lenses!
 */
export class MinigameQuadCompare {
  private readonly backdrop: HTMLElement;
  private readonly glHost: HTMLElement;
  private readonly botRowEl: HTMLElement;
  private readonly lensGridEl: HTMLElement;
  private readonly canvas2DHost: HTMLElement;
  private readonly layoutCardBody: HTMLElement;
  private readonly titleEl: HTMLElement;
  private readonly subEl: HTMLElement;
  private readonly modeBtn: HTMLButtonElement;
  private readonly slotBtn: HTMLButtonElement;
  private readonly quartetBtn: HTMLButtonElement;
  private readonly slA: HTMLInputElement;
  private readonly slB: HTMLInputElement;
  private readonly outA: HTMLOutputElement;
  private readonly outB: HTMLOutputElement;
  private readonly labelB: HTMLElement;
  private readonly labelC: HTMLElement;
  private readonly labelD: HTMLElement;
  private readonly labelA: HTMLElement;

  private renderer: THREE.WebGLRenderer | null = null;
  private rt: THREE.WebGLRenderTarget | null = null;
  private postScene: THREE.Scene | null = null;
  private postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private postMat: THREE.ShaderMaterial | null = null;
  private sceneB: THREE.Scene | null = null;
  private sceneC: THREE.Scene | null = null;
  private camB = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
  private camC = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
  private rigB: Minigame3DConceptRig | null = null;
  private rigC: Minigame3DConceptRig | null = null;
  private canvas2D: Minigame2DConceptCanvas | null = null;

  private minigameId = 'wave_shaper';
  private viewMode: 'directions' | 'lenses' = 'directions';
  private lensSlot: 'b' | 'c' = 'b';
  private quartetIdx = 0;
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
            <button type="button" class="mgs-choice-btn" data-q-mode aria-pressed="false">✦ 4 GPU Lenses</button>
            <button type="button" class="mgs-choice-btn" data-q-slot hidden>Model: B (3D I)</button>
            <button type="button" class="mgs-choice-btn" data-q-quartet hidden>⟳ Next Quartet</button>
            <label class="mgs-concept-slider"><span>Tune A</span><input type="range" min="0" max="100" value="56" data-q-sl-a /><output data-q-out-a>56%</output></label>
            <label class="mgs-concept-slider"><span>Tune B</span><input type="range" min="0" max="100" value="48" data-q-sl-b /><output data-q-out-b>48%</output></label>
            <button type="button" class="mgs-pick-btn" data-q-snap>📸 Save PNG</button>
            <button type="button" class="mgs-choice-btn" data-q-close>Close (Esc)</button>
          </div>
        </header>
        <div class="mgs-quad-grid" data-q-grid>
          <div class="mgs-quad-top-gl" data-q-gl-host>
            <div class="mgs-quad-cell-overlay is-left" data-q-dir-ov data-q-open="b">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">B</span> <strong data-q-lbl-b>3D Concept I</strong></div>
              <button type="button" class="mgs-pick-btn" data-q-pick="b">★ Pick B</button>
            </div>
            <div class="mgs-quad-cell-overlay is-right" data-q-dir-ov data-q-open="c">
              <div class="mgs-quad-pill"><span class="mgs-choice-badge">C</span> <strong data-q-lbl-c>3D Concept II</strong></div>
              <button type="button" class="mgs-pick-btn" data-q-pick="c">★ Pick C</button>
            </div>
            <div class="mgs-quad-lens-overlay" data-q-lens-ov hidden>
              ${[0, 1, 2, 3].map((i) => `<button type="button" class="mgs-quad-lens-cell" data-q-lens-slot="${i}"><span class="mgs-quad-pill" data-q-lens-lbl="${i}"></span></button>`).join('')}
            </div>
          </div>
          <div class="mgs-quad-bot-row" data-q-bot-row>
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
    this.botRowEl = this.backdrop.querySelector('[data-q-bot-row]')!;
    this.lensGridEl = this.backdrop.querySelector('[data-q-lens-ov]')!;
    this.canvas2DHost = this.backdrop.querySelector('[data-q-2d-host]')!;
    this.layoutCardBody = this.backdrop.querySelector('[data-q-layout-body]')!;
    this.titleEl = this.backdrop.querySelector('[data-q-title]')!;
    this.subEl = this.backdrop.querySelector('[data-q-sub]')!;
    this.modeBtn = this.backdrop.querySelector('[data-q-mode]')!;
    this.slotBtn = this.backdrop.querySelector('[data-q-slot]')!;
    this.quartetBtn = this.backdrop.querySelector('[data-q-quartet]')!;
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
    this.modeBtn.onclick = () => this.setMode(this.viewMode === 'directions' ? 'lenses' : 'directions');
    this.slotBtn.onclick = () => { this.lensSlot = this.lensSlot === 'b' ? 'c' : 'b'; this.syncModeUi(); };
    this.quartetBtn.onclick = () => {
      this.quartetIdx = (this.quartetIdx + 1) % LENS_QUARTETS.length;
      this.syncModeUi();
    };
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
      btn.onclick = (e) => { e.stopPropagation(); const c = btn.dataset.qPick as MinigameViewChoice; this.close(); this.cb.onPickChoice(c); };
    });
    this.backdrop.querySelectorAll<HTMLElement>('[data-q-open]').forEach((el) => {
      el.onclick = () => { const c = el.dataset.qOpen as MinigameViewChoice; this.close(); this.cb.onSelectChoice(c); };
    });
    this.backdrop.querySelectorAll<HTMLButtonElement>('[data-q-lens-slot]').forEach((btn) => {
      btn.onclick = () => {
        const modeIdx = LENS_QUARTETS[this.quartetIdx].modes[Number(btn.dataset.qLensSlot)];
        const grade = MINIGAME_OPTICAL_GRADES[modeIdx]?.id;
        const pickedSlot = this.lensSlot;
        this.close();
        if (grade) this.cb.onSelectGrade?.(grade);
        this.cb.onSelectChoice(pickedSlot);
      };
    });

    this.onResizeBound = () => this.resize();
    window.addEventListener('resize', this.onResizeBound);
  }

  isOpen(): boolean { return this.open; }

  setMode(mode: 'directions' | 'lenses', quartetIdx?: number): void {
    this.viewMode = mode;
    if (typeof quartetIdx === 'number') this.quartetIdx = ((quartetIdx % LENS_QUARTETS.length) + LENS_QUARTETS.length) % LENS_QUARTETS.length;
    this.syncModeUi();
    this.resize();
  }

  show(minigameId: string, warmth01: number, mode: 'directions' | 'lenses' = 'directions'): void {
    if (this.disposed) return;
    this.minigameId = minigameId;
    this.warmth01 = warmth01;
    this.viewMode = mode;
    const entry = findMinigameViewEntry(minigameId);
    const shellSpec = MINIGAME_LAYOUT_SHELLS.find((s) => s.id === entry.choices[1].recommendedShell);

    this.subEl.textContent = `${entry.code} · LIVE 4-UP MATRIX (SHARED 60 FPS WEBGL2 + 20 GPU LENSES)`;
    this.titleEl.textContent = `${entry.title} — All Directions & GPU Lenses`;
    this.labelB.textContent = entry.choices[2].name;
    this.labelC.textContent = entry.choices[3].name;
    this.labelD.textContent = entry.choices[4].name;
    this.labelA.textContent = entry.choices[1].name;
    this.layoutCardBody.innerHTML = `
      <p><strong>Recommended Live Playable Shell (${shellSpec?.badge ?? 'L1'} · ${shellSpec?.label ?? ''}):</strong> ${entry.choices[1].summary}</p>
      <p style="margin-top:8px;opacity:.85"><strong>Choice 0 (Original):</strong> ${entry.choices[0].summary}</p>
      <p style="margin-top:8px;color:#8be9c0;font-family:var(--font-mono);font-size:10.5px">SWITCH TO "✦ 4 GPU LENSES" ABOVE TO COMPARE 4 REAL-TIME SHADERS AT ONCE</p>
    `;

    this.backdrop.hidden = false;
    this.open = true;
    this.ensureRenderers();
    this.loadRigs();
    this.syncModeUi();
    this.resize();
    this.canvas2D?.setInstrument(minigameId);
    this.canvas2D?.setParams(this.tune01, this.tuneB01, this.warmth01);
    this.canvas2D?.setActive(this.viewMode === 'directions');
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

  private syncModeUi(): void {
    const lensMode = this.viewMode === 'lenses';
    const grid = this.backdrop.querySelector<HTMLElement>('[data-q-grid]')!;
    grid.classList.toggle('is-lenses', lensMode);
    this.botRowEl.hidden = lensMode;
    this.lensGridEl.hidden = !lensMode;
    this.backdrop.querySelectorAll<HTMLElement>('[data-q-dir-ov]').forEach((el) => { el.hidden = lensMode; });
    this.modeBtn.setAttribute('aria-pressed', String(lensMode));
    this.modeBtn.textContent = lensMode ? '⊞ 4 Directions' : '✦ 4 GPU Lenses';
    this.slotBtn.hidden = !lensMode;
    this.slotBtn.textContent = this.lensSlot === 'b' ? 'Model: B (3D I)' : 'Model: C (3D II)';
    this.quartetBtn.hidden = !lensMode;
    const q = LENS_QUARTETS[this.quartetIdx];
    this.quartetBtn.textContent = `⟳ ${q.label}`;
    q.modes.forEach((mIdx, slot) => {
      const el = this.backdrop.querySelector(`[data-q-lens-lbl="${slot}"]`);
      if (el) el.textContent = MINIGAME_OPTICAL_GRADES[mIdx]?.label ?? `Mode ${mIdx}`;
    });
    this.canvas2D?.setActive(this.open && !lensMode);
  }

  private ensureRenderers(): void {
    if (!this.renderer) {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;
      this.renderer.setScissorTest(true);
      this.glHost.prepend(this.renderer.domElement);
      this.sceneB = this.makeLitScene();
      this.sceneC = this.makeLitScene();
      this.rt = new THREE.WebGLRenderTarget(640, 360, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, type: THREE.UnsignedByteType });
      this.postScene = new THREE.Scene();
      this.postMat = new THREE.ShaderMaterial({
        vertexShader: MG3D_POST_VERTEX,
        fragmentShader: MG3D_POST_FRAGMENT,
        depthTest: false, depthWrite: false,
        uniforms: {
          uScene: { value: this.rt.texture },
          uResolution: { value: new THREE.Vector2(640, 360) },
          uTime: { value: 0 }, uWarmth: { value: 0.85 }, uLock: { value: 0 },
          uMode: { value: 0 }, uModeB: { value: 0 }, uBlend: { value: 0 },
        },
      });
      this.postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat));
    }
    if (!this.canvas2D) this.canvas2D = new Minigame2DConceptCanvas(this.canvas2DHost);
  }

  private makeLitScene(): THREE.Scene {
    const s = new THREE.Scene();
    s.add(new THREE.AmbientLight(0x7088ac, 0.8));
    const key = new THREE.DirectionalLight(0xffe0b2, 1.8); key.position.set(5, 7, 6);
    const rim = new THREE.PointLight(0x74d8ff, 2.1, 26); rim.position.set(-5, 3, -5);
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
    if (this.rigB) { this.sceneB?.remove(this.rigB.root); this.rigB.dispose(); this.rigB = null; }
    if (this.rigC) { this.sceneC?.remove(this.rigC.root); this.rigC.dispose(); this.rigC = null; }
  }

  private resize(): void {
    if (!this.open || !this.renderer) return;
    const w = Math.max(2, this.glHost.clientWidth || 1040);
    const h = Math.max(2, this.glHost.clientHeight || 380);
    this.renderer.setSize(w, h, false);
    const cellW = w * 0.5;
    const cellH = this.viewMode === 'lenses' ? h * 0.5 : h;
    const asp = Math.max(0.5, cellW / Math.max(1, cellH));
    this.camB.aspect = asp; this.camB.updateProjectionMatrix();
    this.camC.aspect = asp; this.camC.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rw = Math.max(2, Math.round(cellW * dpr));
    const rh = Math.max(2, Math.round(cellH * dpr));
    this.rt?.setSize(rw, rh);
    this.postMat?.uniforms.uResolution.value.set(rw, rh);
    this.canvas2D?.resize();
  }

  private loop = (nowMs: number): void => {
    if (!this.open || this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.06, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs; this.elapsed += dt;

    if (!this.renderer || !this.sceneB || !this.sceneC || !this.rigB || !this.rigC) return;
    const w = Math.max(2, this.glHost.clientWidth || 1040);
    const h = Math.max(2, this.glHost.clientHeight || 380);
    const halfW = Math.floor(w * 0.5);
    const orbit = Math.sin(this.elapsed * 0.42) * 0.24;
    const setCam = (cam: THREE.PerspectiveCamera, rig: Minigame3DConceptRig, bias: number) => {
      const look = new THREE.Vector3(...rig.cameraLookAt);
      const off = new THREE.Vector3(...rig.cameraPos).sub(look);
      const sph = new THREE.Spherical().setFromVector3(off);
      sph.theta += orbit + bias; off.setFromSpherical(sph);
      cam.position.copy(look).add(off); cam.lookAt(look);
    };
    const shared = { t: this.elapsed, tune01: this.tune01, tuneB01: this.tuneB01, warmth01: this.warmth01, pointerX: 0, pointerY: 0, reducedMotion: false };

    if (this.viewMode === 'lenses' && this.rt && this.postScene && this.postMat) {
      const activeCam = this.lensSlot === 'b' ? this.camB : this.camC;
      const activeRig = this.lensSlot === 'b' ? this.rigB : this.rigC;
      const activeScene = this.lensSlot === 'b' ? this.sceneB : this.sceneC;
      setCam(activeCam, activeRig, this.lensSlot === 'b' ? 0 : 0.14);
      const lk = activeRig.update(shared);
      this.renderer.setScissorTest(false);
      this.renderer.setRenderTarget(this.rt);
      this.renderer.setClearColor(0x04070f, 1);
      this.renderer.render(activeScene, activeCam);
      this.renderer.setRenderTarget(null);
      this.renderer.setScissorTest(true);
      const halfH = Math.floor(h * 0.5);
      const modes = LENS_QUARTETS[this.quartetIdx].modes;
      const rects: [number, number, number, number][] = [
        [0, halfH, halfW, h - halfH],
        [halfW, halfH, w - halfW, h - halfH],
        [0, 0, halfW, halfH],
        [halfW, 0, w - halfW, halfH],
      ];
      this.postMat.uniforms.uTime.value = this.elapsed;
      this.postMat.uniforms.uWarmth.value = Math.max(0, Math.min(1, (this.warmth01 - 0.18) / 0.72));
      this.postMat.uniforms.uLock.value = lk;
      rects.forEach(([x, y, rw, rh], idx) => {
        this.postMat!.uniforms.uMode.value = modes[idx];
        this.renderer!.setViewport(x, y, rw, rh);
        this.renderer!.setScissor(x, y, rw, rh);
        this.renderer!.render(this.postScene!, this.postCam);
      });
      return;
    }

    setCam(this.camB, this.rigB, 0); setCam(this.camC, this.rigC, 0.14);
    this.rigB.update(shared); this.rigC.update(shared);
    this.renderer.setClearColor(0x050912, 1);
    this.renderer.setViewport(0, 0, halfW, h); this.renderer.setScissor(0, 0, halfW, h);
    this.renderer.render(this.sceneB, this.camB);
    this.renderer.setViewport(halfW, 0, w - halfW, h); this.renderer.setScissor(halfW, 0, w - halfW, h);
    this.renderer.render(this.sceneC, this.camC);
  };

  private exportQuadPng(): void {
    if (!this.renderer) return;
    const entry = findMinigameViewEntry(this.minigameId);
    const out = document.createElement('canvas'); out.width = 1600; out.height = 960;
    const ctx = out.getContext('2d')!;
    ctx.fillStyle = '#050912'; ctx.fillRect(0, 0, 1600, 960);
    ctx.fillStyle = '#0a121f'; ctx.fillRect(0, 0, 1600, 62);
    ctx.font = '600 13px ui-monospace, monospace'; ctx.fillStyle = '#efbd7c';
    ctx.fillText(`INSTANCE-1419 · ${entry.code} · ${entry.title.toUpperCase()} · ${this.viewMode === 'lenses' ? '4-UP GPU LENS MATRIX' : '4-UP DIRECTION SHEET'}`, 28, 37);
    if (this.viewMode === 'lenses') {
      ctx.drawImage(this.renderer.domElement, 0, 62, 1600, 898);
    } else {
      ctx.drawImage(this.renderer.domElement, 0, 62, 1600, 480);
      const c2d = this.canvas2DHost.querySelector('canvas');
      if (c2d) ctx.drawImage(c2d, 0, 542, 800, 418);
      ctx.fillStyle = '#09101c'; ctx.fillRect(800, 542, 800, 418);
      ctx.fillStyle = '#efbd7c'; ctx.font = '600 14px ui-monospace, monospace';
      ctx.fillText(`A · ${entry.choices[1].name}`, 824, 582);
      ctx.fillStyle = '#c8d8e8'; ctx.font = '400 15px system-ui, sans-serif';
      ctx.fillText(entry.choices[1].summary.slice(0, 74), 824, 624);
      ctx.fillText(entry.choices[1].summary.slice(74), 824, 648);
    }
    const a = document.createElement('a'); a.href = out.toDataURL('image/png');
    a.download = `instance-1419-${entry.id}-4up-${this.viewMode}.png`; a.click();
  }

  dispose(): void {
    this.disposed = true; this.close();
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas2D?.dispose(); this.rt?.dispose(); this.postMat?.dispose();
    this.renderer?.dispose(); this.backdrop.remove();
  }
}

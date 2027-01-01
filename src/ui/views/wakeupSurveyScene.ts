import * as THREE from 'three';

const SHELL_RADIUS = 3.55;
const ADDITIVE: THREE.MaterialParameters = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };

function clamp01(v: number): number { return Math.max(0, Math.min(1, v)); }
function smootherstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / Math.max(0.0001, e1 - e0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function makeGlowSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    [1, 0.52, 0.22, 0.09, 0.03, 0].forEach((a, i) => grad.addColorStop(i / 5, `rgba(255,255,255,${a})`));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

function pickNearestSite(sites: readonly THREE.Vector3[], target: THREE.Vector3, exclude: ReadonlySet<number>): number {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < sites.length; i++) {
    if (exclude.has(i)) continue;
    const d = sites[i].distanceToSquared(target);
    if (d < bestDist) { bestDist = d; bestIdx = i; }
  }
  return bestIdx;
}

interface SurveyAnchors {
  sol: THREE.Vector3;
  probe1419: THREE.Vector3;
  probe1420: THREE.Vector3;
  otherCopy: THREE.Vector3;
  chordMid: THREE.Vector3;
  arcMid: THREE.Vector3;
  center: THREE.Vector3;
  otherReveal01: number;
  probe1420Reveal01: number;
  probe1419Depth: number;
  probe1420Depth: number;
  otherDepth: number;
}

function buildIcoSphereNet(): { sites: THREE.Vector3[]; edgePairs: Array<[number, number]>; neighbors: Map<number, Set<number>> } {
  const ico = new THREE.IcosahedronGeometry(SHELL_RADIUS, 0);
  const positions = ico.getAttribute('position');
  const sites: THREE.Vector3[] = [];
  const neighbors = new Map<number, Set<number>>();
  const edgePairs: Array<[number, number]> = [];
  const seenEdges = new Set<string>();
  const addSite = (pt: THREE.Vector3): number => {
    for (let i = 0; i < sites.length; i++) if (sites[i].distanceTo(pt) < 0.08) return i;
    const idx = sites.length;
    sites.push(pt.clone());
    neighbors.set(idx, new Set<number>());
    return idx;
  };
  const addEdge = (a: number, b: number) => {
    const key = `${Math.min(a, b)}:${Math.max(a, b)}`;
    if (seenEdges.has(key)) return;
    seenEdges.add(key);
    edgePairs.push([a, b]);
    neighbors.get(a)?.add(b);
    neighbors.get(b)?.add(a);
  };
  for (let i = 0; i < positions.count; i += 3) {
    const corners = [0, 1, 2].map((j) => new THREE.Vector3().fromBufferAttribute(positions, i + j).setLength(SHELL_RADIUS));
    const hubIdx = addSite(corners[0].clone().add(corners[1]).add(corners[2]).setLength(SHELL_RADIUS));
    for (const c of corners) addEdge(hubIdx, addSite(c));
  }
  ico.dispose();
  return { sites, edgePairs, neighbors };
}

/**
 * Production 3D Survey Baseline scene (Overseer Phase 3 · `anim_shell`).
 * Probes 1419, 1420, and the highlighted shell copy sit strictly on real vertices/hubs
 * of the icosahedral sphere net. The vertical outer circle is removed, and rotation,
 * shimmer, and reveal timing run at a calm, unhurried pace.
 */
export class WakeupSurveyScene {
  readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.2, 120);
  private readonly glowMap: THREE.CanvasTexture;
  private readonly root = new THREE.Group();
  private readonly constellationGroup = new THREE.Group();
  private readonly home = new THREE.Group();
  private readonly uTime = { value: 0 };
  private readonly uReveal = { value: 0 };
  private readonly tetherMat: THREE.LineDashedMaterial;
  private readonly baselineGeo: THREE.BufferGeometry;
  private readonly baselinePts: THREE.Vector3[];
  private readonly baselineCurve: THREE.QuadraticBezierCurve3;
  private readonly ping: THREE.Sprite;
  private readonly pingMat: THREE.SpriteMaterial;
  private readonly b1419: ReturnType<WakeupSurveyScene['makeBeacon']>;
  private readonly b1420: ReturnType<WakeupSurveyScene['makeBeacon']>;
  private readonly bOther: ReturnType<WakeupSurveyScene['makeBeacon']>;
  private readonly local1419: THREE.Vector3;
  private readonly local1420: THREE.Vector3;
  private readonly localOther: THREE.Vector3;
  private readonly arcMidLocal: THREE.Vector3;
  private readonly chordMidLocal: THREE.Vector3;
  private readonly proj = new THREE.Vector3();

  private readonly anchors: SurveyAnchors = {
    sol: new THREE.Vector3(),
    probe1419: new THREE.Vector3(),
    probe1420: new THREE.Vector3(),
    otherCopy: new THREE.Vector3(),
    chordMid: new THREE.Vector3(),
    arcMid: new THREE.Vector3(),
    center: new THREE.Vector3(),
    otherReveal01: 0,
    probe1420Reveal01: 0,
    probe1419Depth: 1,
    probe1420Depth: 1,
    otherDepth: 1,
  };

  private width = 1280;
  private height = 720;
  private active = false;
  private disposed = false;
  private dragging = false;
  private dragX = 0;
  private dragY = 0;
  private az = 0;
  private el = 0;
  private targetAz = 0;
  private targetEl = 0;
  private lastElapsed = 0;

  private readonly onDownBound = (e: PointerEvent) => {
    if (!this.active) return;
    this.dragging = true;
    this.dragX = e.clientX;
    this.dragY = e.clientY;
  };
  private readonly onMoveBound = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.targetAz += (e.clientX - this.dragX) * 0.0065;
    this.targetEl = THREE.MathUtils.clamp(this.targetEl + (e.clientY - this.dragY) * 0.0055, -0.8, 0.8);
    this.dragX = e.clientX;
    this.dragY = e.clientY;
  };
  private readonly onUpBound = () => { this.dragging = false; };

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.setClearColor(0x000000, 0);
    this.canvas = this.renderer.domElement;
    this.canvas.className = 'wakeup-survey-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.display = 'none';
    container.appendChild(this.canvas);

    this.glowMap = makeGlowSpriteTexture();
    this.root.add(this.constellationGroup, this.home);
    this.scene.add(this.root);

    const { sites, edgePairs, neighbors } = buildIcoSphereNet();

    // Seat all three highlighted probes strictly on actual sphere-net dots
    const used = new Set<number>();
    const idx1419 = pickNearestSite(sites, new THREE.Vector3(3.16, 1.56, 0.36), used);
    used.add(idx1419);
    const target1420 = new THREE.Vector3(3.46, -0.66, 0.42);
    let idx1420 = -1;
    let bestAdjDist = Infinity;
    for (const candidateIdx of neighbors.get(idx1419) ?? []) {
      const d = sites[candidateIdx].distanceToSquared(target1420);
      if (d < bestAdjDist) { bestAdjDist = d; idx1420 = candidateIdx; }
    }
    if (idx1420 < 0) idx1420 = pickNearestSite(sites, target1420, used);
    used.add(idx1420);
    const idxOther = pickNearestSite(sites, new THREE.Vector3(-3.08, 1.72, 0.28), used);

    this.local1419 = sites[idx1419].clone();
    this.local1420 = sites[idx1420].clone();
    this.localOther = sites[idxOther].clone();
    const hops = (v: THREE.Vector3) => (6 * this.local1419.angleTo(v)) / Math.PI;

    const vertices: number[] = [];
    const travel: number[] = [];
    for (const [aIdx, bIdx] of edgePairs) {
      const a = sites[aIdx];
      const b = sites[bIdx];
      const start = hops(a);
      const end = hops(b);
      for (let k = 0; k < 12; k++) {
        for (const f of [k / 12, (k + 1) / 12]) {
          vertices.push(...a.clone().lerp(b, f).setLength(SHELL_RADIUS).toArray());
          travel.push(start + (end - start) * f);
        }
      }
    }

    const makeNetMat = (isPoints: boolean) =>
      new THREE.ShaderMaterial({
        ...ADDITIVE,
        uniforms: { time: this.uTime, reveal: this.uReveal },
        vertexShader: `attribute float hop; varying vec2 arc; void main() {
          arc = vec2(hop, 0.5 + 0.5 * (normalMatrix * normalize(position)).z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = 195.0 / gl_Position.w;
        }`,
        fragmentShader: `varying vec2 arc; uniform float time; uniform float reveal; void main() {
          float vis = smoothstep(arc.x * 0.72 - 0.55, arc.x * 0.72 + 0.35, reveal * 5.2);
          if (vis < 0.005) discard;
          float d = mod(time * 0.42 - arc.x + 1.0, 4.0) - 1.0;
          float pulse = exp(-d * d * (d < 0.0 ? 180.0 : 18.0));
          vec3 hue = vec3(0.42, 0.80, 0.96);
          vec3 c = hue * (0.12 + 0.25 * arc.y * arc.y) + mix(hue, vec3(1.0, 0.94, 0.82), 0.58) * pulse * (0.35 + 0.72 * arc.y);
          ${
            isPoints
              ? 'float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4((c + mix(hue, vec3(1.0), 0.45)) * vis, (exp(-120.0 * r * r) + (0.34 + pulse * 0.78) * exp(-20.0 * r * r)) * vis);'
              : 'gl_FragColor = vec4(c * vis, vis);'
          }
        }`,
      });

    this.constellationGroup.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)).setAttribute('hop', new THREE.Float32BufferAttribute(travel, 1)),
        makeNetMat(false)
      ),
      new THREE.Points(
        new THREE.BufferGeometry().setFromPoints(sites).setAttribute('hop', new THREE.Float32BufferAttribute(sites.map(hops), 1)),
        makeNetMat(true)
      ),
      // Soft translucent Fresnel rim sphere only (vertical torus ring and planar rim dots removed)
      new THREE.Mesh(
        new THREE.SphereGeometry(SHELL_RADIUS + 0.03, 64, 48),
        new THREE.ShaderMaterial({
          ...ADDITIVE,
          vertexShader: `varying vec3 n, v; void main() { vec4 q = modelViewMatrix * vec4(position, 1.0); v = -q.xyz; n = normalMatrix * normal; gl_Position = projectionMatrix * q; }`,
          fragmentShader: `varying vec3 n, v; void main() {
            float rim = 1.0 - clamp(dot(normalize(n), normalize(v)), 0.0, 1.0);
            gl_FragColor = vec4(vec3(0.45, 0.78, 0.96), 0.014 + 0.14 * rim * rim + 0.42 * pow(rim, 7.0));
          }`,
        })
      )
    );

    const makeStar = (r: number, x: number, y: number, color: number, halo: number) => {
      const core = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshBasicMaterial({ color }));
      core.position.set(x, y, 0);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ ...ADDITIVE, map: this.glowMap, color: halo, opacity: 0.7 }));
      sp.scale.setScalar(r * 5.0);
      core.add(sp);
      this.home.add(core);
    };
    makeStar(0.048, -0.11, 0.01, 0xffefbb, 0xffae4a);
    makeStar(0.036, 0.11, -0.01, 0xffd896, 0xff8d42);
    [0.22, 0.3].forEach((r, idx) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0038, 6, 72), new THREE.MeshBasicMaterial({ ...ADDITIVE, color: 0xffd28c, opacity: idx === 0 ? 0.34 : 0.2 }));
      ring.rotation.set(1.12, idx * 0.25, 0.18);
      this.home.add(ring);
    });

    this.b1419 = this.makeBeacon(this.local1419, 0xfff0cc, 0xffc670);
    this.b1420 = this.makeBeacon(this.local1420, 0xc9fff0, 0x72e2bf);
    this.bOther = this.makeBeacon(this.localOther, 0xdcf0ff, 0x86c8e8, 0.17);

    this.tetherMat = new THREE.LineDashedMaterial({ ...ADDITIVE, color: 0xf4c47a, opacity: 0.56, dashSize: 0.14, gapSize: 0.1 });
    const tether = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), this.local1419.clone()]), this.tetherMat);
    tether.computeLineDistances();

    const arcCtrl = this.local1419.clone().add(this.local1420).multiplyScalar(0.5).setLength(SHELL_RADIUS + 0.24);
    this.baselineCurve = new THREE.QuadraticBezierCurve3(this.local1419, arcCtrl, this.local1420);
    this.baselinePts = this.baselineCurve.getPoints(48);
    this.baselineGeo = new THREE.BufferGeometry().setFromPoints(this.baselinePts);
    this.pingMat = new THREE.SpriteMaterial({ ...ADDITIVE, map: this.glowMap, color: 0xd8fff2, opacity: 0.95 });
    this.ping = new THREE.Sprite(this.pingMat);
    this.ping.scale.setScalar(0.36);
    this.constellationGroup.add(
      tether,
      new THREE.Line(this.baselineGeo, new THREE.LineBasicMaterial({ ...ADDITIVE, color: 0x7ee6c4, opacity: 0.92 })),
      this.ping
    );

    this.arcMidLocal = this.baselineCurve.getPoint(0.5);
    this.chordMidLocal = this.local1419.clone().multiplyScalar(0.5);
    window.addEventListener('pointerdown', this.onDownBound);
    window.addEventListener('pointermove', this.onMoveBound);
    window.addEventListener('pointerup', this.onUpBound);
  }

  private makeBeacon(pos: THREE.Vector3, color: number, ringColor: number, ringR = 0.22) {
    const group = new THREE.Group();
    group.position.copy(pos);
    const dotMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 });
    const haloMat = new THREE.SpriteMaterial({ ...ADDITIVE, map: this.glowMap, color: ringColor, opacity: 0.9 });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.setScalar(0.68);
    const ringMat = new THREE.MeshBasicMaterial({ ...ADDITIVE, color: ringColor, opacity: 0.85 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.01, 8, 64), ringMat);
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 14), dotMat), halo, ring);
    this.constellationGroup.add(group);
    return {
      ring,
      setOpacity(a: number) {
        dotMat.opacity = a;
        haloMat.opacity = a * 0.9;
        ringMat.opacity = a * 0.85;
      },
    };
  }

  resize(width: number, height: number, dpr: number): void {
    if (this.disposed) return;
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.renderer.setDrawingBufferSize(this.width, this.height, Math.min(dpr || 1, 2));
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
  }

  setVisible(visible: boolean): void {
    if (this.disposed) return;
    this.active = visible;
    this.canvas.style.display = visible ? 'block' : 'none';
    if (!visible) this.dragging = false;
  }

  render(elapsedSec: number, runAgeSec: number): void {
    if (this.disposed || !this.active) return;
    const dt = Math.min(0.05, Math.max(0.001, elapsedSec - this.lastElapsed));
    this.lastElapsed = elapsedSec;
    const damp = 1 - Math.exp(-6 * dt);
    this.az += (this.targetAz - this.az) * damp;
    this.el += (this.targetEl - this.el) * damp;

    const compact = this.width < 720 || this.height < 460;
    this.camera.position.set(0, 0, 16.5);
    this.camera.aspect = this.width / Math.max(1, this.height);
    this.camera.updateProjectionMatrix();
    this.camera.projectionMatrix.elements[8] = 1 - 2 * (compact ? 0.36 : 0.34);

    const wake1419 = smootherstep(0.0, 1.1, runAgeSec);
    const arcDraw01 = smootherstep(1.0, 2.4, runAgeSec);
    const wake1420 = smootherstep(1.9, 2.8, runAgeSec);
    const revealCopies01 = smootherstep(2.4, 7.2, runAgeSec);
    const otherWake = smootherstep(3.8, 5.8, runAgeSec);

    this.uTime.value = elapsedSec;
    this.uReveal.value = revealCopies01;
    this.b1419.setOpacity(wake1419);
    this.b1420.setOpacity(wake1420);
    this.bOther.setOpacity(otherWake);
    this.tetherMat.opacity = 0.56 * wake1419;
    this.baselineGeo.setDrawRange(0, Math.round(arcDraw01 * this.baselinePts.length));

    this.constellationGroup.rotation.set(
      0.12 + this.el * 0.4 + Math.cos(elapsedSec * 0.065) * 0.028,
      elapsedSec * 0.036 + this.az * 0.55,
      Math.sin(elapsedSec * 0.045) * 0.018
    );
    this.home.rotation.y = elapsedSec * 0.08;
    this.b1419.ring.rotation.set(elapsedSec * 0.22, elapsedSec * 0.16, 0);
    this.b1420.ring.rotation.set(-elapsedSec * 0.2, elapsedSec * 0.18, 0.2);
    this.bOther.ring.rotation.set(elapsedSec * 0.15, -elapsedSec * 0.2, 0.1);

    const u = (elapsedSec * 0.22) % 1;
    this.baselineCurve.getPoint(u, this.ping.position);
    this.pingMat.opacity = arcDraw01 > 0.92 ? 0.25 + 0.75 * Math.sin(u * Math.PI) : 0;

    this.root.updateMatrixWorld(true);
    this.anchors.center.set(0, 0, 0).applyMatrix4(this.root.matrixWorld);
    this.anchors.sol.set(0, 0, 0).applyMatrix4(this.root.matrixWorld);
    this.anchors.probe1419.copy(this.local1419).applyMatrix4(this.constellationGroup.matrixWorld);
    this.anchors.probe1420.copy(this.local1420).applyMatrix4(this.constellationGroup.matrixWorld);
    this.anchors.otherCopy.copy(this.localOther).applyMatrix4(this.constellationGroup.matrixWorld);
    this.anchors.chordMid.copy(this.chordMidLocal).applyMatrix4(this.constellationGroup.matrixWorld);
    this.anchors.arcMid.copy(this.arcMidLocal).applyMatrix4(this.constellationGroup.matrixWorld);
    this.anchors.otherReveal01 = otherWake;
    this.anchors.probe1420Reveal01 = wake1420;
    this.anchors.probe1419Depth = this.anchors.probe1419.z;
    this.anchors.probe1420Depth = this.anchors.probe1420.z;
    this.anchors.otherDepth = this.anchors.otherCopy.z;
    this.renderer.render(this.scene, this.camera);
  }

  private project(worldPos: THREE.Vector3): { x: number; y: number } {
    this.proj.copy(worldPos).project(this.camera);
    return { x: (this.proj.x + 1) * 0.5 * this.width, y: (1 - this.proj.y) * 0.5 * this.height };
  }

  private drawTag(
    ctx: CanvasRenderingContext2D,
    anchor: THREE.Vector3,
    label: string,
    color: string,
    dx: number,
    dy: number,
    align: CanvasTextAlign,
    opacity: number
  ): void {
    if (opacity <= 0.04) return;
    const pt = this.project(anchor);
    const tx = Math.min(this.width * 0.64 - (align === 'left' ? 124 : 10), Math.max(24, pt.x + dx));
    const ty = Math.min(this.height - 48, Math.max(36, pt.y + dy));
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = color.replace('1)', '0.45)');
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(tx + (align === 'right' ? 4 : -4), ty - 3);
    ctx.stroke();
    ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = align;
    ctx.fillStyle = 'rgba(2, 6, 12, 0.88)';
    ctx.fillText(label, tx + 1, ty + 1);
    ctx.fillStyle = color;
    ctx.fillText(label, tx, ty);
    ctx.restore();
  }

  drawAnnotations(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    const a = this.anchors;
    const centerX = this.project(a.center).x;
    const sideFor = (pt: THREE.Vector3) => (this.project(pt).x >= centerX ? { dx: 18, align: 'left' as const } : { dx: -18, align: 'right' as const });
    const depthFade = (z: number) => THREE.MathUtils.clamp(0.45 + (z + SHELL_RADIUS) / 5.2, 0.32, 1.0);
    const s1419 = sideFor(a.probe1419);
    const s1420 = sideFor(a.probe1420);
    const sOther = sideFor(a.otherCopy);
    this.drawTag(ctx, a.sol, 'SOL · α CENTAURI', 'rgba(255, 224, 162, 1)', 0, 28, 'center', 1);
    this.drawTag(ctx, a.chordMid, '10.0 LY', 'rgba(235, 198, 138, 1)', -14, -22, 'right', depthFade(a.probe1419Depth));
    this.drawTag(ctx, a.probe1419, 'PROBE 1419 (YOU)', 'rgba(255, 232, 180, 1)', s1419.dx, -16, s1419.align, depthFade(a.probe1419Depth));
    this.drawTag(ctx, a.arcMid, '14 LIGHT-MIN BASELINE', 'rgba(136, 238, 204, 1)', 18, 0, 'left', a.probe1420Reveal01 * depthFade(a.probe1420Depth));
    this.drawTag(ctx, a.probe1420, 'PROBE 1420 (NEIGHBOR)', 'rgba(156, 244, 214, 1)', s1420.dx, 18, s1420.align, a.probe1420Reveal01 * depthFade(a.probe1420Depth));
    this.drawTag(ctx, a.otherCopy, 'OTHER SHELL COPIES', 'rgba(174, 216, 244, 1)', sOther.dx, -18, sOther.align, a.otherReveal01 * depthFade(a.otherDepth));
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.active = false;
    window.removeEventListener('pointerdown', this.onDownBound);
    window.removeEventListener('pointermove', this.onMoveBound);
    window.removeEventListener('pointerup', this.onUpBound);
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m?.dispose());
      } else if (obj instanceof THREE.Sprite) {
        obj.material.dispose();
      }
    });
    this.glowMap.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }
}

export function tryCreateWakeupSurveyScene(container: HTMLElement): WakeupSurveyScene | null {
  if (typeof WebGLRenderingContext === 'undefined') return null;
  try { return new WakeupSurveyScene(container); } catch { return null; }
}

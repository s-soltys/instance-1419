import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  createCloudTempleAtmosphere,
  type DreamFogConfig,
  type DreamStageWorkshop,
} from './cloudTempleAtmosphere';
import {
  buildBedsideShrine,
  buildKitchenShrine,
  buildMirrorShrine,
  buildThresholdGate,
  type ShrineBuilderCtx,
} from './cloudTempleShrines';

export type DreamLandmarkId = 'spawn' | 'kitchen' | 'mirror' | 'bedside' | 'threshold';

export interface DreamLandmarkPoint {
  id: DreamLandmarkId;
  label: string;
  cue: string;
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
  accentHex: number;
}

export interface DreamEchoPoint {
  id: string;
  position: THREE.Vector3;
  radius: number;
}

/** Effect-agnostic contract satisfied by any 3D Dream World stage. */
export interface DreamStageRig {
  root: THREE.Group;
  landmarks: DreamLandmarkPoint[];
  echoes: DreamEchoPoint[];
  walkBounds: { maxRadius: number; armHalfWidth: number; plazaRadius: number };
  fogConfig: DreamFogConfig;
  getFloorElevation(x: number, z: number): number;
  setMirrorPruned(pruned: boolean): void;
  setWarmth(warmth01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

const { sin, cos, PI, abs, exp } = Math;
const TAU = 2 * PI;
const SIDES = [-1, 1] as const;

const NOISE = `
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`;

function group(parent: THREE.Group, x = 0, y = 0, z = 0, yaw = 0): THREE.Group {
  const g = new THREE.Group();
  parent.add(g);
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  return g;
}

function put(g: THREE.Group, m: THREE.Material, geo: THREE.BufferGeometry, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, m);
  g.add(mesh);
  mesh.position.set(x, y, z);
  return mesh;
}

function batch(g: THREE.Group): void {
  const byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>();
  g.updateWorldMatrix(true, true);
  const inverse = g.matrixWorld.clone().invert();
  g.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const geo: THREE.BufferGeometry = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    for (const key of Object.keys(geo.attributes)) {
      if (!['position', 'normal', 'uv'].includes(key)) geo.deleteAttribute(key);
    }
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
    if (!byMaterial.has(o.material)) byMaterial.set(o.material, []);
    byMaterial.get(o.material)!.push(geo);
    if (geo !== o.geometry) o.geometry.dispose();
  });
  g.clear();
  byMaterial.forEach((parts, m) => {
    const merged = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    if (!merged) throw new Error('Incompatible dream geometry');
    put(g, m, merged);
  });
}

function bevel(g: THREE.Group, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, r = 0.036): THREE.Mesh {
  return put(g, m, new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w * 0.42, h * 0.42, d * 0.42)), x, y, z);
}

function ring(g: THREE.Group, m: THREE.Material, r: number, t: number, x = 0, y = 0, z = 0, arc = TAU): THREE.Mesh {
  return put(g, m, new THREE.TorusGeometry(r, t, 6, r > 1 ? 72 : 28, arc), x, y, z);
}

function ball(g: THREE.Group, m: THREE.Material, r: number, x: number, y: number, z: number): THREE.Mesh {
  return put(g, m, new THREE.SphereGeometry(r, 16, 10), x, y, z);
}

function spin(g: THREE.Group, m: THREE.Material, x: number, y: number, z: number, profile: number[][], n = 24): THREE.Mesh {
  return put(g, m, new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), n), x, y, z);
}

function wire(g: THREE.Group, m: THREE.Material, r: number, ...pts: number[][]): THREE.Mesh {
  return put(g, m, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))), 18, r, 6));
}

function surface(kind: 'stone' | 'brass' | 'oak' | 'tile', tint: number, random: () => number): THREE.MeshStandardMaterial {
  const makeCtx = () => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    return c.getContext('2d')!;
  };
  const paint = makeCtx();
  const relief = makeCtx();
  const albedo = paint.createImageData(512, 512);
  const detail = relief.createImageData(512, 512);
  const metal = kind === 'brass';
  const isTile = kind === 'tile';
  const timber = kind === 'oak';
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const i = 4 * (y * 512 + x);
      const grain = random();
      const strata = y + 5 * sin(x * 0.02) + 2 * sin(x * 0.06 + y * 0.07);
      const cloud = sin(x * 0.041 + sin(y * 0.043)) * cos(strata * 0.031) + 0.4 * sin(x * 0.1 + y * 0.052);
      let tone = 205 + cloud * 16 + grain * 21;
      let cut = 0;
      if (timber) {
        const knot = Math.hypot((x % 256) - 83, 0.46 * ((y % 256) - 108));
        const fibre = x + sin(y * 0.024) + 7 * exp(-knot * 0.038) * sin(knot * 0.31);
        tone += 17 * sin(fibre * 0.41) + 12 * sin(fibre * 2.7) + 14 * sin(fibre * 1.12) - 92 * exp(-knot * 0.09);
        cut = x % 128 < 2 ? 95 : 0;
      } else if (isTile) {
        tone = 235 + cloud * 6 + grain * 6;
        cut = x % 128 < 3 || y % 128 < 3 ? 74 : 0;
      } else if (metal) {
        tone += 11 * sin(y * 13) + 8 * sin(y * 31 + x * 0.014);
        cut = cloud > 1 ? 56 : 0;
      } else {
        tone += 11 * sin(strata * 0.17) + 6 * sin(strata * 1.6) - 68 * THREE.MathUtils.smoothstep(y + 15 * cloud, 398, 512);
        cut = grain < 0.038 ? 78 : abs(sin(strata * 0.039 + cloud * 0.3)) < 0.037 ? 38 : 0;
      }
      albedo.data.set([tone - cut, tone - cut * 0.86, tone - cut * 0.78, 255], i);
      detail.data.set([tone * 0.65 - cut, (metal ? 94 : isTile ? 68 : 188) + cut + grain * 42 - cloud * 19, 0, 255], i);
    }
  }
  paint.putImageData(albedo, 0, 0);
  relief.putImageData(detail, 0, 0);
  const map = new THREE.CanvasTexture(paint.canvas);
  const bumpMap = new THREE.CanvasTexture(relief.canvas);
  for (const tex of [map, bumpMap]) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
  }
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    color: tint,
    map,
    bumpMap,
    roughnessMap: bumpMap,
    roughness: 1,
    bumpScale: metal ? 0.008 : isTile ? 0.022 : 0.064,
    metalness: metal ? 0.68 : 0.04,
    emissive: metal ? 0x462504 : 0,
    side: THREE.DoubleSide,
  });
}

/**
 * Builds the Floating Cloud-Step Temple hub stage (geometry, sky dome, shrines,
 * compass plaza, and memory echo orbs). Completely decoupled from post-processing effects.
 */
export function buildCloudTempleStage(): DreamStageRig {
  let seed = 1419;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  const root = new THREE.Group();
  const world = group(root);
  const ticks: ((t: number) => void)[] = [];
  const lamps: THREE.PointLight[] = [];
  const lampCentres: THREE.Vector3[] = [];
  const time = { value: 0 };
  const warmth = { value: 0.9 };
  const loss = { value: 0 };
  const landmarks: DreamLandmarkPoint[] = [];
  const echoes: DreamEchoPoint[] = [];

  const atmosphere = createCloudTempleAtmosphere();
  const fogConfig = atmosphere.fog;
  const haze = { value: new THREE.Color(fogConfig.color) };

  const stone = surface('stone', 0x423842, rand);
  const brass = surface('brass', 0xffbf67, rand);
  const oak = surface('oak', 0xc27a40, rand);
  const tile = surface('tile', 0xc9ebe1, rand);
  const basalt = stone.clone();
  basalt.color.set(0x302831);
  basalt.roughness = 0.52;
  const gold = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb35e).multiplyScalar(3) });
  const dark = new THREE.MeshBasicMaterial({ color: 0x090509 });
  const clear = new THREE.MeshPhongMaterial({ color: 0xb0f6ff, shininess: 90, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  const shade = new THREE.MeshStandardMaterial({ color: 0xffebcc, emissive: 0xffab46, side: THREE.DoubleSide, flatShading: true });

  function shader(fragment: string, vertex = '', mode: 'solid' | 'alpha' | 'add' = 'add', varyings = '') {
    return new THREE.ShaderMaterial({
      uniforms: { t: time, H: warmth, loss, haze },
      transparent: mode !== 'solid',
      depthWrite: mode === 'solid',
      side: THREE.DoubleSide,
      blending: mode === 'add' ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${varyings}
        void main(){v=uv;p=position; ${vertex}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${varyings}
        ${NOISE}
        void main(){${fragment}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    });
  }

  function repeat(form: THREE.Group, count: number, pose: (o: THREE.Object3D, i: number, t: number) => void): void {
    batch(form);
    const fields: THREE.InstancedMesh[] = [];
    const o = new THREE.Object3D();
    for (const part of form.children) {
      if (part instanceof THREE.Mesh) {
        const mesh = new THREE.InstancedMesh(part.geometry, part.material, count);
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        mesh.frustumCulled = false;
        root.add(mesh);
        fields.push(mesh);
      }
    }
    ticks.push((t) => {
      for (let i = 0; i < count; i++) {
        pose(o, i, t);
        if (o.matrixAutoUpdate) o.updateMatrix();
        for (const field of fields) field.setMatrixAt(i, o.matrix);
      }
      for (const field of fields) field.instanceMatrix.needsUpdate = true;
    });
  }

  const skyMat = shader(atmosphere.sky, 'ray=p+modelMatrix[3].xyz-cameraPosition;', 'solid', 'varying vec3 ray;');
  skyMat.side = THREE.BackSide;
  skyMat.fog = false;
  skyMat.depthWrite = false;
  const sky = put(root, skyMat, new THREE.SphereGeometry(88, 48, 24));
  sky.renderOrder = -10;

  const drape = shader(
    'float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.); gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));',
    'p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);',
    'alpha'
  );
  const halo = shader('gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);');
  const mirror = group(root, 0, 0.12, -24, 0);

  const ctx: ShrineBuilderCtx = {
    root, world, mirror, ticks, lamps, lampCentres, loss, rand,
    stone, basalt, brass, oak, tile, gold, dark, clear, shade, drape, halo,
    shader, group, put, batch, bevel, ring, ball, spin, wire,
  };

  const walkBounds = { maxRadius: 24.5, armHalfWidth: 2.15, plazaRadius: 8.5 };
  const getFloorElevation = (x: number, z: number) =>
    abs(x) <= 2.15 && z >= 13.5 ? Math.min(2, ((z - 13.5) * 2) / 11) : 0.12;

  landmarks.push(
    { id: 'spawn', label: 'Arrival', cue: 'Follow the inlay.', position: new THREE.Vector3(0, 0.12, 0), lookAt: new THREE.Vector3(0, 2.6, -24), accentHex: 0xffcf89 },
    { id: 'kitchen', label: 'Kitchen', cue: 'Two cups.', position: new THREE.Vector3(21.35, 0.12, 0), lookAt: new THREE.Vector3(24, 1.22, 0), accentHex: 0xffb762 },
    { id: 'mirror', label: 'Steamed Mirror', cue: 'A patch of clear glass.', position: new THREE.Vector3(0, 0.12, -18.9), lookAt: new THREE.Vector3(0, 1.85, -24), accentHex: 0x92efff },
    { id: 'bedside', label: 'Bedside', cue: 'The lamp is still on.', position: new THREE.Vector3(-20.2, 0.12, 0), lookAt: new THREE.Vector3(-24, 1.38, 0), accentHex: 0xffdd97 },
    { id: 'threshold', label: 'Wake Threshold', cue: 'The last step.', position: new THREE.Vector3(0, getFloorElevation(0, 15.2), 15.2), lookAt: new THREE.Vector3(0, 3.85, 24.5), accentHex: 0xfff8de }
  );

  buildKitchenShrine(ctx, group(world, 24, 0.12, 0, -PI / 2));
  buildMirrorShrine(ctx);
  buildBedsideShrine(ctx, group(world, -24, 0.12, 0, PI / 2));
  buildThresholdGate(ctx, group(world, 0, 0, 24.5, PI));

  // Central basalt plaza + brass vernier annulus + 4 compass inlay arms
  put(world, basalt, new THREE.CylinderGeometry(8.5, 8.65, 0.42, 96), 0, -0.09, 0);
  for (const r of [0.64, 0.83, 3.8, 4, 7.88, 8.33]) ring(world, r === 0.64 ? gold : brass, r, 0.027, 0, 0.12, 0).rotation.x = PI / 2;
  put(world, halo, new THREE.PlaneGeometry(3, 3), 0, 0.141, 0).rotation.x = -PI / 2;
  const vernier = shader(
    `float r=length(p.xz), a=bearingAngle(p.xz), outer=step(3.42,r), track=mix(3.19,3.65,outer);
     float phase=(a+t*mix(.019,-.013,outer))*mix(120.,144.,outer)/6.2831853;
     float major=1.-step(.5,abs(mod(floor(phase+.5)+3.,6.)-3.));
     float u=(r-track)*(1.-2.*outer), aa=max(.002,length(fwidth(p.xz))*.58);
     float stroke=max(abs(fract(phase+.5)-.5)*.16,.5*abs(u-.054-.036*major)-.036-.034*major);
     float ink=1.-smoothstep(.003,.01+aa,min(min(abs(u),abs(u+.043)*1.6),stroke));
     gl_FragColor=vec4(mix(vec3(1.,.51,.14),vec3(.19,.81,1.),outer)*(.73+.94*pow(abs(cos(a*2.-t*.19)),12.)),ink*min(.86,.012/aa));`
  );
  vernier.side = THREE.FrontSide;
  put(world, vernier, new THREE.RingGeometry(3.07, 3.77, 128), 0, 0.123, 0).rotation.x = -PI / 2;
  for (let i = 0; i < 16; i++) {
    const g = group(world, 0, 0.124, 0, (i * PI) / 8);
    const len = i % 4 ? (i % 2 ? 2.54 : 3.74) : 6.9;
    put(g, brass, new THREE.ConeGeometry(0.29, len, 4), 0, 0, len / 2 + 0.88).scale.set(1, 1, 0.038);
    g.children[0].rotation.x = PI / 2;
  }

  // Stepping stone walkways across the 4 bearings
  for (const a of [0, PI / 2, PI, -PI / 2]) {
    const path = group(world, 0, 0, 0, a);
    const end = a === 0 ? 13.5 : 26;
    const count = Math.ceil((end - 8) / 0.94);
    const depth = (end - 8) / count;
    for (let i = 0; i < count; i++) {
      const z = 8 + (i + 0.5) * depth;
      const course = group(path, 0, 0, z);
      bevel(course, stone, 4.65, 0.38, depth - 0.017, 0, -0.076, 0);
      for (const s of SIDES) {
        const edge = s * (4.65 / 2 - 0.23);
        bevel(course, brass, 0.036, 0.023, depth, edge, 0.12, 0);
        if (i % 4 === 0) ball(course, gold, 0.075, edge, 0.139, 0).scale.y = 0.29;
        if (rand() < 0.38) bevel(course, basalt, 0.46 + rand(), 0.43, 0.88, s * (4.65 / 2 + 0.7 + rand()), -0.24, 0).rotation.z = rand() - 0.5;
      }
    }
  }

  // 4 floating Memory Echo orbs around the central plaza
  for (let i = 0; i < 4; i++) {
    const position = new THREE.Vector3(4.5, 1.8, -9).applyAxisAngle(new THREE.Vector3(0, 1, 0), (i * PI) / 2);
    echoes.push({ id: `echo-${i}`, position, radius: 4.85 });
    const orb = group(root);
    orb.position.copy(position);
    ball(orb, clear, 0.18, 0, 0, 0);
    ball(orb, gold, 0.05, 0, 0, 0);
    for (const s of SIDES) ring(orb, brass, 0.28 + s * 0.038, 0.009).rotation.x = s * 0.69;
    batch(orb);
    ticks.push((t) => {
      orb.rotation.y = t * 0.66 + i;
      orb.position.y = position.y + 0.09 * sin(t + i);
    });
  }

  const workshop: DreamStageWorkshop = { root, rand, shader, stone, brass, gold, basalt, put, bevel, ring, spin, repeat };
  const tintExtra = atmosphere.build(workshop);

  const moving: THREE.Object3D[] = [];
  world.traverse((o) => {
    if (o instanceof THREE.Points || o instanceof THREE.Light) moving.push(o);
  });
  for (const o of moving) root.attach(o);
  batch(world);

  let pruned = false;
  let lastTime = 0;

  function setWarmth(warmth01: number): void {
    const h = (warmth.value = THREE.MathUtils.clamp(warmth01, 0, 1));
    tintExtra(h);
    haze.value.copy(atmosphere.haze);
    fogConfig.color = haze.value.getHex();
    fogConfig.density = 0.015 * (1.45 - 0.5 * h);
    if (root.parent instanceof THREE.Scene && root.parent.fog instanceof THREE.FogExp2) {
      root.parent.fog.color.copy(haze.value);
      root.parent.fog.density = fogConfig.density;
    }
    shade.emissive.setHex(0x80bcea).lerp(new THREE.Color(0xff9d36), h);
    shade.emissiveIntensity = 0.33 + 1.5 * h;
    for (const light of lamps) {
      light.color.copy(shade.emissive);
      light.intensity = 4 + h * 13;
    }
  }

  function update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void {
    const dt = Math.max(0, t - lastTime);
    lastTime = t;
    loss.value = reducedMotion ? Number(pruned) : THREE.MathUtils.clamp(loss.value + (pruned ? 1 : -1) * dt * 0.76, 0, 1);
    sky.position.copy(cameraPos);
    if (!reducedMotion) time.value += dt;
    for (const tick of ticks) tick(time.value);
  }

  function dispose(): void {
    const materials = new Set<THREE.Material>([stone, basalt, brass, oak, tile, gold, dark, clear, shade, drape, halo]);
    root.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose();
        materials.add(o.material);
      }
      if (o instanceof THREE.InstancedMesh) o.dispose();
    });
    const textures = new Set<THREE.Texture>();
    for (const m of materials) {
      if (m instanceof THREE.MeshStandardMaterial) {
        if (m.map) textures.add(m.map);
        if (m.bumpMap) textures.add(m.bumpMap);
        if (m.roughnessMap) textures.add(m.roughnessMap);
      }
      m.dispose();
    }
    textures.forEach((tex) => tex.dispose());
    lamps.forEach((light) => light.dispose());
    root.clear();
    ticks.length = 0;
  }

  setWarmth(0.9);
  update(0, new THREE.Vector3(), false);
  return {
    root,
    landmarks,
    echoes,
    walkBounds,
    fogConfig,
    getFloorElevation,
    setMirrorPruned(value) {
      pruned = value;
    },
    setWarmth,
    update,
    dispose,
  };
}

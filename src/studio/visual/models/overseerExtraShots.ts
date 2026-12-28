import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { DiagramOptics, OverseerDiagramsRig } from './cosmicModels';

type Frame = Parameters<OverseerDiagramsRig['update']>[0];
const { cos, sin, PI } = Math, tau = PI * 2, ease = THREE.MathUtils.smoothstep;
const cyan = new THREE.Color(0x86d2f2);

const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };
function randomSequence() {
  let seed = 1419;
  return () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
}
function attach<T extends THREE.Object3D>(parent: THREE.Object3D, child: T, x = 0, y = 0, z = 0) {
  parent.add(child); child.position.set(x, y, z);
  return child;
}
function lights() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  [1, .52, .23, .115, .055, .025, .009, 0].forEach((a, i) => glow.addColorStop(i / 7, `rgba(255,255,255,${a})`));
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(canvas), quad = new THREE.PlaneGeometry(1, 1);
  return (parent: THREE.Object3D, size: number, color = 0xffae52, opacity = 1) => {
    const sprite = attach(parent, new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, color, map, opacity })));
    sprite.geometry = quad; // Keep disposal local to this rig instead of freeing Three’s shared sprite quad.
    sprite.scale.setScalar(size); return sprite;
  };
}
function carrier(parent: THREE.Group, a: THREE.Vector3, b: THREE.Vector3, bend: THREE.Vector3, tint: THREE.Color, packets = false) {
  const arc = new THREE.QuadraticBezierCurve3(a, bend, b);
  const wire = attach(parent, new THREE.Line(new THREE.BufferGeometry().setFromPoints(arc.getPoints(96)),
    new THREE.LineBasicMaterial({ ...additive, color: 0xffbc75, opacity: .46 })));
  const light = lights(), spark = light(parent, .87, 0xffdf97);
  const echoes = packets ? [-1, 1].map(side => ({ side, sprite: light(parent, .28) })) : [];
  const tip = attach(spark, new THREE.Mesh(new THREE.SphereGeometry(.038, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffec })));
  const beam = tintColor(wire.material.color, tint), glow = tintColor(spark.material.color, tint), head = tintColor(tip.material.color, tint);
  const colors = packets ? new THREE.BufferAttribute(new Float32Array(wire.geometry.attributes.position.count * 3), 3) : null;
  if (colors) {
    wire.geometry.setAttribute('color', colors.setUsage(THREE.DynamicDrawUsage));
    wire.material.vertexColors = true;
  }
  return (phase: number, power: number, amount: number) => {
    beam(amount); glow(amount); head(.72 * amount);
    const position = .5 - .5 * cos(phase);
    arc.getPoint(position, spark.position);
    wire.material.opacity = .33 + .28 * power;
    spark.scale.setScalar(.78 + .45 * power);
    if (colors) {
      // Echoes follow the same phase as the bright bead, even as it reverses.
      const pulse = (.48 + .52 * sin(phase * 3) ** 2) * (.5 + 1.5 * power);
      spark.material.opacity = .62 + .25 * pulse;
      for (const { side, sprite } of echoes) {
        const t = position + side / 3;
        sprite.material.color.copy(spark.material.color);
        sprite.material.opacity = .6 * pulse * ease(Math.min(t, 1 - t), 0, .1);
        arc.getPoint(THREE.MathUtils.clamp(t, 0, 1), sprite.position);
      }
      for (let i = 0; i < colors.count; i++) {
        const d = i / (colors.count - 1) - position;
        const packet = pulse * Math.exp(-4 * d * d) * Math.exp(6 * (cos(3 * tau * d) - 1));
        colors.setXYZ(i, .72 + 1.6 * packet, .72 + 2.4 * packet, .72 + 3 * packet);
      }
      colors.needsUpdate = true;
    }
  };
}
function ring<M extends THREE.Material>(parent: THREE.Object3D, r: number, tube: number, material: M) {
  return attach(parent, new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 192), material));
}
function vernier(parent: THREE.Group, radius: number, count: number, size: number, z = 0) {
  const geo = vernierGeometry(radius, count, size, z);
  return attach(parent, new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ ...additive, color: 0xffcd87, opacity: .8 })));
}
function brushedMetal() {
  const canvas = document.createElement('canvas'), rand = randomSequence();
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#d1c9ba'; ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 65536; i++) {
    ctx.fillStyle = rand() < .48 ? '#32211627' : '#fff8db43';
    ctx.fillRect(rand() * 1024, rand() * 1072 - 48, .3 + rand(), rand() ** 4 * 120);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return (color: number, roughness: number, metalness = .68) => new THREE.MeshStandardMaterial({
    color, roughness, metalness, map, roughnessMap: map, bumpMap: map, bumpScale: .024,
  });
}
function casting(parent: THREE.Group, material: THREE.Material, count: number, inner: number, outer: number,
  depth: number, gap: number, bevel: number, angle = 0, shadows = true) {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const shape = new THREE.Shape(), start = angle + tau * i / count + gap / 2, sweep = tau / count - gap;
    const taper = Math.min(gap * .22, sweep * .13);
    shape.absarc(0, 0, outer, start, start + sweep, false);
    shape.absarc(0, 0, inner, start + sweep - taper, start + taper, true);
    shape.closePath();
    const raw = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2,
      curveSegments: Math.max(2, Math.ceil(sweep * 16)) }).translate(0, 0, -depth / 2);
    const part = raw.index ? raw.toNonIndexed() : raw;
    if (part !== raw) raw.dispose();
    if (!part.hasAttribute('normal')) part.computeVertexNormals();
    const p = part.getAttribute('position'), uv = new THREE.BufferAttribute(new Float32Array(p.count * 2), 2);
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), y = p.getY(k);
      uv.setXY(k, Math.hypot(x, y) * .68 + p.getZ(k) * .42, Math.atan2(y, x) * 5 / tau);
    }
    parts.push(part.setAttribute('uv', uv));
  }
  const merged = mergeGeometries(parts);
  parts.forEach(g => g.dispose());
  if (!merged) throw new Error('Incompatible probe casting geometry');
  const mesh = attach(parent, new THREE.Mesh(merged, material));
  mesh.receiveShadow = mesh.castShadow = shadows;
  return mesh;
}

function beacons(parent: THREE.Object3D, sites: THREE.Vector3[], color: number) {
  attach(parent, new THREE.Points(new THREE.BufferGeometry().setFromPoints(sites), new THREE.ShaderMaterial({
    ...additive, uniforms: { tint: { value: new THREE.Color(color) } },
    vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./max(.001,gl_Position.w);}`,
    fragmentShader: `uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`,
  })));
}
const brass = () => new THREE.MeshStandardMaterial({ color: 0xe9aa5c, metalness: .64, roughness: .33 });
export const diagramOptics = { attach, additive, casting, ring, vernier, cyan };
export { beacons, brass, brushedMetal, carrier, lights, randomSequence };

function lineGeometry(vertices: number[]) {
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
}

export function vernierGeometry(radius: number, count: number, size: number, z: number) {
  const vertices = [];
  for (let i = 0; i < count; i++) {
    const a = i * tau / count, length = size * (i % 10 === 0 ? 1 : i % 5 === 0 ? .62 : .28);
    for (const r of [radius, radius - length]) vertices.push(r * cos(a), r * sin(a), z);
  }
  return lineGeometry(vertices);
}

export function tintColor(color: THREE.Color, target: THREE.Color) {
  const warm = color.clone();
  return (amount: number) => color.lerpColors(warm, target, amount);
}

// Concentric tool marks catch two soft reflections across the turned brass.
function burnished(tint: { value: number }) {
  return new THREE.ShaderMaterial({
    uniforms: { tint },
    vertexShader: `varying vec3 n; varying vec2 p;
      void main(){
        n=normalMatrix*normal; p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `varying vec3 n; varying vec2 p; uniform float tint;
      void main(){
        vec3 N=normalize(n);
        float r=length(p), a=dot(p/max(r,.0001),vec2(.8,.6));
        float grain=fract(sin(floor(r*266.)*73.37)*503.4);
        float light=.48+.31*dot(N,vec3(.39,.8,.45))+.17*grain;
        float gloss=pow(max(0.,1.-abs(a)),5.)+.63*pow(abs(a),13.);
        float shine=pow(max(0.,dot(N,vec3(-.72,.24,.65))),12.);
        vec3 metal=mix(vec3(.94,.59,.26),vec3(.82,.85,.89),tint);
        vec3 c=metal*light*(.43+.94*gloss)+vec3(.69*shine+.22*gloss*gloss);
        gl_FragColor=vec4(c,1.);
      }`,
  });
}

// The same six-point diffraction pattern appears on the vault and through the iris.
function diffraction(parent: THREE.Group, { attach, additive }: DiagramOptics) {
  const u = { power: { value: 0 }, tint: { value: 0 }, flash: { value: 0 } };
  const beam = attach(parent, new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShaderMaterial({
    ...additive, uniforms: u, vertexShader: `varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 p; uniform float power,tint,flash;
      void main(){
        float r=length(p);
        vec3 rays=abs(vec3(p.y,dot(p,vec2(.866,.5)),dot(p,vec2(.866,-.5))));
        float spike=dot(exp(-rays*62.),vec3(1.,.51,.51))*exp(-r*1.6);
        float light=exp(-r*3.3)+spike+.27*exp(-abs(p.y)*158.-r*.89);
        vec3 hue=mix(vec3(1.,.48,.13),vec3(.31,.77,1.),tint);
        vec3 c=light*hue+vec3(1.7*exp(-r*14.));
        if(flash>0.){
          vec3 fringe=mix(vec3(1.,.38,.085),vec3(.11,.87,1.),smoothstep(.06,.68,r));
          float split=dot(exp(-abs(rays-.035*r)*89.),vec3(.9,.53,.53));
          c+=flash*fringe*(split+.44*exp(-abs(r-.52)*21.)+.32+1.1*exp(-abs(r-.26)*13.))*exp(-r*1.35);
        }
        gl_FragColor=vec4(c*power,1.-smoothstep(3.,4.,r));
      }`,
  })));
  return { beam, u };
}

export function createHull(parent: THREE.Group, optics: DiagramOptics) {
  const { attach, additive, casting, ring, vernier, cyan } = optics;
  const root = attach(parent, new THREE.Group()), axis = attach(root, new THREE.Group());
  const { beam, u } = diffraction(root, optics);
  const metal = burnished(u.tint), trim = new THREE.MeshBasicMaterial({ ...additive, color: 0xffc36f, opacity: .63 });
  const guide = new THREE.LineDashedMaterial({ ...additive, color: 0xffbe6a, opacity: .42, dashSize: .071, gapSize: .067 });
  const weave = new THREE.LineBasicMaterial({ ...additive, color: 0xffb462, opacity: .34 });
  const tints = [tintColor(weave.color, cyan), tintColor(trim.color, cyan), tintColor(guide.color, cyan)];
  const lines = [];
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8;
    for (const z of [-3.6, 3.6]) lines.push(.86 * cos(a), .86 * sin(a), z);
  }
  attach(axis, new THREE.LineSegments(lineGeometry(lines), guide)).computeLineDistances();

  const cages = [1.18, 1.77, 2.4].map((r, i) => {
    const cage = attach(axis, new THREE.Group()), half = .39 + i * .12, count = 8 + 4 * i;
    casting(cage, metal, count, r - .035, r + .035, 2 * half, tau / count - .051, .009, 0, false);
    for (const sign of [-1, 1]) {
      casting(cage, metal, count / 2, r - .095, r + .079, .091, .065, .012, 0, false).position.z = sign * half;
      ring(cage, r - .047, .012, trim).position.z = sign * (half + .069);
    }
    const ticks = vernier(cage, r + .23, count * 15, .137, half);
    tints.push(tintColor(ticks.material.color, cyan));
    ring(cage, r + .27, .019, metal).position.z = half;
    // Open diamond weave, wound both ways between the end flanges.
    const wire = [];
    for (let j = 0; j < count * 3; j++) for (const sign of [-1, 1]) {
      for (let k = 0; k < 8; k++) for (const f of [k / 8, (k + 1) / 8]) {
        const a = (j + f * sign * 2) * tau / (count * 3);
        wire.push(r * cos(a), r * sin(a), half * (2 * f - 1));
      }
    }
    attach(cage, new THREE.LineSegments(lineGeometry(wire), weave));
    return { cage, r, half, speed: [.21, -.14, .09][i] };
  });

  attach(root, new THREE.Mesh(new THREE.SphereGeometry(.43, 64, 40), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: `varying vec3 n;
      void main(){n=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 n; uniform float tint,power;
      void main(){
        float r=length(n.xy), rim=pow(r,12.);
        vec3 hue=mix(vec3(1.,.51,.12),vec3(.31,.82,1.),tint);
        vec3 c=hue*(.045+rim+1.6*exp(-r*4.))+vec3(1.7*exp(-r*r*27.));
        gl_FragColor=vec4(c*power,1.);
      }`,
  })));
  const carrier = ring(axis, .69, .012, trim.clone());
  const bead = new THREE.SphereGeometry(.032, 12, 8), pearl = new THREE.MeshBasicMaterial({ color: 0xfff1cb });
  const packets = [0, 2.45, 4.12].map(phase => {
    const head = attach(carrier, new THREE.Mesh(bead, pearl));
    head.position.set(.69 * cos(phase), .69 * sin(phase), 0);
    return head;
  });
  // Two open, tapered membranes bridge the moving cage flanges.
  const field = new THREE.ShaderMaterial({
    ...additive, side: THREE.DoubleSide, forceSinglePass: true,
    uniforms: { ...u, time: { value: 0 }, spread: { value: 0 } },
    vertexShader: `varying vec3 n,v; varying vec2 coord;
      void main(){
        vec4 q=modelViewMatrix*vec4(position,1.);
        v=-q.xyz; n=normalMatrix*normal; coord=uv; gl_Position=projectionMatrix*q;
      }`,
    fragmentShader: `varying vec3 n,v; varying vec2 coord; uniform float time,tint,power,spread;
      void main(){
        float rim=1.-clamp(abs(dot(n,v))/max(.0001,length(n)*length(v)),0.,1.);
        float wave=sin(21.*coord.y-2.1*time+1.6*sin(18.84956*coord.x+time));
        float edge=smoothstep(0.,.16,min(coord.y,1.-coord.y));
        vec3 hue=mix(vec3(1.,.59,.23),vec3(.32,.85,1.),tint);
        gl_FragColor=vec4(hue,power*edge*spread*(.025+.26*rim*rim)*(.64+.36*wave));
      }`,
  });
  const veils = cages.slice(1).map(({ r }, i) => attach(axis, new THREE.Mesh(
    new THREE.CylinderGeometry(cages[i].r, r, 1, 80, 1, true).rotateX(PI / 2), field)));
  beam.position.z = .44;
  tints.push(tintColor(carrier.material.color, cyan));
  return { root, update({ t, age, voiceLevel, az, el }: Frame, tint: number) {
    tints.forEach(set => set(tint));
    axis.rotation.set(el, az - 1.05 + .06 * sin(.31 * t), .4, 'ZXY');
    const spread = THREE.MathUtils.smoothstep(age, 0, 2.5);
    field.uniforms.time.value = t; field.uniforms.spread.value = ease(spread, .35, 1);
    cages.forEach(({ cage, speed }, i) => {
      cage.position.z = (1 - i) * 2.56 * spread;
      cage.rotation.z = t * speed;
    });
    veils.forEach((veil, i) => {
      const front = cages[i].cage.position.z - cages[i].half;
      const back = cages[i + 1].cage.position.z + cages[i + 1].half;
      veil.visible = front > back;
      veil.scale.z = Math.max(.001, front - back);
      veil.position.z = (front + back) / 2;
    });
    const pulse = .5 + .5 * sin(2.4 * t);
    carrier.rotation.z = t * 1.46;
    packets.forEach((head, i) => head.scale.setScalar(.91 + .23 * cos(t * 3 + i * 2) + .4 * voiceLevel));
    carrier.scale.setScalar(1 + .07 * pulse + .16 * voiceLevel);
    carrier.material.opacity = .24 + .18 * pulse + .5 * voiceLevel;
    u.tint.value = tint; u.power.value = .96 + .16 * pulse + .44 * voiceLevel;
  } };
}

// One curved leaf, sheared slightly along its length so all twelve can shingle cyclically.
function irisLeaf() {
  const shape = new THREE.Shape();
  shape.absarc(-4.2, 0, 4.2, -.21, 1.18, false);
  shape.absarc(-4.2, 0, 6.5, 1.18, -.21, true);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: .018, bevelSize: .019, bevelThickness: .012, bevelSegments: 3, curveSegments: 32,
  });
  return geometry.applyMatrix4(new THREE.Matrix4().makeShear(0, -.024, 0, .026, 0, 0));
}

export function createAperture(parent: THREE.Group, optics: DiagramOptics) {
  const { attach, casting, ring, vernier, cyan } = optics;
  const root = attach(parent, new THREE.Group()), bezel = attach(root, new THREE.Group(), 0, 0, .31);
  // Place the physical stop ahead of the accretion disk, including the near side at full tilt.
  root.position.z = 5.8; root.scale.setScalar(.51);
  const { beam, u: flare } = diffraction(root, optics);
  beam.position.z = -.25;
  beam.renderOrder = 2; // After the composite shadow, still depth-tested against the blades.
  const u = { tint: flare.tint, flash: flare.flash };
  const gold = burnished(u.tint), black = new THREE.MeshStandardMaterial({ color: 0x39393e, metalness: .63, roughness: .42 });
  attach(bezel, new THREE.Mesh(new THREE.RingGeometry(3.21, 32, 192), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: `varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 p; uniform float tint,flash;
      void main(){
        float r=length(p), d=max(0.,r-3.98);
        float glint=pow(abs(dot(p/max(.0001,r),vec2(.92,.39))),6.);
        float ridges=pow(.5+.5*cos(d*58.),4.);
        vec3 hue=mix(vec3(.91,.59,.3),vec3(.47,.81,1.),tint);
        vec3 light=hue*(.04+glint*.13+flash*.05)*(.51+.49*ridges)*exp(-1.6*d);
        gl_FragColor=vec4(vec3(.014,.017,.03)+light,1.);
      }`,
  })));
  casting(bezel, black, 12, 3.23, 3.97, .059, .019, .011, 0, false);
  casting(bezel, gold, 12, 3.25, 3.36, .083, .032, .012, 0, false);
  ring(bezel, 3.19, .021, gold);
  ring(bezel, 3.83, .029, gold).position.z = .055;
  const tintTicks = tintColor(vernier(bezel, 3.76, 480, .31, .06).material.color, cyan);

  const geometry = irisLeaf();
  const obsidian = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: `varying vec2 p,q; varying float bevel,grainAngle;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        p=position.xy; q=v.xy; bevel=1.-normal.z;
        grainAngle=dot(modelViewMatrix[0].xy,vec2(.76,.65))/max(.0001,length(modelViewMatrix[0].xy));
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `varying vec2 p,q; varying float bevel,grainAngle; uniform float tint,flash;
      void main(){
        float d=length(p+vec2(4.2,0.))-4.2;
        vec2 dir=q/max(.0001,length(q));
        float shine=pow(abs(dot(dir,vec2(-.8,.6))),8.);
        float brush=.5+.5*cos(d*253.)*(1.-smoothstep(.004,.012,fwidth(d)));
        float reflection=grainAngle-.24*p.y+.23*d;
        float sheen=exp(-6.*reflection*reflection)*(.56+.44*brush);
        vec3 metal=mix(vec3(.94,.58,.23),vec3(.68,.86,.98),tint);
        vec3 edge=mix(vec3(1.,.48,.08),vec3(.27,.78,1.),tint);
        vec3 c=vec3(.049,.052,.065)+metal*(.042+.03*brush+.15*shine)*exp(-d*2.7);
        c+=mix(metal,vec3(.69,.86,1.),.52)*(.026*grainAngle+.12*sheen);
        c+=metal*(.3+.67*shine+.16*brush)*(1.-smoothstep(.013,.029,d));
        c+=metal*(.13+.3*shine)*exp(-abs(d-.091)*155.);
        c+=edge*(.23+flash)*exp(-abs(d)*17.)+metal*bevel*.45;
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const blades = Array.from({ length: 12 }, () => attach(root, new THREE.Mesh(geometry, obsidian)));
  return { root, update({ age, t, voiceLevel }: Frame, tint: number) {
    const open = THREE.MathUtils.smootherstep(age, 0, 3);
    const peak = (open - .41) / .23, flash = Math.exp(-peak * peak);
    tintTicks(tint); u.tint.value = tint;
    u.flash.value = .68 * flash;
    flare.power.value = (.21 + 2.1 * flash + .06 * sin(1.9 * t) + .11 * voiceLevel) * open;
    bezel.rotation.z = -.18 * open;
    blades.forEach((leaf, i) => {
      const a = tau * i / blades.length + .69 * open, radius = .045 + 2.39 * open;
      leaf.rotation.z = a;
      leaf.position.set(radius * cos(a), radius * sin(a), 0);
    });
  } };
}

// Each of the 20 face centers connects to its three vertices (12 unique corners).
// Encode distance and launch offset once, so all 60 spherical arcs share a draw.
function surveyNet(net: THREE.Group) {
  const shell = new THREE.IcosahedronGeometry(3.88), positions = shell.getAttribute('position');
  const sites: THREE.Vector3[] = [], vertices: number[] = [], travel: number[] = [];
  for (let i = 0; i < positions.count; i += 3) {
    const corners = [0, 1, 2].map(j => new THREE.Vector3().fromBufferAttribute(positions, i + j));
    const hub = corners[0].clone().add(corners[1]).add(corners[2]).setLength(3.88);
    sites.push(hub);
    corners.forEach((corner, j) => {
      if (!sites.some(v => v.equals(corner))) sites.push(corner);
      for (let k = 0; k < 16; k++) for (const f of [k / 16, (k + 1) / 16]) {
        vertices.push(...hub.clone().lerp(corner, f).setLength(3.88).toArray());
        travel.push(j === 1 ? 1 - f : f, ((i + j) * 23 % 60) / 60);
      }
    });
  }
  shell.dispose();
  beacons(net, sites, 0xffe6aa);
  const routes = lineGeometry(vertices).setAttribute('travel', new THREE.Float32BufferAttribute(travel, 2));
  const time = { value: 0 };
  const netTint = new THREE.Color(1, .51, .18), tintNet = tintColor(netTint, cyan.clone().convertLinearToSRGB());
  attach(net, new THREE.LineSegments(routes, new THREE.ShaderMaterial({
    ...additive, uniforms: { tint: { value: netTint }, time },
    vertexShader: `attribute vec2 travel; varying vec3 arc;
      void main(){
        arc=vec3(travel,.5+.5*(normalMatrix*normalize(position)).z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `varying vec3 arc; uniform float time; uniform vec3 tint;
      void main(){
        float d=8.*fract(time*.127+arc.y)-.35-arc.x;
        float pulse=exp(-d*d*(d<0.?620.:31.));
        vec3 c=tint*(.095+.31*arc.z*arc.z)+mix(tint,vec3(1.),.66)*pulse*(.36+.84*arc.z);
        gl_FragColor=vec4(c,1.);
      }`,
  })));
  return (t: number, tint: number) => { time.value = t; tintNet(tint); };
}

export function createCharts(root: THREE.Group) {
  const clock = attach(root, new THREE.Group()), home = attach(root, new THREE.Group());
  const net = attach(root, new THREE.Group()), pair = attach(root, new THREE.Group()), glow = lights(), bronze = brass();
  const wire = new THREE.MeshBasicMaterial({ ...additive, color: 0xffba70, opacity: .63 });
  function star(parent: THREE.Object3D, r: number, x: number, color = 0xffefbb, tint = 0xff9239) {
    const body = attach(parent, new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), new THREE.MeshBasicMaterial({ color })), x);
    glow(body, r * 18, tint); return body;
  }
  const tintTicks = tintColor(vernier(clock, 4.52, 420, .427).material.color, cyan), tintWire = tintColor(wire.color, cyan);
  for (const r of [3.99, 4.065, 4.56, 4.62]) ring(clock, r, .006, wire);
  const hand = attach(clock, new THREE.Group());
  attach(hand, new THREE.Mesh(new THREE.BoxGeometry(1.05, .016, .023), wire), 4.07);
  star(hand, .065, 4.33);
  clock.traverse(o => {
    o.renderOrder = 8;
    if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Sprite) o.material.depthTest = false;
  });
  const orbit = new THREE.MeshBasicMaterial({ ...additive, color: 0xffc47a, opacity: .53 });
  star(home, .262, -1.17); star(home, .204, 1.19, 0xffd690);
  const paths = [[-1.17, .58], [-1.17, .94], [-1.17, 1.28], [1.19, .72], [1.19, 1.15], [0, 2.86], [0, 3.53]];
  const tracks = paths.map(([x, r], i) => {
    const track = ring(home, r, .007, orbit);
    track.position.x = x; track.rotation.x = .78 + .13 * sin(i); track.scale.y = .87;
    return track;
  });
  const planet = star(tracks[1], .071, 0, 0x87edff, 0x38afff);
  const updateNet = surveyNet(net);
  const guide = new THREE.LineDashedMaterial({ ...additive, color: 0xffd69a, opacity: .29, dashSize: .09, gapSize: .05 });
  const tintGuide = tintColor(guide.color, cyan);
  const ephemerides = [-1.17, 1.19].map((x, i) => {
    const r = i ? 1.36 : 1.52;
    const points = new THREE.EllipseCurve(0, 0, r, r).getPoints(128);
    const path = attach(home, new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), guide), x);
    return path.computeLineDistances();
  });
  const a = new THREE.Vector3(-2.39, -.9, 0), b = new THREE.Vector3(2.39, .9, 0);
  const pulse = carrier(pair, a, b, new THREE.Vector3(), cyan);
  const gimbals = [a, b].flatMap(p => {
    const probe = attach(pair, new THREE.Group(), p.x, p.y);
    star(probe, .128, 0);
    return [.32, .47, .55, .81].map(r => ring(probe, r, .029, bronze));
  });
  return ({ shot, t, age, az, el, voiceLevel }: Frame, tint: number) => {
    tintTicks(tint); tintWire(tint); tintGuide(tint); updateNet(t, tint);
    ephemerides.forEach((path, i) => {
      path.visible = shot === 'home';
      path.rotation.set(.98, .16 * sin(.21 * t + i), (i ? -.12 : .1) * t + i, 'ZXY');
    });
    clock.visible = shot === 'clock'; pair.visible = shot === 'pair';
    net.visible = shot === 'net'; home.visible = net.visible || shot === 'home';
    hand.rotation.z = PI / 2 - age * .43;
    clock.rotation.set(.075 * sin(el), .12 * sin(az), -.018 * t);
    home.rotation.set(el + .12, az + .32 * sin(t * .21), .23);
    planet.position.set(.94 * cos(t * .63), .94 * sin(t * .63), 0);
    net.rotation.set(el + .28, az + t * .086, t * .041);
    pair.rotation.set(el + .1 * sin(t * .42), az + .28 * sin(t * .27), 0);
    gimbals.forEach((g, i) => g.rotation.set(t * (i % 2 ? -.29 : .34) + i, .3 + .28 * (i % 4), t * .16));
    pulse(age * 2.42, voiceLevel, tint);
    return home.visible || pair.visible;
  };
}

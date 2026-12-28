import * as THREE from 'three';
import type { DiagramOptics, OverseerDiagramsRig } from './cosmicModels';

type Frame = Parameters<OverseerDiagramsRig['update']>[0];
const { cos, sin, PI } = Math, tau = PI * 2;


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
        float r=length(p), a=dot(p/r,vec2(.8,.6));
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
  const u = { power: { value: 0 }, tint: { value: 0 } };
  const beam = attach(parent, new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShaderMaterial({
    ...additive, uniforms: u, vertexShader: `varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 p; uniform float power,tint;
      void main(){
        float r=length(p);
        vec3 rays=abs(vec3(p.y,dot(p,vec2(.866,.5)),dot(p,vec2(.866,-.5))));
        float spike=dot(exp(-rays*62.),vec3(1.,.51,.51))*exp(-r*1.6);
        float light=exp(-r*3.3)+spike+.27*exp(-abs(p.y)*158.-r*.89);
        vec3 hue=mix(vec3(1.,.48,.13),vec3(.31,.77,1.),tint);
        gl_FragColor=vec4((light*hue+vec3(1.7*exp(-r*14.)))*power,1.-smoothstep(3.,4.,r));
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
    return { cage, speed: [.21, -.14, .09][i] };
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
  beam.position.z = .44;
  tints.push(tintColor(carrier.material.color, cyan));
  return { root, update({ t, age, voiceLevel, az, el }: Frame, tint: number) {
    tints.forEach(set => set(tint));
    axis.rotation.set(el, az - 1.05 + .06 * sin(.31 * t), .4, 'ZXY');
    const spread = THREE.MathUtils.smoothstep(age, 0, 2.5);
    cages.forEach(({ cage, speed }, i) => {
      cage.position.z = (1 - i) * 2.56 * spread;
      cage.rotation.z = t * speed;
    });
    const pulse = .5 + .5 * sin(2.4 * t);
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
  const u = { tint: flare.tint, flash: { value: 0 } };
  const gold = burnished(u.tint), black = new THREE.MeshStandardMaterial({ color: 0x39393e, metalness: .63, roughness: .42 });
  attach(bezel, new THREE.Mesh(new THREE.RingGeometry(3.21, 32, 192), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: `varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 p; uniform float tint,flash;
      void main(){
        float r=length(p), d=max(0.,r-3.98);
        float glint=pow(abs(dot(p/r,vec2(.92,.39))),6.);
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
    vertexShader: `varying vec2 p,q; varying float bevel;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        p=position.xy; q=v.xy; bevel=1.-normal.z;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `varying vec2 p,q; varying float bevel; uniform float tint,flash;
      void main(){
        float d=length(p+vec2(4.2,0.))-4.2;
        vec2 dir=normalize(q+vec2(.0001));
        float shine=pow(abs(dot(dir,vec2(-.8,.6))),8.);
        float brush=fract(sin(floor(d*630.)*12.713)*1254.3);
        vec3 metal=mix(vec3(.94,.58,.23),vec3(.68,.86,.98),tint);
        vec3 edge=mix(vec3(1.,.48,.08),vec3(.27,.78,1.),tint);
        vec3 c=vec3(.049,.052,.065)+metal*(.042+.03*brush+.15*shine)*exp(-d*2.7);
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

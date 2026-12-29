import * as THREE from 'three';
import { diagramOptics, randomSequence } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { attach, additive, casting, ring, vernier } = diagramOptics;
const { PI, sin, cos, exp } = Math, half = PI / 2;
const group = (p: THREE.Object3D, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);
type Frame = (a: number, b: number, time: number, lock: number) => void;
const optics = `
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.55,.19),vec3(.23,.78,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;

// A and B are signed errors in dial turns. All moving surfaces share one stopped clock.
function instrument() {
  const root = new THREE.Group(), rand = randomSequence(), faces: THREE.Color[] = [];
  const u = { A: { value: 0 }, B: { value: 0 }, T: { value: 0 }, L: { value: 0 }, C: { value: 0 } };
  function shader(fragment: string, vertex = '', opaque = false) {
    return new THREE.ShaderMaterial({
      ...(opaque ? { toneMapped: false } : additive), side: THREE.DoubleSide, forceSinglePass: true, uniforms: u,
      vertexShader: `${optics} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${vertex}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,
      fragmentShader: `${optics} void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${fragment}
      }`,
    });
  }
  function mesh(p: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material) {
    return attach(p, new THREE.Mesh(g, m));
  }
  function sheet(p: THREE.Object3D, nx: number, ny: number, vertex: string, fragment: string, opaque = false) {
    const obj = mesh(p, new THREE.PlaneGeometry(1, 1, nx, ny), shader(fragment, vertex, opaque));
    obj.frustumCulled = false; return obj;
  }
  function metal(dark: boolean) {
    return shader(`vec3 r=reflect(-v,n);
      float bands=.5+.5*cos(5.*r.x+2.*r.y);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.58,.8,.93),C);
      vec3 base=${dark ? 'vec3(.09,.13,.18)' : 'alloy'};
      gl_FragColor=vec4(grain*(base*(.24+.52*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`, '', true);
  }
  const brass = metal(false), black = metal(true);
  const glass = shader(`float shine=line(reflect(-v,n).x+.5,8.);
    gl_FragColor=vec4(mix(h,vec3(.54,.84,1.),.61),.051+.34*rim*rim+.18*shine+.13*line(length(P.xy)-.84,8.));`);
  function dial(p: THREE.Object3D, r: number, ticks = 120) {
    const hub = group(p);
    casting(hub, black, 12, r, r + .18, .105, .027, .012, 0, false);
    ring(hub, r, .026, brass); ring(hub, r + .18, .018, brass);
    faces.push(vernier(hub, r + .155, ticks, .125, .071).material.color);
    return hub;
  }
  function dust(p: THREE.Object3D, count: number, point: (i: number) => number[], size: number, power = '1.', tint = 'h') {
    const g = new THREE.BufferGeometry().setAttribute('position',
      new THREE.Float32BufferAttribute(Array.from({ length: count }, (_, i) => point(i)).flat(), 3));
    const m = shader(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${tint},(${power})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,
    `gl_PointSize=max(1.,${size.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);
    return attach(p, new THREE.Points(g, m));
  }
  const star = (p: THREE.Object3D, size: number, power = '1.') => dust(p, 1, () => [0, 0, 0], size, power, 'mix(h,vec3(1.),.32)');
  function ruled(p: THREE.Object3D, length: number, count: number, depth: number) {
    const points = [];
    for (let i = 0; i <= count; i++) {
      const x = length * (i / count - .5);
      points.push(x, 0, 0, x, depth * (i % 10 === 0 ? 1 : i % 5 === 0 ? .62 : .32), 0);
    }
    const ink = new THREE.LineBasicMaterial({ ...additive, opacity: .8 }); faces.push(ink.color);
    return attach(p, new THREE.LineSegments(new THREE.BufferGeometry()
      .setAttribute('position', new THREE.Float32BufferAttribute(points, 3)), ink));
  }
  function finish(labels: [string, string], move: Frame, z = 11, target = [.68, .42],
    resonance = (a: number, b: number) => exp(-17 * (a * a + b * b))): Minigame3DConceptRig {
    const warm = new THREE.Color(0xffcc88), cold = new THREE.Color(0x8be4ff);
    return { root, cameraPos: [0, 0, z], cameraLookAt: [0, 0, 0], fov: 34, tuneLabel: labels[0], tuneBLabel: labels[1],
      update({ tune01, tuneB01, warmth01, t, reducedMotion, pointerX, pointerY }) {
        const a = u.A.value = tune01 - target[0], b = u.B.value = tuneB01 - target[1];
        const lock = u.L.value = resonance(a, b);
        u.C.value = THREE.MathUtils.smoothstep(.9 - warmth01, 0, .68);
        faces.forEach(c => c.lerpColors(warm, cold, u.C.value));
        root.rotation.set(pointerY * .07, pointerX * .1, 0);
        move(a, b, u.T.value = reducedMotion ? 0 : t, lock);
        return lock;
      },
      dispose() {
        const resources = new Set<THREE.BufferGeometry | THREE.Material>([brass, black, glass]);
        root.traverse(o => {
          if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points) {
            resources.add(o.geometry); resources.add(o.material);
          }
        });
        resources.forEach(r => r.dispose()); faces.length = 0; root.clear();
      },
    };
  }
  return { root, rand, shader, mesh, sheet, brass, black, glass, dial, dust, star, ruled, finish };
}
type Kit = ReturnType<typeof instrument>;
const filament = `float f=line(d,48.)+.27*line(d,3.)+.35*line(abs(d)-.73,87.);
  gl_FragColor=vec4(mix(h,vec3(1.,.94,.76),L),f*(1.+L));`;

function chamber({ root, rand, sheet, dial, mesh, glass, dust, star, finish }: Kit) {
  const bed = group(root); bed.rotation.set(.16, -.24, -.075);
  for (const s of [-1, 1]) {
    const port = dial(bed, 1.49); port.position.x = s * 4.12; port.rotation.y = -half;
    mesh(port, new THREE.CircleGeometry(1.48, 96), glass); star(port, 1250);
    dust(bed, 3600, () => {
      const x = rand() * 10 - 5, r = rand();
      return [x, s * (1.97 + .24 * sin(3 * x + s) + .21 * cos(5 * x) + r * r * 1.6), rand() * 1.6 - 1.8];
    }, 148, '.31', 'mix(h,vec3(.39,.55,1.),smoothstep(2.,3.,abs(P.y)))');
    sheet(bed, 140, 16, `float q=10.*x-5.;
      P=vec3(q,${s}.0*(1.85+1.6*y+.25*sin(q*3.+y)+.15*sin(8.*q+3.*y)),y-1.6);`,
    `gl_FragColor=vec4(h,(.23+.07*sin(P.x*42.+y*4.))*exp(-4.*y));`);
  }
  for (const ghost of [true, false]) sheet(bed, 320, 16, `
    vec2 err=${ghost ? 'vec2(0.)' : 'vec2(A,B)'};
    float a=(x-.5)*(20.+14.*err.x)+4.*err.y, bend=.24*sin(2.*a+err.y*5.+T*.83);
    float env=sin(pi*x), twist=.84*cos(a)+.21*T;
    P=vec3(8.24*(x-.5),env*(sin(a)+bend)+d*.39*cos(twist),.6*env*cos(a)+d*.55*sin(twist));`,
  ghost ? `gl_FragColor=vec4(vec3(.64,.87,1.),(1.-L)*(.08+.94*step(.4,fract(x*54.))*line(d,17.)));` : filament);
  return finish(['Frequency', 'Phase'], () => {});
}

function waterfall({ root, sheet, dial, finish }: Kit) {
  const stage = group(root, 0, -.62); stage.rotation.x = .44;
  dial(stage, 3.78, 300).rotation.x = -half;
  // Wrap a second readout of the frequency comb around the drum.
  sheet(stage, 320, 1, `float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,
  `float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);
  for (const ghost of [false, true]) {
    sheet(stage, 240, 90, `vec2 err=${ghost ? 'vec2(0.)' : 'vec2(A,B)'};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,
    `float ridge=abs(fract(y*30.+.5)-.5);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${ghost ? `gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*line(ridge,6.));` :
      `vec3 tone=mix(h,vec3(1.,.98,.83),smoothstep(.2,2.4,P.y)*(.7+.3*L));
       gl_FragColor=vec4(tone*fade*(.085+(.87+.53*L)*line(ridge,9.)+.19*line(fract(y*30.),3.)),1.);`}`, !ghost);
  }
  return finish(['Peak spacing', 'Sharpness'], (_, __, t) => { stage.rotation.y = -.25 + .09 * sin(t * .23); });
}

// Common collimator, with the optical axis running along local X.
function source(k: Kit, p: THREE.Group, length: number) {
  for (const x of [-length, -length + .28]) {
    const stop = k.dial(p, .34, 60); stop.position.x = x; stop.rotation.y = half;
  }
  k.sheet(p, 1, 1, `P=vec3(-${length.toFixed(2)}*x,.35*d,0.);`, filament);
  k.star(p, 1560); k.star(p, 840).position.x = -length;
}

function prism(k: Kit) {
  const { root, mesh, glass, dial, sheet, star, dust, rand, finish } = k;
  const path = group(root, -1.32); path.rotation.set(.21, -.18, .04);
  source(k, path, 3.08);
  const crystal = group(path);
  const cut = new THREE.CylinderGeometry(1.27, 1.27, 1.63, 3).rotateX(-half);
  mesh(crystal, cut, glass);
  attach(crystal, new THREE.LineSegments(new THREE.EdgesGeometry(cut), new THREE.LineBasicMaterial({ ...additive, color: 0xbfe9ff })));
  const clouds = [-1, 1].map(s => {
    const port = dial(path, .49, 80); port.position.set(4.87, s * 1.41, -.32); port.rotation.y = -1.11;
    mesh(port, new THREE.CircleGeometry(.49, 60), glass); star(port, 1820, '.18+L');
    const cloud = dust(path, 1550, i => {
      const r = rand() ** 2, q = r * 6 + i % 3 * 2.094 + rand() * .74;
      return [r * cos(q), r * sin(q), rand() * .64];
    }, 169, '.23');
    cloud.position.set(2.78, s * 1.85, -.48); return cloud;
  });
  for (const s of [-1, 0, 1]) for (const cone of [false, true]) sheet(path, 1, cone ? 40 : 1, `
    float order=${s}.0;
    vec2 spread=${cone ? 'vec2(cos(pi*d),sin(pi*d))' : 'vec2(d,.55*d)'};
    P=vec3(4.87*x,x*(1.84*A+order*(1.41+B*1.72)),-.32*x*order*order);
    P.yz+=spread*(.09+.37*x);`,
  `vec3 band=${s < 0 ? 'vec3(1.,.117,.06)' : s ? 'vec3(.43,.29,1.)' : 'vec3(1.,.74,.19)'};
    gl_FragColor=vec4(band,${cone ? '(.045+.032*x)' : '(.93*line(d,28.)+.35*line(d,2.)+.23*line(abs(d)-.8,46.))'}*(1.+.42*L));`);
  return finish(['Prism aim', 'Spread'], (a, _, t) => {
    crystal.rotation.set(.14 * sin(.63 * t), .23, .95 * a);
    clouds.forEach((cloud, i) => { cloud.rotation.z = t * (i ? .21 : -.25); });
  });
}

function grating(k: Kit) {
  const { root, sheet, dial, mesh, glass, brass, ruled, finish } = k;
  const bench = group(root, -1.75); bench.rotation.set(-.17, .24, .04);
  source(k, bench, 2.73);
  const plate = dial(bench, 1.46, 180);
  mesh(plate, new THREE.CylinderGeometry(1.43, 1.43, .14, 96).rotateX(half), glass);
  sheet(plate, 1, 1, 'P=vec3(2.8*x-1.4,d*1.4,.08);',
    `gl_FragColor=vec4(h,.34*step(length(P.xy),1.4)*sq(sin(y*244.)));`);
  const arc = group(bench);
  for (const r of [4.93, 5.12]) mesh(arc, new THREE.TorusGeometry(r, .024, 8, 144, 1.37), brass).rotation.z = -.685;
  for (let i = -8; i <= 8; i++) {
    const stop = group(arc); stop.rotation.z = i * .078;
    const marks = ruled(stop, .3, 10, .14); marks.rotation.z = -half; marks.position.x = 5;
    const lip = mesh(stop, new THREE.CylinderGeometry(.038, .017, .38, 8), brass);
    lip.rotation.z = half; lip.position.x = 5.13;
    sheet(bench, 48, 1, `float order=${i}.0, angle=.27*A+order*(.078+.028*B)+d*.035;
      float r=x*5.;
      P=vec3(r*cos(angle),r*sin(angle),.47*sin(x*pi+order*.24)*sin(pi*x));`,
    `vec3 band=spectrum(.36+${i}.0*.041+.021*d);
      gl_FragColor=vec4(mix(band,h,.16),(.18+.82*x)*(.16+.89*line(d,14.)+L*line(1.-x,36.)));`);
  }
  return finish(['Incidence', 'Groove pitch'], (a, b) => { plate.rotation.set(.18 * b, -.97 + a * .55, 0); }, 13.5);
}

function nebula({ root, mesh, shader, dial, dust, rand, star, finish }: Kit) {
  const orb = group(root), equator = dial(root, 3.03, 360);
  equator.rotation.set(1.13, .13, -.3);
  star(orb, 2170);
  for (const [i, hue] of [.414, -.016, .105].entries()) {
    const radius = 1.03 + i * .51;
    mesh(orb, new THREE.TorusGeometry(radius, .46, 56, 240), shader(`
      float q=x*2.*pi,f=y*2.*pi;
      float w=sin(21.*q+sin(7.*f+q*11.))+.55*cos(43.*q-7.*f);
      float gas=.5+.5*sin(9.*f+4.*w+sin(39.*q+3.*w));
      float veins=.5+.5*cos(q*187.+w*8.+sin(13.*f));
      float gain=1.+A*${i - 1}.0;
      vec3 ion=spectrum(${hue}-B*.146);
      gl_FragColor=vec4(mix(ion,h,.09),gain*(.075+.36*rim*rim+.17*gas)*(.53+.47*veins+.3*L));`,
    `float q=2.*pi*x,f=2.*pi*y;
      P+=normal*(.083*sin(q*13.+f*4.)+.042*sin(q*38.-f*7.)+.023*cos(q*103.+f*3.));
      P.z+=.23*sin(5.*q)+.14*cos(3.*q+f); P.xy*=1.+.12*A*${i - 1}.0;`));
    dust(orb, 2800, j => {
      const q = Math.floor(j / 26) * 2.4 + rand() * .028, r = radius + .22 + rand() ** 3 * .61;
      return [cos(q) * r, sin(q) * r, rand() * .64 - .32];
    }, 99, '.26+.14*L', `spectrum(${hue}-B*.146)`);
  }
  return finish(['Element mix', 'Redshift z'], (a, b, t) => {
    orb.rotation.set(.52 + .24 * a, .31 + .27 * b, t * .052);
    equator.rotation.z = .19 * t + 2 * b;
  }, 10);
}

function helix({ root, sheet, ruled, dial, finish }: Kit) {
  const coil = group(root); coil.rotation.set(-.21, -.19, .09);
  for (const side of [-1, 1]) {
    const end = dial(coil, 1.22); end.rotation.y = -half; end.position.x = side * 4.12;
    sheet(coil, 300, 6, `float f=15.*x+T*.38+pi*B,r=${side}.0*(1.+d*.21+.21*A);
      P=vec3(8.24*x-4.12,r*cos(f),r*sin(f));`,
    `float bars=step(.16,fract(83.*x))*step(.15,fract(31.*x));
      gl_FragColor=vec4(mix(spectrum(.74-.74*x+.1*B),h,.21),.49*bars+.7*line(abs(d)-.91,28.)+.13);`);
  }
  ruled(coil, 8.24, 200, .23).position.y = -1.78;
  for (const ghost of [false, true]) {
    for (const q of [.096, .148, .233, .249, .393, .485, .502, .654, .715, .84, .858, .912]) {
      sheet(coil, 1, 1, `float u=${q}${ghost ? '' : '+.119*B+.072*A*sin(23.*' + q + ')'};
        float f=u*15.+T*.38${ghost ? '' : '+pi*B'},r=(2.*x-1.)*${ghost ? '1.' : '(1.+.21*A)'};
        P=vec3(8.24*u-4.12+.071*d,r*cos(f),r*sin(f));`,
      ghost ? `gl_FragColor=vec4(h,(1.-L)*step(.45,fract(x*17.))*line(d,4.));` :
        `gl_FragColor=vec4(mix(spectrum(.74-.74*${q}),vec3(1.),.24+.54*L),(1.6+A*cos(23.*${q}))*line(d,5.));`);
    }
  }
  return finish(['Line strength', 'Doppler shift'], () => {});
}

function bench({ root, mesh, glass, brass, black, shader, dial, ruled, sheet, star, finish }: Kit) {
  const table = group(root, 0, .13); table.rotation.set(-.81, .02, -.68);
  mesh(table, new THREE.CylinderGeometry(3.92, 3.84, .22, 128).rotateX(half), shader(`
    vec2 grid=fract(P.xy*3.6+.5)-.5;
    float r=length(grid);
    gl_FragColor=vec4(vec3(.05,.074,.098)*smoothstep(.056,.114,r)+h*(.06*line(r-.11,42.)+.095*line(length(P.xy)-3.79,18.)),1.);`,
  '', true)).position.z = -.63;
  dial(table, 3.9, 300).position.z = -.55;
  const arms = [0, half].map(angle => {
    const arm = group(table); arm.rotation.z = angle;
    for (const s of [-1, 1]) {
      const rail = mesh(arm, new THREE.CylinderGeometry(.053, .053, 3.46, 20), brass);
      rail.rotation.z = half; rail.position.set(1.86, s * .26, -.4);
    }
    ruled(arm, 3, 80, .16).position.set(1.91, .39, -.48);
    const cart = group(arm), face = dial(cart, .42, 60); face.rotation.y = -half;
    mesh(face, new THREE.CylinderGeometry(.416, .416, .19, 64).rotateX(half), brass).position.z = -.1;
    mesh(cart, new THREE.CylinderGeometry(.51, .51, .19, 36).rotateX(half), black).position.z = -.365;
    star(cart, 820).position.x = -.06;
    const laser = group(arm);
    mesh(laser, new THREE.CylinderGeometry(.018, .018, 1, 12).rotateZ(half).translate(.5, 0, 0),
      shader('gl_FragColor=vec4(h+vec3(.4),1.);'));
    sheet(laser, 1, 1, 'P=vec3(x,d*.18,0.);', filament);
    return { cart, laser };
  });
  const cube = new THREE.BoxGeometry(.83, .83, .83);
  mesh(table, cube, glass);
  attach(table, new THREE.LineSegments(new THREE.EdgesGeometry(cube), new THREE.LineBasicMaterial({ color: 0xc3ebff })));
  mesh(table, new THREE.PlaneGeometry(1.16, .83).rotateX(half).rotateZ(PI / 4), glass);
  const sourcePort = dial(table, .19, 40);
  sourcePort.position.x = -2.31; sourcePort.rotation.y = half;
  const detector = dial(table, .94); detector.position.y = -2.31; detector.rotation.x = .55;
  mesh(detector, new THREE.CircleGeometry(.94, 90), shader(`
    float r=length(P.xy), fringes=.5+.5*cos(r*r*55.+(A-B)*31.);
    gl_FragColor=vec4(h,.095+(.23+L)*mix(fringes,sq(sq(fringes)),L)+.22*line(r,5.));`));
  for (const angle of [PI, -half]) {
    const beam = group(table); beam.rotation.z = angle;
    sheet(beam, 1, 1, 'P=vec3(2.31*x,d*.13,0.);', filament);
    star(beam, 990).position.x = 2.31;
  }
  return finish(['Mirror X', 'Mirror Y'], (a, b) => {
    arms.forEach(({ cart, laser }, i) => { cart.position.x = laser.scale.x = 2.38 + 1.65 * (i ? b : a); });
  }, 12, [.5, .5], (a, b) => exp(-27 * (a - b) ** 2));
}

function mercury({ root, sheet, dial, mesh, brass, star, finish }: Kit) {
  const pool = group(root, 0, .28); pool.rotation.x = -.99;
  dial(pool, 3.78, 360); ring(pool, 3.68, .067, brass);
  const pins = [-1, 1].map(s => {
    const pin = group(pool, 2.98 * s);
    mesh(pin, new THREE.CylinderGeometry(.13, .045, .55, 24).rotateX(half), brass).position.z = .29;
    ring(pin, .245, .031, brass); star(pin, 1290);
    return pin;
  });
  sheet(pool, 256, 150, `
    vec2 p=3.78*y*vec2(cos(2.*pi*x),sin(2.*pi*x));
    float l=length(p+vec2(2.98,0.)),r=length(p-vec2(2.98,0.));
    float z=sin(l*(14.+A*6.)-T*3.+A*5.)+sin(r*(14.+B*6.)-T*3.+B*5.);
    P=vec3(p,mix(.07*z,.11*cos(y*57.),L));`,
  `vec3 slope=unit(cross(dFdx(V),dFdy(V))), ray=reflect(-v,slope);
    float caustic=line(ray.x+.31*ray.y,8.)+.7*line(ray.y-.27,14.);
    float ridge=line(P.z-.108,110.);
    vec3 sky=mix(vec3(.026,.046,.071),vec3(.18,.28,.37),sq(ray.z));
    gl_FragColor=vec4(sky+h*(caustic*.53+ridge*(.2+.67*L))+.31*sq(caustic),1.);`, true);
  return finish(['Left drive', 'Right drive'], (a, b, t, lock) => {
    pins.forEach((pin, i) => { pin.position.z = .07 + .066 * (1 - lock) * sin(t * 3 - (i ? b : a) * 5); });
  }, 11, [.5, .5]);
}

// Malus transmission is cos² of the relative angle. The hidden sky appears at extinction.
function cluster({ dust, rand }: Kit, p: THREE.Group) {
  for (const [count, size] of [[1080, 98], [69, 320], [12, 1510]]) dust(p, count, () => {
    const r = rand() ** .67, theta = rand() * 2 * PI;
    return [r * 3.8 * cos(theta), r * 2.15 * sin(theta), rand() - .5];
  }, size, '.015+1.55*L*L', 'mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))');
}

function calcite(k: Kit) {
  const { root, sheet, mesh, glass, dial, brass, finish } = k;
  const axis = group(root); axis.rotation.set(.16, -.43, -.13);
  cluster(k, group(root, 0, 0, -1.88));
  const plates = [-1, 1].map(s => {
    const lens = dial(axis, 1.77, 180); lens.position.x = s * 3.04;
    mesh(lens, new THREE.CylinderGeometry(1.74, 1.74, .41, 12).rotateX(half), glass);
    mesh(lens, new THREE.CylinderGeometry(.028, .028, 3.54, 12), brass).position.z = .21;
    sheet(lens, 1, 1, 'P=vec3(3.5*x-1.75,1.75*d,.23);',
      'gl_FragColor=vec4(h,.24*step(length(P.xy),1.72)*sq(sin(68.*x)));');
    return lens;
  });
  for (let i = 0; i < 9; i++) sheet(axis, 210, 4, `
    float k=${i}.0, angle=-pi*mix(A+.25,B+.75,x)+k*.77;
    float w=(1.03+.032*k)*sin((19.+k)*x-2.*T+.7*k)+.33*d;
    P=vec3(x*6.08-3.04,w*cos(angle),w*sin(angle));`,
  `gl_FragColor=vec4(mix(h,vec3(.57,.74,1.),${i % 2}.0),${i ? '.61*(1.-L)' : '1.'}*(line(d,32.)+.23*line(d,2.4)));`);
  return finish(['Polarizer', 'Analyzer'], (a, b) => {
    plates.forEach((lens, i) => lens.rotation.set(0, -half, PI * (i ? b + .75 : a + .25), 'YXZ'));
  }, 11, [.25, .75], (a, b) => cos(PI * (a - b)) ** 2);
}

function veil(k: Kit) {
  const { root, rand, sheet, dial, dust, finish } = k;
  const cloud = group(root); cloud.rotation.z = .24;
  cluster(k, group(root, 0, 0, -1.1));
  const pole = dial(root, 3.46, 240); pole.rotation.x = -.83;
  for (const s of [-1, 1]) k.star(pole, 1250).position.x = s * 3.4;
  // Backscatter behind the dense pillar follows the same extinction as the foreground fibres.
  sheet(cloud, 1, 1, 'P=vec3(10.*x-5.,3.2*d,-1.7);',
    `vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);
  for (let i = 0; i < 26; i++) {
    const offset = (i - 12.5) * .153, seed = rand().toFixed(3);
    sheet(cloud, 152, 8, `float f=${seed},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${offset.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,
    `float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${seed});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `);
  }
  dust(cloud, 3800, () => {
    const x = rand() * 9 - 4.5;
    return [x, .48 * sin(x * 1.4) + (rand() - .5) * 3.87, rand()];
  }, 93, '.81*(1.-L)');
  return finish(['Filter angle', 'Field axis'], (a, b) => {
    cloud.rotation.z = .24 + PI * b; pole.rotation.z = PI * a;
  }, 11, [.5, .5], (a, b) => cos(PI * (a - b)) ** 2);
}

export function createWaveSpectrum3DConcept(
  minigameId: string, slot: Minigame3DVariantSlot,
): Minigame3DConceptRig | null {
  const b = slot === 'b';
  switch (minigameId) {
    case 'wave_shaper': return (b ? chamber : waterfall)(instrument());
    case 'light_dispersion': return (b ? prism : grating)(instrument());
    case 'spectral_prism': return (b ? nebula : helix)(instrument());
    case 'michelson_fringe': return (b ? bench : mercury)(instrument());
    case 'polarization_filter': return (b ? calcite : veil)(instrument());
    default: return null;
  }
}

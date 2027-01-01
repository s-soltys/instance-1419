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
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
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
      fragmentShader: `${optics}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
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
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${dark ? 'vec3(.09,.13,.18)' : 'alloy'};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`, '', true);
  }
  const brass = metal(false), black = metal(true);
  const glass = shader(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);
  function dial(p: THREE.Object3D, r: number, ticks = 120) {
    const hub = group(p);
    casting(hub, black, 12, r, r + .18, .105, .027, .012, 0, false);
    ring(hub, r, .026, brass); ring(hub, r + .18, .018, brass);
    faces.push(vernier(hub, r + .155, ticks, .125, .071).material.color);
    for (const z of [-.066, .066]) ring(hub, r + .02, .012, brass).position.z = z;
    const stud = new THREE.SphereGeometry(.024, 10, 8);
    for (let i = 0; i < 12; i++) {
      const angle = (i + .5) * PI / 6;
      mesh(hub, stud, brass).position.set((r + .095) * cos(angle), (r + .095) * sin(angle), -.06);
    }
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
  dust(root, 1600, () => [rand() * 24 - 12, rand() * 16 - 8, -4 - rand() * 6], 72, '.52');
  return { root, rand, shader, mesh, sheet, brass, black, glass, dial, dust, star, ruled, finish };
}
type Kit = ReturnType<typeof instrument>;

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
    `float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${ghost ? `gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);` :
      `float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`, !ghost);
  }
  return finish(['Peak spacing', 'Sharpness'], (_, __, t) => { stage.rotation.y = -.25 + .09 * sin(t * .23); });
}

function cluster({ dust, rand }: Kit, p: THREE.Group) {
  for (const [count, size] of [[1080, 98], [69, 320], [12, 1510]]) dust(p, count, () => {
    const r = rand() ** .67, theta = rand() * 2 * PI;
    return [r * 3.8 * cos(theta), r * 2.15 * sin(theta), rand() - .5];
  }, size, '.015+1.55*L*L', 'mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))');
}

function veil(k: Kit) {
  const { root, rand, sheet, dial, dust, finish } = k;
  const cloud = group(root); cloud.rotation.z = .24;
  cluster(k, group(root, 0, 0, -1.1));
  const pole = dial(root, 3.46, 240); pole.rotation.x = -.83;
  sheet(pole, 1, 1, 'P=vec3(6.88*x-3.44,3.44*d,0.);',
    `float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);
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
    case 'wave_shaper': return slot === 'c' ? waterfall(instrument()) : null;
    case 'polarization_filter': return b ? null : veil(instrument());
    default: return null;
  }
}

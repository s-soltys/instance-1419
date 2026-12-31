import * as THREE from 'three';
import { diagramOptics, randomSequence } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { additive, attach, casting, ring } = diagramOptics;
const { PI, sin, cos, exp } = Math, TAU = PI * 2;
type Parent = THREE.Object3D;
type Drive = (t: number, a: number, b: number, lock: number) => void;
const grp = (p: Parent, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);

const optics = `
  uniform float time,cold,a,b,lock;
  varying vec2 st;
  varying vec3 local,N,V;
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  vec3 accent(){return mix(vec3(1.,.53,.17),vec3(.18,.75,1.),cold);}
  vec3 mint(){return mix(vec3(.27,1.,.69),vec3(.49,1.,.93),cold);}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
  float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float noise3(vec3 p){
    vec3 i=floor(p),f=fract(p),e=vec3(1,0,0); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxz),hash3(i+e+e.yxz),f.x),f.y),
      mix(mix(hash3(i+e.zyx),hash3(i+e+e.zyx),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float cloud(vec3 p){
    float w=noise3(p);
    return .48*w+.28*noise3(p*2.7+w)+.16*noise3(p*7.9+2.*w)+.08*noise3(p*22.);
  }`;
const etch = `
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;

// Both survey families share the same lens coatings, scale pitch and stopped clock.
function buildSurveyOptics() {
  const root = new THREE.Group(), rand = randomSequence();
  const u = { time: { value: 0 }, cold: { value: 0 }, a: { value: 0 }, b: { value: 0 }, lock: { value: 0 } };
  function shader(frag: string, solid = false, vert = '', billboard = false) {
    return new THREE.ShaderMaterial({
      ...(solid ? {} : additive), side: THREE.DoubleSide, forceSinglePass: true, uniforms: u,
      vertexShader: `${optics} void main(){
        st=uv; vec3 p=position; ${vert}
        local=p; N=normalMatrix*normal;
        vec4 mv=${billboard ? 'modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)' : 'modelViewMatrix*vec4(p,1.)'};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,
      fragmentShader: `${optics} ${etch} void main(){
        vec3 n=unit(N),v=unit(V),h=accent(),m=mint();
        float face=clamp(abs(dot(n,v)),0.,1.),rim=1.-face;
        ${frag}
      }`,
    });
  }
  function metal(dark: boolean) {
    return shader(`vec3 r=reflect(-v,n);
      float strip=line(r.y+.4*r.x-.46,9.)+.8*line(r.x+.68,18.);
      float lobe=pow(abs(dot(unit(vec3(local.xy,0.)),vec3(.84,.54,0.))),9.);
      float brush=.93+.07*sin(length(local.xy)*730.+95.*local.z);
      vec3 alloy=${dark ? 'vec3(.069,.096,.137)' : 'mix(h,vec3(1.),.21)'};
      gl_FragColor=vec4(alloy*brush*(.22+.27*face+.83*lobe+strip)+.43*strip*strip+.17*h*rim*rim,1.);`, true);
  }
  const brass = metal(false), obsidian = metal(true);
  const glass = shader(`vec3 r=reflect(-v,n),q=refract(-v,n,.662);
    float glare=line(r.y+.32*r.x-.62,17.)+.52*line(r.x+.61,28.);
    float caustic=line(q.x-.24*q.y+.25,17.);
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);
  function mesh(p: Parent, g: THREE.BufferGeometry, mat: THREE.Material) {
    return attach(p, new THREE.Mesh(g, mat));
  }
  function dial(p: Parent, r: number, z = 0, ticks = 180) {
    const hub = grp(p, 0, 0, z), w = Math.min(.18, r * .19);
    casting(hub, obsidian, 12, r - w, r, .074, .022, .009, 0, false);
    ring(hub, r + .005, .021, brass); ring(hub, r - w, .015, brass);
    mesh(hub, new THREE.RingGeometry(r - w, r, 192), shader(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${ticks.toFixed(1)};
      float y=(${r.toFixed(5)}-length(local.xy))/${w.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z = .05;
    return hub;
  }
  const quad = new THREE.PlaneGeometry();
  function halo(p: Parent, size: number, tint = 'h', power = '1.') {
    const star = mesh(p, quad, shader(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${tint},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${power}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,
      false, '', true));
    star.scale.setScalar(size); return star;
  }
  function dust(p: Parent, count: number, size: number, sample: (i: number) => number[],
    tint = 'mix(accent(),vec3(.65,.83,1.),f)', warp = '') {
    const g = new THREE.BufferGeometry().setAttribute('position',
      new THREE.Float32BufferAttribute(Array.from({ length: count }, (_, i) => sample(i)).flat(), 3));
    const cloud = attach(p, new THREE.Points(g, new THREE.ShaderMaterial({
      ...additive, uniforms: u,
      vertexShader: `${optics} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${warp} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${size.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,
      fragmentShader: `${optics} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${tint},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`,
    })));
    if (warp) cloud.frustumCulled = false;
    return cloud;
  }
  function plate(p: Parent, w: number, height: number, z: number, film = '') {
    const frame = grp(p, 0, 0, z);
    mesh(frame, new THREE.PlaneGeometry(w, height), shader(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${film}
      gl_FragColor=vec4(col,1.);`));
    const shoe = new THREE.BoxGeometry(w * .084, .065, .093);
    for (const x of [-1, 1]) for (const y of [-1, 1])
      mesh(frame, shoe, brass).position.set(x * w * .46, y * height * .5, 0);
    return frame;
  }
  dust(root, 2200, 55, () => [(rand() - .5) * 24, (rand() - .5) * 15, -4 - rand() * 7]);
  function frame(t: number, a: number, b: number, lock: number, cold: number) {
    u.time.value = t; u.a.value = a; u.b.value = b; u.lock.value = lock; u.cold.value = cold;
  }
  return { root, rand, brass, obsidian, glass, shader, mesh, dial, halo, dust, plate, frame };
}
export type SurveyKit = ReturnType<typeof buildSurveyOptics>;

function constellation(k: SurveyKit, globe: boolean): Drive {
  const host = grp(k.root), sky = grp(host), { rand } = k;
  if (globe) {
    k.mesh(host, new THREE.SphereGeometry(1.94, 80, 56), k.glass);
    for (let i = 0; i < 6; i++) ring(host, 1.94, .006, k.brass).rotation.y = i * PI / 6;
    k.dial(host, 2.77, 0, 240).rotation.y = .32;
    k.dial(host, 2.22).rotation.set(1.24, .45, -.22);
  } else {
    host.scale.setScalar(.9);
    const s = 1.83, box = new THREE.BoxGeometry(2 * s, 2 * s, 2 * s);
    k.mesh(host, box, k.shader(`vec2 q=min(st,1.-st);
      float e=min(q.x,q.y),frost=hash3(floor(local*186.));
      gl_FragColor=vec4(mix(h,vec3(.39,.8,1.),.67),(.02+.19*rim*rim+.39*line(e,55.))*(.55+.58*frost)
        +.73*line(e,440.)+.37*line(e-.024,320.)+.58*step(e,.018)*(ruling(st.x*80.)+ruling(st.y*80.)));`));
    const shoe = new THREE.BoxGeometry(.49, .105, .11), pin = new THREE.OctahedronGeometry(.143, 1);
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
      const joint = grp(host, x * s, y * s, z * s);
      k.mesh(joint, pin, k.brass);
      k.mesh(joint, shoe, k.brass).position.x = -.24 * x;
      const up = k.mesh(joint, shoe, k.brass); up.rotation.z = PI / 2; up.position.y = -.24 * y;
      const side = k.mesh(joint, shoe, k.brass); side.rotation.y = PI / 2; side.position.z = -.24 * z;
    }
  }
  const axis = globe ? k.dial(host, 2.49, 0, 220) : null;
  k.mesh(sky, new THREE.PlaneGeometry(4.5, 4.5), k.shader(`
    vec2 q=st*2.-1.; float w=cloud(vec3(q*4.,1.+.04*time));
    float neb=exp(-sq((q.y-.53*q.x+w-.48)*3.))*(1.-smoothstep(.42,.98,length(q)));
    gl_FragColor=vec4(mix(vec3(.23,.39,1.),h,w*w),neb*(.22+.65*smoothstep(.35,.8,w)));`)).position.z = -.44;
  k.dust(sky, 620, 69, () => {
    const x = rand() * 2 - 1;
    return [1.52 * x, .7 * x + (rand() - .5) * 1.6, rand() * 1.64 - .82];
  });
  const nodes = [[-1.42, .51, -.26], [-.87, 1.15, .42], [-.17, .43, -.68], [.96, .89, .53],
  [1.35, -.18, -.34], [.24, -.82, .68], [-.66, -.41, .2]].map(p => new THREE.Vector3(...p));
  const thread = k.shader(`gl_FragColor=vec4(mix(h,m,lock),.43+.32*lock);`);
  nodes.forEach((v, i) => {
    k.halo(sky, i % 3 ? 1.28 : 2.15, 'mix(h,m,lock)', '1.65').position.copy(v);
    k.mesh(sky, new THREE.TubeGeometry(new THREE.LineCurve3(v, nodes[(i + 1) % nodes.length]), 1, .011, 6), thread);
  });
  return (t, a, b) => {
    host.rotation.set((globe ? -.16 : .29) + b * 1.14, (globe ? .21 : -.48) + a * 1.63 + .057 * sin(t * .4), -.09);
    if (axis) axis.rotation.set(.33 + b, 1.16 + .22 * sin(t * .24) + a, t * .12);
  };
}
const constellationCube = (k: SurveyKit) => constellation(k, false);
const armillaryGlobe = (k: SurveyKit) => constellation(k, true);

const trail = `float d=st.y-.5;
  gl_FragColor=vec4(mix(h,m,lock)+.26,(.36*line(d,6.)+1.6*line(d,37.))*(1.+.62*line(st.x-fract(time*.21),21.)));`;

function epochPlates(k: SurveyKit): Drive {
  const host = grp(k.root);
  host.scale.setScalar(.9);
  for (let i = 0; i < 4; i++) {
    const s = i / 3, layer = k.plate(host, 3.92, 3.1, s * 5.4 - 2.7, `
      col+=.56*vec3(.5,.71,1.)*spiral((q+vec2(.45,-.49))*vec2(2.7,3.8))
          +.49*h*spiral((q-vec2(.48,-.44))*vec2(3.2,5.));`);
    k.dust(layer, 220, 49, () => [(k.rand() - .5) * 3.8, (k.rand() - .5) * 3, 0]);
    const node = grp(layer, s * 2.35 - 1.17, -.74 + 1.28 * s + .71 * sin(PI * s));
    k.halo(node, 1.42, 'mix(h,m,lock)', '1.6');
    if (i === 3) k.dial(node, .38, 0, 50);
  }
  const track = k.mesh(host, new THREE.PlaneGeometry(1, 1, 128, 1), k.shader(trail, false, `
    float s=st.x; p=vec3(s*(2.35+1.6*b)-1.17,-.74+1.28*s+(.71+1.7*a)*sin(3.141593*s)+p.y*.32,s*5.4-2.7);`));
  track.frustumCulled = false;
  return t => { host.rotation.set(.31, .88 + .043 * sin(t * .35), -.13); };
}

function curvatureField(k: SurveyKit): Drive {
  const host = grp(k.root);
  k.dial(host, 2.74, -.86, 220).rotation.y = -.75;
  const stream = k.shader(`float pulse=line(fract(st.x*2.7-time*.23)-.5,12.);
    gl_FragColor=vec4(mix(vec3(.21,.56,1.),h,st.x),(.12+.61*rim*rim+.55*pulse)*sin(3.14159*st.x));`);
  for (let i = -5; i <= 5; i++) {
    if (!i) continue;
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 18 }, (_, j) => {
      const x = j / 17;
      return new THREE.Vector3(x * 9 - 4.5, i * .42 + .61 * sin(5 * x + i * .37) + .19 * cos(11 * x + i), -.6 + .75 * sin(4 * x + i));
    }));
    k.mesh(host, new THREE.TubeGeometry(curve, 100, .033 + .04 * k.rand(), 10), stream);
  }
  const path = new THREE.CatmullRomCurve3([[-4, -1, -.1], [-1.7, .36, .19], [.62, .94, .33], [3.3, .16, .55]].map(p => new THREE.Vector3(...p)));
  k.mesh(host, new THREE.TubeGeometry(path, 96, .023, 8), k.shader(`gl_FragColor=vec4(h+.4,.93);`));
  const rover = k.halo(host, 2.6, 'h', '1.7'), gate = grp(host);
  const cone = k.mesh(gate, new THREE.ConeGeometry(.92, 2.4, 64, 1, true), k.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.046+.53*rim*rim+.24*line(fract(st.y*7.+time*.42)-.5,13.));`));
  cone.position.x = -1.2; cone.rotation.z = -PI / 2;
  const collar = k.dial(gate, .98, 0, 100);
  collar.position.x = -2.4; collar.rotation.y = PI / 2;
  k.halo(gate, 1.8, 'm');
  return (t, a, b) => {
    path.getPoint((t * .16) % 1, rover.position);
    gate.position.set(3.3 + a * 2, .16 + b * 2, .55); gate.rotation.set(0, -.16, -.37);
  };
}

function radioDishArray(k: SurveyKit): Drive {
  const host = grp(k.root, 0, -.11); host.rotation.x = .55; host.scale.setScalar(.94);
  k.dial(host, 2.98, 0, 240);
  const dish = new THREE.LatheGeometry(Array.from({ length: 17 }, (_, i) => new THREE.Vector2(i / 29, (i / 29) ** 2 * .81)), 64);
  const cone = new THREE.ConeGeometry(.48, 1, 56, 1, true).translate(0, .5, 0);
  const beamMat = k.shader(`float wave=line(fract(st.y*5.-time*.84)-.5,9.);
    gl_FragColor=vec4(mix(h,m,lock*.58),.054+.2*rim*rim+.24*wave+.34*pow(st.y,7.));`);
  const dishes = Array.from({ length: 6 }, (_, i) => {
    const angle = i * PI / 3, mount = grp(host, 2.67 * cos(angle), 2.67 * sin(angle));
    k.mesh(mount, dish, k.brass);
    const rim = ring(mount, .55, .027, k.obsidian);
    rim.rotation.x = PI / 2; rim.position.y = .247;
    for (let j = 0; j < 3; j++) {
      const leg = grp(mount); leg.rotation.y = j * TAU / 3;
      const rod = new THREE.LineCurve3(new THREE.Vector3(.5, .21, 0), new THREE.Vector3(0, .64, 0));
      k.mesh(leg, new THREE.TubeGeometry(rod, 1, .016, 7), k.brass);
    }
    k.mesh(mount, new THREE.CylinderGeometry(.061, .08, .17, 16), k.obsidian).position.y = .63;
    k.halo(mount, .7, 'h').position.y = .72;
    return { mount, beam: k.mesh(mount, cone, beamMat) };
  });
  const beacon = k.halo(host, 3, 'mix(h,m,lock)', '1.65'), axis = new THREE.Vector3(0, 1, 0), dir = axis.clone();
  return (t, a, b) => {
    host.rotation.z = t * .068;
    beacon.position.set(a * 2.2, b * 2, 1.53);
    dishes.forEach(({ mount, beam }) => {
      dir.subVectors(beacon.position, mount.position);
      beam.scale.y = dir.length(); mount.quaternion.setFromUnitVectors(axis, dir.normalize());
    });
  };
}

function phaseHemisphere(k: SurveyKit): Drive {
  const host = grp(k.root); host.position.y = -.61;
  k.dial(host, 3.16, 0, 240).rotation.x = -PI / 2;
  k.mesh(host, new THREE.SphereGeometry(2.95, 96, 56, 0, TAU, 0, PI / 2), k.shader(`
    vec3 dir=unit(local),target=unit(vec3(.26,.65,.56)),q=dir-target;
    float x=17.*q.x+a*19.,y=17.*dot(q,vec3(-.5,0,.866))+b*19.;
    float wave=(cos(x)+cos(y)+cos(x+y))/3.,gain=sq(.5+.5*wave);
    float spot=exp(-24.*dot(q,q)),grid=ruling(st.x*36.)+ruling(st.y*12.);
    float fringe=line(wave-.46,18.)*(.6+.4*sin(time*2.+q.y*24.));
    vec3 col=mix(vec3(.17,.48,1.),h,gain);
    gl_FragColor=vec4(col*(.045+.39*gain*gain+.27*fringe+.19*grid+.4*rim*rim)+m*spot*(.4+gain),1.);`));
  k.halo(host, 2.4, 'm').position.set(.26, .65, .56).setLength(2.97);
  return t => { host.rotation.set(.39, .12 * sin(t * .28), 0); };
}

function solarCoronagraph(k: SurveyKit): Drive {
  const host = grp(k.root);
  k.dial(host, 2.92, -.2, 240);
  k.mesh(host, new THREE.CircleGeometry(3.21, 128), k.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));
  const mask = grp(host, 0, 0, .26);
  k.mesh(mask, new THREE.CylinderGeometry(.81, .85, .11, 128), k.obsidian).rotation.x = PI / 2;
  ring(mask, .813, .016, k.brass).position.z = .056;
  ring(mask, .746, .008, k.obsidian).position.z = .06;
  k.halo(mask, 3.5, 'mix(h,vec3(1.),.43)', '1.9-.83*lock').position.set(.626, .53, .092);
  for (let i = 0; i < 3; i++) {
    const vane = grp(mask); vane.rotation.z = i * TAU / 3 - .17;
    k.mesh(vane, new THREE.BoxGeometry(2.14, .033, .036), k.obsidian).position.x = 1.84;
  }
  const planets = [1.32, 1.96, 2.52].map((r, i) => {
    const orbit = grp(host, 0, 0, .06);
    ring(orbit, r, .007, k.shader(`gl_FragColor=vec4(m,.23*lock);`));
    k.halo(orbit, 1.27, 'm', '1.75*lock*lock').position.x = r;
    return { orbit, i };
  });
  return (t, a, b) => {
    mask.position.set(a * 2.35, b * 2.35, .26);
    planets.forEach(({ orbit, i }) => { orbit.rotation.z = .4 + i * 2.24 + t * (.24 - .061 * i); });
  };
}

function fomalhautBelt(k: SurveyKit): Drive {
  const host = grp(k.root), { rand } = k;
  host.scale.setScalar(.91);
  k.dial(host, 3.72, 0, 300);
  k.halo(host, 6.3, 'mix(h,vec3(1.,.81,.49),.31)', '2.1-.65*lock').position.x = -.35;
  k.dust(host, 16800, 57, i => {
    const th = rand() * TAU, lane = i % 7, spread = rand() + rand() - 1;
    const r = lane < 4 ? 2.66 + spread * .32 : lane < 6 ? 3.17 + spread * .14 : 1.79 + spread * .45;
    return [r * cos(th), r * sin(th) * .94, (rand() - .5) * .24];
  }, 'mix(accent(),vec3(.62,.85,1.),f*f)*.68');
  k.mesh(host, new THREE.RingGeometry(1, 3.54, 160), k.shader(`
    float r=length(local.xy*vec2(1.,1.064)),w=cloud(local*3.);
    float belts=.47*line(r-2.66,4.)+.24*line(r-3.17,11.)+.13*line(r-1.79,4.);
    gl_FragColor=vec4(h,belts*(.58+w)*(.78+.22*sin(r*82.+w*6.)));`));
  const companion = grp(host);
  k.halo(companion, 1.85, 'm', '1.+lock').position.set(2.2, 0, .16);
  ring(companion, .14, .012, k.brass).position.set(2.2, 0, .16);
  return (t, a, b) => {
    host.rotation.set(.95 + b * .83, .21, -.33 + a * 1.52, 'ZXY');
    companion.rotation.z = .34 + t * .21;
  };
}

function mechanicalShutter(k: SurveyKit): Drive {
  const host = grp(k.root); host.rotation.set(.19, -.24, .15);
  k.dial(host, 2.79, .08, 240);
  casting(host, k.brass, 12, 2.34, 2.59, .094, .035, .017, 0, false);
  ring(host, 2.3, .047, k.obsidian);
  k.mesh(host, new THREE.CircleGeometry(2.4, 128), k.shader(`
    vec2 q=local.xy*vec2(.52,.63); float r=length(q);
    gl_FragColor=vec4(mix(h+.24,vec3(.34,.58,1.),smoothstep(.06,.68,r))*spiral(q)*1.8,1.);`)).position.z = -.29;
  k.halo(host, 2.55, 'h', '1.5').position.z = -.21;
  // Sweep a curved annular sector per leaf. Matching angular boundaries prevent
  // gaps at every aperture, including intermediate dial values.
  const leaf = new THREE.PlaneGeometry(1, 1, 16, 40);
  const blade = k.shader(`float bevel=min(st.x,1.-st.x),edge=min(bevel,st.y);
    float grain=.93+.07*sin(845.*length(local.xy)+17.*st.x);
    float polish=line(st.x-.72+.38*st.y,6.)+.4*line(st.y-.1,7.);
    vec3 slate=vec3(.063,.093,.14)*(.53+st.x+polish);
    vec3 trim=mix(h,vec3(1.),.23)*(.46+.49*polish)*smoothstep(.84,.99,st.x);
    gl_FragColor=vec4(grain*(slate+trim)+h*(.56*line(st.y,82.)+.31*line(edge,76.)),1.);`, true, `
      float aperture=clamp(1.38+1.53*a+.29*lock,.26,2.03);
      float ang=st.x*.52359878+.8*st.y-.19*st.y*st.y-.42*a;
      float r=mix(aperture,2.36,st.y);
      p=vec3(r*cos(ang),r*sin(ang),.015+.043*st.x);`);
  const pin = new THREE.CylinderGeometry(.046, .046, .09, 18);
  for (let i = 0; i < 12; i++) {
    const sector = grp(host); sector.rotation.z = (i + .5) * PI / 6;
    k.mesh(sector, leaf, blade).frustumCulled = false;
    const rivet = k.mesh(sector, pin, k.obsidian); rivet.rotation.x = PI / 2; rivet.position.x = 2.46;
  }
  k.dust(host, 590, 86, () => [(k.rand() - .5) * 4.4, k.rand() * 5, k.rand() * 1.34 + .1],
    'mix(accent(),mint(),f)*smoothstep(0.,.6,2.45-length(local.xy))',
    'p.y=mod(p.y-time*(.57+f)+b,5.)-2.5;');
  return (t, a) => { host.rotation.z = .15 + a * .42 + .024 * sin(t * .4); };
}

function subframeStack(k: SurveyKit): Drive {
  const host = grp(k.root);
  host.scale.setScalar(.81); host.position.y = -.29;
  const layers = Array.from({ length: 5 }, (_, i) => {
    const plate = k.plate(host, 3.65, 3.16, 0, `
      col+=mix(h,vec3(.45,.7,1.),length(q)*.72)*spiral(q*vec2(1.,1.19))*1.28;
      ${i === 2 ? `float ray=q.y-.6*q.x+.17;
        col+=vec3(1.,.067,.14)*(.096+1.9*line(ray,124.)+.5*line(ray,15.)+.67*line(edge,52.));` : ''}`);
    k.halo(plate, 1.42, i === 2 ? 'vec3(1.,.12,.21)' : 'h');
    k.dust(plate, 180, 51, () => [(k.rand() - .5) * 3.58, (k.rand() - .5) * 3.1, 0]);
    return plate;
  });
  return (t, a, b, lock) => {
    host.rotation.set(.34, .81 + .04 * sin(t * .32), -.09);
    layers.forEach((plate, i) => {
      const eject = i === 2 ? Math.max(0, .64 - b) + .34 * lock : 0;
      plate.position.set((i - 2) * a * .79, eject * 1.91, (i - 2) * (1.12 - .43 * lock));
      plate.rotation.z = eject * .38;
    });
  };
}

export type SurveySpec = [string, string, number, number, (k: SurveyKit) => Drive];
const SPECS = new Map<string, [SurveySpec, SurveySpec]>([
  ['constellation_recall', [['Viewing Azimuth', 'Depth Focus', 0.58, 0.46, constellationCube], ['Meridian Yaw', 'Ecliptic Tilt', 0.44, 0.64, armillaryGlobe]]],
  ['blink_spotter', [['Curvature Fit', 'Target Aim', 0.64, 0.50, epochPlates], ['Intercept X', 'Intercept Y', 0.42, 0.58, curvatureField]]],
  ['radio_triangulation', [['Array Azimuth', 'Beam Elevation', 0.62, 0.48, radioDishArray], ['Phase Delay A', 'Phase Delay B', 0.52, 0.60, phaseHemisphere]]],
  ['coronagraph_mask', [['Occulter X', 'Occulter Y', 0.50, 0.50, solarCoronagraph], ['Null Phase', 'Disk Tilt', 0.60, 0.44, fomalhautBelt]]],
  ['exposure_stacker', [['Shutter Aperture', 'Sigma Clip', 0.66, 0.52, mechanicalShutter], ['Stack Align', 'Eject Bad Frame', 0.54, 0.22, subframeStack]]],
]);

export function createDeepSkyOptics3DConcept(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig | null {
  return createSurveyRig(SPECS.get(minigameId)?.[slot === 'b' ? 0 : 1], .35);
}

export function createSurveyRig(spec: SurveySpec | undefined, cameraHeight: number): Minigame3DConceptRig | null {
  if (!spec) return null;
  const [tuneLabel, tuneBLabel, targetA, targetB, build] = spec;
  const k = buildSurveyOptics();
  const drive = build(k);
  return {
    root: k.root,
    cameraPos: [0, cameraHeight, 8.8],
    cameraLookAt: [0, 0, 0],
    fov: 40,
    tuneLabel,
    tuneBLabel,
    update(p) {
      const a = p.tune01 - targetA;
      const b = p.tuneB01 - targetB;
      const t = p.reducedMotion ? 0 : p.t;
      const lock = exp(-14 * (a * a + b * b));
      k.frame(t, a, b, lock, 1 - THREE.MathUtils.smoothstep(p.warmth01, 0.22, 0.9));
      k.root.rotation.set(-p.pointerY * 0.05, p.pointerX * 0.08, 0);
      drive(t, a, b, lock);
      return lock;
    },
    dispose() {
      const res = new Set<THREE.BufferGeometry | THREE.Material>([k.brass, k.obsidian, k.glass]);
      k.root.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line) {
          res.add(o.geometry);
          if (Array.isArray(o.material)) o.material.forEach((m) => res.add(m));
          else res.add(o.material);
        }
      });
      res.forEach((r) => r.dispose());
      k.root.clear();
    },
  };
}

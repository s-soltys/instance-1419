import * as THREE from 'three';
import { diagramOptics, randomSequence } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { additive, attach, casting, ring } = diagramOptics;
const { PI, exp } = Math, TAU = PI * 2;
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

export type SurveySpec = [string, string, number, number, (k: SurveyKit) => Drive];
export function createDeepSkyOptics3DConcept(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig | null {
  return createSurveyRig(minigameId === 'coronagraph_mask' && slot === 'b'
    ? ['Occulter X', 'Occulter Y', .50, .50, solarCoronagraph] : undefined, .35);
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

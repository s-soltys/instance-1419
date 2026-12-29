import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { CosmicBackdropMode } from './cosmicModels';
import { diagramOptics, randomSequence } from './overseerExtraShots';

export interface QuantumMonolithRig {
  root: THREE.Group;
  update(params: {
    t: number;
    mode: CosmicBackdropMode;
    voiceLevel: number;
    az: number;
    el: number;
    zeissTint?: number;
    transparentComposite?: boolean;
    reducedMotion: boolean;
  }): void;
  dispose(): void;
}

const { attach, additive } = diagramOptics;
const { PI, sin, cos } = Math, tau = PI * 2;
const light = { ...additive, premultipliedAlpha: true };
type Uniforms = Record<string, THREE.IUniform>;

const optics = `
  uniform float time, power, zeiss, voice;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 unit(vec3 v){return v*inversesqrt(max(.0001,dot(v,v)));}
  vec3 gold(){return mix(vec3(1.,.51,.14),vec3(.13,.74,1.),zeiss);}
  vec3 pearl(){return mix(vec3(1.,.87,.64),vec3(.68,.95,1.),zeiss);}
  vec4 emitLight(vec3 rgb){
    vec3 c=clamp(rgb*power,0.,1.);
    return vec4(c,composite?max(c.r,max(c.g,c.b)):1.);
  }
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  // Opposed warm and cold softboxes with a narrow strip along the rear wall.
  vec3 studio(vec3 r){
    float key=exp(-sq(3.8*(r.x+.46*r.y+.31)));
    float strip=exp(-sq(17.*(r.y-.24*r.x-.47)));
    float rim=exp(-sq(7.*(r.z+.52)));
    return pearl()*(.09+.78*key+1.6*strip)+vec3(.49,.74,1.)*(rim+.09*(r.y+1.));
  }`;

const surface = `
  varying vec3 P, N, V, localEye;
  varying vec2 coord;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;

const stone = `${optics}
  varying vec3 localEye;
  varying vec3 P,N,V;
  float cloud(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float stars(vec2 p){
    vec2 id=floor(p);
    vec2 d=(fract(p)-.2-.6*vec2(hash(id+9.),hash(id-7.)))/max(vec2(.051),fwidth(p));
    return smoothstep(.87,1.,hash(id))*(exp(-2.2*dot(d,d))+.06*exp(-.27*dot(d,d)));
  }
  void main(){
    vec3 n=unit(N), eye=unit(V);
    vec3 r=reflect(-eye,n);
    vec3 flash=studio(r);
    float grazing=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 face=vec3(.006,.009,.019)+flash*(.037+.23*grazing);
    // Refract the view into two different depths in local space, including on the reverse face.
    vec3 ray=refract(-unit(localEye),vec3(0.,0.,sign(P.z)),.64);
    vec2 q=P.xy+unit(ray).xy*1.72;
    float fold=cloud(q*1.7);
    float fog=cloud(q*4.2+fold)*.7+cloud(q*13.+fold)*.3;
    float band=exp(-sq(.93*(q.y-1.6*q.x+fold*2.-.72)));
    float dust=stars(q*13.)+.78*stars((P.xy+ray.xy*.47)*6.8);
    float pane=smoothstep(.376,.394,abs(P.z));
    face+=pane*(vec3(.11,.18,.31)*band*sq(fog)+pearl()*dust*(.32+.51*band));
    // The polish rolls over the corners, leaving a silver hairline inside each bevel.
    vec3 gap=vec3(1.58,3.555,.395)-abs(P);
    float edge=min(max(gap.x,gap.y),max(gap.z,min(gap.x,gap.y)));
    float bevel=1.-smoothstep(.006,.058,edge);
    face=mix(face,flash*(.43+.58*abs(r.x))+gold()*.13,bevel);
    face+=pearl()*.22*exp(-160.*abs(edge-.062));
    float x=abs(P.x), y=abs(P.y);
    float px=max(.009,fwidth(P.x));
    float core=exp(-sq(x/(px*.65)));
    float pulse=.91+.09*sin(time*.78)+voice*.48;
    float spark=exp(-17.*y-3.1*x);
    vec3 seam=pearl()*(1.15*core+1.8*spark+exp(-y*154.-x*1.8));
    seam+=gold()*(.48*exp(-x*31.)+.17*exp(-x*5.))*(.62+exp(-y*1.6));
    face+=seam*pulse*pane*(1.-smoothstep(2.62,3.51,y));
    gl_FragColor=vec4(face*power,1.);
  }`;

// The film and the machined scale share an axis, separated by a sliver of vacuum.
function ephemeris(root: THREE.Group, uniforms: Uniforms) {
  const ring = attach(root, new THREE.Group());
  const film = attach(ring, new THREE.Mesh(new THREE.RingGeometry(2.87,3.64,256), new THREE.ShaderMaterial({
    ...light, side: THREE.DoubleSide, forceSinglePass: true, uniforms, vertexShader: surface,
    fragmentShader: `${optics}
      varying vec3 P,N,V;
      void main(){
        float r=length(P.xy);
        vec2 d=P.xy/max(.0001,r);
        float w=clamp((r-2.87)/.77,0.,1.);
        float incidence=abs(dot(unit(N),unit(V)));
        // A shallow wedge of coating shifts the three reflection peaks across the aperture.
        float thickness=1.6+.43*w+.21*d.x+.08*d.y+.023*sin(time*.32+5.*d.x);
        thickness+=.15*w*w+.071*sin(4.*w+3.*d.y+time*.12);
        float path=thickness*sqrt(max(.0001,1.31+incidence*incidence));
        vec3 phase=.5+.5*cos(path*vec3(14.1,17.4,20.2)+vec3(.3,1.6,.7));
        vec3 color=mix(vec3(.13,.23,.83),vec3(.65,.29,.97),phase.r);
        color=mix(color,vec3(.32,1.,.83),phase.g*phase.b);
        color=mix(color,pearl(),sq(1.-phase.b)*phase.r);
        float beam=exp(-sq(6.*(d.x-.44*d.y-.84)));
        float glint=exp(-sq(11.*(d.y+.27*d.x+.37)));
        float edge=min(w,1.-w);
        float fringe=.48*exp(-edge*39.)+.22*exp(-abs(w-.086)*84.);
        float shade=.42+.42*sq(d.x)+.16*d.y;
        float striae=.5+.5*cos(147.*w+6.*d.y);
        float polish=1.-smoothstep(.015,.05,fwidth(w));
        vec3 c=color*(.095+.28*phase.b+.39*beam+.07*striae*polish)*shade;
        c+=mix(color,pearl(),.5)*(fringe+.49*glint+.32*beam)*(.61+shade);
        gl_FragColor=emitLight(c);
      }`,
  })));
  film.renderOrder = 2;

  const profile = [[3.72,-.019],[3.86,-.019],[3.875,0],[3.86,.024],[3.845,.024],
    [3.836,.009],[3.747,.009],[3.738,.024],[3.72,.024],[3.707,0],[3.72,-.019]];
  const lathe = new THREE.LatheGeometry(profile.map(([r,z]) => new THREE.Vector2(r,z)),256).rotateX(PI/2);
  const scale = attach(ring, new THREE.Mesh(lathe, new THREE.ShaderMaterial({
    uniforms, vertexShader: surface,
    fragmentShader: `${optics}
      varying vec2 coord;
      varying vec3 P,N,V;
      float cut(float count,float width){
        float x=coord.x*count;
        float px=max(.0001,fwidth(x));
        float d=abs(fract(x+.5)-.5);
        return (1.-smoothstep(width-.5*px,width+.5*px,d))*(1.-smoothstep(.57,1.1,px));
      }
      void main(){
        float r=length(P.xy), off=abs(r-3.792);
        float lip=smoothstep(.043,.056,off);
        float tick=max(cut(360.,.093)*smoothstep(3.79,3.82,r),cut(72.,.032));
        tick=max(tick,cut(12.,.011)*1.8);
        vec3 flash=studio(reflect(-unit(V),unit(N)));
        vec3 alloy=mix(vec3(.83,.56,.27),vec3(.47,.67,.78),zeiss);
        vec3 c=alloy*(.14+.62*flash)+lip*(pearl()*.21+.4*flash);
        c=mix(c,pearl()*(.88+.21*flash),min(1.,tick)*(1.-lip));
        gl_FragColor=vec4(c*power,1.);
      }`,
  })));

  const nodes = new THREE.BufferGeometry().setFromPoints([.13,3.51].map(a =>
    new THREE.Vector3(3.79*cos(a),3.79*sin(a),.04)));
  const beacons = attach(ring, new THREE.Points(nodes, new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        v.z+=.12;
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(780.*length(modelViewMatrix[0].xyz)/max(.0001,-v.z),12.,66.);
      }`,
    fragmentShader: `${optics}
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float rays=exp(-min(p.x,p.y)*66.-r*3.);
        vec3 c=pearl()*(2.*exp(-r*133.)+.61*rays)+gold()*.59*exp(-r*8.);
        gl_FragColor=emitLight(c*(1.-smoothstep(.53,.92,r)));
      }`,
  })));
  beacons.renderOrder = 3;
  return (time: number) => {
    ring.rotation.set(1.11+.074*sin(time*.17),.06,.36+.044*cos(time*.23),'ZXY');
    scale.rotation.z = -.031*time;
    beacons.rotation.z = time*.098;
  };
}

// An offset point and a broken girdle give the quartz an asymmetric fracture.
function quartz(root: THREE.Group, uniforms: Uniforms) {
  const rand = randomSequence(), points: number[] = [], facets: number[] = [];
  for (let i = 0; i < 6; i++) {
    const a = i*tau/6, b = (i+1)*tau/6;
    const p = [.38*cos(a),.18*cos(3*a),.26*sin(a)];
    const q = [.38*cos(b),.18*cos(3*b),.26*sin(b)];
    points.push(...p,.12,1.32,-.05,...q, ...q,-.24,-.91,.1,...p);
    for (let j = 0; j < 2; j++) facets.push(1,0,0, 0,1,0, 0,0,1);
  }
  const geo = new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('edge',new THREE.Float32BufferAttribute(facets,3));
  geo.computeVertexNormals();
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: `
      attribute vec3 edge;
      varying vec3 bary,N,V;
      void main(){
        bary=edge;
        N=normalMatrix*mat3(instanceMatrix)*normal;
        vec4 v=modelViewMatrix*instanceMatrix*vec4(position,1.);
        V=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${optics}
      varying vec3 bary,N,V;
      void main(){
        vec3 n=unit(N), eye=unit(V);
        float rim=sq(1.-clamp(dot(n,eye),0.,1.));
        vec3 flash=studio(reflect(-eye,n));
        vec3 c=vec3(.035,.058,.099)+.63*flash*flash+rim*(.37*pearl()+.38*gold());
        vec3 d=bary/max(vec3(.0001),fwidth(bary));
        c+=pearl()*(.27+.18*n.y)*(1.-smoothstep(.0,.68,min(d.x,min(d.y,d.z))));
        gl_FragColor=vec4(c*power,1.);
      }`,
  });
  const shards = attach(root, new THREE.InstancedMesh(geo,material,24));
  shards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  shards.boundingSphere = new THREE.Sphere(new THREE.Vector3(),4.62);
  const pivot = new THREE.Object3D();
  const orbits = Array.from({ length: shards.count }, (_, i) => ({
    radius: 3.09+rand()*1.16, start: (i+rand()*.81)*tau/24,
    speed: (i%2 ? 1 : -1)*(.054+.026*rand()), size: .087+.172*rand()**2,
    plane: new THREE.Euler((i%2 ? .72 : 1.14)+rand()*.31,rand()*.28,i%2 ? -.59 : .61,'ZXY'),
  }));
  return {
    shards,
    orbit(time: number) {
      orbits.forEach(({ radius, start, speed, size, plane }, i) => {
        const a = start+time*speed;
        pivot.position.set(radius*cos(a),radius*sin(a),.21*sin(3*a)).applyEuler(plane);
        pivot.rotation.set(3*a+i,.24*time+i*1.7,a+.63*i);
        pivot.scale.setScalar(size);
        pivot.updateMatrix();
        shards.setMatrixAt(i,pivot.matrix);
      });
      shards.instanceMatrix.needsUpdate = true;
    },
  };
}

function corona(root: THREE.Group, uniforms: Uniforms) {
  // Project at the centre's apparent scale but depth-test behind the entire orbit.
  const glow = attach(root, new THREE.Mesh(new THREE.PlaneGeometry(10.4,10.4),new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float scale=length(modelViewMatrix[0].xyz);
        float depth=max(.0001,-v.z);
        v.z-=4.7*scale;
        v.xy=(v.xy+p*scale)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${optics}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.47) discard;
        vec2 d=p/max(.0001,r);
        float arc=dot(d,vec2(.81,.586));
        float bend=r-2.38-.03*d.x;
        float crescent=sq(arc)*sq(arc);
        float caustic=exp(-abs(bend)*5.2)+.32*exp(-abs(bend)*28.);
        float arclet=exp(-abs(bend-.086)*87.)+.48*exp(-abs(bend+.12)*71.);
        vec3 c=mix(vec3(.18,.31,.59),gold(),.46+.33*arc)*(.19*exp(-sq((r-2.)*.69)));
        c+=gold()*(.049+.26*crescent)*caustic;
        c+=pearl()*arclet*crescent*.51;
        float fade=1.-smoothstep(3.1,4.47,r);
        gl_FragColor=emitLight(max(c+(hash(gl_FragCoord.xy)-.5)*.0039,vec3(0.))*fade);
      }`,
  })));
  glow.renderOrder = 1;
}

export function createQuantumMonolithRig(): QuantumMonolithRig {
  const root = new THREE.Group();
  const u = { time: { value: 0 }, power: { value: 1 }, zeiss: { value: 0 },
    voice: { value: 0 }, composite: { value: false } };
  const slab = attach(root, new THREE.Mesh(new RoundedBoxGeometry(3.16,7.11,.79,4,.048),
    new THREE.ShaderMaterial({ uniforms: u, vertexShader: surface, fragmentShader: stone })));
  const dial = ephemeris(root,u), { shards, orbit } = quartz(root,u);
  corona(root,u);
  const resources = new Set<THREE.BufferGeometry | THREE.Material>();
  root.traverse(obj => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) resources.add(obj.geometry).add(obj.material);
  });
  return {
    root,
    update({ t, mode, voiceLevel, az, el, zeissTint = 0, transparentComposite = false, reducedMotion }) {
      const sleep = mode === 'hibernation', radio = mode === 'radio';
      const time = reducedMotion ? 0 : t * (sleep ? .13 : mode === 'wake' ? 1.32 : 1);
      u.time.value = time;
      u.voice.value = reducedMotion ? 0 : THREE.MathUtils.clamp(voiceLevel,0,1);
      u.power.value = (sleep ? .61 : radio ? 1.08 : 1) + .09*u.voice.value;
      u.zeiss.value = THREE.MathUtils.clamp(zeissTint,0,1);
      u.composite.value = transparentComposite;
      root.scale.setScalar(sleep ? .68 : radio ? .87 : 1);
      root.rotation.set(el,az,0,'YXZ');
      slab.position.y = .057*sin(time*.48);
      slab.rotation.set(-.117+.016*cos(time*.18),-.38+.074*sin(time*.21),.018,'YXZ');
      dial(time);
      orbit(time);
    },
    dispose() {
      shards.dispose(); // Instanced attributes belong to the mesh.
      resources.forEach(r => r.dispose());
      resources.clear();
      root.removeFromParent().clear();
    },
  };
}

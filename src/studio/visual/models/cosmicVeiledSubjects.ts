import * as THREE from 'three';
import type { ArrivalCosmicRig } from './cosmicArrivalSubjects';

const { sin, cos, PI } = Math;
const surface = `
  varying vec3 P,N,V;
  varying vec2 U;
  void main(){
    P=position; U=uv;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`;
const optics = `
  uniform float t,cold,pulse,flash,age;
  uniform sampler2D grain;
  varying vec3 P,N,V;
  varying vec2 U;
  vec3 gilt(){return mix(vec3(.949,.722,.322),vec3(.69,.88,1.),cold);}
  vec3 jade(){return mix(vec3(.157,.784,.549),vec3(.16,.76,.93),cold);}
  vec3 fire(){return mix(vec3(1.,.51,.115),vec3(.09,.59,1.),cold);}
  vec3 pearl(){return mix(vec3(1.,.93,.74),vec3(.81,1.,1.),cold);}
  vec4 light(vec3 c,float density){
    c=clamp(c,0.,1.);
    return vec4(c,clamp(max(density,max(c.r,max(c.g,c.b))),0.,1.));
  }
  float sq(float x){return x*x;}
  float bell(float x){return exp(-x*x);}
  float stroke(float x,float w){
    float px=max(fwidth(x)*.63,.0001);
    return 1.-smoothstep(w-px,w+px,abs(x));
  }
  vec2 noiseAt(vec2 p){return texture2D(grain,p/256.).rg-.5;}
  vec2 cloud(vec2 p){
    mat2 m=mat2(1.6,1.31,-1.31,1.6);
    vec2 f=noiseAt(p); p=m*p;
    f+=.54*noiseAt(p+f); p=m*p;
    return f+.27*noiseAt(p-f)+.14*noiseAt(m*p);
  }
  float wave(float r){
    float d=r-age*2.7;
    return (stroke(d,.013)+.4*stroke(d+.19,.006)+.24*bell(d*8.))*exp(-.53*age);
  }`;

function workshop() {
  const root = new THREE.Group();
  let seed = 1419;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const grain = new THREE.DataTexture(Uint8Array.from({ length: 131072 }, () => rand()*256), 256, 256, THREE.RGFormat);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.minFilter = THREE.LinearMipmapLinearFilter;
  grain.magFilter = THREE.LinearFilter;
  grain.generateMipmaps = grain.needsUpdate = true;
  const uniforms = { grain: { value: grain }, t: { value: 0 }, pulse: { value: 0 },
    flash: { value: 0 }, age: { value: 5 }, cold: { value: 0 } };
  const resources = new Set<THREE.Material | THREE.BufferGeometry | THREE.Texture>([grain]);
  function shader(fragment: string, transparent = true, vertexShader = surface) {
    const m = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader: optics + fragment,
      transparent, premultipliedAlpha: true, depthWrite: !transparent });
    resources.add(m);
    return m;
  }
  function mesh(geo: THREE.BufferGeometry, mat: THREE.ShaderMaterial, order = 0, parent = root) {
    resources.add(geo);
    const obj = new THREE.Mesh(geo, mat);
    obj.renderOrder = order;
    parent.add(obj);
    return obj;
  }
  function motes(count: number, path: string) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: count*3 }, rand), 3));
    resources.add(geo);
    const dust = new THREE.Points(geo, shader(`
      varying vec3 glow;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        gl_FragColor=light(glow*(bell(d*2.25)+.12*bell(d)),0.)*(1.-smoothstep(.72,1.,d));
      }`, true, `
      uniform float t,flash,pulse,cold;
      varying vec3 glow;
      void main(){
        float a=position.x*6.283185, s=position.y, k=position.z;
        vec3 amber=mix(vec3(1.,.65,.21),vec3(.53,.87,1.),cold);
        ${path}
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((32.+67.*pow(fract(position.x*171.+s),9.))/-v.z,1.65,7.);
      }`));
    dust.frustumCulled = false;
    dust.renderOrder = 7;
    root.add(dust);
  }
  function rig(move: (t: number) => void): ArrivalCosmicRig {
    let last = -Infinity, start = -Infinity, pending = false;
    return {
      root,
      triggerFlare() { pending = true; },
      update(t, voicePulse, zeissTint, reducedMotion) {
        if (t < last || reducedMotion) start = -Infinity;
        if (pending && !reducedMotion) start = t;
        pending = false;
        const age = uniforms.age.value = Math.min(t - start, 5);
        uniforms.flash.value = (.27 + .73 * THREE.MathUtils.smoothstep(age, 0, .18))
          * Math.exp(-1.22 * age) * (1 - THREE.MathUtils.smoothstep(age, 3, 5));
        uniforms.cold.value = THREE.MathUtils.clamp(zeissTint, 0, 1);
        uniforms.pulse.value = reducedMotion ? 0 : THREE.MathUtils.damp(uniforms.pulse.value,
          THREE.MathUtils.clamp(voicePulse, 0, 1), 10, t < last ? 1 : t - last);
        last = reducedMotion ? -Infinity : t;
        move(uniforms.t.value = reducedMotion ? 0 : t);
      },
      dispose() {
        resources.forEach(r => r.dispose());
        resources.clear();
        root.removeFromParent().clear();
      },
    };
  }
  return { root, mesh, shader, motes, rig };
}

// Uniform cubic B-spline meridians. The folded surfaces meet across the lathe seam.
function silk(section: number[][], fold: (a: number, r: number, y: number, v: number) => number[]) {
  const knots = [section[0], ...section, section[section.length - 1]];
  const rows = 8 * (knots.length - 3);
  const profile = Array.from({ length: rows + 1 }, (_, j) => {
    const i = Math.min(Math.floor(j/8), knots.length - 4), u = j/8 - i;
    const axis = (k: number) => (knots[i][k]*(1-u)**3 + knots[i+1][k]*(4-6*u*u+3*u**3)
      + knots[i+2][k]*(1+3*u+3*u*u-3*u**3) + knots[i+3][k]*u**3)/6;
    return new THREE.Vector2(axis(0), axis(1));
  });
  const geo = new THREE.LatheGeometry(profile, 160);
  const { position, uv, normal } = geo.attributes;
  for (let i = 0; i < position.count; i++) {
    const [x,y,z] = fold(uv.getX(i)*2*PI, profile[i % profile.length].x, position.getY(i), uv.getY(i));
    position.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  for (let i = 0; i <= rows; i++) {
    const j = position.count - profile.length + i;
    const n = new THREE.Vector3().fromBufferAttribute(normal, i)
      .add(new THREE.Vector3().fromBufferAttribute(normal, j)).normalize();
    normal.setXYZ(i,n.x,n.y,n.z).setXYZ(j,n.x,n.y,n.z);
  }
  return geo;
}

const eclipse = `
  void main(){
    float r=length(P.xy), d=r-3.04;
    vec2 dir=P.xy/max(r,.01);
    vec2 f=cloud(dir*12.+.06*t+P.xy*.9);
    vec2 rays=cloud(dir*77.+2.*f+.13*t);
    float beam=length(dir-vec2(-.8,.6));
    float lobe=.37+.75*bell(beam*2.4)+.48*bell((2.-beam)*7.);
    float gain=(1.+.38*pulse+.96*flash)*lobe;
    float fringe=d-.04*f.x-.019*rays.x;
    float plume=exp(-abs(fringe)*(2.6+1.6*f.y))*sq(.69+.65*f.x+.43*rays.y);
    float disc=1.-smoothstep(-.012,.012,d);
    vec3 c=fire()*gain*(plume*(1.-disc)+.94*exp(-abs(d)*12.));
    c+=pearl()*gain*(1.9*stroke(d,.017)+.82*exp(-abs(fringe)*36.));
    vec2 gem=P.xy-vec2(-2.432,1.824);
    float star=2.7*exp(-length(gem)*5.)+exp(-abs(gem.y)*78.-abs(gem.x)*1.8);
    c+=pearl()*(star*gain+wave(d)*smoothstep(0.,.1,d));
    gl_FragColor=light(c,disc)*(1.-smoothstep(4.5,5.55,r));
  }`;

const dial = `
  void main(){
    float r=length(P.xy), a=atan(P.y,P.x), d=r-3.68;
    float bars=stroke(sin(90.*a),.12)*stroke(d-.065,.031);
    float hour=stroke(sin(12.*a),.018)*stroke(d-.104,.094);
    float line=stroke(d,.007)+.42*stroke(d+.049,.004);
    float gleam=.67+.29*sin(5.*a+.13*t);
    gl_FragColor=light((gilt()*(line+.67*bars)+pearl()*hour)*gleam*(1.+pulse+flash),0.);
  }`;

const cloth = `
  void main(){
    vec3 n=normalize(N), eye=normalize(V);
    float edge=1.-clamp(dot(n,eye),0.,1.);
    float side=pow(abs(n.x),3.);
    vec2 f=cloud(P.xy*vec2(16.,2.));
    float sheen=sq(max(0.,dot(n,normalize(vec3(-.92,.55,.09)))));
    float silk=.065+.19*side+.53*sheen+.61*pow(edge,4.)+.24*max(n.y,0.);
    vec3 c=vec3(.012,.014,.028)+mix(fire(),gilt(),.43)*silk*(.75+.28*f.x);
    c+=vec3(.13,.14,.21)*sq(max(0.,n.x+.22*n.y));
    c+=pearl()*(.56*pow(edge,6.)+.24*sq(sheen));
`;

export function createVeiledSovereignRig(): ArrivalCosmicRig {
  const { root, mesh, shader, rig, motes } = workshop();
  mesh(new THREE.CircleGeometry(5.6,160), shader(eclipse), 1).position.set(0,.85,-2.5);
  const orbit = [1,1.14].map(scale => {
    const ring = mesh(new THREE.RingGeometry(3.55,3.98,256), shader(dial), 2);
    ring.position.set(0,.85,-2.4);
    ring.scale.setScalar(scale);
    return ring;
  });
  const robe = new THREE.Group();
  root.add(robe);
  mesh(new THREE.CircleGeometry(1.55,96), shader(`
    void main(){
      float r=length(P.xy), d=r-.912-.022*pulse;
      float horn=smoothstep(-.64,.94,P.y+.31*P.x);
      float e=stroke(d,.034*horn)+.49*stroke(d-.101,.006)+.56*exp(-abs(d)*6.);
      vec3 c=(pearl()*e*horn+fire()*.31*bell((r-.61)*2.6))*(1.+.45*pulse+flash);
      gl_FragColor=light(c,0.)*(1.-smoothstep(1.2,1.53,r));
    }`),3,robe).position.set(0,2.06,-.59);
  mesh(new THREE.CircleGeometry(2.7,96), shader(`
    void main(){
      vec2 p=P.xy;
      vec2 f=cloud(p*vec2(1.85,1.3)+vec2(0.,t*.11));
      vec2 v=cloud(p*vec2(6.,3.)+f*2.7);
      float fog=sq(.54+f.x+.34*v.y)*bell(p.x+.34*f.y)*bell(p.y+.35*v.x);
      gl_FragColor=light(gilt()*fog*(.49+flash),0.)*(1.-smoothstep(1.7,2.65,length(p)));
    }`),6).position.set(0,-3.04,1.1);
  const train = shader(cloth+`
    float h=(P.y+4.23)/5.96;
    float fade=smoothstep(0.0, 0.28, h);
    float ash=smoothstep(.04,.31,h+.17*f.x+.06*f.y);
    float piping=abs(sin(U.x*3.141593))-.133-.03*sin(P.y);
    c+=gilt()*(.62*stroke(piping,.002)+.32*stroke(piping+.014,.001));
    c*=.93-.54*smoothstep(.14,1.38,P.y);
    c+=gilt()*(1.-ash)*(.34+side+flash);
    gl_FragColor=light(c,1.)*fade*(.22+.78*ash);
  }`);
  train.depthWrite = true;
  mesh(silk([[1.1,-4.32],[.92,-3.9],[.76,-2.51],[.64,-1.5],[.55,.07],[.89,1.19],[.62,1.49],[.14,1.71]],
    (a,r,y,v) => {
      const u=a+.14*sin(y+a)+.21*v;
      const b=r*(1+.096*sin(13*u)+.054*sin(21*u+.61)+.078*cos(7*u+y));
      return [b*sin(a)+.11*sin(y*1.14)*(1-v),y,.75*b*cos(a)];
    }),train,4,robe);
  const mantle = mesh(silk([[1.02,.16],[1.06,.22],[1.04,.89],[.97,1.2],[.86,1.35],[.44,1.56],[.3,1.73]],
    (a,r,y,v) => {
      const b=r*(1+.05*cos(11*a+2*v)+.033*sin(17*a-3*v));
      const sag=(.39*sin(a)-.39*cos(2*a+.71))*(1-v);
      return [b*sin(a),y+sag,.86*b*cos(a)];
    }),shader(cloth+`
      float border=stroke(U.y-.027,.011)+.54*stroke(U.y-.072,.004);
      float flute=U.y*34.+P.x*2.+1.2*sin(9.*U.y+P.x);
      c*=(.73+.33*cos(flute))*(1.-.7*smoothstep(.55,.9,U.y));
      border+=.26*stroke(U.y-.15,.003)*step(.15,sin(U.x*440.));
      gl_FragColor=light(gl_FrontFacing ? c+gilt()*border : vec3(.022,.016,.028),1.);
    }`),5,robe);
  mantle.material.side = THREE.DoubleSide;
  mantle.material.depthWrite = true;
  // Turn the lathe toward the viewer, rolling its lip back into an unlit cavity.
  const hood = silk([[0,-.55],[.49,-.39],[.59,.14],[.54,.49],[.423,.69],[.35,.67],[.29,.43],[.19,.32],[0,.3],[0,.3]],
    (a,r,z) => {
      const b=r*(1+.41*cos(a)+.071*cos(7*a+.5)+.038*sin(5*a+z));
      return [b*sin(a),z-.19*r*cos(a),r*(1.46*cos(a)+.07*sin(3*a)+.19*cos(2*a))];
    });
  const cowl = mesh(hood,shader(cloth+`
    float lip=stroke(U.y-.484,.012)+.42*stroke(U.y-.44,.005);
    c=(c*.78+gilt()*.47*lip)*(1.-smoothstep(.51,.68,U.y));
    gl_FragColor=light(c,1.);
  }`),6,robe);
  cowl.material.depthWrite = true;
  cowl.rotation.x = PI/2;
  cowl.position.set(0,1.98,.12);
  motes(3100,`
    float h=fract(k+.093*t+.031*s*t);
    float r=(.38+.68*s+.52*h*h+flash*.72)*(.81+.2*cos(a*7.));
    a+=.29*sin(h*5.+s)+.32*flash;
    vec3 p=vec3(r*cos(a)+.21*sin(h*6.),-1.21-3.49*h,r*sin(a)*.74+.36);
    glow=mix(amber,vec3(1.),.56*s)*sin(h*3.14159)*(.67+s+flash);
  `);
  return rig(t => {
    robe.position.y = .066*sin(t*.54);
    robe.rotation.y = -.28+.093*sin(.21*t);
    orbit[0].rotation.set(.4,-.23,.03*t);
    orbit[1].rotation.set(-.56,.36,-.022*t);
  });
}

const metal = `
  void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float a=atan(P.x,P.z);
    float key=.5+.5*cos(5.*a+.5+ref.x*2.);
    float strip=bell(8.*(ref.y+.52*ref.x-.22));
    float shine=pow(max(0.,1.-abs(dot(n,eye))),3.);
    float brush=noiseAt(vec2(length(P.xz)*184.,P.y*26.)).x;
    float tick=stroke(sin(a*90.),.13)+stroke(sin(a*18.),.034);
    `;

function lathe(section: number[][], segments = 144) {
  return new THREE.LatheGeometry(section.map(([x,y]) => new THREE.Vector2(x,y)),segments);
}

export function createChronoJadeRingRig(): ArrivalCosmicRig {
  const { root, mesh, shader, rig, motes } = workshop();
  const brass = shader(metal+`
    vec3 c=gilt()*(.12+.67*key+.18*brush)+pearl()*(.75*strip+.36*shine);
    gl_FragColor=light(c,1.);
  }`,false);
  const stone = shader(metal+`
    float vein=cloud(P.xz*4.2+P.y).x;
    vec3 c=jade()*(.19+.59*key+.54*vein)+pearl()*(.43*strip+.28*shine);
    float track=abs(abs(U.y-.375)-.25);
    c+=gilt()*(tick*stroke(track,.045)*(.45+pulse+flash)+.63*stroke(track-.073,.006));
    gl_FragColor=light(c,1.);
  }`,false);
  const hoops = [3.87,3.32,2.81].map((r,i) => {
    const frame = new THREE.Group();
    root.add(frame);
    const w=i===1?.098:.153;
    const profile=[[-1,-.66],[-.72,-1],[.72,-1],[1,-.66],[1,.66],[.72,1],[-.72,1],[-1,.66],[-1,-.66]];
    mesh(lathe(profile.map(([x,y])=>[r+w*x,w*y]),240),i===1?brass:stone,0,frame).rotation.x=PI/2;
    for (const sign of [-1,1]) {
      mesh(new THREE.TorusGeometry(r+sign*w,.029,8,224),brass,0,frame);
      const pivot = mesh(new THREE.SphereGeometry(.183,24,16),brass,0,frame);
      pivot.position.x = sign*r;
      pivot.scale.x = 1.46;
      mesh(new THREE.TorusGeometry(.139,.031,10,40),brass,0,frame).position.set(sign*r,0,.158);
      mesh(new THREE.OctahedronGeometry(.14),stone,0,frame).position.set(sign*r,0,.17);
    }
    const marks = mesh(new THREE.RingGeometry(3.55,3.98,256),shader(dial),3,frame);
    marks.scale.setScalar((r-w-.22)/3.68);
    return frame;
  });
  const glass = shader(`
    void main(){
      vec3 n=normalize(cross(dFdx(V),dFdy(V))), eye=normalize(V);
      float edge=sq(1.-abs(dot(n,eye)));
      vec3 ray=refract(-eye,n,.69);
      float facet=bell((ray.x+.14*ray.y-.14)*21.);
      float stripe=bell((ray.x+.46*ray.y+.29)*34.);
      float rim=stroke(abs(P.y)-1.77,.012);
      float caustic=bell((abs(P.y)-1.39-.56*ray.y-.18*sin(9.*ray.x))*38.);
      rim+=.61*caustic+.36*stroke(abs(P.y)-1.69,.008);
      vec3 c=jade()*(.063+.44*edge+.34*stripe)+pearl()*(.28*facet+.51*edge+rim);
      gl_FragColor=light(c,.123+edge);
    }`);
  glass.side = THREE.DoubleSide;
  const half = [[.106,0],[.111,.19],[.16,.33],[.4,.62],[.89,1.13],[1.04,1.39],[1.06,1.62],[.98,1.87]];
  const vessel = mesh(lathe([...half.slice(1).reverse().map(([r,y])=>[r,-y]),...half],20),glass,5);
  for (const side of [-1,1]) {
    const cap = lathe([[.83,1.83],[1.07,1.83],[1.12,1.88],[1.12,1.93],[1.04,1.96],
      [1.01,2.02],[1.07,2.05],[1.07,2.08],[.84,2.08],[.83,1.83]]);
    mesh(cap,brass).rotation.x=side>0?0:PI;
    mesh(new THREE.TorusGeometry(1.051,.045,12,128),stone).rotateX(PI/2).position.y=side*2;
  }
  // A shallow granular basin feeds a narrow caustic at the throat.
  mesh(lathe([[.94,-1.84],[.92,-1.68],[.56,-1.63],[.25,-1.53],[.06,-1.35],[0,-1.27]]),shader(`
    void main(){
      vec2 grit=noiseAt(P.xz*44.+.32*t);
      float d=length(P.xz);
      float heat=.4+.53*grit.y+.14*sin(23.*d+t)+.53*bell(d*3.);
      gl_FragColor=light(mix(gilt(),jade(),.3+grit.x*.49)*heat,.88);
    }`),4);
  mesh(new THREE.CircleGeometry(1.42,64),shader(`
    void main(){
      float r=length(P.xy);
      float e=.61*exp(-7.*r)+.37*exp(-abs(P.y)*87.-abs(P.x)*2.9);
      gl_FragColor=light(pearl()*e*(1.+pulse+flash),0.)*(1.-smoothstep(.85,1.4,r));
    }`),8).position.z=.21;
  mesh(new THREE.CircleGeometry(5.35,128),shader(`
    void main(){
      float r=length(P.xy), y=P.y;
      vec2 q=vec2(P.x,y-.18*t);
      vec2 f=cloud(q*vec2(2.6,1.9));
      vec2 w=cloud(q*6.+2.8*f);
      float plume=bell((P.x+.69*f.x)/(1.+.52*y*y))*bell((y-2.67)*1.24);
      float base=bell(P.x*.96)*bell((y+1.62)*3.);
      float dust=sq(.57+f.y+.31*w.x);
      float core=exp(-abs(P.x)*7.)*bell(y*.68);
      vec3 c=jade()*(plume*dust+.22*bell((r-3.5)*1.24)+.34*base);
      c+=gilt()*(.49*base+.42*plume*dust+.69*core)*(1.+pulse+flash);
      gl_FragColor=light(c,0.)*(1.-smoothstep(4.,5.3,r));
    }`),1).position.z=-1.24;
  motes(6100,`
    float h=fract(k+t*(.112+.089*s));
    float y=-1.68+h*5.48;
    float spread=.035+smoothstep(.17,1.64,abs(y))*.77+max(0.,y-1.86)*.81;
    a+=.54*t+2.*h+flash;
    float r=spread*(.88*s*s+.081*sin(7.*a+y));
    if(s>.965) r=1.24+.29*cos(a*3.+t)+.34*h;
    vec3 p=vec3(r*sin(a),y,r*cos(a));
    vec3 mint=mix(vec3(.13,1.,.61),vec3(.11,.87,1.),cold);
    glow=mix(amber,mint,step(.72,fract(s*15.)))*(.76+.53*sin(53.*s)+pulse+flash)
      *smoothstep(0.,.04,h)*(1.-smoothstep(.71,1.,h));
  `);
  mesh(new THREE.CircleGeometry(5.14,128),shader(`
    void main(){
      float r=length(P.xy);
      gl_FragColor=light(mix(gilt(),jade(),.37)*wave(r),0.)*(1.-smoothstep(4.,5.12,r));
    }`),8).position.z=2.76;
  return rig(t => {
    vessel.rotation.y=.18*t;
    hoops[0].rotation.set(.26+.12*sin(t*.12),-.28,.082*t);
    hoops[1].rotation.set(-.61,.5+.18*cos(t*.13),-.126*t);
    hoops[2].rotation.set(.29+.094*sin(t*.15),.68,.154*t);
  });
}

import * as THREE from 'three';
import type { CosmicBackdropMode } from './cosmicModels';
import { diagramOptics, randomSequence } from './overseerExtraShots';

export interface GlassNebulaEyeRig {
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
const light = { ...additive, premultipliedAlpha: true };
type Uniforms = Record<string, THREE.IUniform>;
const optics = `
  uniform float time, power, zeiss, focus;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 brass(){return mix(vec3(1.,.61,.26),vec3(.21,.74,1.),zeiss);}
  vec3 pearl(){return mix(vec3(1.,.89,.68),vec3(.72,.93,1.),zeiss);}
  vec4 glow(vec3 rgb){
    vec3 c=clamp(power*rgb,0.,1.);
    return vec4(c,composite?max(c.r,max(c.g,c.b)):0.);
  }
  float line(float d,float w){
    float px=max(.00001,.6*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }
  float tick(float x,float w){
    float px=max(.001,fwidth(x));
    return (1.-smoothstep(w-.55*px,w+.55*px,abs(fract(x+.5)-.5)))*(1.-smoothstep(.59,1.22,px));
  }
  vec3 studio(vec3 r){
    float key=exp(-sq(3.9*(r.x+.43*r.y+.31)));
    float strip=exp(-sq(16.*(r.y-.23*r.x-.38)));
    float rim=exp(-sq(6.*(r.z+.45)));
    return pearl()*(.09+.84*key+1.5*strip)+vec3(.49,.74,1.)*(rim+.11*(r.y+1.));
  }`;

const surface = `
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;

function lathe(section: number[][]) {
  return new THREE.LatheGeometry(section.map(([r,z]) => new THREE.Vector2(r,z)),224).rotateX(Math.PI/2);
}

function housing(root: THREE.Group, uniforms: Uniforms) {
  const metal = new THREE.ShaderMaterial({
    uniforms, vertexShader: surface, fragmentShader: `${optics}
      varying vec2 coord;
      varying vec3 P,N,V;
      void main(){
        float r=length(P.xy), z=P.z, a=coord.x;
        vec3 n=normalize(N), eye=normalize(V);
        float grip=smoothstep(3.43,3.49,r);
        float flute=a*180.;
        float detail=1.-smoothstep(.35,1.,fwidth(flute));
        vec3 tangent=normalize(cross(n,eye)+vec3(.00001));
        n=normalize(n+.34*grip*detail*sin(6.283185*flute)*tangent);
        vec3 flash=studio(reflect(-eye,n));
        float graze=sq(1.-abs(dot(n,eye)));
        float brush=.045*sin(382.*(r+z))/(1.+fwidth(r+z)*65.);
        float lip=max(line(r-2.758,.042),line(r-3.264,.038))*step(.74,z);
        float band=max(max(lip,line(z+.83,.057)),line(z-.42,.038));
        float scale=step(.8,z)*step(2.82,r)*step(r,3.19);
        vec3 alloy=mix(vec3(.12,.145,.19),mix(brass(),pearl(),.24),max(band,.18*scale));
        vec3 c=alloy*(.23+flash+brush)+pearl()*(graze*.19+.22*sq(flash.r));
        c*=1.-grip*(.26+.26*detail*cos(6.283185*flute));
        float ticks=max(tick(a*360.,.10)*smoothstep(3.03,3.09,r),tick(a*72.,.038)*step(2.96,r));
        ticks=max(ticks,tick(a*12.,.009)*step(2.87,r));
        float vernier=tick(a*132.,.07)*step(r,2.935)*step(abs(fract(a*12.+.5)-.5),.31);
        c=mix(c,pearl()*.96,max(ticks,vernier)*scale);
        c+=brass()*line(r-2.954,.004)*scale*.66;
        c+=pearl()*tick(a*4.,.004)*step(3.31,r)*step(.61,z);
        // Concentric tool marks and a recessed six-screw retaining plate on the reverse.
        float back=step(z,-1.31);
        float race=line(r-2.37,.13);
        vec2 seat=vec2(r-2.37,(fract(a*6.+.5)-.5)*2.48);
        float screw=length(seat);
        vec3 plate=c*(.48+.034*cos(r*162.)-.23*race);
        plate+=brass()*(.39*line(abs(r-2.37)-.13,.009)+.57*line(screw-.075,.012));
        plate+=pearl()*.26*line(screw,.061)*(1.-line(seat.x+.52*seat.y,.014));
        c=mix(c,plate,back);
        gl_FragColor=vec4(c*power,1.);
      }`,
  });
  const shell = lathe([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3.,-1.3],
    [3.,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],
    [3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],
    [3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],
    [2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);
  attach(root,new THREE.Mesh(shell,metal));
  const collar = lathe([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],
    [3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],
    [2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);
  return attach(root,new THREE.Mesh(collar,metal));
}

// The trailing edge slips underneath the next leaf. The overlapping portion
// travels inside the barrel while the leading bevel sweeps across the pupil.
function diaphragm(root: THREE.Group, uniforms: Uniforms) {
  const material = new THREE.ShaderMaterial({
    uniforms, side: THREE.DoubleSide,
    vertexShader: `
      uniform float focus;
      varying vec2 coord;
      varying vec3 V,N;
      void main(){
        // Concentrate the first row and column of vertices on the metal bevel.
        coord=max(vec2(0.),(uv-vec2(.052,.026))/vec2(.948,.974));
        float inner=1.81+.47*focus+.12*(coord.x-.38)*(coord.x-.38);
        float r=mix(inner,2.82,coord.y);
        float a=.706*coord.x+.76*(r-2.82)+.14*focus;
        vec2 radial=vec2(cos(a),sin(a));
        vec2 tangent=vec2(-radial.y,radial.x);
        vec2 bevel=1.-step(vec2(.001),coord);
        vec3 p=vec3(r*radial,.35-.11*coord.x-.04*coord.y-.012*max(bevel.x,bevel.y));
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 v=m*vec4(p,1.);
        V=-v.xyz;
        N=mat3(m)*vec3((.13-.6*bevel.x)*tangent+(.67*bevel.x-.61*bevel.y-.11)*radial,1.);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${optics}
      varying vec2 coord;
      varying vec3 V,N;
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        vec3 flash=studio(reflect(-eye,n));
        float d=min(coord.x,coord.y);
        float edge=line(d,.009);
        float occlusion=1.-smoothstep(.5,.75,coord.x)*.83;
        vec3 c=vec3(.041,.059,.093)+flash*(.10+.16*coord.y);
        c*=occlusion*(1.-.72*smoothstep(.55,1.,coord.y));
        c+=edge*(pearl()*.36+.38*flash)+vec3(.04,.33,.41)*exp(-coord.y*13.);
        gl_FragColor=vec4(c*power,1.);
      }`,
  });
  const leaves = attach(root,new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1,16,24),material,12));
  for (let i=0;i<12;i++) leaves.setMatrixAt(i,new THREE.Matrix4().makeRotationZ(i*Math.PI/6));
  leaves.boundingSphere = new THREE.Sphere(new THREE.Vector3(),3);
  return leaves;
}

// A repeating two-channel noise field keeps all three optical depths filterable at phone scale.
function chamber(root: THREE.Group, uniforms: Uniforms) {
  const rand = randomSequence();
  const noise = new THREE.DataTexture(Uint8Array.from({ length: 256*256*2 },() => rand()*256),
    256,256,THREE.RGFormat);
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping;
  noise.magFilter = THREE.LinearFilter;
  noise.minFilter = THREE.LinearMipMapLinearFilter;
  noise.generateMipmaps = noise.needsUpdate = true;
  attach(root,new THREE.Mesh(new THREE.CircleGeometry(2.66,160),new THREE.ShaderMaterial({
    uniforms: { ...uniforms, grain: { value: noise } }, vertexShader: surface,
    fragmentShader: `${optics}
      varying vec3 P,localEye;
      uniform sampler2D grain;
      vec2 dust(vec2 p){return texture2D(grain,p/256.).rg-.5;}
      mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      vec2 gas(vec2 p){
        mat2 m=mat2(1.63,1.31,-1.31,1.63);
        vec2 f=.58*dust(p);
        p=m*p; f+=.32*dust(p+f);
        p=m*p; f+=.19*dust(p+f);
        p=m*p; f+=.11*dust(p);
        return f+.062*dust(m*p);
      }
      void main(){
        vec2 ray=normalize(localEye).xy;
        vec2 p=(P.xy+.79*ray)*.59;
        vec2 q=spin(-.49-time*.017)*p*vec2(.91,1.18);
        float r=length(q);
        vec2 curl=spin(1.8*r+.021*time)*q;
        vec2 flow=gas(curl*3.1+.083*time);
        vec2 hot=gas(9.*curl+2.6*flow+.58*ray-.057*time);
        vec2 cold=gas(17.*q-3.1*flow-.95*ray+.043*time);
        float ring=r-.685+.21*flow.x+.119*hot.y+.036*cold.x;
        float folds=ring+.05*hot.x-.042*cold.y+.052*q.x;
        float veil=exp(-sq(3.9*ring));
        float lace=exp(-abs(folds)*39.)+.68*exp(-abs(ring+.099)*52.);
        float jets=sq(.67+hot.y+.42*flow.y);
        vec3 c=vec3(.006,.011,.036)+vec3(.055,.058,.17)*sq(.63+cold.y);
        c+=mix(vec3(.73,.071,.055),vec3(1.,.51,.19),(1.-smoothstep(-.12,.07,ring)))
           *(.52*veil+.55*lace)*jets;
        float lagoon=r-.36+.118*flow.y+.092*hot.x;
        vec3 ion=mix(vec3(.012,.19,.44),vec3(.046,1.,.75),smoothstep(-.36,.34,flow.x+hot.y));
        c+=ion*(.52*exp(-sq(lagoon*3.8))+.43*exp(-abs(lagoon)*22.))*(.77+cold.x);
        c+=vec3(.42,.93,1.)*exp(-r*5.2)*(.61+.51*hot.y);
        c*=1.-.78*smoothstep(.15,.55,cold.y+.41*flow.x);
        c+=vec3(.91,.97,1.)*(1.8*exp(-r*118.)+.44*exp(-r*18.));
        c+=vec3(.36,.63,.94)*exp(-abs(q.y)*265.-abs(q.x)*9.);
        gl_FragColor=vec4(c*power*(1.-smoothstep(2.27,2.64,length(P.xy))),1.);
      }`,
  })),0,0,-.64);

  const stars = new Float32Array(530*3);
  for (let i=0;i<stars.length;i+=3) {
    const a=rand()*Math.PI*2, r=2.45*Math.sqrt(rand());
    stars.set([r*Math.cos(a),r*Math.sin(a),rand()*.78-.61],i);
  }
  const geo = new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(stars,3));
  const jewels = attach(root,new THREE.Points(geo,new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `uniform float time; float sq(float x){return x*x;}
      varying vec3 heat;
      void main(){
        float s=fract(123.54*position.z);
        vec3 p=position;
        float a=time*(.021+.019*p.z);
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.z+=.027*sin(time*.27+18.*s);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((37.+181.*sq(sq(s)))*length(modelViewMatrix[0].xyz)/-v.z,2.,18.);
        heat=mix(vec3(.49,.81,1.),vec3(1.,.78,.53),fract(s*97.))*(.39+1.6*s*s);
      }`,
    fragmentShader: `${optics}
      varying vec3 heat;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float g=exp(-28.*r)+.16*exp(-4.*r)+.24*exp(-39.*min(p.x,p.y)-3.*r);
        gl_FragColor=glow(heat*g*(1.-smoothstep(.56,.94,r)));
      }`,
  })));
  jewels.renderOrder = 2;
  return noise;
}

function meniscus(root: THREE.Group, uniforms: Uniforms) {
  // Two spherical surfaces with different curvatures separate the primary and ghost reflections.
  for (const front of [false,true]) {
    const radius=front ? 3.32 : 3.76, rim=front ? .78 : .55;
    const cap = new THREE.SphereGeometry(radius,160,40,0,Math.PI*2,0,Math.asin(2.66/radius))
      .rotateX(Math.PI/2).translate(0,0,rim-Math.sqrt(radius*radius-2.66*2.66));
    const lens = attach(root,new THREE.Mesh(cap,new THREE.ShaderMaterial({
      uniforms, transparent: true, premultipliedAlpha: true, depthWrite: false,
      defines: { PRIMARY: front ? 1 : 0 }, vertexShader: surface,
      fragmentShader: `${optics}
        varying vec3 P,N,V;
        void main(){
          vec3 n=normalize(N), eye=normalize(V);
          vec3 r=reflect(-eye,n);
          float angle=clamp(dot(n,eye),0.,1.);
          float edge=1.-angle;
          // Round-trip phase through MgF2 (n=1.38), sampled at 640, 535 and 450 nm.
          float path=2.*(315.+29.*P.y+53.*float(PRIMARY))*sqrt(1.38*1.38-1.+angle*angle);
          vec3 phase=.5+.5*cos(6.283185*path/vec3(640.,535.,450.));
          vec3 film=mix(vec3(.48,.16,1.),vec3(.09,.97,.66),phase.g);
          film=mix(film,vec3(1.,.68,.22),phase.r*(1.-phase.b));
          vec2 b=mat2(.93,.367,-.367,.93)*r.xy+vec2(.72,-.22);
          float pane=line(b.x,.086)*line(b.y,.43)*(1.-line(b.y-.19,.016));
          pane+=line(b.x-.124,.012)*line(b.y,.43);
          float key=pane*smoothstep(-.05,.21,r.z)*(.53+.81*b.y);
          float rim=exp(-sq((r.z+.42)*13.))*smoothstep(-.17,.92,r.x);
          float fresnel=.026+.91*sq(edge)*edge;
          vec3 c=film*(.025+fresnel*(.32+.81*rim)+.13*sq(edge));
          c+=mix(film,pearl(),.69)*(.38*key+.18*rim*edge);
          c+=vec3(.36,.63,1.)*.053*exp(-sq(3.*(r.x-.43*r.y-.38)));
          float alpha=clamp(.042+fresnel+.25*key,.0,1.);
          gl_FragColor=vec4(c*power,max(alpha,max(c.r,max(c.g,c.b))*power))*(PRIMARY==1?1.:.32);
        }`,
    })));
    lens.renderOrder = front ? 4 : 3;
  }
}

function calibration(root: THREE.Group, uniforms: Uniforms) {
  const scale = attach(root,new THREE.Mesh(new THREE.RingGeometry(3.64,4.14,280),new THREE.ShaderMaterial({
    ...light, side: THREE.DoubleSide, forceSinglePass: true, uniforms, vertexShader: surface,
    fragmentShader: `${optics}
      varying vec3 P;
      void main(){
        float r=length(P.xy);
        float a=atan(P.y,P.x)/6.283185;
        float d=abs(fract(a*4.+.5)-.5);
        float arm=line(r-3.85,.007)*(1.-smoothstep(.24,.25,d));
        float bar=line(d-.245,.0019)*line(r-3.86,.068);
        float marks=tick(a*120.,.064)*line(r-3.947,.033)*step(d,.24);
        float zero=tick(a*4.,.0018)*line(r-3.876,.137);
        vec3 c=brass()*(arm*.62+marks*.49)+pearl()*(bar+zero)*.91;
        gl_FragColor=glow(c);
      }`,
  })),0,0,.49);
  const aura = attach(root,new THREE.Mesh(new THREE.PlaneGeometry(10.8,10.8),new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float s=length(modelViewMatrix[0].xyz), depth=-v.z;
        v.z-=4.2*s;
        v.xy=(v.xy+p*s)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${optics}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.65) discard;
        vec3 tint=mix(vec3(.11,.38,.72),brass(),.5+.1*p.y);
        float halo=.23*exp(-abs(r-3.31)*3.)+.038*exp(-sq(r-3.4));
        gl_FragColor=glow(tint*halo*(1.-smoothstep(3.77,4.65,r)));
      }`,
  })));
  aura.renderOrder = 1;
  return scale;
}

export function createGlassNebulaEyeRig(): GlassNebulaEyeRig {
  const root = new THREE.Group();
  const u = { time: { value: 0 }, power: { value: 1 }, zeiss: { value: 0 },
    focus: { value: 0 }, composite: { value: false } };
  const collar = housing(root,u), leaves = diaphragm(root,u), noise = chamber(root,u);
  meniscus(root,u);
  const scale = calibration(root,u);
  const resources = new Set<THREE.BufferGeometry | THREE.Material>();
  root.traverse(obj => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) resources.add(obj.geometry).add(obj.material);
  });
  return {
    root,
    update({ t, mode, voiceLevel, az, el, zeissTint = 0, transparentComposite = false, reducedMotion }) {
      const sleep = mode === 'hibernation', radio = mode === 'radio';
      const time = reducedMotion ? 0 : t * (sleep ? .13 : mode === 'wake' ? 1.32 : 1);
      const voice = reducedMotion ? 0 : THREE.MathUtils.clamp(voiceLevel,0,1);
      u.time.value = time;
      u.power.value = (sleep ? .62 : radio ? 1.08 : 1) + .11*voice;
      u.zeiss.value = THREE.MathUtils.clamp(zeissTint,0,1);
      u.focus.value = .18+.17*Math.sin(time*.49)+.64*voice;
      u.composite.value = transparentComposite;
      root.scale.setScalar(sleep ? .68 : radio ? .87 : 1);
      root.rotation.set(el+.13+.03*Math.sin(time*.18),az-.32+.063*Math.sin(time*.23),-.16,'YXZ');
      collar.rotation.z = .25*u.focus.value;
      scale.rotation.z = .21+.044*Math.sin(time*.27);
    },
    dispose() {
      leaves.dispose();
      noise.dispose();
      resources.forEach(r => r.dispose());
      resources.clear();
      root.removeFromParent().clear();
    },
  };
}

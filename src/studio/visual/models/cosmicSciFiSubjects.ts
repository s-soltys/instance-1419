import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { GlassNebulaEyeRig } from './glassNebulaEye';
import { diagramOptics, randomSequence } from './overseerExtraShots';

export type CosmicSciFiRig = GlassNebulaEyeRig;
export type TrisolDropletRig = GlassNebulaEyeRig;
export type DuneCitadelRig = GlassNebulaEyeRig;

const { attach, additive } = diagramOptics;
const { PI, sin, cos } = Math, tau = PI * 2;
const light = { ...additive, premultipliedAlpha: true };
type Uniforms = Record<string, THREE.IUniform>;

const COMMON_GLSL = `
  uniform float time, power, zeiss, voice;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 unit(vec3 v){return v*inversesqrt(max(1e-5,dot(v,v)));}
  vec3 warmGold(){return mix(vec3(1.,.64,.24),vec3(.24,.78,1.),zeiss);}
  vec3 warmPearl(){return mix(vec3(1.,.90,.68),vec3(.74,.94,1.),zeiss);}
  vec4 emitGlow(vec3 rgb){
    vec3 c=clamp(rgb*power,0.,1.);
    return vec4(c,composite?min(1.,max(c.r,max(c.g,c.b))):0.);
  }
  float hash2(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise2(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);
  }
  float fbm2(vec2 p){
    float v=.54*noise2(p); p=mat2(1.62,1.24,-1.24,1.62)*p;
    v+=.28*noise2(p); p=mat2(1.62,1.24,-1.24,1.62)*p;
    return v+.13*noise2(p)+.05*noise2(p*2.1);
  }
  float lineAA(float d,float w){
    float px=max(1e-4,.65*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }
  float tickAA(float x,float w){
    float px=max(1e-3,fwidth(x));
    return (1.-smoothstep(w-.5*px,w+.5*px,abs(fract(x+.5)-.5)))*(1.-smoothstep(.55,1.15,px));
  }`;

const SURF_VERT = `
  varying vec3 P,N,V,localN,localV;
  varying vec2 coord;
  void main(){
    P=position; coord=uv; localN=normal;
    N=normalMatrix*normal;
    vec4 mv=modelViewMatrix*vec4(position,1.);
    V=-mv.xyz;
    localV=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*mv;
  }`;

const BILLBOARD_VERT = `
  uniform float bSize, bZShift;
  varying vec2 bp;
  void main(){
    bp=position.xy;
    vec4 c=modelViewMatrix[3];
    float s=length(modelViewMatrix[0].xyz), d=max(1e-4,-c.z);
    c.z+=bZShift*s;
    c.xy=(c.xy+position.xy*bSize*s)*(-c.z/d);
    gl_Position=projectionMatrix*c;
  }`;

function makeLathe(pts: readonly [number, number][], segs = 160, axisZ = true): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
  return axisZ ? g.rotateX(PI / 2) : g;
}

function makeDisposer(root: THREE.Group): () => void {
  const res = new Set<THREE.BufferGeometry | THREE.Material>();
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
      res.add(obj.geometry);
      if (Array.isArray(obj.material)) obj.material.forEach((m) => res.add(m));
      else res.add(obj.material);
    }
  });
  return () => {
    res.forEach((r) => r.dispose());
    res.clear();
    root.removeFromParent().clear();
  };
}

/**
 * Three-Sun Syzygy & Chrome Teardrop:
 * Three distinct stars in a chaotic-yet-hypnotic 3-body dance surrounding a sculpted
 * mirror-chrome relativistic teardrop probe reflecting all three suns across its hull.
 */
export function createTrisolDropletRig(): TrisolDropletRig {
  const root = new THREE.Group();
  const sunPosLocal = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const sunCols = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const u: Uniforms = {
    time: { value: 0 }, power: { value: 1 }, zeiss: { value: 0 }, voice: { value: 0 }, composite: { value: false },
    uSunPos: { value: sunPosLocal }, uSunCol: { value: sunCols },
  };

  // Sculpted C2-smooth relativistic teardrop solid of revolution (needle tail -> plump hemisphere nose).
  const profile: [number, number][] = [];
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * PI;
    profile.push([Math.max(0.0004, 1.38 * sin(a) * Math.pow(sin(a * 0.5), 1.52)), -0.36 - 2.02 * cos(a)]);
  }
  const probe = attach(root, new THREE.Group(), 0, -0.06, 0.35);
  attach(probe, new THREE.Mesh(makeLathe(profile, 180, false), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: SURF_VERT,
    fragmentShader: `${COMMON_GLSL}
      uniform vec3 uSunPos[3], uSunCol[3];
      varying vec3 P, localN, localV;
      void main(){
        vec3 n=unit(localN), v=unit(localV), r=reflect(-v,n);
        float ndv=clamp(dot(n,v),0.,1.), fres=.58+.42*pow(1.-ndv,2.6);
        // High-contrast liquid-mercury chrome reflection dome (silver sky-arc + dark space horizon band).
        float eq=r.y+.24*r.x-.12*r.z;
        float skyArc=smoothstep(-.08,.48,eq), groundRef=smoothstep(.16,-.62,eq);
        float horizonLine=exp(-sq(11.*(eq+.02)));
        float studioRibbon=exp(-sq(6.5*(r.y-.42*r.x-.34)))*.95+exp(-sq(9.5*(r.x+.58*r.z-.46)))*.58;
        float neb=fbm2(r.xy*2.6+vec2(time*.025,r.z*1.4));
        vec3 chromeTop=mix(vec3(.62,.69,.78),vec3(.76,.88,.98),zeiss);
        vec3 chromeMid=mix(vec3(.07,.09,.13),vec3(.06,.11,.17),zeiss);
        vec3 env=mix(chromeMid,chromeTop*(.55+.52*neb),skyArc);
        env+=mix(vec3(.24,.14,.11),vec3(.12,.22,.34),zeiss)*groundRef*(.45+.55*neb);
        env=mix(env,vec3(.02,.025,.04),exp(-sq(4.8*(eq+.14)))*.78);
        env+=warmPearl()*(.68*horizonLine+.62*studioRibbon);
        // Reflected pinpoint starlight glints skating across the mirror hull.
        vec2 sc=vec2(atan(r.z,r.x)*5.2,asin(clamp(r.y,-1.,1.))*10.4);
        vec2 sf=fract(sc)-.5;
        env+=warmPearl()*smoothstep(.88,1.,hash2(floor(sc)+11.7))*exp(-36.*dot(sf,sf))*1.15;
        // Analytical mirror reflections of all 3 orbiting suns + grazing chromatic wrap around the liquid hull.
        vec3 suns=vec3(0.);
        for(int i=0;i<3;i++){
          vec3 L=unit(uSunPos[i]-P);
          vec3 Lm=unit(vec3(L.x,L.y,abs(L.z)+.28)); // Front-hemisphere optical wrap for foreground reflection readability
          float rd=max(0.,dot(r,L)), rm=max(0.,dot(r,Lm));
          float disk=(smoothstep(.962,.994,rd)+.78*smoothstep(.955,.992,rm))*1.75;
          float sheen=(pow(rd,26.)+.72*pow(rm,18.))*.88+(pow(rd,5.)+.55*pow(rm,5.))*.36;
          float rimBounce=pow(1.-ndv,2.4)*max(0.,dot(n,L)+.48)*.72;
          suns+=uSunCol[i]*(disk+sheen+rimBounce);
        }
        float film=pow(1.-ndv,4.6);
        vec3 irid=mix(vec3(.34,.86,1.),warmGold(),.5+.5*sin(6.*ndv+P.y*2.2+time*.5));
        float noseKiss=smoothstep(.95,1.66,P.y)*(.24+.58*voice);
        vec3 c=env*fres+suns*(.56+.44*fres)+irid*film*.46;
        c+=mix(vec3(.24,.90,1.),warmGold(),.44*(1.-zeiss))*noseKiss*(.42+.58*film);
        gl_FragColor=vec4(c*power,1.);
      }`,
  }))).renderOrder = 1;

  // Faint voice-reactive cyan-gold propulsion halo ring hovering at the blunt nose.
  const haloRing = attach(probe, new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.ShaderMaterial({
    ...light, side: THREE.DoubleSide, forceSinglePass: true, uniforms: u, vertexShader: SURF_VERT,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 P;
      void main(){
        float r=length(P.xy), a=atan(P.y,P.x);
        float rad=.54+.065*voice+.016*sin(time*1.8);
        float ring1=exp(-sq((r-rad)/.024))*(.95+.55*voice);
        float ring2=exp(-sq((r-rad*1.36)/.015))*(.36+.38*voice);
        float ticks=tickAA(a*48./6.283185,.08)*exp(-sq((r-rad*1.18)/.032))*.45;
        float shimmer=.78+.22*sin(a*6.-time*2.2)+.14*cos(a*12.+time*3.1);
        float core=exp(-r*r*7.5)*(.22+.36*voice);
        vec3 cyan=vec3(.24,.90,1.), gld=mix(vec3(1.,.74,.32),vec3(.78,.95,1.),zeiss);
        vec3 col=mix(cyan,gld,.46+.32*sin(a*2.+time*.9))*ring1*shimmer+cyan*(ring2+ticks)+gld*core;
        gl_FragColor=emitGlow(col*(1.-smoothstep(.96,1.28,r)));
      }`,
  })), 0, 1.72, 0);
  haloRing.rotation.x = PI / 2;
  haloRing.renderOrder = 4;

  // Three distinct celestial suns + volumetric billboard coronal halos.
  const sunSpecs = [
    { r: 0.56, warmCore: [1.0, 0.92, 0.66], warmEdge: [0.98, 0.48, 0.08], coolCore: [1.0, 0.94, 0.84], coolEdge: [0.46, 0.78, 0.98], seed: 1.3 },
    { r: 0.44, warmCore: [1.0, 0.36, 0.10], warmEdge: [0.64, 0.04, 0.03], coolCore: [0.58, 0.74, 0.96], coolEdge: [0.14, 0.24, 0.58], seed: 4.7 },
    { r: 0.48, warmCore: [0.76, 0.92, 1.0], warmEdge: [0.14, 0.46, 0.98], coolCore: [0.72, 0.96, 1.0], coolEdge: [0.08, 0.64, 0.94], seed: 8.1 },
  ] as const;

  const sunGroups = sunSpecs.map((spec) => {
    const g = attach(root, new THREE.Group());
    const coreCol = new THREE.Vector3(...spec.warmCore), edgeCol = new THREE.Vector3(...spec.warmEdge);
    const su: Uniforms = {
      ...u, uCore: { value: coreCol }, uEdge: { value: edgeCol }, uSeed: { value: spec.seed },
      bSize: { value: spec.r * 6.4 }, bZShift: { value: -0.08 },
    };
    attach(g, new THREE.Mesh(new THREE.SphereGeometry(spec.r, 48, 36), new THREE.ShaderMaterial({
      uniforms: su, vertexShader: SURF_VERT,
      fragmentShader: `${COMMON_GLSL}
        uniform vec3 uCore, uEdge; uniform float uSeed;
        varying vec3 P, N, V;
        void main(){
          vec3 n=unit(N), v=unit(V), q=unit(P);
          float ndv=clamp(dot(n,v),0.,1.);
          vec2 uvS=vec2(atan(q.z,q.x)*2.4+time*.16,asin(clamp(q.y,-1.,1.))*3.2)+uSeed;
          float g1=fbm2(uvS*2.6+vec2(fbm2(uvS*4.6-time*.24)*1.35));
          float spot=smoothstep(.24,.56,g1);
          vec3 c=mix(uEdge*.92,uCore*1.28,clamp(pow(ndv,.68)*.72+spot*.48-.16,0.,1.));
          c+=uEdge*pow(1.-ndv,2.6)*.72+uCore*pow(ndv,4.)*.35;
          gl_FragColor=vec4(c*power,1.);
        }`,
    })));
    attach(g, new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      ...light, uniforms: su, vertexShader: BILLBOARD_VERT,
      fragmentShader: `${COMMON_GLSL}
        uniform vec3 uCore, uEdge; uniform float uSeed;
        varying vec2 bp;
        void main(){
          float r=length(bp); if(r>=1.) discard;
          float a=atan(bp.y,bp.x);
          float rays=.55+.45*fbm2(vec2(a*2.8+uSeed,r*4.2-time*.35));
          float bloom=exp(-r*3.8)*rays*1.2+exp(-r*10.)*.88;
          vec2 ap=abs(bp);
          float spikes=(exp(-min(ap.x,ap.y)*48.-r*3.4)+.44*exp(-abs(ap.x-ap.y)*38.-r*4.6))*.62;
          vec3 c=mix(uEdge,uCore,exp(-r*3.2))*(bloom+spikes)*(1.-smoothstep(.62,1.,r));
          gl_FragColor=emitGlow(c*(1.+.16*voice));
        }`,
    }))).renderOrder = 3;
    return { g, spec, coreCol, edgeCol };
  });

  // Sweeping orbital filament arcs tracing the chaotic 3-body trajectories.
  const arcCurves = [
    (s: number) => new THREE.Vector3(3.65 * cos(s), 1.62 * sin(s) + 0.36 * cos(s * 2), -0.45 + 1.48 * sin(s + 0.6)),
    (s: number) => new THREE.Vector3(3.22 * cos(s), 1.88 * sin(s) - 0.28 * sin(s * 2), -0.25 + 1.55 * cos(s - 0.4)),
    (s: number) => new THREE.Vector3(3.85 * cos(s), 2.08 * sin(s) + 0.24 * sin(s * 3), -1.05 + 1.42 * sin(s * 0.9)),
  ];
  arcCurves.forEach((fn, idx) => {
    const pts = Array.from({ length: 120 }, (_, i) => fn((i / 120) * tau));
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 140, 0.015, 6, true);
    attach(root, new THREE.Mesh(tube, new THREE.ShaderMaterial({
      ...light, uniforms: { ...u, uIdx: { value: idx } }, vertexShader: SURF_VERT,
      fragmentShader: `${COMMON_GLSL}
        uniform float uIdx; uniform vec3 uSunCol[3]; varying vec2 coord;
        void main(){
          float wave=.28+.72*pow(.5+.5*sin(coord.x*12.56637-time*(.55+.18*uIdx)+uIdx*2.1),3.);
          vec3 col=uIdx<.5?uSunCol[0]:(uIdx<1.5?uSunCol[1]:uSunCol[2]);
          gl_FragColor=emitGlow(col*wave*.48);
        }`,
    }))).renderOrder = 2;
  });

  // Ambient 3-body resonant dust-mote veil.
  const rand = randomSequence(), dustPos = new Float32Array(900 * 3);
  for (let i = 0; i < dustPos.length; i += 3) {
    dustPos.set([1.8 + rand() * 3.1, rand() * tau, (rand() - 0.5) * 3.0], i);
  }
  const dustGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustPts = attach(root, new THREE.Points(dustGeo, new THREE.ShaderMaterial({
    ...light, uniforms: u,
    vertexShader: `
      uniform float time, zeiss; varying vec3 vCol;
      void main(){
        float r=position.x, a=position.y+time*(.14/max(.6,r*.55)), s=fract(a*93.17);
        vec3 p=vec3(r*cos(a),r*sin(a)*.56+.35*sin(a*2.+s*6.28),position.z*.65-.7);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.4+2.5*s*s)*length(modelViewMatrix[0].xyz)*15./max(.1,-mv.z),1.5,6.5);
        vec3 warm=s<.33?vec3(1.,.78,.42):(s<.66?vec3(1.,.36,.18):vec3(.54,.82,1.));
        vCol=mix(warm,vec3(.68,.90,1.),zeiss)*(.25+.65*s);
      }`,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 vCol;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=emitGlow(vCol*max(0.,exp(-5.5*dot(q,q))-.02)); }`,
  })));
  dustPts.frustumCulled = false;

  const invProbeQ = new THREE.Quaternion(), tmpV = new THREE.Vector3();
  const dispose = makeDisposer(root);

  return {
    root,
    update({ t, mode, voiceLevel, az, el, zeissTint = 0, transparentComposite = false, reducedMotion }) {
      const sleep = mode === 'hibernation', radio = mode === 'radio';
      const time = reducedMotion ? 0 : t * (sleep ? 0.14 : mode === 'wake' ? 1.25 : 1);
      const voice = reducedMotion ? 0 : THREE.MathUtils.clamp(voiceLevel, 0, 1);
      const zt = THREE.MathUtils.clamp(zeissTint, 0, 1);
      u.time.value = time; u.voice.value = voice; u.zeiss.value = zt;
      u.power.value = (sleep ? 0.62 : radio ? 1.06 : 1.0) + 0.14 * voice;
      u.composite.value = transparentComposite;
      root.scale.setScalar(sleep ? 0.68 : radio ? 0.88 : 1);
      root.rotation.set(el + 0.08 + 0.025 * sin(time * 0.18), az - 0.14 + 0.045 * sin(time * 0.15), 0, 'YXZ');

      probe.position.y = -0.06 + 0.065 * sin(time * 0.55);
      probe.rotation.set(0.36 + 0.04 * sin(time * 0.34), 0.18 + 0.07 * cos(time * 0.27), -0.82 + 0.03 * sin(time * 0.41), 'YXZ');
      haloRing.rotation.y = time * 0.45;
      invProbeQ.copy(probe.quaternion).invert();

      const a0 = 0.42 + time * 0.24 + 0.24 * sin(time * 0.19);
      const a1 = 3.62 - time * 0.30 + 0.22 * cos(time * 0.23);
      const a2 = 2.02 + time * 0.18 - 0.25 * sin(time * 0.17);
      sunGroups[0].g.position.set(3.65 * cos(a0), 1.62 * sin(a0) + 0.38 * cos(time * 0.31), -0.45 + 1.48 * sin(a0 + 0.6));
      sunGroups[1].g.position.set(3.22 * cos(a1), 1.88 * sin(a1) - 0.28 * sin(time * 0.29), -0.25 + 1.55 * cos(a1 - 0.4));
      sunGroups[2].g.position.set(3.85 * cos(a2), 2.08 * sin(a2) + 0.24 * sin(time * 0.37), -1.05 + 1.42 * sin(a2 * 0.9));

      for (let i = 0; i < 3; i++) {
        const sg = sunGroups[i];
        sg.coreCol.set(
          THREE.MathUtils.lerp(sg.spec.warmCore[0], sg.spec.coolCore[0], zt),
          THREE.MathUtils.lerp(sg.spec.warmCore[1], sg.spec.coolCore[1], zt),
          THREE.MathUtils.lerp(sg.spec.warmCore[2], sg.spec.coolCore[2], zt)
        );
        sg.edgeCol.set(
          THREE.MathUtils.lerp(sg.spec.warmEdge[0], sg.spec.coolEdge[0], zt),
          THREE.MathUtils.lerp(sg.spec.warmEdge[1], sg.spec.coolEdge[1], zt),
          THREE.MathUtils.lerp(sg.spec.warmEdge[2], sg.spec.coolEdge[2], zt)
        );
        sunCols[i].copy(sg.coreCol).lerp(sg.edgeCol, 0.38);
        sunPosLocal[i].copy(tmpV.copy(sg.g.position).sub(probe.position).applyQuaternion(invProbeQ));
      }
    },
    dispose,
  };
}

/**
 * Monolithic Ring-Citadel & Desert Eclipse:
 * A colossal low-hanging golden-bronze eclipsing desert star with swirling turbulent dust-corona
 * rings behind a floating brutalist carved-basalt & brushed-brass ring-citadel and amber dust streams.
 */
export function createDuneCitadelRig(): DuneCitadelRig {
  const root = new THREE.Group();
  const u: Uniforms = {
    time: { value: 0 }, power: { value: 1 }, zeiss: { value: 0 }, voice: { value: 0 }, composite: { value: false },
  };

  // 1. Colossal low-hanging eclipsing desert star offset low so its blazing Rayleigh limb cuts through the oculus.
  const eclipse = attach(root, new THREE.Group(), 0.24, -0.78, -3.35);
  attach(eclipse, new THREE.Mesh(new THREE.SphereGeometry(2.95, 96, 64), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: SURF_VERT,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 P, N, V;
      void main(){
        vec3 n=unit(N), v=unit(V);
        float ndv=clamp(dot(n,v),0.,1.), limb=1.-ndv;
        float crest=smoothstep(-.25,.96,dot(n.xy,vec2(-.28,.96)));
        float haze=fbm2(P.xy*.95+vec2(time*.032,-time*.016));
        vec3 dark=mix(vec3(.028,.018,.012),vec3(.012,.019,.030),zeiss)+warmGold()*(.045*haze*crest);
        vec3 rayleigh=mix(vec3(.96,.32,.05),vec3(.18,.58,.98),zeiss);
        vec3 fire=warmPearl()*(pow(limb,9.)*(1.65+1.35*crest))+rayleigh*(pow(limb,3.8)*(.82+.95*crest));
        float diamond=exp(-sq(4.4*(n.x+.28))-sq(4.4*(n.y-.96)))*pow(limb,2.6)*2.1;
        gl_FragColor=vec4((dark+fire+warmPearl()*diamond)*power,1.);
      }`,
  })));

  attach(eclipse, new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    ...light, uniforms: { ...u, bSize: { value: 6.7 }, bZShift: { value: -0.22 } }, vertexShader: BILLBOARD_VERT,
    fragmentShader: `${COMMON_GLSL}
      varying vec2 bp;
      void main(){
        float r=length(bp); if(r>=1.) discard;
        float edge=r-.432, a=atan(bp.y,bp.x);
        float swirl1=fbm2(vec2(a*2.4+r*4.8-time*.11,r*7.2-time*.06));
        float swirl2=fbm2(vec2(a*4.8-r*6.2+time*.08,r*11.5+swirl1*1.4));
        float ringA=exp(-sq((r-.528)/.068))*(.45+.90*swirl1);
        float ringB=exp(-sq((r-.665)/.095))*(.26+.70*swirl2);
        float crest=.45+.72*smoothstep(-.35,.95,dot(bp/max(1e-4,r),vec2(-.28,.96)));
        float innerRim=exp(-max(0.,edge)*17.)*(1.45+.55*swirl1)*smoothstep(.405,.438,r);
        float shafts=pow(.5+.5*sin(a*9.+swirl1*2.4-time*.14),4.)*exp(-max(0.,edge)*3.8)*.36;
        vec3 bronze=mix(vec3(.96,.46,.11),vec3(.24,.70,1.),zeiss);
        vec3 c=bronze*(ringA*.96+ringB*.58+shafts)*crest+warmPearl()*(innerRim*crest);
        gl_FragColor=emitGlow(c*(1.-smoothstep(.76,1.,r))*(1.+.12*voice));
      }`,
  }))).renderOrder = 1;

  // 2. Monumental brutalist carved basalt ring-citadel + ceremonial stepped bastion towers.
  const citadel = attach(root, new THREE.Group(), 0, 0.22, 0.56);
  const basaltParts: THREE.BufferGeometry[] = [];
  const oculusPts: [number, number][] = [
    [1.42, -0.34], [1.62, -0.45], [1.98, -0.36], [2.06, -0.22],
    [2.06, 0.22], [1.98, 0.36], [1.62, 0.45], [1.42, 0.34], [1.42, -0.34],
  ];
  const coreRing = makeLathe(oculusPts, 128, true);
  basaltParts.push(coreRing.index ? coreRing.toNonIndexed() : coreRing);
  if (coreRing.index) coreRing.dispose();

  const pushBox = (w: number, h: number, d: number, rx: number, ry: number, rz: number, rotZ: number) => {
    const b = new THREE.BoxGeometry(w, h, d);
    b.translate(rx, ry, rz);
    b.rotateZ(rotZ);
    basaltParts.push(b.toNonIndexed());
    b.dispose();
  };
  // Four grand twin-pylon ceremonial bastions (cardinals) + 4 oblique stepped obelisks for architectural scale.
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * tau;
    pushBox(0.76, 0.66, 0.72, 0, 2.20, 0, a);
    for (const side of [-0.26, 0.26]) {
      pushBox(0.24, 0.92, 0.52, side, 2.74, 0.05, a);
      pushBox(0.14, 0.62, 0.32, side * 0.92, 3.24, 0.09, a);
    }
    const diag = a + PI / 4;
    pushBox(0.46, 0.50, 0.54, 0, 2.12, -0.02, diag);
    pushBox(0.28, 0.54, 0.36, 0, 2.52, 0.02, diag);
  }
  const mergedBasalt = mergeGeometries(basaltParts);
  basaltParts.forEach((g) => g.dispose());
  if (!mergedBasalt) throw new Error('Failed to merge brutalist citadel basalt geometry');

  attach(citadel, new THREE.Mesh(mergedBasalt, new THREE.ShaderMaterial({
    uniforms: u, vertexShader: SURF_VERT,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 P, N, V;
      void main(){
        vec3 n=unit(N), v=unit(V);
        float r=length(P.xy), a=atan(P.y,P.x);
        float ndv=clamp(dot(n,v),0.,1.), rim=pow(1.-ndv,2.5);
        float flute=lineAA(fract(r*3.8)-.5,.055)*.38+lineAA(fract(P.z*5.8)-.5,.048)*.28;
        float stone=fbm2(vec2(r*4.2+P.z*3.1,a*6.0));
        float backRim=rim*(.55+.55*smoothstep(-.3,.9,dot(n.xy,vec2(-.22,.97))));
        float key=max(0.,dot(n,unit(vec3(-.52,.72,.45))));
        vec3 rock=mix(vec3(.048,.040,.035),vec3(.040,.052,.068),zeiss)*(.72+.55*stone)*(1.-flute*.44);
        vec3 brassRim=mix(vec3(1.,.54,.15),vec3(.34,.82,1.),zeiss);
        vec3 c=rock*(.64+.85*key)+brassRim*backRim*.92+warmPearl()*pow(rim,4.8)*.58;
        // Microscopic sanctuary slit windows along stepped monolith ledges for colossal architectural scale.
        float slits=tickAA(r*11.,0.06)*tickAA(a*48./6.283185,0.14)*smoothstep(1.52,2.95,r)*step(abs(P.z),.24);
        float slitMask=smoothstep(.42,.66,noise2(floor(vec2(r*11.,a*16.))));
        c+=warmGold()*slits*slitMask*(1.45+.9*voice)*(.5+.5*ndv);
        gl_FragColor=vec4(c*power,1.);
      }`,
  }))).renderOrder = 2;

  // 3. Slow-moving brushed-brass equatorial & oculus rings (sleek machined metal + recessed micro-bevel ticks).
  const brassMat = new THREE.ShaderMaterial({
    uniforms: u, vertexShader: SURF_VERT,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 P, N, V; varying vec2 coord;
      void main(){
        vec3 n=unit(N), v=unit(V), ref=reflect(-v,n);
        float r=length(P.xy), a=coord.x;
        float brush=.045*sin(r*310.+P.z*190.)/(1.+fwidth(r)*50.);
        float spec=exp(-sq(3.8*(ref.x+.36*ref.y+.24)))+1.25*exp(-sq(11.*(ref.y-.22*ref.x-.40)));
        float fres=sq(1.-clamp(dot(n,v),0.,1.));
        float bevelBand=smoothstep(.022,.042,abs(P.z));
        float ticks=tickAA(a*72.,.026)*bevelBand*.42;
        vec3 alloy=mix(vec3(.82,.52,.20),vec3(.48,.68,.82),zeiss);
        vec3 c=alloy*(.26+.92*spec+brush)+warmPearl()*(.30*fres+.38*spec*fres)+warmGold()*ticks*(.8+.3*voice);
        gl_FragColor=vec4(c*power,1.);
      }`,
  });

  const oculusBrass = attach(citadel, new THREE.Mesh(
    makeLathe([[1.34, -0.14], [1.43, -0.18], [1.43, 0.18], [1.34, 0.14], [1.34, -0.14]], 160, true), brassMat
  ));
  const eqRingA = attach(citadel, new THREE.Mesh(
    makeLathe([[2.50, -0.045], [2.64, -0.06], [2.66, 0], [2.64, 0.06], [2.50, 0.045], [2.48, 0], [2.50, -0.045]], 180, true), brassMat
  ));
  const eqRingB = attach(citadel, new THREE.Mesh(
    makeLathe([[3.12, -0.032], [3.22, -0.042], [3.24, 0], [3.22, 0.042], [3.12, 0.032], [3.10, 0], [3.12, -0.032]], 180, true), brassMat
  ));
  oculusBrass.renderOrder = eqRingA.renderOrder = eqRingB.renderOrder = 2;

  // Delicate voice-reactive oculus hairline halo inside the central carved opening.
  attach(citadel, new THREE.Mesh(new THREE.RingGeometry(1.22, 1.46, 160), new THREE.ShaderMaterial({
    ...light, side: THREE.DoubleSide, forceSinglePass: true, uniforms: u, vertexShader: SURF_VERT,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 P;
      void main(){
        float r=length(P.xy), a=atan(P.y,P.x);
        float ring=exp(-sq((r-1.34)/.026))*(.55+.55*voice);
        float marks=tickAA(a*72./6.283185,.055)*exp(-sq((r-1.30)/.036))*.42;
        gl_FragColor=emitGlow(warmGold()*ring+warmPearl()*marks);
      }`,
  }))).renderOrder = 3;

  // 4. Fine drifting luminous amber dust-mote streams sweeping in curved desert-wind ribbons.
  const rand = randomSequence(), moteData = new Float32Array(2200 * 3);
  for (let i = 0; i < moteData.length; i += 3) {
    moteData.set([(rand() - 0.5) * 9.8, (rand() - 0.5) * 6.2, rand()], i);
  }
  const motesGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(moteData, 3));
  const motes = attach(root, new THREE.Points(motesGeo, new THREE.ShaderMaterial({
    ...light, uniforms: u,
    vertexShader: `
      uniform float time, voice, zeiss; varying vec3 vCol;
      void main(){
        float s=position.z, speed=.28+.44*s+.16*voice;
        float x=mod(position.x+time*speed+4.9,9.8)-4.9;
        float ribbon=floor(s*4.)*.92-1.38;
        float y=mix(position.y,ribbon+.48*sin(x*.58+s*6.28+time*.24),.42)+.22*cos(x*1.3-time*.2);
        vec3 p=vec3(x,y,-1.1+2.5*fract(s*7.31));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.3+2.8*s*s)*length(modelViewMatrix[0].xyz)*14./max(.1,-mv.z),1.4,6.4);
        float rimLit=.38+1.15*exp(-dot(p.xy-vec2(.12,.38),p.xy-vec2(.12,.38))*.16);
        float fade=1.-smoothstep(3.5,4.9,abs(x));
        vec3 amber=mix(vec3(1.,.54,.14),vec3(1.,.88,.54),s);
        vCol=mix(amber,vec3(.56,.88,1.),zeiss)*rimLit*fade*(.30+.70*s);
      }`,
    fragmentShader: `${COMMON_GLSL}
      varying vec3 vCol;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=emitGlow(vCol*max(0.,exp(-5.6*dot(q,q))-.02)); }`,
  })));
  motes.frustumCulled = false;
  motes.renderOrder = 4;

  const dispose = makeDisposer(root);

  return {
    root,
    update({ t, mode, voiceLevel, az, el, zeissTint = 0, transparentComposite = false, reducedMotion }) {
      const sleep = mode === 'hibernation', radio = mode === 'radio';
      const time = reducedMotion ? 0 : t * (sleep ? 0.14 : mode === 'wake' ? 1.2 : 1);
      const voice = reducedMotion ? 0 : THREE.MathUtils.clamp(voiceLevel, 0, 1);
      u.time.value = time; u.voice.value = voice; u.zeiss.value = THREE.MathUtils.clamp(zeissTint, 0, 1);
      u.power.value = (sleep ? 0.62 : radio ? 1.06 : 1.0) + 0.12 * voice;
      u.composite.value = transparentComposite;
      root.scale.setScalar(sleep ? 0.68 : radio ? 0.88 : 1);
      root.rotation.set(el + 0.04 + 0.018 * sin(time * 0.16), az - 0.08 + 0.035 * sin(time * 0.13), 0, 'YXZ');

      citadel.position.y = 0.22 + 0.055 * sin(time * 0.36);
      citadel.rotation.set(-0.22 + 0.024 * cos(time * 0.21), 0.26 + 0.042 * sin(time * 0.18), -0.06 + time * 0.018, 'YXZ');
      oculusBrass.rotation.z = -time * 0.075;
      eqRingA.rotation.set(1.18 + 0.05 * sin(time * 0.14), 0.22, time * 0.055, 'YXZ');
      eqRingB.rotation.set(-0.92 + 0.04 * cos(time * 0.17), -0.34, -time * 0.042, 'YXZ');
    },
    dispose,
  };
}

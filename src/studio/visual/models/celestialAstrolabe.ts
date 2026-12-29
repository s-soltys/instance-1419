import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { CosmicBackdropMode } from './cosmicModels';
import { diagramOptics, randomSequence } from './overseerExtraShots';

export interface CelestialAstrolabeRig {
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
const optics = `
  uniform float time, power, zeiss;
  uniform bool composite;
  vec3 tone(vec3 warm, vec3 cool){return mix(warm,cool,zeiss);}
  vec3 gold(){return tone(vec3(1.,.51,.13),vec3(.23,.77,1.));}
  vec3 pearl(){return tone(vec3(1.,.88,.59),vec3(.75,.95,1.));}
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;
const surface = `
  varying vec3 N, V;
  varying vec2 coord;
  void main(){
    N=normalMatrix*normal; coord=uv;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    gl_Position=projectionMatrix*v;
  }`;
const reflections = `${optics}
  varying vec3 N, V;
  float square(float x){return x*x;}
  // Long reflected strips keep a polished edge readable as it turns away from the key.
  vec3 studio(vec3 r){
    float window=exp(-square((r.x+.34*r.y+.28)*5.));
    float strip=exp(-square((r.y-.23*r.x-.46)*19.));
    float rim=exp(-square((r.z+.57)*6.));
    return vec3(.12+.18*r.y+.17*r.z)+.68*window*vec3(.76,.88,1.)
      +vec3(1.,.88,.67)*strip+rim*vec3(.52,.75,.93);
  }`;
type Uniforms = Record<string, THREE.IUniform>;

// Turn the section on a lathe. Each lip stands proud of a recessed, graduated face.
function barrel(radius: number, width: number) {
  const section = [
    [-1,0], [-1,.44], [-.91,.54], [-.77,.54], [-.71,.43],
    [.71,.43], [.77,.54], [.91,.54], [1,.44], [1,0],
  ];
  const back = section.slice(1,-1).reverse().map(([r,z]) => [r,-z]);
  const profile = [...section,...back,section[0]].reverse().map(([r,z]) =>
    new THREE.Vector2(radius + r * width, z * width));
  return new THREE.LatheGeometry(profile, 224).rotateX(PI / 2);
}

function gimbals(root: THREE.Group, uniforms: Uniforms) {
  const metal = new THREE.ShaderMaterial({
    uniforms, vertexShader: surface, fragmentShader: `${reflections}
      varying vec2 coord;
      // Integrate narrow cuts over a pixel, then fade the minor divisions at grazing angles.
      float notch(float turns,float count,float thickness){
        float x=turns*count;
        float px=max(fwidth(x),.001);
        float d=abs(fract(x+.5)-.5);
        return (1.-smoothstep(thickness-.5*px,thickness+.5*px,d))*(1.-smoothstep(.55,1.3,px));
      }
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        float face=abs(coord.y-.5)*18.;
        float edge=abs(face-4.5);
        float lip=smoothstep(.47,1.38,edge);
        float x=fract(face);
        float ticks=notch(coord.x,360.,.087)*smoothstep(.64,.74,x);
        ticks=max(ticks,notch(coord.x,72.,.033)*smoothstep(.37,.45,x));
        ticks=max(ticks,notch(coord.x,36.,.031)*smoothstep(.04,.12,x));
        ticks*=1.-smoothstep(.44,.55,edge);
        vec3 titanium=tone(vec3(.74,.49,.3),vec3(.54,.69,.79));
        vec3 brass=tone(vec3(1.,.66,.25),vec3(.86,.81,.64));
        float brush=sin(face*58.+.42*sin(coord.x*1256.637)) / (1.+fwidth(face)*34.);
        float key=.41+.28*dot(n,normalize(vec3(-.72,.8,.44)));
        vec3 chrome=studio(reflect(-eye,n));
        vec3 body=mix(titanium,brass,lip)*(key*.6+chrome+.14*brush);
        float channel=1.-smoothstep(.08,.38,abs(edge-1.));
        body*=1.-.72*channel;
        body=mix(body,vec3(.026,.02,.018),ticks);
        body+=pearl()*(.38*ticks+.34*lip)*square(1.-abs(dot(n,eye)));
        gl_FragColor=vec4(body*(.58+.42*power),1.);
      }`,
  });
  const gems = new THREE.ShaderMaterial({
    uniforms, vertexShader: surface, fragmentShader: `${reflections}
      void main(){
        vec3 n=normalize(N),eye=normalize(V);
        float fresnel=square(1.-abs(dot(n,eye)));
        vec3 fire=mix(vec3(.2,.82,1.),vec3(1.,.67,.17),smoothstep(-.4,.4,n.x-zeiss+.5));
        vec3 flash=studio(reflect(-eye,n));
        gl_FragColor=vec4(fire*(.31+1.4*fresnel)+flash*flash+power*.22*pearl(),1.);
      }`,
  });
  return Array.from({ length: 5 }, (_, i) => {
    const radius = 3.69 - .55 * i, width = i % 2 ? .092 : .134;
    const frame = attach(root, new THREE.Group());
    attach(frame, new THREE.Mesh(barrel(radius, width), metal));
    // Opposed bearings, with smaller jewels at the intervening hour positions.
    const cuts = Array.from({ length: 12 }, (_, j) => {
      const a = j * tau / 12;
      const size = width * (j % 3 ? .68 : 1.48);
      return new THREE.OctahedronGeometry(size).scale(1.22,.72,.92)
        .translate(radius,0,0).rotateZ(a);
    });
    attach(frame, new THREE.Mesh(mergeGeometries(cuts), gems));
    cuts.forEach(cut => cut.dispose());
    return frame;
  });
}

// A brilliant cut with staggered upper and lower facets. Barycentric coordinates
// let each facet carry its own very fine reflective bevel without a wireframe pass.
function brilliant() {
  const positions: number[] = [], edges: number[] = [];
  const levels = [[0,-1.16], [.74,-.39], [.91,-.08], [.91,.08], [.74,.39], [0,1.16]];
  function vertex(level: number, j: number) {
    const [r,y] = levels[level], a = (j + (level === 1 || level === 4 ? .5 : 0)) * tau / 10;
    positions.push(r * cos(a), y, r * sin(a));
  }
  for (let k = 0; k < levels.length - 1; k++) {
    for (let j = 0; j < 10; j++) {
      if (k > 0) {
        vertex(k,j); vertex(k+1,j); vertex(k,j+1);
        edges.push(1,0,0, 0,1,0, 0,0,1);
      }
      if (k < levels.length - 2) {
        vertex(k,j+1); vertex(k+1,j); vertex(k+1,j+1);
        edges.push(1,0,0, 0,1,0, 0,0,1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('edge', new THREE.Float32BufferAttribute(edges,3));
  geo.computeVertexNormals();
  return geo;
}

function singularity(root: THREE.Group, uniforms: Uniforms) {
  const crystal = attach(root, new THREE.Mesh(brilliant(), new THREE.ShaderMaterial({
    uniforms, transparent: true, premultipliedAlpha: true, depthWrite: false,
    vertexShader: `attribute vec3 edge; varying vec3 bary, N, V, offset;
      void main(){
        bary=edge; N=normalMatrix*normal;
        offset=mat3(modelViewMatrix)*position/length(modelViewMatrix[0].xyz);
        vec4 v=modelViewMatrix*vec4(position,1.);
        V=-v.xyz; gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${reflections} varying vec3 bary, offset;
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),2.);
        vec3 flash=max(vec3(0.),studio(reflect(-eye,n)));
        vec3 dist=bary/max(fwidth(bary),vec3(.0001));
        float edge=1.-smoothstep(0.,.86,min(dist.x,min(dist.y,dist.z)));
        vec3 c=gold()*(.04+.48*rim)+pearl()*(edge*.51+.33*flash*flash);
        c+=vec3(.041,.15,.23)*(.5+.5*n.x);
        float alpha=.22+.4*rim+.26*edge;
        float aperture=smoothstep(.26,.55,length(cross(eye,offset)));
        gl_FragColor=vec4(min(c*power,vec3(alpha)),alpha)*aperture;
      }`,
  })));
  crystal.renderOrder = 3;
  const pupil = attach(root, new THREE.Mesh(new THREE.SphereGeometry(.31,48,32), new THREE.ShaderMaterial({
    uniforms, vertexShader: surface, fragmentShader: `${reflections}
      void main(){
        float rim=1.-clamp(dot(normalize(N),normalize(V)),0.,1.);
        gl_FragColor=vec4(vec3(.006,.009,.017)+gold()*power*pow(rim,5.),1.);
      }`,
  })));
  const filament = attach(root, new THREE.Mesh(new THREE.PlaneGeometry(4,4), new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        v.xy+=p*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${optics} varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=1.97) discard;
        vec2 d=p/max(.001,r);
        float pulse=.91+.09*sin(time*2.7);
        float a=atan(d.y,d.x)+time*.56;
        float bend=.047*sin(3.*a+sin(7.*a-time))+.026*cos(5.*a+time*1.3);
        float strand=abs(r-.48-bend);
        float braid=abs(r-.48+.57*bend+.06*sin(2.*a));
        float glow=.47*exp(-abs(r-.42)*3.9);
        float lens=exp(-abs(p.y)*93.-abs(p.x)*2.6);
        vec3 col=pearl()*(1.6*exp(-strand*92.)+.51*exp(-braid*112.)+lens);
        col+=gold()*(glow+.72*exp(-strand*21.)+.96*exp(-abs(r-.34)*79.));
        gl_FragColor=lightLayer(col*power*pulse,1.-smoothstep(1.25,1.97,r));
      }`,
  })));
  filament.renderOrder = 2;
  return { crystal, pupil };
}

const pointFragment = `${optics}
  varying vec3 heat;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    #ifdef BEACON
      float glow=exp(-78.*r)+.32*exp(-9.*r)+.37*exp(-78.*min(abs(p.x),abs(p.y))-3.*r);
    #else
      float glow=exp(-5.*r);
    #endif
    gl_FragColor=lightLayer(heat,glow*(1.-smoothstep(.59,1.,r)));
  }`;

// The 12 vertices and 20 face centres of an icosahedron form a 32-site survey net.
// Project each centre-to-corner link back onto the sphere along its great circle.
function surveyNet(root: THREE.Group, uniforms: Uniforms) {
  const net = attach(root, new THREE.Group()), radius = 4.12;
  const ico = new THREE.IcosahedronGeometry(radius);
  const corners = ico.getAttribute('position');
  const sites: THREE.Vector3[] = [], arcs: THREE.Vector3[] = [];
  for (let i = 0; i < corners.count; i += 3) {
    const triangle = [0,1,2].map(j => new THREE.Vector3().fromBufferAttribute(corners, i+j));
    const centre = triangle.reduce((sum,p) => sum.add(p), new THREE.Vector3()).setLength(radius);
    sites.push(centre);
    for (const corner of triangle) {
      if (!sites.some(p => p.equals(corner))) sites.push(corner);
      let prev = centre;
      for (let j = 1; j <= 12; j++) {
        const next = centre.clone().lerp(corner,j / 12).setLength(radius);
        arcs.push(prev,next);
        prev = next;
      }
    }
  }
  ico.dispose();
  attach(net, new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(arcs), new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `varying float facing;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*position),normalize(-v.xyz));
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `${optics} varying float facing;
      void main(){
        gl_FragColor=lightLayer(mix(pearl(),gold(),.46)*power,.095+.061*facing);
      }`,
  })));
  attach(net, new THREE.Points(new THREE.BufferGeometry().setFromPoints(sites), new THREE.ShaderMaterial({
    ...light, uniforms, defines: { BEACON: 1 },
    vertexShader: `${optics} varying vec3 heat;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        float pulse=.9+.3*sin(time*1.72+position.x*3.+position.y);
        heat=mix(pearl(),gold(),.33)*power*pulse*1.65;
        gl_PointSize=clamp(335.*length(modelViewMatrix[0].xyz)/max(.01,-v.z),7.,37.);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: pointFragment,
  })));
  return net;
}

function stardust(root: THREE.Group, uniforms: Uniforms) {
  const rand = randomSequence(), samples = new Float32Array(3600 * 3);
  for (let i = 0; i < samples.length; i += 3) {
    samples[i] = 1.08 + 3.28 * rand() ** .67;
    samples[i+1] = tau * rand();
    samples[i+2] = (rand() - .5) * (.13 + 1.39 * rand() ** 3);
  }
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(samples,3));
  const motes = attach(root, new THREE.Points(geo, new THREE.ShaderMaterial({
    ...light, uniforms,
    vertexShader: `${optics} varying vec3 heat;
      void main(){
        float r=position.x, a=position.y+time*.97*pow(r,-1.5);
        float s=fract(713.11*position.y);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 hue=mix(vec3(1.,.61,.21),vec3(.29,.83,1.),smoothstep(.57,1.43,s+zeiss));
        heat=hue*power*(.21+.51*s)*(.84+.16*sin(a*7.+time));
        gl_PointSize=clamp((25.+30.*s*s)*length(modelViewMatrix[0].xyz)/max(.01,-v.z),1.,6.);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: pointFragment,
  })));
  motes.frustumCulled = false; // Position holds orbital elements.
  return motes;
}

export function createCelestialAstrolabe(): CelestialAstrolabeRig {
  const root = new THREE.Group();
  const u = { time: { value: 0 }, power: { value: 1 }, zeiss: { value: 0 }, composite: { value: false } };
  const frames = gimbals(root,u), { crystal, pupil } = singularity(root,u);
  const net = surveyNet(root,u), motes = stardust(root,u);
  const resources = new Set<THREE.BufferGeometry | THREE.Material>();
  root.traverse(obj => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      resources.add(obj.geometry).add(obj.material);
    }
  });
  return {
    root,
    update({ t, mode, voiceLevel, az, el, zeissTint = 0, transparentComposite = false, reducedMotion }) {
      const sleep = mode === 'hibernation', radio = mode === 'radio', wake = mode === 'wake';
      const time = reducedMotion ? 0 : t * (sleep ? .13 : wake ? 1.32 : 1);
      const voice = reducedMotion ? 0 : THREE.MathUtils.clamp(voiceLevel, 0, 1);
      u.time.value = time;
      u.power.value = (sleep ? .58 : radio ? 1.13 : 1) + voice * .52;
      u.zeiss.value = THREE.MathUtils.clamp(zeissTint, 0, 1);
      u.composite.value = transparentComposite;
      root.scale.setScalar(sleep ? .68 : radio ? .87 : 1);
      root.rotation.set(el + .13, az - .16, radio ? .49 : -.28, 'YXZ');
      frames.forEach((frame,i) => {
        const spin = (i % 2 ? -1 : 1) * (.049 + .023*i) * time;
        const tilt = .31 + .21*i + .17*sin(time*.19+i) + .065*voice;
        frame.rotation.set(tilt, .17*cos(time*.14+i), i*2.35 + spin, 'ZXY');
      });
      crystal.rotation.set(.19*sin(time*.4), .29*time, .23);
      pupil.scale.setScalar(1 + .036*sin(time*2.7) + .08*voice);
      net.rotation.set(.38 + time*.024, -.52-time*.046, -.31);
      motes.rotation.set(1.09,.21,.76,'ZXY');
    },
    dispose() {
      resources.forEach(r => r.dispose());
      resources.clear();
      root.removeFromParent().clear();
    },
  };
}

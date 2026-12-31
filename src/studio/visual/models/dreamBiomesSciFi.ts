import * as THREE from 'three';
import type { DreamBiomeId, DreamEnvironmentFogConfig, DreamWorkshop as Workshop } from './dreamWalkModels';

type Site = [x: number, z: number, yaw: number];
const { PI, sin, cos } = Math;
const TAU = PI * 2;
const SIDES = [-1, 1];
const INST = 'p=(instanceMatrix*vec4(p,1.)).xyz;';

const PAL = `
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`;

const stars = `
  vec2 grid=dome*145., cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell-7.),hash(cell+42.));
  float starlight=smoothstep(.86,1.,hash(cell))*exp(-dot(delta,delta)*83.);`;

// Shared ephemeris for the three discs and their images in polished metal.
const suns = `
  vec3 axes[3]=vec3[3](normalize(vec3(-.19+.078*sin(t*.11),.245+.065*cos(t*.13),-1.)),
    normalize(vec3(.199+.083*cos(t*.091),.236+.073*sin(t*.14),-1.)),
    normalize(vec3(.037+.12*sin(t*.079),.413+.05*cos(t*.09),-1.)));
  vec3 light[3]=vec3[3](mix(pearl,gilt,.53),mix(vec3(.28,.69,1.),vec3(1.,.069,.012),heat),vec3(.073,.29,1.));`;
const flats = `${stars}${suns}
  vec3 c=vec3(.004,.006,.026)+mix(vec3(.048,.15,.38),vec3(.32,.08,.105),heat)*exp(-y*5.);
  c+=pearl*starlight*1.5;
  float sum=0.;
  for(int j=0;j<3;j++){
    float f=float(j), radius=.069-.014*f;
    vec3 off=d-axes[j];
    float r=length(off), u=r/radius, a=bearingAngle(off.xy);
    float limb=sqrt(max(0.,1.-u*u));
    float granules=n(off.xy*112.+vec2(.08*t,f*33.));
    float fire=.75+.25*sin(19.*a+.23*t+f*7.)*sin(a*7.-u*3.);
    vec3 face=light[j]*(.63+limb*1.79+granules*.63)+pearl*(.25-.092*f)*limb*limb;
    c+=light[j]*(.39*exp(-r*6.8)+.68*fire*exp(-abs(u-1.)*2.1));
    float arc=r-(.205+.061*f);
    vec3 dispersion=exp(-abs(arc+vec3(-.003,0.,.003))*296.);
    c+=dispersion*mix(light[j],pearl,.44)*(.18+.16*cos(a*3.+t*.12));
    c=mix(face,c,smoothstep(radius-.001,radius+.001,r));
    sum+=cos(74.*r-t*.24+f)*exp(-r*3.);
  }
  c+=pearl*sum*sum*.038;`;

// Integer cycles around the pole. Estimate angular footprint from Cartesian
// derivatives so the atan branch cut cannot leave a seam in the verniers.
const polar = `
  float rho=length(d.xz);
  float turn=bearingAngle(d.xz)/6.283185307;
  float pixel=length(fwidth(d.xz))*.159155/max(.001,rho);`;
const vault = `${stars}${polar}
  vec3 c=vec3(.003,.009,.038)+haze*exp(-y*4.)+pearl*starlight*.89;
  float u=log(1.+length(dome)*4.)*6.2;
  float du=max(.0001,fwidth(u));
  float a=turn+.003*t;
  vec3 pitch=vec3(24.,96.,384.);
  vec3 width=max(vec3(.0005),pixel*pitch);
  vec3 offset=abs(fract(a*pitch+.5)-.5);
  vec3 line=(1.-smoothstep(vec3(0.),width,offset))*(1.-smoothstep(.2,.48,width));
  float gap=abs(fract(u+.5)-.5);
  float bus=1.-smoothstep(.004,.004+du,gap);
  float rail=1.-smoothstep(.0,du,abs(gap-.109));
  float tick=line.y*(1.-smoothstep(.07,.17,gap))+line.z*.65*(1.-smoothstep(.016,.052,gap));
  float pin=length(vec2(gap,offset.x*.75));
  float pulse=.55+.45*cos(a*75.398224+u*2.3-t*1.2);
  vec3 ink=mix(vec3(.09,.68,1.),gilt,.5+.5*cos(u*1.8));
  float branch=abs(fract(a*96.+clamp(gap-.23,0.,.11)*4.+.5)-.5);
  float via=(1.-smoothstep(0.,width.y,branch))*(1.-smoothstep(.14,.37,width.y));
  float circuit=.78*bus+.26*rail+.42*line.x+tick+.22*via*smoothstep(.12,.22,gap);
  c+=smoothstep(.046,.16,rho)*(ink*circuit+pearl*pulse*(2.8*exp(-pin*43.)+.34*exp(-pin*8.)));
  float iris=abs(rho-.134);
  c+=pearl*(2.4*exp(-iris*223.)+.26*exp(-iris*23.)+1.9*exp(-rho*28.));
  c+=gilt*exp(-iris*54.)*(.6+.38*cos(turn*150.79645+t*.46))*smoothstep(.04,.1,rho);`;

const worlds = {
  trisol_syzygy_plain: {
    body: flats, sculpt: armillaries, fogHex: 0x854762, warmSun: 0xffcf9e, warmWater: 0xf4d6c4, warmGlow: 0x1e1124,
  },
  sophon_sky_lattice: {
    body: vault, sculpt: orreries, fogHex: 0x243b68, warmSun: 0xb4e4ff, warmWater: 0xa6dcff, warmGlow: 0x0a1c36,
  },
};

export type SciFiBiomeId = keyof typeof worlds;

export function scifiAtmosphere(biome: DreamBiomeId, hub: boolean) {
  if (!Object.hasOwn(worlds, biome)) return undefined;
  const { body, sculpt, fogHex, warmSun, warmWater, warmGlow } = worlds[biome as SciFiBiomeId];
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: fogHex, density: 0.013, background: 0x070a18,
    sunPosition: [2, 9, -11],
    sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${PAL}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${body}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.071,y)),1.);`;

  function build(w: Workshop) {
    const sites: Site[] = [];
    // Bay fronts face local +Z. Leave all four hub arms and both stair shrines clear.
    for (const s of SIDES) {
      if (hub) {
        for (const k of SIDES) {
          sites.push([s*14,k*24,Math.atan2(-s*.83,-k)], [s*24,k*14,Math.atan2(-s,-k*.83)]);
        }
      } else {
        for (let i=0; i<5; i++) {
          const setback = i===2 && w.stairs ? 19 : i===4 ? 18 : 14.8;
          sites.push([s*setback,43-14*i,-s*.94]);
        }
      }
    }
    const bases = sites.map(([x,z,yaw]) => new THREE.Matrix4().makeRotationY(yaw).setPosition(x,0,z));
    sculpt(w, bases);

    const sun = new THREE.Color(), zen = new THREE.Color(), grd = new THREE.Color();
    const paints = [
      [haze, 0x203660, fogHex], [sun, 0xb8dcff, warmSun],
      [zen, 0xa8c6ff, 0xc0d2f8],
      [grd, 0x263458, 0x423254],
      [w.stone.color, 0x6c82a4, 0x404a62],
      [w.basalt.color, 0x1d2b48, 0x181c2e],
      [w.brass.color, 0xb2d8ff, 0xe8a454], [w.brass.emissive, 0x122848, 0x4c1d06],
      [w.gold.color, 0xa8e0ff, 0xffbe62], [fog.waterTint, 0x9ed4ff, warmWater],
      [fog.waterGlow, 0x08142e, warmGlow],
    ] as const;
    const tones = paints.map(([target, a, b]) => [target, new THREE.Color(a), new THREE.Color(b)] as const);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h, 0.28, 0.9);
      for (const [target, a, b] of tones) target.lerpColors(a, b, k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex(); fog.hemiSky = zen.getHex(); fog.hemiGround = grd.getHex();
      fog.sunIntensity = 2.3 + k * 0.82; fog.hemiIntensity = 1.15;
    };
  }
  return { sky, fog, haze, build };
}

function field(w: Workshop, geo: THREE.BufferGeometry, mat: THREE.Material, poses: THREE.Matrix4[]) {
  const mesh = new THREE.InstancedMesh(geo, mat, poses.length);
  poses.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.frustumCulled = false;
  w.root.add(mesh);
}

type Bases = THREE.Matrix4[];
function install(w: Workshop, form: THREE.Group, bases: Bases) {
  w.batch(form);
  for (const part of form.children) if (part instanceof THREE.Mesh) field(w, part.geometry, part.material, bases);
}

// Animate in the same local frame as the architecture, using only the rig clock.
function articulate(w: Workshop, form: THREE.Group, bases: Bases,
  pose: (o: THREE.Object3D, i: number, t: number) => void) {
  w.repeat(w, form, bases.length, (o,i,t) => {
    o.matrixAutoUpdate = false;
    pose(o,i,t);
    o.updateMatrix();
    o.matrix.premultiply(bases[i]);
  });
}

function currents(w: Workshop, bases: Bases, glyph: boolean) {
  const shape = glyph ? `
    float stroke=min(abs(length(q)-.59),abs(q.x)+max(0.,abs(q.y)-.9));
    float glow=1.-smoothstep(.028,.029+fwidth(stroke),stroke);` : `
    float glow=exp(-dot(q,q)*7.);`;
  const mat = w.shader(`${PAL}
    vec2 q=2.*v-1.;${shape}
    gl_FragColor=vec4(mix(gilt,pearl,seed)*2.,glow*fade*exp(-.00035*dist*dist));`, `
    float id=float(gl_InstanceID);
    seed=fract(id*.618);
    float age=fract(id*.373+t*(.034+.011*seed));
    float a=age*8.+floor(seed*4.)*1.57+sin(id)*.29+t*.18;
    fade=sin(age*3.14159);
    vec3 stream=vec3((3.+seed*2.)*cos(a),.7+age*12.+.48*sin(id),3.+2.6*sin(a));
    p=(instanceMatrix*vec4(stream,1.)).xyz+transpose(mat3(viewMatrix))*p*(.55+seed);`,
    'add','varying float fade,seed;');
  const size = glyph ? .26 : .16;
  field(w,new THREE.PlaneGeometry(size,size),mat,Array.from({length:bases.length*(glyph?25:128)},(_,i)=>bases[i%bases.length]));
}

function armillaries(w: Workshop, bases: Bases) {
  const arch = new THREE.Group();
  for (const z of SIDES) {
    for (const s of SIDES) {
      w.bevel(arch,w.basalt,.85,11.6,.72,s*4,5.7,z,.12);
      w.bevel(arch,w.brass,.13,11.5,.1,s*3.8,5.75,z+.38);
      w.bevel(arch,w.stone,1.38,1.6,1.35,s*4,.7,z,.13);
    }
    w.ring(arch,w.basalt,4,.41,0,11.5,z,PI);
    w.ring(arch,w.brass,3.66,.08,0,11.5,z+.23,PI);
    w.ring(arch,w.gold,4.07,.037,0,11.5,z+.41,PI);
  }
  w.put(arch,w.brass,new THREE.CylinderGeometry(.42,.42,3.5,24),0,15.3).rotation.x=PI/2;
  w.ring(arch,w.brass,1.4,.11,0,15.3,1.45);
  w.ring(arch,w.gold,1.05,.044,0,15.3,1.45);
  w.ring(arch,w.brass,1.23,.063,0,15.3,1.45).rotation.x=.94;
  for (let j=-8;j<=8;j++) {
    const a=j*.036;
    w.bevel(arch,w.brass,.067,j%4===0?.73:.36,.1,11.58*sin(a),15.3-11.58*cos(a),-.08).rotation.z=a;
  }
  for (const r of [11.4,11.76]) w.ring(arch,w.gold,r,.028,0,15.3,0,.61).rotation.z=-PI/2-.305;
  install(w,arch,bases);

  const pend = new THREE.Group();
  for (const s of SIDES) w.bevel(pend,w.brass,.08,11,.08,.14*s,-5.5,0);
  w.spin(pend,w.brass,0,-11.55,0,[[0,-1.32],[.36,-.72],[.93,-.25],[.97,.1],[.55,.61],[.22,1],[0,1.02]],32);
  w.ring(pend,w.gold,1.01,.04,0,-11.56).rotation.x=PI/2;
  w.ring(pend,w.brass,1.36,.057,0,-11.55);
  w.ring(pend,w.brass,1.18,.042,0,-11.55).rotation.y=.76;
  articulate(w,pend,bases,(o,i,t)=>{
    o.position.set(0,15.3,0);
    o.rotation.set(0,0,.186*sin(t*(.68+.037*i)+i*1.4));
  });

  const chrome = w.shader(`${PAL}${suns}
    vec3 eye=normalize(cameraPosition-p), N=normalize(grad), R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.7);
    vec3 c=mix(vec3(.013,.021,.063),vec3(.42,.65,.95),smoothstep(.0,.68,R.y));
    c+=pearl*(exp(-abs(R.y)*31.)+rim*.88)+gilt*.32*exp(-abs(R.y+.17)*16.);
    for(int j=0;j<3;j++){
      float r=length(R-axes[j]);
      c+=light[j]*(4.*exp(-r*r*166.)+.74*exp(-r*5.));
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00016*dist*dist)),1.);`,
    'grad=mat3(instanceMatrix)*normal;'+INST,'solid','varying vec3 grad;');
  const probe = new THREE.Group();
  const profile = Array.from({length:25},(_,j)=>{
    const a=PI*j/24;
    return [sin(a)*(.63+.32*cos(a)),-1.52*cos(a)];
  });
  w.spin(probe,chrome,0,0,0,profile,32).rotation.z=PI/2;
  const trail = w.shader(`${PAL}
    gl_FragColor=vec4(pearl,pow(1.-v.x,2.)*.85*exp(-dist*.026));`,INST);
  w.ring(probe,trail,2.1,.054,0,0,-2.1,2.45).rotation.set(-PI/2,0,-PI/2);
  articulate(w,probe,bases,(o,i,t)=>{
    const a=t*.31+i*2.39;
    o.position.set(2.1*cos(a),6.4+.68*sin(t*.47+i),4.3+2.1*sin(a));
    o.rotation.set(0,PI/2-a,0);
  });
}

function orreries(w: Workshop, bases: Bases) {
  const panel = new THREE.Group();
  const crystal = w.shader(`${PAL}
    vec2 uv=(v-.5)*vec2(5.,16.);
    vec3 eye=normalize(cameraPosition-p);
    float rim=pow(1.-abs(dot(eye,normalize(grad))),2.);
    float edge=min(2.5-abs(uv.x),8.-abs(uv.y));
    float track=abs(uv.x)+.31*clamp(abs(uv.y)-2.,0.,2.);
    vec2 route=vec2(track*3.,uv.y*.75);
    vec2 g=abs(fract(route+.5)-.5);
    vec2 aa=max(fwidth(route),vec2(.01));
    float etch=1.-smoothstep(.0,aa.x+.021,g.x);
    float pin=exp(-length(g)*17.);
    float ring=abs(length(uv)-1.81);
    float beam=exp(-abs(fract(uv.y*.071-t*.082+floor(route.x+.5)*.24)-.5)*22.);
    vec3 hue=mix(vec3(.048,.64,1.),gilt,.5+.48*sin(uv.y*.75));
    float trace=etch*(.13+.66*beam)+pin*1.6+exp(-ring*38.)+exp(-abs(edge-.16)*34.);
    vec3 c=hue*(.14+rim+trace)+pearl*(beam*.18+pin);
    gl_FragColor=vec4(c,clamp(.27+rim+trace,.0,.94)*exp(-.00018*dist*dist));`,
    'grad=mat3(instanceMatrix)*normal;'+INST,'alpha','varying vec3 grad;');
  w.bevel(panel,crystal,5,16,.34,0,9,0,.13);
  for (const s of SIDES) {
    w.bevel(panel,w.basalt,.38,16.9,.61,s*2.56,9,0,.09);
    w.bevel(panel,w.brass,.073,16.6,.1,s*2.5,9,.31);
    w.bevel(panel,w.basalt,5.3,.41,.62,0,9+s*8,0,.09);
    w.bevel(panel,w.gold,4.76,.05,.08,0,9+s*7.9,.32);
    for(const k of SIDES) w.bevel(panel,w.brass,.68,1.2,.73,s*2.53,9+k*7.59,0,.08);
  }
  articulate(w,panel,bases,(o,i,t)=>{
    o.position.set(0,.35*sin(i+t*.36),0);
    o.rotation.set(-.057,.12*sin(i*2.4),.065*cos(i));
  });
  for (const s of SIDES) {
    const wheel = new THREE.Group(), r=2.14+s*.48;
    w.ring(wheel,w.brass,r,.087);
    w.ring(wheel,w.gold,r-.18,.032);
    w.ring(wheel,w.brass,r-.34,.052).rotation.y=.63;
    for (let j=0;j<12;j++) {
      const a=TAU*j/12;
      w.bevel(wheel,w.gold,.06,j%3===0?.37:.16,.1,-r*sin(a),r*cos(a),0).rotation.z=a;
    }
    if (s<0) w.put(wheel,w.gold,new THREE.OctahedronGeometry(.58));
    articulate(w,wheel,bases,(o,i,t)=>{
      o.position.set(0,8.35+.47*sin(i+t*.36),3.7);
      o.rotation.set(.55*s+.27*cos(t*.27+i),s*t*.31+i*.66,s*t*.16);
    });
  }
  currents(w,bases,true);
}

import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamBiomeId, DreamEnvironmentFogConfig } from './dreamWalkModels';

type Workshop = Parameters<typeof buildExtraBiome>[1];
const { PI, sin, cos } = Math, tau = PI*2, sides = [-1,1];
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const pigments = `
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`;

const skyBase = `
  ${pigments}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`;

const night = (hub: boolean) => `
  float belt=abs(y-.44+.21*d.x+.5*(cloud-.5));
  vec3 c=vec3(.002,.006,.029)+mint*(.06*cloud+.11*exp(-y*6.));
  c+=orchid*(.02+.31*cloud*cloud)*exp(-belt*6.);
  c+=mix(honey,mint,cloud)*stars*(.39+4.*exp(-belt*9.));
  vec3 axis=normalize(vec3(${hub ? '-.027,.27' : '.042,.32'},-1.));
  vec3 offset=d-axis;
  float r=length(offset),rim=abs(r-.094);
  float corona=n(13.*offset.xy/max(.001,r)+.026*t);
  c+=orchid*.39*exp(-rim*8.)+mint*(.44+corona)*exp(-rim*27.);
  c*=.23+.77*smoothstep(.088,.095,r);
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`;

const twilight = (hub: boolean) => `
  vec3 slate=mix(vec3(.045,.078,.152),vec3(.006,.026,.097),heat);
  vec3 clay=mix(vec3(.4,.55,.72),vec3(1.,.265,.057),heat);
  vec3 c=mix(slate,clay,exp(-y*4.6)*(.74+.52*cloud));
  c+=honey*(.85+.22*cloud)*exp(-abs(y-.126)*12.-abs(d.x+.44)*2.);
  // A vanishing point projects a broken fan of celestial construction lines.
  vec2 map=(dome-vec2(-.42,-.8))*vec2(8.,4.);
  vec2 net=vec2(map.x/max(.35,map.y+2.)*4.,log(max(.35,map.y+2.))*6.);
  vec2 edge=abs(fract(net+.5)-.5)/max(fwidth(net),vec2(.0001));
  float lines=exp(-min(edge.x,edge.y)*2.)*.18+exp(-length(edge)*.49);
  c+=honey*(.4*stars+lines*smoothstep(.27,.75,y)*cloud);
  for(int i=0;i<2;i++){
    vec3 axis=i==0?vec3(${hub ? '-.043,.407' : '.1,.343'},-1.):vec3(${hub ? '.068,.346' : '.208,.412'},-1.);
    vec3 off=(d-axis/max(.0001,length(axis)))*(i==0?1.12:1.75);
    float disc=1.-smoothstep(.072,.075,length(off));
    float cut=smoothstep(.074,.077,length(off-vec3(.026,.017,0.)));
    c+=mix(honey,vec3(1.),.67)*(disc*cut*2.35+.19*exp(-length(off)*10.));
  }`;

export function dreamlikeAtmosphere(biome: DreamBiomeId, hub: boolean) {
  const forest = biome === 'mycelium_star_forest';
  if (!forest && biome !== 'sunken_aqueduct_escher') return;
  const fog: DreamEnvironmentFogConfig = {
    color: forest ? 0x104452 : 0xc36a44, density: forest ? .022 : .017, background: 0x070b21,
    sunPosition: forest ? [-6,14,-9] : [-15,6,5], sunColor: 0, sunIntensity: 0,
    hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = skyBase + (forest ? night(hub) : twilight(hub)) +
    'gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);';
  const haze = new THREE.Color();
  function build(w: Workshop) {
    if (forest) sanctuary(w);
    else aqueduct(w);
    const sun = new THREE.Color(), zenith = new THREE.Color(), bounce = new THREE.Color();
    const palette = [
      [haze,forest?0x183359:0x647792,fog.color],
      [sun,0xaccaff,forest?0xa9ffe3:0xffbc74], [zenith,0x9abbee,forest?0x80e8ff:0x9da9eb],
      [bounce,0x29315b,forest?0x693060:0xaa4531],
      [w.stone.color,0x8899ae,forest?0x59557b:0xf1be88], [w.basalt.color,0x29374a,forest?0x1b2537:0x673f43],
      [w.brass.color,0xb7d2ef,0xffb655], [w.brass.emissive,0x112743,0x492304],
      [w.gold.color,0xa9ebff,forest?0xffcd73:0xffab45],
      [fog.waterTint,0x89abd8,forest?0x85d7cc:0xe9a475], [fog.waterGlow,0x081630,forest?0x031625:0x27111c],
    ] as const;
    const tones = palette.map(([target,a,b]) => [target,new THREE.Color(a),new THREE.Color(b)]);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h,.28,.9);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.7);
      fog.sunColor = sun.getHex();
      fog.hemiSky = zenith.getHex();
      fog.hemiGround = bounce.getHex();
      fog.sunIntensity = 2.1 + (forest ? .22 : 2.4)*k;
      fog.hemiIntensity = 1.36 - .33*k;
    };
  }
  return { sky, fog, haze, build };
}

// Bake the transforms once. Only the shared shader clock moves the water and spores.
function field(w: Workshop, form: THREE.Group, count: number, pose: (o: THREE.Object3D, i: number) => void) {
  w.batch(form);
  const o = new THREE.Object3D();
  const matrices = Array.from({length:count}, (_,i) => {
    pose(o,i);
    o.updateMatrix();
    return o.matrix.clone();
  });
  for (const part of form.children) if (part instanceof THREE.Mesh) {
    const mesh = new THREE.InstancedMesh(part.geometry,part.material,count);
    matrices.forEach((m,i) => mesh.setMatrixAt(i,m));
    w.root.add(mesh);
  }
}

interface Site { x: number; z: number; yaw: number; size: number }
function grove(w: Workshop) {
  const sites: Site[] = [], b = w.walkBounds;
  if (b.kind === 'hub') {
    for (let i=0;i<4;i++) {
      const a=i*PI/2;
      for (const [u,r] of [[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]]) {
        sites.push({x:u*cos(a)+r*sin(a),z:r*cos(a)-u*sin(a),yaw:a+i+u,size:.86+.42*w.rand()});
      }
    }
  } else {
    for (let i=0;i<10;i++) for (const s of sides) {
      const z=8*i-13+s*1.6, wide=w.stairs && Math.abs(z-16)<9;
      const x=wide ? 14*s : b.curveFn(z)+s*(7.8+w.rand()*2);
      sites.push({x,z,yaw:i+s,size:.87+.42*w.rand()});
      if (i%2) sites.push({x:s*22,z:z-4,yaw:i,size:1.32});
    }
  }
  return sites;
}

const membrane = `
  ${pigments}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;

function sanctuary(w: Workshop) {
  const sites=grove(w), crowns=new THREE.Group(), roots=new THREE.Group();
  const cap=w.shader(membrane+`
    float r=1.-v.y;
    float a=v.x*6.2831853;
    float phase=64.*a+2.*sin(13.*a+v.y*9.)+5.*sin(v.y*7.+a);
    float branch=abs(cos(phase*.5))-.31*max(0.,sin(v.y*16.+a));
    float vein=exp(-abs(branch)*13.)*(1.-smoothstep(.65,3.,fwidth(phase)));
    float pulse=.57+.43*sin(v.y*15.+t*.88+sin(a*6.)*1.4);
    float lip=exp(-v.y*61.);
    vec2 cell=vec2(109.*v.x,23.*v.y);
    float pearl=exp(-dot(fract(cell)-.5,fract(cell)-.5)*50.)*step(.81,hash(floor(cell)));
    vec3 c=tissue*(.095+rim*.27+.15*wave+vein*(.27+pulse)*r);
    c+=mix(honey,mint,.52)*(lip*1.92+1.2*pearl+.34*rim*rim+.58*exp(-r*9.));
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,instance,'alpha');
  cap.forceSinglePass=true;
  const dome=w.spin(crowns,cap,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],
    [3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry;
  const pos=dome.attributes.position, uv=dome.attributes.uv;
  for (let i=0;i<pos.count;i++) {
    const a=uv.getX(i)*tau, r=1-uv.getY(i);
    const lobe=1+r*(.055*sin(5*a)+.038*sin(9*a));
    pos.setXYZ(i,pos.getX(i)*lobe,pos.getY(i)+r*(.25*sin(5*a)+.085*cos(32*a)),pos.getZ(i)*lobe);
  }
  const heights=sites.map((_,i)=>6.1+11.5*((i*.618034+.18)%1));
  field(w,crowns,sites.length,(o,i)=>{
    const {x,z,yaw,size}=sites[i];
    o.position.set(x,heights[i],z);
    o.scale.setScalar(size);
    o.rotation.y=yaw;
  });
  const fibre=w.shader(membrane+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,instance,'solid');
  const trunk=new THREE.Group();
  const profile=Array.from({length:36},(_,i)=>{
    const y=i/35;
    return [.45+1.12*Math.exp(-y*12)+1.08*Math.exp((y-1)*11),y];
  });
  const stalk=w.spin(trunk,fibre,0,0,0,profile,24).geometry;
  const points=stalk.attributes.position;
  for (let i=0;i<points.count;i++) {
    const y=points.getY(i);
    points.setX(i,points.getX(i)+.93*sin(y*tau));
  }
  field(w,trunk,sites.length,(o,i)=>{
    const {x,z,yaw,size}=sites[i];
    o.position.set(x,0,z);
    o.scale.set(size,heights[i]+2.95*size,size);
    o.rotation.y=yaw;
  });
  for (let i=0;i<5;i++) {
    const curl=w.group(roots,0,0,0,i*tau/5);
    w.wire(curl,fibre,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]);
    w.wire(curl,w.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83]);
  }
  field(w,roots,sites.length,(o,i)=>{
    const {x,z,yaw}=sites[i];
    o.position.set(x,0,z);
    o.rotation.y=yaw;
  });
  ferns(w,sites);
  spores(w,sites,heights);
}

function ferns(w: Workshop, sites: Site[]) {
  const bed=new THREE.Group();
  const pod=w.shader(membrane+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,instance,'alpha');
  pod.forceSinglePass=true;
  const leaf=w.shader(membrane+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,instance,'solid');
  for (let j=0;j<5;j++) {
    const a=j*2.4, r=j*.26, h=j ? .64+w.rand() : 2;
    const g=w.group(bed,r*sin(a),0,r*cos(a),a);
    g.rotation.x=.2+.09*j;
    w.put(g,pod,new THREE.SphereGeometry(.24,10,7),0,h,0).scale.y=1.84;
    w.put(g,w.gold,new THREE.OctahedronGeometry(.073),0,h,0).scale.y=2.3;
    w.wire(g,leaf,.031,[0,0,0],[-.12,h*.43,0],[0,h-.19,0]);
    if (j>2) continue;
    for (let k=0;k<8;k++) for (const s of sides) {
      const blade=w.put(g,leaf,new THREE.OctahedronGeometry(1),s*.17,.09+k*.14,.06*k);
      blade.scale.set(.39-.031*k,.044,.094);
      blade.rotation.z=s*(.38+.065*k);
    }
  }
  field(w,bed,sites.length*2,(o,i)=>{
    const {x,z}=sites[i>>1], dx=1.98*sin(i*2.4), dz=1.98*cos(i*2.4);
    o.position.set(x+dx,0,z+dz);
    o.scale.setScalar(.78+.36*w.rand());
    o.rotation.y=i;
  });
}

function spores(w: Workshop, sites: Site[], heights: number[]) {
  const veil=new THREE.Group();
  const glow=w.shader(`
    ${pigments}
    vec2 q=v-.5;
    float r=dot(q,q);
    vec3 c=mix(mint,honey,.5+.5*sin(p.z));
    float flare=2.6*exp(-r*460.)+.48*exp(-r*24.);
    gl_FragColor=vec4(c,flare*life*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    float h=fract(id*.618034+t*(.016+.009*sin(id)));
    life=smoothstep(0.,.09,h)*(1.-smoothstep(.85,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.42*vec2(sin(id+t*.42),cos(3.*id+t*.29));
    centre.y+=h*instanceMatrix[1].y;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,'add','varying float life;');
  glow.side=THREE.FrontSide;
  w.put(veil,glow,new THREE.PlaneGeometry(1,1));
  field(w,veil,480,(o,i)=>{
    const k=i%sites.length, {x,z,size}=sites[k], a=tau*w.rand(), r=size*(1+4.4*w.rand());
    o.position.set(x+r*cos(a),.04,z+r*sin(a));
    o.scale.set(.69+w.rand()*.69,heights[k]+.8,1);
  });
}

// A twelve-metre bay owns one pier. Stack a narrower arcade on its cornice.
function aqueduct(w: Workshop) {
  const {stone,brass,gold,basalt,put}=w, hub=w.walkBounds.kind==='hub';
  const bay=new THREE.Group(), arch=new THREE.Shape();
  arch.moveTo(-6,4.35);
  arch.lineTo(-4.91,4.35);
  arch.absarc(0,4.35,4.91,PI,0,true);
  arch.lineTo(6,4.35);
  arch.lineTo(6,9.78);
  arch.lineTo(-6,9.78);
  arch.closePath();
  const vault=new THREE.ExtrudeGeometry(arch,{depth:1.6,bevelEnabled:false,curveSegments:16});
  // Metre-scale masonry UVs on both faces and the barrel soffit.
  const uv=vault.attributes.uv;
  for (let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.27,uv.getY(i)*.27);
  put(bay,stone,vault,0,0,-.8);
  put(bay,stone,new THREE.CylinderGeometry(1.03,1.23,4.65,4,1,false,PI/4),-6,2.025,0);
  for (const [y,width,h,mat] of [[.25,2.12,.52,basalt],[.58,2,.15,brass],[3.91,1.95,.19,basalt],
    [4.23,2.34,.36,stone],[4.4,2.45,.07,brass]] as const) {
    put(bay,mat,new THREE.BoxGeometry(width,h,width),-6,y,0);
  }
  put(bay,basalt,new THREE.BoxGeometry(12,.32,2.22),0,9.91,0);
  for (const s of sides) {
    put(bay,stone,new THREE.BoxGeometry(12,.42,.29),0,10.25,s*.88);
    put(bay,brass,new THREE.BoxGeometry(12,.076,.36),0,10.49,s*.88);
    put(bay,gold,new THREE.BoxGeometry(12,.038,.06),0,9.94,s*1.12);
    w.ring(bay,brass,5.02,.087,0,4.35,s*.82,PI);
    put(bay,stone,new THREE.BoxGeometry(.74,1.07,.42),0,9.45,s*.89);
    put(bay,brass,new THREE.OctahedronGeometry(.22),0,9.52,s*1.1);
  }
  const spans: Site[]=[];
  for (const s of sides) {
    for (let i=0;i<(hub?7:6);i++) {
      spans.push({x:12*s,z:12*i-(hub?36:6),yaw:PI/2,size:1});
      spans.push({x:32*s,z:12*i-(hub?36:6),yaw:PI/2,size:1.24});
    }
  }
  for (const z of hub ? [-36,-12,12,36] : [1,25,49]) {
    const center=w.walkBounds.kind==='hub' ? 0 : w.walkBounds.curveFn(z);
    for (let i=-2;i<=2;i++) spans.push({x:center+i*12,z,yaw:0,size:1.12});
  }
  field(w,bay,spans.length*2,(o,i)=>{
    const {x,z,yaw,size}=spans[i>>1];
    o.position.set(x,i%2 ? 10.49*size : 0,z);
    o.scale.set(1,size,i%2 ? .77 : 1);
    o.rotation.y=yaw;
  });
  stairwells(w,hub);
  channels(w,hub);
}

function stairwells(w: Workshop, hub: boolean) {
  const steps=new THREE.Group(), broken=new THREE.Group();
  for (let j=0;j<20;j++) {
    const x=(j-9.5)*.49, y=(j-9.5)*.294;
    w.put(steps,w.stone,new THREE.BoxGeometry(.5,.46,1.94),x,y,0);
    w.put(steps,w.brass,new THREE.BoxGeometry(.048,.067,1.98),x-.236,y+.19,0);
    if (j%4===0) w.put(steps,w.basalt,new THREE.BoxGeometry(.18,1.01,.18),x,y+.72,.89);
  }
  for (const s of sides) {
    w.put(steps,w.basalt,new THREE.BoxGeometry(11.48,.37,.31),0,-.28,s*.82).rotation.z=Math.atan(.6);
  }
  w.put(steps,w.brass,new THREE.BoxGeometry(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);
  // Roll each adjacent flight onto a different local floor.
  const flights: Site[]=[];
  for (const z of hub ? [-28,-16,16,28] : [-5,9,21,35,52]) {
    for (const s of sides) {
      flights.push({x:s*8.8,z,yaw:s*.93,size:1});
      flights.push({x:s*15,z:z+2,yaw:s*1.91,size:1.42});
    }
  }
  w.repeat(w,steps,flights.length,(o,i,t)=>{
    const {x,z,yaw,size}=flights[i];
    o.position.set(x,8.7+(i%4)*2.12+.31*sin(.32*t+i),z);
    o.rotation.set(i%2 ? PI : PI/2,yaw,.32*cos(i),'YXZ');
    o.scale.setScalar(size);
  });
  // Detached voussoirs follow a single arc, leaving the keystone suspended.
  for (let j=0;j<13;j++) {
    const a=PI*j/14, r=j===7 ? 3.48 : 3.19;
    const stone=w.put(broken,j===7 ? w.brass : w.stone,new THREE.BoxGeometry(.79,.65,1.12),r*cos(a),r*sin(a),0);
    stone.rotation.z=a;
  }
  w.repeat(w,broken,flights.length,(o,i,t)=>{
    const {x,z,yaw}=flights[i];
    o.position.set(x*1.22,5.27+(i%3)*5+.45*sin(i+.37*t),z+3.45);
    o.rotation.set(.34*sin(i),yaw+1.23,.31*cos(i+t*.14),'YXZ');
  });
}

function channels(w: Workshop, hub: boolean) {
  const water=w.shader(`
    ${pigments}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,instance,'alpha');
  water.forceSinglePass=true;
  const fountain=new THREE.Group();
  function ribbon(radius: number, ...points: [number,number,number][]) {
    const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    w.put(fountain,water,new THREE.TubeGeometry(path,48,radius,10));
  }
  // Local -X points into the nave. A siphon climbs from the sea, rounds the
  // channel lip, then spills sideways through a hovering receiving bowl.
  ribbon(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]);
  ribbon(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);
  const bowl=w.group(fountain,-5,4.25,-4.1);
  w.spin(bowl,w.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);
  for (const [r,y] of [[1.7,-.08],[1.45,-.49],[.67,-1.08]]) {
    w.ring(bowl,w.brass,r,.097,0,y,0).rotation.x=PI/2;
    w.ring(bowl,w.gold,r,.036,0,y-.1,0).rotation.x=PI/2;
  }
  w.put(bowl,w.gold,new THREE.CircleGeometry(1.42,32),0,-.087,0).rotation.x=-PI/2;
  const rows=hub ? [-28,-14,14,28] : [-1,11,30,43];
  field(w,fountain,rows.length*2,(o,i)=>{
    const s=i%2 ? 1 : -1;
    o.position.set(12*s,0,rows[i>>1]);
    o.rotation.y=s>0 ? 0 : PI;
  });
}

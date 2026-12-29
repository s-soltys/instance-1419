import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamBiomeId, DreamEnvironmentFogConfig } from './dreamWalkModels';

type Workshop = Parameters<typeof buildExtraBiome>[1];
const { sin, cos, PI } = Math, tau = 2 * PI, sides = [-1, 1];
const gilding = `
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`;

// Project the same celestial hemisphere from the real and reflected eyes.
const firmament = `
  ${gilding}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`;

const plasma = (hub: boolean) => `
  vec3 ember=mix(vec3(.08,.27,.87),vec3(.99,.109,.009),heat);
  float breath=sin(t*.19);
  float belt=y-.59+.17*d.z+.06*d.x+.018*breath;
  float curl=belt+.19*(cloud-.5);
  float smoke=exp(-abs(curl)*9.)*cloud*cloud;
  float floss=abs(curl+.025*sin(63.*curl+11.*cloud+t*.12));
  c+=mix(vec3(.02,.05,.22),vec3(.12,.019,.19),heat)*cloud;
  c+=ember*(1.9*smoke+.27*exp(-abs(curl+.056)*39.));
  c+=gold*((.41+.1*breath)*exp(-floss*67.)+smoke*.58);
  c+=(gold*.94+ember*.73)*exp(-y*9.)*(.46+cloud);
  vec3 axis=vec3(${hub ? '0.,.26' : '.054,.33'},-1.);
  vec3 off=d-axis/max(.0001,length(axis));
  float r=length(off),rim=abs(r-.087);
  float flare=n(off.xy/max(.0001,r)*16.+.025*t);
  c+=gold*(.72+.57*flare)*exp(-rim*17.);
  c=mix(vec3(.009,.004,.022),c,smoothstep(.083,.088,r));
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`;

// Each row of the chart has its own bearing. Successive segments share their
// jittered end stars, with occasional gaps between separate constellations.
const chart = `
  vec3 dye=mix(vec3(.05,.37,.84),vec3(.56,.064,.23),heat);
  vec2 sheet=mat2(.82,.572,-.572,.82)*dome;
  float ridge=sheet.y+.41+.085*sin(sheet.x*8.+.04*t);
  float pleat=abs(fract(ridge*6.+.44*cloud)-.5);
  c+=exp(-abs(ridge)*3.1)*(dye*cloud*(.34+pleat)+gold*.21*exp(-pleat*14.));
  c+=dye*(.011+.14*cloud*cloud)+gold*.17*exp(-y*12.);
  vec2 map=sheet*vec2(11.,5.);
  map.y+=.24*sin(map.x*1.14)+.13*sin(map.x*2.31);
  vec2 id=floor(map),s=fract(map);
  vec2 a=vec2(0.,.21+.58*hash(id)),b=vec2(1.,.21+.58*hash(id+vec2(1.,0.)));
  vec2 ab=b-a;
  vec2 ds=s-a-ab*clamp(dot(s-a,ab)/max(.0001,dot(ab,ab)),0.,1.);
  float width=max(.003,length(fwidth(map))*.46);
  float line=1.-smoothstep(.001,width+.002,length(ds));
  float node=min(length((s-a)*vec2(1.,2.2)),length((s-b)*vec2(1.,2.2)));
  c+=gold*(line*.33*step(.41,hash(id+17.))+.67*exp(-node*27.));
  c+=vec3(1.,.93,.75)*2.6*exp(-node*node*1310.);`;

export function cosmicAtmosphere(biome: DreamBiomeId, hub: boolean) {
  const paper = biome === 'origami_star_cathedral';
  if (!paper && biome !== 'solaris_mirror_atoll') return;
  const fog: DreamEnvironmentFogConfig = {
    color: paper ? 0x442342 : 0x71342d, density: paper ? .016 : .019, background: 0x0b0921,
    sunPosition: [-8, 11, -7], sunColor: 0xffca93, sunIntensity: 2.8,
    hemiSky: 0xcac1ff, hemiGround: 0x532234, hemiIntensity: 1.1,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = firmament + (paper ? chart : plasma(hub)) +
    'gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);';
  function build(w: Workshop) {
    if (paper) cathedral(w);
    else archipelago(w);
    const palette = [
      [w.gold.color, 0xaceaff, 0xffb447], [w.brass.color, 0xb5cfea, 0xf6ad53],
      [w.brass.emissive, 0x132339, 0x491d04], [w.basalt.color, 0x283951, 0x271928],
      [w.stone.color, 0x506286, paper ? 0x826474 : 0x583736],
      [fog.waterTint, 0x83a4cb, paper ? 0xb092b0 : 0xa26655],
      [fog.waterGlow, 0x071637, paper ? 0x200f2d : 0x1b0d16],
    ] as const;
    const tones = palette.map(([target, a, b]) => [target, new THREE.Color(a), new THREE.Color(b)]);
    const light = new THREE.Color(), frost = new THREE.Color(0x9fccff), sun = new THREE.Color(0xffca93);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h, .28, .9);
      for (const [target, a, b] of tones) target.lerpColors(a, b, k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = light.lerpColors(frost, sun, k).getHex();
      fog.sunIntensity = 2.1 + .7 * k;
      fog.hemiIntensity = 1.32 - .22 * k;
    };
  }
  return { fog, sky, build };
}

interface Site { x: number; z: number; yaw: number; size: number }
function gates(w: Workshop) {
  const sites: Site[] = [], bounds = w.walkBounds;
  if (bounds.kind === 'hub') {
    for (const [n, r, size] of [[8, 15, 1.08], [12, 36, 1.02]]) {
      for (let i = 0; i < n; i++) {
        const yaw = (i + (n === 12 ? .5 : 0)) * tau / n;
        sites.push({ x: r * sin(yaw), z: r * cos(yaw), yaw, size });
      }
    }
  } else {
    for (let i = 0; i < 8; i++) {
      const z = i * 8 - 7, paired = w.stairs && Math.abs(z - 16) < 9;
      const radius = paired ? 15.8 : 9.5 + 1.1 * cos(z * .19);
      for (const side of sides) {
        const x = bounds.curveFn(z) + side * radius;
        sites.push({ x, z, yaw: side * (.33 + .14 * sin(i)), size: 1 + .12 * cos(i) });
      }
    }
    for (const z of [-14, 55]) sites.push({ x: 0, z, yaw: 0, size: 1.72 });
  }
  return sites;
}

function archipelago(w: Workshop) {
  const sites = gates(w), frame = new THREE.Group(), bell = new THREE.Group();
  const { put, spin, brass, gold, repeat } = w;
  const lacquer = new THREE.MeshStandardMaterial({ color: 0x210f19, roughness: .21, metalness: .46 });
  const lamp = w.shader(`
    ${gilding}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,
    'p=(instanceMatrix*vec4(p,1.)).xyz;', 'solid');
  const bloom = w.shader(`
    ${gilding}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,
    'p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);');
  bloom.side = THREE.FrontSide;
  for (const s of sides) {
    const x = s * 3.46;
    spin(frame, lacquer, x, 0, 0, [[.44,0],[.44,.52],[.35,.67],[.256,7.23]], 14);
    for (const [y,r,h] of [[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]]) {
      put(frame, brass, new THREE.CylinderGeometry(r,r,h,14), x,y,0);
      put(frame, gold, new THREE.CylinderGeometry(r,r,.032,14), x,y+h*.5,0);
    }
    put(frame, brass, new THREE.BoxGeometry(.13,.74,.62), s*3.94,5.63,0);
  }
  put(frame, lacquer, new THREE.BoxGeometry(8.76,.41,.5), 0,5.7,0);
  put(frame, brass, new THREE.BoxGeometry(8.77,.066,.52), 0,5.53,0);
  put(frame, brass, new THREE.BoxGeometry(.87,1.3,.36), 0,6.42,0);
  put(frame, lacquer, new THREE.BoxGeometry(.73,1.15,.39), 0,6.42,0);
  for (const s of sides) w.ring(frame, gold, .224,.024,0,6.42,.207*s);
  // A continuous swept kasagi with a fine gold edge and raised outer tips.
  for (const [m,y,h,depth] of [[brass,7.12,.18,.77],[lacquer,7.41,.4,1.08],[gold,7.64,.06,1.1]] as const) {
    const beam = new THREE.BoxGeometry(10.5,h,depth,24), pos = beam.attributes.position;
    for (let j = 0; j < pos.count; j++) pos.setY(j, pos.getY(j) + .77*(pos.getX(j)/5.25)**4);
    beam.computeVertexNormals();
    put(frame,m,beam,0,y,0);
  }
  // Keep even the swinging tassel tips above the raised hub stairway.
  const hub = w.walkBounds.kind === 'hub';
  const elevation = (i: number, t: number) => (hub ? 1.68 : .92) + .16*sin(.29*t+i);
  repeat(w,frame,sites.length,(o,i,t) => {
    const {x,z,yaw,size} = sites[i];
    o.position.set(x, elevation(i,t), z);
    o.rotation.y = yaw;
    o.scale.setScalar(size);
  });

  // One moving pivot for the cord, brass bell, ribbed silk and tassel.
  put(bell, brass, new THREE.CylinderGeometry(.019,.019,1.29,6),0,-.64,0);
  spin(bell, brass, 0,-1.34,0, [[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12);
  spin(bell, lamp, 0,-1.99,0, [[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);
  for (const y of [-1.4,-2.58]) put(bell,lacquer,new THREE.CylinderGeometry(.24,.24,.1,12),0,y,0);
  put(bell,gold,new THREE.OctahedronGeometry(.096),0,-2.72,0);
  for (const s of [-1,0,1]) put(bell,lamp,new THREE.CylinderGeometry(.014,.034,.59,5),.05*s,-3.06,0).rotation.z=s*.063;
  put(bell,bloom,new THREE.PlaneGeometry(5,5));
  repeat(w,bell,sites.length*2,(o,j,t) => {
    const i = j >> 1, {x,z,yaw,size} = sites[i], dx = (j%2 ? 1 : -1)*2.26*size;
    o.position.set(x+dx*cos(yaw), elevation(i,t)+5.5*size, z-dx*sin(yaw));
    o.rotation.set(.07*cos(t*.81+i),yaw,.14*sin(.97*t+j),'YXZ');
    o.scale.setScalar(hub ? .78*size : size);
  });
  islets(w, sites);
}

function islets(w: Workshop, sites: Site[]) {
  const { put, brass, gold, basalt, repeat, walkBounds } = w;
  const rock = new THREE.Group(), hoop = new THREE.Group();
  const moss = new THREE.MeshStandardMaterial({ color: 0x839548, emissive: 0x172409, flatShading: true });
  for (let i = 0; i < 7; i++) {
    const a = i * PI/3, r = i ? .41 : .67, h = i ? .59+.87*w.rand() : 1.57;
    const x = i ? 1.01*cos(a) : 0, z = i ? 1.01*sin(a) : 0, y = i ? -.28*w.rand() : 0;
    put(rock,basalt,new THREE.CylinderGeometry(r,.13,h,6),x,y-h/2,z);
    put(rock,moss,new THREE.CylinderGeometry(.89*r,r,.1,6),x,y+.05,z);
    put(rock,brass,new THREE.CylinderGeometry(r,.98*r,.045,6),x,y-.041,z);
  }
  const crags: Site[] = [], rings: Site[] = [];
  for (const {x,z,yaw,size} of sites) {
    for (const s of sides) {
      const dx = 3.46*s*size;
      crags.push({x:x+dx*cos(yaw), z:z-dx*sin(yaw), yaw, size:size*.89});
    }
  }
  for (let i = 0; i < 16; i++) {
    const hub = walkBounds.kind === 'hub', s = i%2 ? 1 : -1;
    const yaw = hub ? i*tau/16 : s*(1.16+.28*cos(i));
    const x = hub ? 39*sin(yaw) : s*(20+4*w.rand()), z = hub ? 39*cos(yaw) : (i>>1)*9-10;
    if (i%2 || !hub) rings.push({x,z,yaw,size: .8+.65*w.rand()});
    for (let j = 0; j < 5; j++) {
      crags.push({x:x+6*w.rand()-3, z:z+6*w.rand()-3, yaw:j, size:.4+1.6*w.rand()});
    }
  }
  repeat(w,rock,crags.length,(o,i,t) => {
    const {x,z,yaw,size} = crags[i];
    const y = i < 2*sites.length ? (walkBounds.kind === 'hub' ? 1.1 : .46)+.14*sin(.29*t+(i>>1)) : 1.8+1.6*cos(i)+.29*sin(i+.3*t);
    o.position.set(x,y,z);
    o.rotation.y = yaw;
    o.scale.set(size,size*(1.3+.59*sin(i)),size);
  });
  w.ring(hoop,brass,3.8,.127);
  w.ring(hoop,gold,3.57,.038);
  w.ring(hoop,gold,4.2,.026,0,0,0,1.42*PI);
  for (let i = 0; i < 24; i++) {
    const a = i*tau/24;
    put(hoop, i%3 ? brass : gold, new THREE.OctahedronGeometry(.11),3.98*sin(a),3.98*cos(a),0)
      .scale.setScalar(i%3 ? .6 : 1.5);
  }
  repeat(w,hoop,rings.length,(o,i,t) => {
    const {x,z,yaw,size} = rings[i];
    o.position.set(x,8.5+size*2+2*sin(i)+.52*cos(.21*t+i),z);
    o.rotation.set(.21*cos(i+t*.1),yaw,.083*t+i,'YXZ');
    o.scale.setScalar(size);
  });
}

// Independent triangles carry barycentric coordinates in the ordinary UV slot.
// The shared batcher preserves this attribute, including on the moving wings.
type Point = [number, number, number];
class Folds {
  private positions: number[] = [];
  private uv: number[] = [];
  face(a: Point, b: Point, c: Point) {
    this.positions.push(...a, ...b, ...c);
    this.uv.push(1,0,0,1,0,0);
  }
  panel(a: Point, b: Point, c: Point, d: Point) {
    this.face(a,b,c);
    this.face(a,c,d);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeVertexNormals();
    return g;
  }
}

function washi(w: Workshop, mobile = false) {
  return w.shader(`
    ${gilding}
    vec3 face=cross(dFdx(p),dFdy(p));
    vec3 eye=cameraPosition-p;
    float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
    float rim=1.-clamp(facing,0.,1.);
    vec3 edges=vec3(v,1.-v.x-v.y);
    vec3 pixels=edges/max(fwidth(edges),vec3(.00001));
    float seam=exp(-max(0.,min(pixels.x,min(pixels.y,pixels.z)))*1.5);
    float grain=hash(floor(p.xy*93.+p.z*37.));
    float wash=.38+.21*sin(p.y*.51+p.z*.21+t*.12)+.07*grain;
    vec3 paper=mix(vec3(.21,.49,.93),vec3(.94,.31,.19),heat);
    vec3 fibre=mix(paper,gold,.3+.29*rim);
    vec3 c=fibre*wash*(.28+rim*rim*1.35)+mix(gold,vec3(1.),.36)*(seam*.83+.03);
    ${mobile ? 'c+=mix(gold,vec3(1.),.44)*(.69+rim*.61);' : ''}
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00027)),1.);`, `
    ${mobile ? `float phase=float(gl_InstanceID)*2.39996;
      p.y+=max(0.,abs(p.x)-.24)*.27*sin(t*1.23+phase);` : ''}
    p=(instanceMatrix*vec4(p,1.)).xyz;`, 'solid');
}

function cathedral(w: Workshop) {
  const bays: Site[] = [], bounds = w.walkBounds;
  if (bounds.kind === 'hub') {
    for (let i = 0; i < 4; i++) {
      const yaw = i*PI/2;
      for (const [r,size] of [[13,.86],[22,1.14],[33,1.53]]) {
        bays.push({x:r*sin(yaw),z:r*cos(yaw),yaw,size});
      }
    }
  } else {
    for (let z = -9; z <= 55; z += 8) {
      const paired = w.stairs && Math.abs(z-16) < 9;
      bays.push({x:paired ? 0 : bounds.curveFn(z),z,yaw:0,size:paired ? 1.72 : 1+.12*cos(z*.31)});
    }
  }
  const folds = new Folds(), bay = new THREE.Group();
  // Concertina columns open into fans, then fold back into a hollow diamond
  // over the nave. The two sides share a ridge along the centre of the vault.
  for (const s of sides) {
    function pier(i: number, y: number, width: number): Point {
      const a = i*PI/10, r = (i%2 ? .54 : 1)*width;
      return [s*(7.2+r*cos(a)), y, r*sin(a)];
    }
    const peak = (j: number) => pier(j,13+3*cos(j*PI/5),1.83);
    for (let i = 0; i < 20; i++) {
      folds.panel(pier(i,-.4,1.63),pier(i+1,-.4,1.63),pier(i+1,6,.72),pier(i,6,.72));
      folds.panel(pier(i,6,.72),pier(i+1,6,.72),peak(i+1),peak(i));
    }
    function rib(i: number, x: number, y: number): Point {
      return [s*x,y+(i%2 ? .66 : 0),(i-4)*.37];
    }
    for (let i = 0; i < 8; i++) {
      folds.panel(rib(i,7.2,6),rib(i+1,7.2,6),rib(i+1,4.1,13),rib(i,4.1,13));
      folds.panel(rib(i,4.1,13),rib(i+1,4.1,13),rib(i+1,0,18),rib(i,0,18));
      folds.panel(rib(i,4.1,13),rib(i+1,4.1,13),rib(i+1,0,9.3),rib(i,0,9.3));
    }
    for (const z of [-1.51,1.51]) {
      w.wire(bay,w.gold,.025,[0,18,z],[4.1*s,13,z]);
      w.wire(bay,w.gold,.025,[4.1*s,13,z],[0,9.3,z]);
    }
  }
  w.put(bay,washi(w),folds.geometry());
  w.repeat(w,bay,bays.length,(o,i) => {
    const {x,z,yaw,size} = bays[i];
    o.position.set(x,0,z);
    o.rotation.y = yaw;
    o.scale.set(size,Math.sqrt(size),1);
  });
  mobiles(w);
}

function crane() {
  const f = new Folds();
  const breast: Point = [0,-.21,.26], keel: Point = [0,.28,-.04];
  const tail: Point = [0,.59,-1.05], neck: Point = [0,.8,.66], beak: Point = [0,.57,.99];
  for (const s of sides) {
    const shoulder: Point = [.24*s,0,.23], hip: Point = [.16*s,0,-.31];
    const tip: Point = [1.32*s,.37,-.43], pleat: Point = [.39*s,.19,-.45];
    f.face(shoulder,keel,hip);
    f.face(shoulder,hip,breast);
    f.face(hip,keel,tail);
    f.face(hip,tail,breast);
    f.face(shoulder,breast,neck);
    f.face(shoulder,neck,keel);
    f.face(shoulder,tip,pleat);
    f.face(shoulder,pleat,hip);
    f.face(neck,beak,[s*.072,.59,.56]);
  }
  return f.geometry();
}

function star() {
  const f = new Folds();
  for (const s of sides) {
    for (let i = 0; i < 10; i++) {
      const point = (j: number): Point => {
        const r = j%2 ? .38 : .95;
        return [r*sin(j*PI/5),r*cos(j*PI/5),0];
      };
      f.face([0,0,.59*s],point(i),point(i+1));
    }
  }
  return f.geometry();
}

function mobiles(w: Workshop) {
  const bounds = w.walkBounds, paper = washi(w,true);
  // A camera-facing thread keeps subpixel gold strands continuous at distance.
  const thread = w.shader(`
    ${gilding}
    float line=exp(-abs(v.x-.5)*8.);
    gl_FragColor=vec4(gold,.69*line*exp(-dist*.016));`, `
    vec3 anchor=instanceMatrix[3].xyz;
    float span=max(.049,length(anchor-cameraPosition)*.004);
    p=anchor+vec3(0.,p.y*instanceMatrix[1].y,0.)+transpose(mat3(viewMatrix))*vec3(p.x*span,0.,0.);`);
  thread.forceSinglePass = true;
  const anchors = Array.from({length:64},(_,i) => {
    // Hang between the pleats. Four radial galleries in the hub, eight bays
    // along the processional path, each with a different vertical cadence.
    const hub = bounds.kind === 'hub', row = Math.floor(i/4);
    const a = ((i+row+(row>>2))%4)*PI/2, depth = [7,17.5,27.5,3.8][row%4];
    const spread = ((row>>2)-1.5)*(depth < 5 ? .96 : 2.64);
    const z = hub ? depth*cos(a)-spread*sin(a) : -5+8*Math.floor(i/8)+.94*cos(i*2.4);
    const x = hub ? depth*sin(a)+spread*cos(a) : bounds.curveFn(z)+1.46*(i%8-3.5);
    const y = 6.5+10*((i*.618034+.07*w.rand())%1);
    return {x,z,y,size:.46+w.rand()*.49};
  });
  for (const bird of [true,false]) {
    const group = new THREE.Group(), count = bird ? 48 : 16;
    w.put(group,paper,bird ? crane() : star());
    w.repeat(w,group,count,(o,j,t) => {
      const i = bird ? j+1+Math.floor(j/3) : j*4;
      const {x,y,z,size} = anchors[i];
      o.position.set(x,y+.21*sin(i+t*.49),z);
      o.rotation.set(.12*sin(i+t*.36),i*2.39+t*(.12+.05*cos(i)),.12*cos(i+t*.54),'YXZ');
      o.scale.setScalar(size);
    });
  }
  const strings = new THREE.Group();
  w.put(strings,thread,new THREE.PlaneGeometry(1,1));
  w.repeat(w,strings,anchors.length,(o,i,t) => {
    const {x,y,z} = anchors[i], base = y+.21*sin(i+t*.49);
    o.position.set(x,(base+27)/2,z);
    o.scale.y = 27-base;
  });
}

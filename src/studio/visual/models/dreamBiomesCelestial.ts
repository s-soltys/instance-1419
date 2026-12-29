import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamBiomeId, DreamEnvironmentFogConfig } from './dreamWalkModels';

type Workshop = Parameters<typeof buildExtraBiome>[1];
type Site = [x:number, z:number, yaw:number, scale:number];
const { PI, sin, cos } = Math, tau = PI*2, sides = [-1,1];
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const palette = `
  float heat=smoothstep(.28,.9,H);
  vec3 flame=mix(vec3(.51,.76,1.),vec3(1.,.39,.064),heat);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`;

// Snell's cone has a half-angle of about 49 degrees in seawater. Ripple its
// boundary along with the two wave trains that focus light inside the window.
const surface = `
  vec2 q=dome*8.;
  float swell=n(q+t*.052)+.37*n(q*3.-t*.083);
  float boundary=y-.66+.063*(swell-.67);
  float windowLight=smoothstep(-.032,.04,boundary);
  float lace=caustic(q+t*.048)+caustic(q.yx*1.38-t*.07)+.48*caustic(q*3.2);
  vec3 deep=mix(vec3(.004,.008,.063),vec3(.001,.036,.109),heat);
  vec3 sea=mix(vec3(.077,.16,.51),vec3(.011,.62,.62),heat);
  vec3 c=deep+sea*(.09+.35*swell+.29*lace)*y*y;
  c+=sea*(.22+.42*lace)*windowLight;
  c+=vec3(.49,.91,1.)*(.46*exp(-abs(boundary)*43.)+windowLight*(.07+lace*.41));
  c+=pearl*exp(-length(dome-vec2(-.04,-.17))*10.)*(1.9+lace);
  float stripe=n(35.*d.xz/max(.001,length(d.xz))+t*.035);
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`;

const harvest = `
  vec3 axis=normalize(vec3(0.,.306,-1.));
  float r=length(d-axis)/.165;
  vec3 moon=mix(vec3(.64,.83,1.),vec3(1.,.61,.215),heat);
  vec3 c=vec3(.002,.003,.025)+vec3(.045,.048,.155)*exp(-y*4.2);
  vec2 grid=dome*106., cell=floor(grid);
  vec2 star=fract(grid)-.16-.68*vec2(hash(cell-7.),hash(cell+3.));
  float size=hash(cell);
  c+=pearl*smoothstep(.86,1.,size)*exp(-dot(star,star)*121.)*2.;
  float limb=abs(r-1.);
  c+=moon*(.39*exp(-limb*3.)+.13*exp(-limb*.82)+.7*exp(-limb*49.));
  if(r<1.01){
    vec2 uv=vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)))/.165;
    uv*=1.+.32*r*r;
    float maria=.56*n(uv*3.)+.29*n(uv*8.)+.15*n(uv*32.);
    vec2 spot=uv*7., centre=fract(spot)-.5;
    float crater=length(centre)-.3*hash(floor(spot));
    float relief=.13*exp(-abs(crater)*51.)-.11*(1.-smoothstep(-.09,.0,crater));
    vec3 disc=moon*(1.44+.95*smoothstep(.32,.68,maria)+relief+.4*exp(-limb*14.));
    c=mix(c,disc,1.-smoothstep(.991,1.008,r));
  }
  vec2 cloud=vec2(d.x*3.+d.z*2.+t*.004,y*41.+1.8*n(dome*6.));
  float silk=smoothstep(.58,.93,.68*n(cloud)+.32*n(cloud*3.))*exp(-y*4.);
  c=mix(c,vec3(.17,.14,.27)+moon*.41*exp(-limb),silk*.67);
  // Only the submerged Reflector camera sees the broken column of moonlight.
  if(cameraPosition.y<0. && d.z<0.){
    float glitter=n(vec2(d.x*17.,y*184.-.46*t));
    c+=moon*2.9*smoothstep(.35,.91,glitter)*exp(-abs(d.x)*8.-abs(y-.24)*3.2);
  }`;

export function celestialAtmosphere(biome:DreamBiomeId, hub:boolean) {
  const reef=biome==='coral_glass_reef';
  if (!reef && biome!=='sunlit_paper_lantern_sea') return;
  const haze=new THREE.Color();
  const fog:DreamEnvironmentFogConfig={
    color:reef?0x0b526a:0x49365d, density:reef?.022:.014, background:reef?0x071942:0x090929,
    sunPosition:[-3,reef?15:7,-11], sunColor:0, sunIntensity:0, hemiSky:0, hemiGround:0, hemiIntensity:0,
    waterTint:new THREE.Color(), waterGlow:new THREE.Color(),
  };
  const sky=`${palette}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${reef?surface:harvest}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;
  function build(w:Workshop) {
    const sites:Site[]=[], distant:Site[]=[];
    for (const s of sides) {
      if (hub) for (const k of sides) {
        sites.push([s*11.7,k*19,s*k*.45,1.1],[s*19,k*11.7,s*k*1.12,1.1]);
        distant.push([s*15,k*34,s*k*.32,1.31],[s*34,k*15,s*k*1.25,1.31],[s*31,k*31,s*k*.78,1.39]);
      } else for (let i=0;i<5;i++) {
        const z=42-i*13;
        sites.push([s*(i===2?15:11.4),z,-s*.59,1+.12*sin(i+s)]);
        distant.push([s*(i===4?15:25),z-12,-s*(i===4?.31:.88),1.27+.21*cos(i)]);
      }
    }
    if (reef) {
      shells(w,sites);
      gardens(w,hub,sites,distant);
      currents(w,sites.concat(distant));
    } else {
      moonGates(w,sites);
      pavilions(w,distant);
      toro(w,hub);
    }
    const sun=new THREE.Color(), zenith=new THREE.Color(), ground=new THREE.Color();
    const paints=[
      [haze,reef?0x182862:0x263967,fog.color],
      [sun,0xbbd8ff,reef?0x99ffed:0xffbd76], [zenith,0xacc4ff,reef?0x69cfee:0xb6b8eb],
      [ground,0x33396b,reef?0xae4572:0x914446],
      [w.stone.color,0x7388a8,reef?0x386374:0x553237], [w.basalt.color,0x28365c,reef?0x183042:0x26192c],
      [w.brass.color,0xbad7ff,0xe29a4c], [w.brass.emissive,0x14274b,0x4a1903],
      [w.gold.color,0xafdfff,0xffab47],
      [fog.waterTint,0xaccaff,reef?0x98e7ec:0xffdaca], [fog.waterGlow,0x0e193a,reef?0x052a40:0x100b23],
    ] as const;
    const tones=paints.map(([target,a,b])=>[target,new THREE.Color(a),new THREE.Color(b)]);
    return (h:number)=>{
      const k=THREE.MathUtils.smoothstep(h,.28,.9);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor=sun.getHex();
      fog.hemiSky=zenith.getHex();
      fog.hemiGround=ground.getHex();
      fog.sunIntensity=1.72+k*.58;
      fog.hemiIntensity=reef?1.32:1.04;
    };
  }
  return {sky,fog,haze,build};
}

// Static placements share one matrix set per design. All motion uses the
// rig's paused shader clock, and all uploaded resources belong to root.
function scatter(w:Workshop, form:THREE.Group, sites:Site[]) {
  w.batch(form);
  const matrices=sites.map(([x,z,a,r])=>new THREE.Matrix4().makeRotationY(a)
    .scale(new THREE.Vector3(r,r,r)).setPosition(x,0,z));
  for (const part of form.children) if (part instanceof THREE.Mesh) {
    const mesh=new THREE.InstancedMesh(part.geometry,part.material,sites.length);
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));
    w.root.add(mesh);
  }
}

function shells(w:Workshop, sites:Site[]) {
  const arch=new THREE.Group();
  for (const s of sides) {
    w.spin(arch,w.brass,3.54*s,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);
    for (const [m,r,z] of [[w.brass,.13,0],[w.gold,.024,.13]] as const) {
      w.wire(arch,m,r,[3.54*s,.4,z],[4*s,3,z],[3.6*s,5.1,z],[2*s,7.23,z],[0,8,z]);
    }
    w.ring(arch,w.gold,.52,.034,s*3.54,.79,0).rotation.x=PI/2;
  }
  w.wire(arch,w.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);
  // Chamber walls bridge successive whorls of a logarithmic shell.
  function point(a:number) {
    const r=3.54*Math.exp(-.164*a);
    return new THREE.Vector3(r*cos(a),4.2+r*sin(a),.34*sin(a*.5));
  }
  const spiral=new THREE.CatmullRomCurve3(Array.from({length:105},(_,i)=>point(i*PI/20)));
  w.put(arch,w.brass,new THREE.TubeGeometry(spiral,142,.108,8));
  w.put(arch,w.gold,new THREE.TubeGeometry(spiral,142,.027,5),0,0,.104);
  for (let i=0;i<31;i++) {
    const a=i*.32, u=point(a), v=point(a+tau);
    const mid=u.clone().lerp(v,.52).add(new THREE.Vector3(-sin(a),cos(a),.34).multiplyScalar(.69*Math.exp(-.16*a)));
    w.put(arch,w.brass,new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(u,mid,v),6,.038,5));
  }
  w.ball(arch,w.gold,.21,0,4.2,0);
  scatter(w,arch,sites);
}

function gardens(w:Workshop, hub:boolean, sites:Site[], distant:Site[]) {
  const bed=new THREE.Group(), patches:Site[]=[];
  for (const [x,z,a,r] of sites) {
    patches.push([x,z,a+.31,r*.91],[x+Math.sign(x)*4,z+3,a-.82,r*.63]);
    if (hub && Math.abs(x)<Math.abs(z)) patches.push([Math.sign(x)*10,Math.sign(z)*10,a+.52,.74]);
  }
  for (const [x,z,a,r] of distant) patches.push([x,z,a,r*1.52]);
  const glass=w.shader(`${palette}
    vec3 eye=cameraPosition-p;
    eye/=max(.0001,length(eye));
    vec3 face=gradient/max(.0001,length(gradient));
    float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
    vec3 ray=reflect(-eye,face);
    vec3 bend=refract(-eye,face,.74);
    float glint=exp(-abs(ray.y-.64)*19.)+.45*exp(-abs(bend.y+.51)*17.);
    float ribs=v.x*69.115+.81*sin(8.*v.y+v.x*32.);
    float filigree=abs(sin(ribs*2.)+.54*sin(34.*v.y+cos(ribs)*3.));
    float vein=1.-smoothstep(.06,.27+min(.58,fwidth(filigree)),filigree);
    float lip=exp(-abs(1.-v.y)*67.);
    float glow=.13+.33*v.y+.41*vein+.63*rim*rim+.75*lip;
    vec3 rose=mix(vec3(.85,.008,.102),vec3(1.,.22,.11),v.y*v.y);
    vec3 dye=mix(rose,vec3(.003,.72,.48),smoothstep(.43,.57,seed));
    vec3 c=mix(vec3(.78,.89,1.),dye,heat)*glow;
    c+=pearl*(1.28*glint+.052*vein+.092*rim);
    c=mix(haze,c,exp(-.00048*dist*dist));
    gl_FragColor=vec4(c,min(.93,.22+.45*vein+.54*rim+.65*lip+.26*glint)*exp(-dist*.016));`,
    `seed=fract(float(gl_InstanceID)*.618+step(0.,p.z)*.47);
     gradient=mat3(instanceMatrix)*normal;`+instance,'alpha','varying vec3 gradient; varying float seed;');
  glass.forceSinglePass=true;
  const fan=new THREE.PlaneGeometry(1,1,66,13);
  const {position,uv}=fan.attributes;
  function branch(u:number,v:number) {
    const a=2.55*(u-.5), lobe=cos(u*tau*11);
    const r=.21+v*(4.68+.21*lobe+.44*sin(18*u)+.36*cos(a*3));
    return [r*sin(a)*.78,.23+r*cos(a),-.66+v*(.44*lobe+.67*sin(a*5))];
  }
  for (let i=0;i<position.count;i++) {
    const [x,y,z]=branch(uv.getX(i),uv.getY(i));
    position.setXYZ(i,x,y,z);
  }
  fan.computeVertexNormals();
  w.put(bed,glass,fan);
  for (let i=0;i<=11;i++) {
    const u=i/11, [x,y,z]=branch(u,1);
    w.put(bed,w.gold,new THREE.IcosahedronGeometry(.081),x,y,z);
    w.put(bed,glass,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
      [0,.3,.6,.81,1].map(v=>new THREE.Vector3(...branch(u+.025*sin(8*v+i)*(1-v),v)))),9,.056,5));
  }
  for (let j=0;j<3;j++) {
    const cup=w.group(bed,(j-1)*1.58,0,1.31+.46*cos(j));
    cup.rotation.z=(1-j)*.37;
    cup.scale.setScalar([.78,1,.59][j]);
    const flute=w.spin(cup,glass,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40);
    const pos=flute.geometry.attributes.position;
    for (let i=0;i<pos.count;i++) {
      const y=pos.getY(i), wave=cos(10*tau*flute.geometry.attributes.uv.getX(i))*y*.064;
      pos.setXYZ(i,pos.getX(i)*(1+wave),y+wave,pos.getZ(i)*(1+wave));
    }
    flute.geometry.computeVertexNormals();
    w.ball(cup,w.gold,.3,0,2.19,0);
    for(let i=0;i<10;i++) w.put(cup,w.gold,new THREE.IcosahedronGeometry(.052),1.06*sin(i*tau/10),2.68,1.06*cos(i*tau/10));
  }
  scatter(w,bed,patches);
}

function currents(w:Workshop, sites:Site[]) {
  const shaft=w.shader(`${palette}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,'add');
  shaft.forceSinglePass=true;
  const bubble=w.shader(`${palette}
    vec2 q=v*2.-1.;
    float r=length(q);
    float rim=exp(-abs(r-.73)*15.);
    float spot=exp(-length(q-vec2(-.31,.39))*13.);
    float film=sin(12.*sqrt(max(0.,.55-r*r))+.26*t);
    vec3 c=mix(vec3(.47,.81,1.),pearl,.5+.49*film);
    gl_FragColor=vec4(c,(1.24*rim+3.8*spot+.31*exp(-r*3.))*life*exp(-dist*.016));`,`
    float id=float(gl_InstanceID), h=fract(id*.618+t*(.016+.005*sin(id)));
    life=smoothstep(.0,.08,h)*(1.-smoothstep(.75,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.4*vec2(sin(h*9.+t*.31),cos(h*8.+t*.23));
    centre.y+=h*13.;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,'add','varying float life;');
  bubble.side=THREE.FrontSide;
  for (const mat of [shaft,bubble]) {
    const count=mat===shaft?1:48;
    const field=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),mat,sites.length*count);
    sites.forEach(([x,z],i)=>{
      for (let j=0;j<count;j++) {
        const r=.09+.29*w.rand()**3, dx=j%2?1.64:-1.64;
        field.setMatrixAt(i*count+j,new THREE.Matrix4().makeScale(r,r,r)
          .setPosition(x+(count===1?0:dx+.67*w.rand()),0,z+(count===1?0:2+w.rand())));
      }
    });
    field.frustumCulled=false;
    w.root.add(field);
  }
}

function moonGates(w:Workshop, sites:Site[]) {
  const gate=new THREE.Group();
  const lacquer=w.shader(`${palette}
    vec3 silk=mix(vec3(.073,.135,.32),vec3(.66,.042,.009),heat);
    vec3 eye=cameraPosition-p;
    vec3 ray=reflect(-eye/max(.001,length(eye)),face/max(.001,length(face)));
    vec3 c=silk*(.36+.7*abs(face.z))+pearl*.43*exp(-abs(ray.y-.42)*28.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00028)),1.);`,
    'face=mat3(instanceMatrix)*normal;'+instance,'solid','varying vec3 face;');
  w.ring(gate,lacquer,3.54,.33,0,3.19,0);
  for (const s of sides) {
    w.ring(gate,w.brass,3.54,.053,0,3.19,s*.328);
    w.spin(gate,lacquer,3.59*s,0,0,[[.42,-.22],[.42,.51],[.23,.68],[.19,6.38],[.35,6.47],[.35,6.74]],16);
    for(const y of [.42,.65,5.63,6.43]) w.ring(gate,w.brass,y<1?.39:.26,.066,s*3.59,y,0).rotation.x=PI/2;
    w.wire(gate,w.gold,.015,[s*2.83,6.83,0],[s*2.83,5.59,0]);
    w.spin(gate,w.gold,s*2.83,5.61,0,[[0,-.52],[.24,-.38],[.31,0],[.24,.38],[0,.51]],12);
  }
  for(const [m,r,y] of [[w.basalt,.21,7.14],[lacquer,.15,6.81],[w.gold,.033,6.65]] as const) {
    w.wire(gate,m,r,[-4.91,y+.61,0],[-3.4,y+.13,0],[0,y,0],[3.4,y+.13,0],[4.91,y+.61,0]).scale.z=2.3;
  }
  scatter(w,gate,sites);
}

function pavilions(w:Workshop, sites:Site[]) {
  const house=new THREE.Group();
  const shoji=w.shader(`${palette}
    vec2 grid=fract(v*vec2(16.,6.));
    float bars=min(grid.x,grid.y);
    float pane=smoothstep(.018,.087,bars);
    float candle=exp(-length(vec2(fract(4.*v.x)-.5,v.y-.32))*3.8);
    float shade=.56+.44*sin(13.*v.x+.4*sin(.41*t+p.z));
    vec3 c=flame*(.28+1.63*candle+.44*shade)*(.14+.86*pane);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00046)),1.);`,instance,'solid');
  function timber(x:number,y:number,z:number,width:number,height:number,depth:number) {
    w.put(house,w.basalt,new THREE.BoxGeometry(width,height,depth),x,y,z);
  }
  timber(0,1.43,0,8.52,.42,8.52);
  for(let i=0;i<4;i++) {
    const wall=w.group(house,0,0,0,i*PI/2);
    w.put(wall,shoji,new THREE.PlaneGeometry(6.6,2.52),0,3,3.29);
    for(let j=-2;j<=2;j++) {
      w.put(wall,w.basalt,new THREE.BoxGeometry(.185,5.41,.2),j*1.65,2.34,3.37);
      w.put(wall,w.basalt,new THREE.BoxGeometry(.1,.88,.1),j*1.95,2,4.07);
    }
    for (const y of [2.4,4.23,4.61]) w.put(wall,w.basalt,new THREE.BoxGeometry(8.35,.15,.19),0,y,y===2.4?4.07:3.72);
  }
  // Square hip roofs with a bowed ridge and swept corner tiles.
  for (const tier of [0,1]) {
    const roof=w.group(house,0,4.48+tier*2.02,0);
    roof.scale.setScalar(tier?.59:1);
    const geo=new THREE.BoxGeometry(2,1,2,12,6,12), pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i), z=pos.getZ(i), h=pos.getY(i)+.5;
      const r=5.13-h*4.86;
      pos.setXYZ(i,x*(r+1.57*h),2.29*h*h+.69*(x*z)**4*(1-h),z*r);
    }
    geo.computeVertexNormals();
    w.put(roof,w.basalt,geo);
    for (let i=0;i<4;i++) {
      const edge=w.group(roof,0,0,0,i*PI/2);
      w.wire(edge,w.brass,.07,[-5.13,.69,5.13],[-3,.08,5.13],[0,0,5.13],[3,.08,5.13],[5.13,.69,5.13]);
    }
  }
  w.spin(house,w.brass,0,7.77,0,[[.37,0],[.19,.25],[.26,.46],[.12,.72],[0,1.74]],12);
  scatter(w,house,sites);
}

function toro(w:Workshop, hub:boolean) {
  const drift=`
    float id=float(gl_InstanceID);
    float phase=id*2.39996;
    float scale=length(instanceMatrix[0].xyz);
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.29*vec2(sin(t*.19+phase),cos(t*.16+phase));
    centre.y+=.038*sin(t*.71+phase)*scale;
    glow=(1.+.09*sin(phase+t*1.71))*exp(-length(cameraPosition-centre)*.023);`;
  const paper=w.shader(`${palette}
    vec2 q=abs(v-.5);
    float frame=max(q.x,q.y);
    float edge=smoothstep(.437,.474,frame);
    float fibre=.92+.18*n(v*vec2(41.,78.));
    float wick=exp(-length(v-vec2(.5,.31))*5.);
    float ribs=smoothstep(.91,1.,cos(v.y*50.265));
    vec3 light=(flame*(1.68+3.1*wick)+pearl*wick)*glow*fibre*(1.-.24*ribs);
    vec3 c=mix(light,vec3(.032,.014,.028),max(edge,cap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00029)),1.);`,
    drift+`cap=abs(normal.y);p=centre+mat3(instanceMatrix)*p;`,'solid','varying float glow,cap;');
  const aura=w.shader(`${palette}
    float r=length(v-.5);
    gl_FragColor=vec4(flame,glow*(.71*exp(-r*9.)+.36*exp(-r*r*38.)));`,
    drift+`p=centre+vec3(0.,.44*scale,0.)+transpose(mat3(viewMatrix))*p*scale;`,'add','varying float glow;');
  aura.side=paper.side=THREE.FrontSide;
  const count=192;
  const boxes=new THREE.InstancedMesh(new THREE.BoxGeometry(.58,.87,.58).translate(0,.41,0),paper,count);
  const halos=new THREE.InstancedMesh(new THREE.PlaneGeometry(3.69,3.69),aura,count);
  for (let i=0;i<count;i++) {
    const s=sides[i%2], row=Math.floor(i/12), col=Math.floor(i/2)%6;
    const z=hub?sides[row%2]*(8.1+3.9*Math.floor(row/2)+2*w.rand()):4.28*row-13+2.6*w.rand();
    const x=(hub?8.1:w.stairs&&Math.abs(z-16)<6?11:7.8)+col*4.8+3*w.rand();
    const r=.54+.76*w.rand(), m=new THREE.Matrix4().makeRotationY(tau*w.rand());
    m.scale(new THREE.Vector3(r,r,r)).setPosition(x*s,0,z);
    boxes.setMatrixAt(i,m);
    halos.setMatrixAt(i,m);
  }
  w.root.add(boxes,halos);
}

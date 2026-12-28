import * as THREE from 'three';
import type { DreamBiomeId, DreamEnvironmentFogConfig, DreamShapes, DreamWalkBounds } from './dreamWalkModels';

const { sin, cos, PI } = Math, tau = 2*PI, sides = [-1,1], V = THREE.Vector3, Color = THREE.Color;
interface Workshop extends DreamShapes {
  root: THREE.Group; world: THREE.Group; walkBounds: DreamWalkBounds; stairs: boolean;
  rand(): number; ticks: ((t:number)=>void)[];
  shader(fragment:string, vertex?:string, mode?:'solid'|'alpha'|'add', varyings?:string): THREE.ShaderMaterial;
  brass: THREE.MeshStandardMaterial; stone: THREE.MeshStandardMaterial; basalt: THREE.MeshStandardMaterial;
  oak: THREE.MeshStandardMaterial; tile: THREE.MeshStandardMaterial; gold: THREE.MeshBasicMaterial;
}

export function extraDreamAtmosphere(biome:DreamBiomeId, hub:boolean) {
  if(biome!=='observatory_garden' && biome!=='hourglass_vault')return;
  const garden=biome==='observatory_garden';
  const fog:DreamEnvironmentFogConfig=garden?{
    color:0x154252,density:.018,background:0x071935,
    sunColor:0xffe6ad,sunIntensity:2.65,sunPosition:[-7,12,-9],
    hemiSky:0xa9d7fe,hemiGround:0x186054,hemiIntensity:1.26,
    waterTint:new Color(0x418888),waterGlow:new Color(0x052630),
  }:{
    color:0x392937,density:.015,background:0x090919,
    sunColor:0xffce88,sunIntensity:3.22,sunPosition:[5,16,-7],
    hemiSky:0xafbce9,hemiGround:0x562922,hemiIntensity:.96,
    waterTint:new Color(0x68556a),waterGlow:new Color(0x170e22),
  };
  // Fixed stars behind two moving banks of dust. The virtual water camera
  // needs the same direction as the walker, even when the sky recentres.
  const sky=`
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 uvSky=d.xz/(1.+y);
    vec2 q=uvSky*vec2(4.,7.)+t*vec2(.006,-.003);
    q+=vec2(n(q*1.1),n(q+17.))*1.12;
    float f=.52*n(q)+.26*n(q*2.35)+.14*n(q*5.91)+.08*n(q*13.);
    float fold=abs(y-.32+.36*d.x+.52*(f-.5));
    float silk=exp(-fold*7.)*(.25+1.5*f*f);
    vec3 gold=mix(vec3(.48,.74,1.),vec3(1.,.51,.13),H);
    vec3 c=vec3(.004,.006,.026)+vec3(.024,.043,.144)*f*f;
    vec2 grid=uvSky*157.,cell=floor(grid);
    vec2 delta=fract(grid)-.2-.6*vec2(hash(cell+11.),hash(cell-8.));
    float star=exp(-dot(delta,delta)*135.)*smoothstep(.88,1.,hash(cell));
    ${garden?`
    vec3 jade=mix(vec3(.075,.23,.55),vec3(.015,.54,.34),H);
    c+=mix(vec3(.04,.076,.47),jade,smoothstep(.29,.68,f))*silk;
    c+=jade*exp(-fold*33.)*.18+star*(.48+silk);
    vec3 moon=vec3(${hub?'-.365':'-.205'},.34,-1.);
    vec3 axis=normalize(moon);
    float r=length(d-axis),bite=length(d-normalize(moon+vec3(.029,.024,0.)));
    float crescent=(1.-smoothstep(.081,.084,r))*smoothstep(.079,.082,bite);
    c+=gold*(.38*exp(-r*9.)+.36*exp(-abs(r-.116)*420.));
    c+=mix(gold,vec3(1.),.56)*(crescent*3.2+.49*exp(-abs(r-.083)*98.));
    `:`
    vec3 axis=normalize(vec3(0.,${hub?'.371':'.313'},-1.));
    float r=length(d-axis),edge=abs(r-.116);
    vec2 bearing=(d.xy-axis.xy)/max(.001,length(d.xy-axis.xy));
    float filigree=n(bearing*29.+t*.026)+.36*n(bearing*87.);
    c+=vec3(.047,.021,.097)*silk+.29*star;
    c+=gold*(.21*exp(-abs(y-.22)*7.)*(.32+f)+.47*pow(y,6.));
    c+=gold*((.41+filigree)*exp(-edge*16.)+2.6*exp(-edge*227.));
    c=mix(vec3(.001,.0006,.004),c,smoothstep(.112,.116,r));
    `}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;
  return {garden,fog,sky};
}

// Batch a prototype once, then drive all its materials from the same poses.
// The prototype's geometries transfer to the rig's ordinary disposal traversal.
type Pose = (o:THREE.Object3D,i:number,t:number)=>void;
function repeat(w:Workshop, form:THREE.Group, count:number, pose:Pose) {
  w.batch(form);
  const fields:THREE.InstancedMesh[]=[];
  for(const part of form.children)if(part instanceof THREE.Mesh){
    const mesh=new THREE.InstancedMesh(part.geometry,part.material,count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled=false;
    w.root.add(mesh); fields.push(mesh);
  }
  const o=new THREE.Object3D();
  w.ticks.push(t=>{
    for(let i=0;i<count;i++){
      pose(o,i,t); o.updateMatrix();
      for(const field of fields)field.setMatrixAt(i,o.matrix);
    }
    for(const field of fields)field.instanceMatrix.needsUpdate=true;
  });
}

// The large assemblies occupy quadrants in the hub. On the pilgrimage the
// middle bay steps out beyond the kitchen and mirror at z=16.
function flankSites(w:Workshop) {
  const hub=w.walkBounds.kind==='hub';
  const sites=[];
  for(const s of sides)for(const z of hub?[-14,14]:[-2,18,38]){
    const x=hub?14:z===18?18:14;
    sites.push(new V(s*x,0,z));
  }
  return sites;
}

function shoulders(w:Workshop) {
  const points:THREE.Vector3[]=[], bounds=w.walkBounds;
  if(bounds.kind==='hub'){
    for(let i=0;i<4;i++)for(const s of sides)for(const z of [11,16,21,26])
      points.push(new V(s*4.8,0,z).applyAxisAngle(new V(0,1,0),i*PI/2));
  } else {
    for(const s of sides)for(let z=-4;z<47;z+=4.5){
      if(w.stairs && Math.abs(z-16)<6)continue;
      points.push(new V(bounds.curveFn(z)+s*(w.stairs && z<12?5.8:4.7),0,z));
    }
  }
  return points;
}

function motes(w:Workshop, streams:THREE.Vector3[] = []) {
  const sand=streams.length>0, positions:number[]=[], seeds:number[]=[];
  const hub=w.walkBounds.kind==='hub';
  for(let i=0;i<(sand?12400:5700);i++){
    if(sand){
      const a=streams[i%streams.length];
      positions.push(a.x,a.y,a.z);
    }else positions.push((w.rand()-.5)*53,w.rand()*12,(w.rand()-.5)*60+(hub?0:21));
    seeds.push(w.rand(),w.rand());
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(seeds,2));
  const mat=w.shader(`
    vec2 q=gl_PointCoord-.5;
    float light=exp(-dot(q,q)*19.)*(.73+.27*sin(t*1.23+v.y*67.));
    vec3 warm=${sand?'vec3(1.7,.53,.056)':'mix(vec3(.14,1.3,.57),vec3(1.7,.95,.18),step(.64,v.y))'};
    gl_FragColor=vec4(mix(vec3(.48,.86,1.5),warm,H),light*fade*exp(-dist*.021));`,
    `float phase=81.*v.y;
    ${sand?`
    float u=fract(v.x+t*(.078+.065*v.y));
    float radius=(.06+.94*v.y*v.y)*(.24+1.72*pow(abs(u-.5)*2.,4.));
    p.xz+=radius*vec2(sin(phase+u*5.),cos(phase+u*5.));
    p.y*=u;
    fade=.57*smoothstep(.0,.034,u)*(1.-smoothstep(.96,1.,u));`:`
    p.y=mod(p.y+t*(.14+.24*v.y),12.);
    p.xz+=vec2(sin(.34*t+phase+p.y),cos(.21*t+phase))*1.25;
    fade=sin(p.y*.261799)*(.5+v.x);`}
    float depth=length((modelViewMatrix*vec4(p,1.)).xyz);
    gl_PointSize=clamp(${sand?'98.':'72.'}*(.58+v.y)/max(depth,.1),2.,${sand?'5.':'10.'});`,
    'add','varying float fade;');
  const field=new THREE.Points(geo,mat);
  field.frustumCulled=false;
  w.root.add(field);
}

function conservatory(w:Workshop) {
  const {world,group,put,ball,ring,brass,basalt,gold,rand,shader}=w;
  const origin=w.walkBounds.kind==='hub'?0:21;
  const dome=group(world,0,0,origin);
  const glass=shader(`
    float edge=min(min(v.x,1.-v.x),min(v.y,1.-v.y));
    float seam=1.-smoothstep(.002,.006+fwidth(edge),edge);
    float ripple=n(p.xz*.87+p.y*.26);
    vec3 c=mix(vec3(.19,.39,.78),vec3(.085,.56,.52),H);
    gl_FragColor=vec4(c*(.55+ripple*.62)+seam*.51,.11+.14*ripple+seam*.46);`,'','alpha');
  glass.forceSinglePass=true;
  const willow=shader(`
    float spine=exp(-abs(v.x-.5)*21.);
    vec3 c=mix(vec3(.11,.38,.77),vec3(.014,.36,.19),H);
    c+=mix(vec3(.37,.84,1.),vec3(.62,1.,.29),H)*(spine*.81+.46*pow(v.y,4.));
    gl_FragColor=vec4(c,(.78+.18*spine)*exp(-dist*.012));`,
    `float wind=t*.53+p.z*.26+p.x*.15;
    p.xz+=v.y*v.y*vec2(.64*sin(wind+p.y*.33),.33*cos(.76*wind+p.y*.41));`,'alpha');
  willow.forceSinglePass=true;
  const bay=tau/16, rise=26, radius=32, cap=1.38;
  for(let j=0;j<16;j++){
    const rib=group(dome,0,0,0,(j+.5)*bay);
    for(const [m,r,thick] of [[basalt,radius,.23],[brass,31.61,.083],[brass,32.31,.064]] as const){
      ring(rib,m,r,thick,0,0,0,cap).scale.y=rise/radius;
    }
    for(let k=0;k<8;k++){
      const a=k*cap/8;
      const x=radius*cos(a), y=rise*sin(a);
      ball(rib,brass,.36,x,y,0).scale.y=1.38;
      if(rand()<.28 || (j===3 && k===2))continue;
      // Fractured lower edges follow the same meridian as the leadwork.
      const pane=new THREE.PlaneGeometry(1,1,10,4), {position,uv}=pane.attributes;
      const cut=rand()<.52?.68:0;
      const splinters=Array.from({length:11},()=>rand()*cut);
      for(let i=0;i<position.count;i++){
        const u=uv.getX(i),v=uv.getY(i),b=u*bay;
        const lat=a+(v+(1-v)*splinters[i%11])*cap/8;
        position.setXYZ(i,radius*cos(lat)*cos(b),rise*sin(lat),-radius*cos(lat)*sin(b));
      }
      put(rib,glass,pane);
    }
    // A ribbon per shoot, with alternating lanceolate leaves growing out of
    // the centreline. UV.y stores distance from the pin for anchored sway.
    for(let k=0;k<19;k++){
      const lat=.43+rand()*.78, x=radius*cos(lat), y=rise*sin(lat);
      const length=(y-3.8)*(.56+.44*rand()), phase=rand()*tau;
      const vine=new THREE.PlaneGeometry(1,1,1,44), {position,uv}=vine.attributes;
      for(let i=0;i<position.count;i++){
        const row=Math.floor(i/2),u=row/44,s=i%2?1:-1;
        const leaf=row%2 && (row%4===1?1:-1)===s;
        const width=leaf?.12+.17*rand():.026;
        position.setXYZ(i,x+u*.44*sin(phase+7*u)+width*s,y-length*u-(leaf?.32:0),
          u*2.35*cos(phase+u*3)+width*cos(phase));
        uv.setY(i,u);
      }
      put(rib,willow,vine);
    }
  }
  for(let k=1;k<=8;k++){
    const a=cap*k/8, r=radius*cos(a), h=rise*sin(a);
    ring(dome,brass,r,k%4?.062:.19,0,h).rotation.x=PI/2;
    if(k%4===0)ring(dome,gold,r,.028,0,h-.23).rotation.x=PI/2;
  }
  armillaries(w);
  lotusGarden(w);
  motes(w);
}

// A wide engraved chapter ring with inset minute divisions and raised bosses.
function chapterRing(w:Workshop,g:THREE.Group,r:number) {
  const {put,ring,brass,gold}=w;
  put(g,brass,new THREE.RingGeometry(.914*r,r,96));
  ring(g,brass,r,.018*r);
  ring(g,gold,.916*r,.004*r);
  for(let i=0;i<120;i++){
    const a=i*tau/120, major=i%10===0, d=(major?.957:.975)*r;
    if(major)put(g,gold,new THREE.BoxGeometry(.013*r,.067*r,.01*r),cos(a)*d,sin(a)*d,0).rotation.z=a-PI/2;
    else for(const s of sides)put(g,w.basalt,new THREE.PlaneGeometry(.006*r,.031*r),
      cos(a)*d,sin(a)*d,s*.0018*r).rotation.z=a-PI/2;
  }
}

function armillaries(w:Workshop) {
  const {ball,ring,put,brass,gold,spin,stone,world}=w;
  const sites=flankSites(w);
  for(const {x,z} of sites){
    spin(world,stone,x,-.4,z,[[2.6,0],[2.5,.87],[1.9,1.1],[1.34,1.35],[.69,2.1],[1.1,2.5]]);
    ring(world,brass,1.11,.12,x,2.05,z).rotation.x=PI/2;
    ball(world,gold,.53,x,8,z);
    ring(world,brass,6.08,.14,x,8,z).rotation.z=PI/2;
  }
  for(const s of sides){
    const g=new THREE.Group(), r=s<0?5.42:4.29;
    chapterRing(w,g,r);
    ring(g,brass,r,.078).rotation.x=PI/2;
    ring(g,brass,r,.052).rotation.y=PI/2;
    put(g,brass,new THREE.CylinderGeometry(.055,.055,2*r,8));
    ball(g,brass,.39,r,0,0);
    ring(g,gold,.43,.029,r,0,0);
    repeat(w,g,sites.length,(o,i,t)=>{
      o.position.copy(sites[i]).y=8;
      o.rotation.set(.73*s,i*2.39+t*.083*s,.52+sin(t*.084+i)*.37,'YXZ');
    });
  }
}

function lotusGarden(w:Workshop) {
  const {group,ball,ring,put,spin,brass,gold,stone,world,rand}=w;
  const moss=new THREE.MeshStandardMaterial({color:0x5d9242,roughness:.93,flatShading:true});
  const anchors=shoulders(w);
  for(const {x,z} of anchors){
    const p=group(world,x,0,z);
    spin(p,stone,0,-.32,0,[[.54,0],[.54,.48],[.35,.55],[.23,.7],[.32,.82],[.14,1.21],[.42,1.34],[.44,1.44]],12);
    ring(p,brass,.35,.042,0,.24).rotation.x=PI/2;
    for(let i=0;i<12;i++){
      const a=i*tau/12;
      put(p,moss,new THREE.IcosahedronGeometry(.15),.37*cos(a),1.1,.37*sin(a)).scale.y=.4+rand();
    }
  }
  const flower=new THREE.Group();
  const crystal=w.shader(`
    float tip=pow(v.y,3.);
    vec3 pearl=mix(vec3(.34,.79,1.),vec3(1.,.67,.24),H);
    gl_FragColor=vec4(pearl*(.62+1.68*tip),.39+.38*tip);`,
    'p=(instanceMatrix*vec4(p,1.)).xyz;','alpha');
  crystal.forceSinglePass=true;
  for(let i=0;i<14;i++){
    const petal=group(flower,0,-.11,0,i*tau/14);
    const blade=spin(petal,crystal,0,.19,.19,[[0,-.28],[.12,-.11],[.11,.05],[0,.32]],8);
    blade.scale.z=.31; blade.rotation.x=i%2?.54:1.13;
  }
  ball(flower,gold,.133,0,.074,0);
  ring(flower,brass,.28,.021).rotation.x=PI/2;
  const glow=w.shader(`
    vec3 c=mix(vec3(.26,.64,1.),vec3(1.,.57,.14),H);
    gl_FragColor=vec4(c,1.3*exp(-length(v-.5)*11.));`,
    'p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;');
  put(flower,glow,new THREE.PlaneGeometry(3.2,3.2));
  repeat(w,flower,anchors.length,(o,i,t)=>{
    o.position.copy(anchors[i]);
    o.position.z+=1.75; o.position.x+=.68*sin(i*7);
    o.position.y=.38+.1*sin(t*.71+i*2.39);
    o.rotation.y=.17*t+i;
  });
}

function clockwork(w:Workshop) {
  const {put,ring,ball,brass,basalt,gold}=w;
  const sites=flankSites(w);
  const wheel=new THREE.Group(), teeth=new THREE.Shape();
  for(let i=0;i<64;i++)for(const [step,r] of [[0,6.52],[.14,7.09],[.56,7.09],[.72,6.52]]){
    const a=tau*(i+step)/64;
    if(!i && step===0)teeth.moveTo(r,0);
    else teeth.lineTo(cos(a)*r,sin(a)*r);
  }
  const bore=new THREE.Path();
  bore.absarc(0,0,5.92,0,tau,true); teeth.holes.push(bore);
  put(wheel,brass,new THREE.ExtrudeGeometry(teeth,{depth:.38,bevelSegments:1,bevelSize:.045,bevelThickness:.05,curveSegments:36}),0,0,-.19);
  ring(wheel,basalt,5.77,.16);
  ring(wheel,gold,6.08,.027,0,0,.25);
  ring(wheel,brass,4.76,.083);
  chapterRing(w,wheel,2.34);
  for(let i=0;i<12;i++){
    const spoke=w.group(wheel);
    spoke.rotation.z=i*tau/12;
    put(spoke,brass,new THREE.CylinderGeometry(.09,.24,5.39,8),0,3.19,0);
    ring(spoke,brass,.71,.054,0,5.07).scale.y=.91;
    ball(spoke,gold,.091,0,5.77,.16);
  }
  put(wheel,basalt,new THREE.CylinderGeometry(.77,.77,1.08,24)).rotation.x=PI/2;
  ring(wheel,brass,.81,.122,0,0,.43);
  repeat(w,wheel,sites.length*2,(o,i,t)=>{
    const site=sites[i%sites.length], s=Math.sign(site.x), sunken=i>=sites.length;
    o.position.copy(site); o.position.y=sunken?-.44:1.28;
    if(sunken){o.position.x-=s*4.6; o.position.z+=w.walkBounds.kind==='hub'?3:6.8;}
    o.scale.setScalar(sunken?.54:1+.105*cos(i*2.4));
    o.rotation.set(sunken?-1.31:-.39+.21*sin(i),-s*.52,i+s*t*(sunken?.103:-.056),'YXZ');
  });
  const bob=new THREE.Group();
  for(const s of sides)put(bob,brass,new THREE.CylinderGeometry(.048,.1,12,8),s*.19,-6,0);
  ring(bob,brass,1.37,.17,0,-12);
  ring(bob,gold,1.12,.036,0,-12);
  ball(bob,brass,.89,0,-12,0).scale.z=.24;
  repeat(w,bob,sites.length,(o,i,t)=>{
    o.position.copy(sites[i]); o.position.x*=.72; o.position.z-=5.4; o.position.y=15.4;
    o.rotation.set(0,Math.sign(o.position.x)*-.51,.29*sin(t*.56+i*PI),'YXZ');
  });
}

function fragments(w:Workshop) {
  const {put,ring,oak,brass,tile}=w;
  const chair=new THREE.Group(), cup=new THREE.Group(), watch=new THREE.Group();
  const timber=(x:number,y:number,z:number,a:number,b:number,c:number)=>
    put(chair,oak,new THREE.BoxGeometry(a,b,c),x,y,z);
  timber(0,0,0,.86,.11,.82);
  timber(0,.92,-.36,.87,.19,.086);
  for(const s of sides){
    timber(.35*s,.18,-.36,.072,1.58,.075);
    timber(.35*s,-.33,.36,.076,.65,.076).rotation.x=-.062;
    timber(.35*s,-.37,0,.039,.045,.73);
  }
  for(let j=-2;j<=2;j++)timber(.118*j,.45,-.36,.049,.79,.052);
  for(const s of sides){
    const shard=w.group(cup,s*.036,s*.054,0);
    shard.rotation.z=s*.16;
    for(const profile of [[[0,0],[.14,0],[.22,.29],[.2,.31],[.118,.052],[0,.05]],
      [[0,-.05],[.21,-.05],[.38,.01],[.39,.03],[.22,-.019],[0,-.019]]]){
      const china=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),18,s<0?PI:0,PI-.12);
      put(shard,tile,china);
    }
    ring(shard,brass,.21,.012,0,.303,0,PI-.12).rotation.set(PI/2,0,s<0?PI/2:-PI/2);
  }
  ring(cup,tile,.089,.023,.24,.18,0);
  chapterRing(w,watch,.56);
  ring(watch,brass,.105,.023,0,.66);
  for(const a of [-.94,1.24]){
    put(watch,brass,new THREE.ConeGeometry(.035,.48,6),-.21*sin(a),.21*cos(a),0).rotation.z=a;
  }
  const locations=shoulders(w);
  for(const [k,model] of [chair,cup,watch].entries()){
    const points=locations.filter((_,i)=>i%3===k);
    repeat(w,model,points.length,(o,i,t)=>{
      o.position.copy(points[i]); o.position.y=1.6+(i*7%5)*.81+.28*sin(.47*t+i);
      o.rotation.set(.58*sin(i*7)+.21*cos(.33*t+i),.71*i+.27*sin(t*.17),.68*cos(i*2+.24*t));
      o.scale.setScalar(k===1?1.56:1);
    });
  }
}

function hourglass(w:Workshop) {
  const {ring,group,wire,ball,brass,basalt,gold,world,rand}=w;
  const hub=w.walkBounds.kind==='hub', z=hub?-36:-13, h=hub?15.6:19;
  const crown=group(world,0,h,z), streams=[];
  for(const s of sides){
    for(let i=0;i<12;i++){
      const a=i*tau/12, broken=rand()<.31;
      const segment=group(crown,0,0,0,a);
      segment.rotation.z=broken?s*.075:0;
      const arc=broken?.31:.517;
      for(const [m,r,y,d] of [[basalt,12,9,.48],[brass,12,8.52,.19],[gold,12.13,8.26,.051],
        [brass,12,9.54,.27],[brass,10.96,9,.14]] as const){
        ring(segment,m,r,d,0,s*y,0,arc).rotation.x=-PI/2;
      }
      ball(segment,brass,.46,12,s*9,0);
      if(i%6===3)continue;
      wire(segment,brass,.102,[12,s*9,0],[10.8,s*6.4,0],[8.5,s*4.2,0],[broken?8.2:7,s*(broken?3.9:0),0]);
    }
    for(let j=0;j<4;j++){
      const a=(j-1.5)*.39;
      streams.push(new V(s*12*cos(a),h-9,z+12*sin(a)));
    }
  }
  motes(w,streams);
  clockwork(w);
  fragments(w);
}

export function buildExtraBiome(garden:boolean,w:Workshop) {
  // Partial arcs on the crown and small details repeat hundreds of times.
  // Match subdivisions to the length of visible metal instead of a full hoop.
  w.ring=(g,m,r,t,x=0,y=0,z=0,arc=tau)=>{
    const segments=Math.max(6,Math.ceil((r>10?96:r>3?60:r>1?36:20)*arc/tau));
    return w.put(g,m,new THREE.TorusGeometry(r,t,5,segments,arc),x,y,z);
  };
  w.ball=(g,m,r,x,y,z)=>w.put(g,m,new THREE.SphereGeometry(r,r>.4?14:8,r>.4?9:5),x,y,z);
  if(garden)conservatory(w);
  else hourglass(w);
  const palette=[
    [w.brass.color,0xadc4de,0xffbd63],[w.brass.emissive,0x16223c,0x542906],
    [w.stone.color,0x455572,garden?0x648080:0x574348],[w.basalt.color,0x262940,garden?0x172b32:0x221b28],
    [w.oak.color,0x7d829a,0xc27a40],[w.gold.color,0x8acbff,0xffb35e],
  ] as const;
  const tones=palette.map(([target,cold,warm])=>({target,frost:new Color(cold),amber:new Color(warm)}));
  return (h:number)=>{
    for(const {target,frost,amber} of tones)target.lerpColors(frost,amber,h);
    w.gold.color.multiplyScalar(2.6);
  };
}

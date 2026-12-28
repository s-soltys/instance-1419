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
  const prism=biome==='prism_labyrinth', garden=biome==='observatory_garden';
  if(!prism && !garden && biome!=='hourglass_vault')return;
  const fog:DreamEnvironmentFogConfig=prism?{
    color:0x452a5b,density:.016,background:0x090621,
    sunColor:0xffe6c6,sunIntensity:2.48,sunPosition:[-8,11,-6],
    hemiSky:0xb5b7ff,hemiGround:0x662758,hemiIntensity:1.13,
    waterTint:new Color(0x66568c),waterGlow:new Color(0x170e35),
  }:garden?{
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
  // Keep the stars fixed for the reflection camera even as the sky recentres.
  const sky=`
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 uvSky=d.xz/(1.+y), q=uvSky*vec2(4.,7.)+t*vec2(.006,-.003);
    q+=vec2(n(q*1.1),n(q+17.))*1.12;
    float f=.52*n(q)+.26*n(q*2.35)+.14*n(q*5.91)+.08*n(q*13.);
    float fold=abs(y-.32+.36*d.x+.52*(f-.5)), silk=exp(-fold*7.)*(.25+1.5*f*f);
    vec3 gold=mix(vec3(.48,.74,1.),vec3(1.,.51,.13),H);
    vec3 c=vec3(.004,.006,.026)+vec3(.024,.043,.144)*f*f;
    vec2 grid=uvSky*157.,cell=floor(grid);
    vec2 delta=fract(grid)-.2-.6*vec2(hash(cell+11.),hash(cell-8.));
    float star=exp(-dot(delta,delta)*135.)*smoothstep(.88,1.,hash(cell));
    ${prism?`
    vec2 orbit=mat2(.91,.414,-.414,.91)*(uvSky+vec2(.02,.26));
    float r=length(orbit), limb=abs(r-.345);
    float crescent=(1.-smoothstep(.341,.346,r))*smoothstep(.292,.297,length(orbit*vec2(.78,1.08)));
    vec3 film=vec3(.59,.43,.69)+vec3(.34,.32,.28)*cos(orbit.y*6.+r*79.+vec3(0.,2.,4.));
    film=mix(vec3(.21,.41,1.),film,smoothstep(.28,.9,H));
    c+=mix(vec3(.013,.029,.21),vec3(.19,.035,.23),H)*silk+.94*star;
    c+=film*(.23*exp(-limb*20.)+crescent*1.41+.58*exp(-abs(r-.373)*421.));
    c+=gold*(1.9*exp(-limb*620.)+.43*exp(-abs(r-.387)*621.)+.24*exp(-limb*32.));
    `:garden?`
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
  return {garden,prism,fog,sky};
}

// Step around the kitchen and mirror at z=16 on pilgrimage.
function flankSites(w:Workshop) {
  const hub=w.walkBounds.kind==='hub';
  return sides.flatMap(s=>(hub?[-14,14]:[-2,18,38]).map(z=>new V(s*(z===18?18:14),0,z)));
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
  const sand=streams.length>0, positions:number[]=[], seeds:number[]=[], hub=w.walkBounds.kind==='hub';
  for(let i=0;i<(sand?12400:5700);i++){
    if(sand)streams[i%streams.length].toArray(positions,i*3);
    else positions.push((w.rand()-.5)*53,w.rand()*12,(w.rand()-.5)*60+(hub?0:21));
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
  const field=new THREE.Points(geo,mat); field.frustumCulled=false; w.root.add(field);
}

function conservatory(w:Workshop) {
  const {world,group,put,ball,ring,brass,basalt,gold,rand,shader}=w;
  const origin=w.walkBounds.kind==='hub'?0:21, dome=group(world,0,0,origin);
  const glass=shader(`
    vec3 surface=(p-vec3(0.,0.,${origin}.))*vec3(1.,1.515,1.);
    vec3 normalGlass=surface/max(.001,length(surface)), eye=(cameraPosition-p)/max(.001,dist);
    vec3 ray=reflect(-eye,normalGlass);
    float rim=pow(1.-min(1.,abs(dot(normalGlass,eye))),3.);
    vec2 grid=ray.xy*48.+ray.z*17., cell=floor(grid), star=fract(grid)-.5;
    float glint=exp(-dot(star,star)*43.)*smoothstep(.88,1.,hash(cell));
    vec2 q=fract(v*vec2(32.,6.))-.5;
    float seed=hash(floor(v*vec2(32.,6.)));
    q.x+=.04*sin(q.y*32.+seed*21.)*length(q);
    float crack=min(abs(q.x+.52*q.y),min(abs(q.y-.18*q.x),abs(q.y+1.6*q.x)));
    glint+=step(.86,seed)*exp(-crack*205.-length(q)*8.)*(.54+.4*sin(t*.4+51.*seed));
    vec3 c=mix(vec3(.13,.29,.69),vec3(.04,.31,.32),H);
    gl_FragColor=vec4(c*(.42+n(ray.xz*9.))+vec3(.64,.89,1.)*(rim+glint),.083+.26*rim+.42*glint);`,'','alpha');
  glass.forceSinglePass=true;
  const willow=shader(`
    float x=2.*v.x-1., u=v.y*16.+step(0.,x)*.5;
    float a=fract(u), vein=abs(x)-(.62+.24*sin(floor(u)*7.))*a*(2.-a);
    float width=.176*sin(3.14159*a)*(1.2-.53*a);
    float leaf=(1.-smoothstep(width,width+.056,abs(vein)))*(1.-smoothstep(.89,.99,v.y));
    float stem=1.-smoothstep(.019,.065,abs(x)), drop=length(vec2(x,(v.y-.989)*29.));
    float dew=exp(-drop*6.)+.71*exp(-drop*drop*61.);
    vec3 lime=mix(vec3(.29,.73,1.),vec3(.59,1.,.21),H);
    vec3 c=mix(vec3(.025,.16,.44),vec3(.008,.22,.087),H)*(.6+.51*a);
    c+=lime*(.17*stem+.12*exp(-abs(vein)*36.)+dew*2.);
    gl_FragColor=vec4(c,min(1.,max(leaf,stem*step(v.y,.99))+dew)*exp(-dist*.013));`,
    `float wind=t*.53+p.z*.26+p.x*.15;
    p.xz+=v.y*v.y*vec2(.64*sin(wind+p.y*.33),.33*cos(.76*wind+p.y*.41));`,'alpha');
  willow.forceSinglePass=true;
  const bay=tau/16, rise=26, radius=32, cap=1.38;
  const canopy=new THREE.SphereGeometry(radius,256,24,0,tau,PI/2-cap,cap);
  put(dome,glass,canopy).scale.y=rise/radius;
  for(let j=0;j<16;j++){
    const rib=group(dome,0,0,0,(j+.5)*bay);
    for(const [m,r,thick] of [[basalt,radius,.23],[brass,31.61,.083],[brass,32.31,.064]] as const){
      ring(rib,m,r,thick,0,0,0,cap).scale.y=rise/radius;
    }
    const shell=(u:number,a:number,r=radius)=>new V(r*cos(a)*cos(u*bay),rise*sin(a),-r*cos(a)*sin(u*bay));
    ring(group(rib,0,0,0,bay/2),brass,31.94,.085,0,0,0,cap).scale.y=rise/radius;
    for(const s of sides){
      const points=Array.from({length:25},(_,i)=>shell(.5+.25*s+.246*cos(i*PI/24),.176+.155*sin(i*PI/24),31.91));
      put(rib,brass,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),28,.077,6));
      const eye=group(rib,0,0,0,bay*(.5+.25*s));
      ring(eye,brass,.69,.059,29.52,9.25).rotation.set(0,PI/2,.45,'ZXY');
      ball(eye,gold,.104,29.52,9.25,0);
    }
    for(let k=0;k<8;k++)ball(rib,brass,.36,radius*cos(k*cap/8),rise*sin(k*cap/8),0).scale.y=1.38;
    for(let k=0;k<16;k++){
      const lat=.43+rand()*.78, x=radius*cos(lat), y=rise*sin(lat);
      const length=(y-3.8)*(.56+.44*rand()), phase=rand()*tau, width=.33+.24*rand();
      const vine=new THREE.PlaneGeometry(1,1,1,22), {position,uv}=vine.attributes;
      for(let i=0;i<position.count;i++){
        const u=1-uv.getY(i), s=(uv.getX(i)-.5)*2*width;
        position.setXYZ(i,x+u*.44*sin(phase+7*u)+s*cos(phase+u*2),y-length*u,
          u*2.35*cos(phase+u*3)+s*sin(phase+u*2));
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
  armillaries(w); lotusGarden(w); motes(w);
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
  const {repeat,ball,ring,put,brass,gold,spin,stone,world}=w, sites=flankSites(w);
  for(const {x,z} of sites){
    spin(world,stone,x,-.4,z,[[2.6,0],[2.5,.87],[1.9,1.1],[1.34,1.35],[.69,2.1],[1.1,2.5]]);
    ring(world,brass,1.11,.12,x,2.05,z).rotation.x=PI/2;
    ball(world,gold,.53,x,8,z);
    ring(world,brass,6.08,.14,x,8,z).rotation.z=PI/2;
  }
  for(const s of sides){
    const g=new THREE.Group(), r=s<0?5.42:4.29;
    chapterRing(w,g,r);
    ring(g,brass,r,.078).rotation.x=PI/2; ring(g,brass,r,.052).rotation.y=PI/2;
    put(g,brass,new THREE.CylinderGeometry(.055,.055,2*r,8));
    ball(g,brass,.39,r,0,0); ring(g,gold,.43,.029,r,0,0);
    repeat(w,g,sites.length,(o,i,t)=>{
      o.position.copy(sites[i]).y=8;
      o.rotation.set(.73*s,i*2.39+t*.083*s,.52+sin(t*.084+i)*.37,'YXZ');
    });
  }
}

function lotusGarden(w:Workshop) {
  const {repeat,group,ball,ring,put,spin,brass,gold,stone}=w;
  const anchors=shoulders(w), urn=new THREE.Group();
  spin(urn,stone,0,-.32,0,[[.54,0],[.54,.48],[.35,.55],[.23,.7],[.19,.95],[.34,1.05],[.51,1.32],[.48,1.44],[.56,1.51],[.5,1.56],[0,1.56]],16);
  for(const [y,r] of [[.23,.36],[.66,.25],[1.16,.54]])ring(urn,brass,r,.039,0,y).rotation.x=PI/2;
  const foliage=w.shader(`
    float x=abs(v.x*2.-1.), u=fract(v.y), ivy=step(1.,v.y);
    float blade=fract(u*mix(11.,5.,ivy)-x*.39+ivy*step(.5,v.x)*.5);
    float edge=sin(blade*3.14159)*sin(u*3.14159);
    if(x>max(.04,edge))discard;
    vec3 green=mix(vec3(.05,.29,.44),vec3(.018,.28,.092),H);
    vec3 light=mix(vec3(.22,.74,1.),vec3(.59,.98,.17),H);
    gl_FragColor=vec4(green*(.19+.78*u)+light*(.27*edge*x+.19*exp(-x*39.)+ivy*(.063+.49*x*x+.12*blade)),1.);`,
    'p=(instanceMatrix*vec4(p,1.)).xyz;','solid');
  for(let i=0;i<23;i++){
    const ivy=i>=18, tier=i%3, a=2.4*i;
    const leaf=new THREE.PlaneGeometry(1,1,2,12), {position,uv}=leaf.attributes;
    for(let j=0;j<position.count;j++){
      const u=uv.getY(j), x=uv.getX(j)-.5;
      const r=ivy?.49+.19*sin(PI*u):.08+(.98-.23*tier)*u;
      position.setXYZ(j,.52*x+(ivy?.12*sin(u*7):0),1.25+(ivy?-u*(.87+.16*cos(a)):.46*sin(PI*u)+(.31*tier-.12)*u)-.12*Math.abs(x),r);
      if(ivy)uv.setY(j,u+1);
    }
    put(urn,foliage,leaf).rotation.y=a;
  }
  repeat(w,urn,anchors.length,(o,i)=>{o.position.copy(anchors[i]);o.rotation.y=2.4*i;});
  const flower=new THREE.Group(), crystal=w.shader(`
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
  ball(flower,gold,.133,0,.074,0); ring(flower,brass,.28,.021).rotation.x=PI/2;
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
  const {repeat,put,ring,ball,brass,basalt,gold}=w;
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
  const {repeat,put,ring,oak,brass,tile}=w;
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

// The same optical coating covers the mirrored doors and the chandelier facets.
function labyrinth(w:Workshop) {
  const {repeat,put,ring,world,shader,brass,gold,rand}=w, hub=w.walkBounds.kind==='hub';
  const coating=`
    vec3 eye=(cameraPosition-p)/max(.001,length(cameraPosition-p));
    vec3 facet=axis/max(.001,length(axis)), ray=reflect(-eye,facet);
    float incidence=min(1.,abs(dot(facet,eye))), rim=pow(1.-incidence,3.);
    float warmth=smoothstep(.28,.9,H), phase=13.*incidence+ray.y*4.+.72*sin(ray.x*6.+t*.08);
    vec3 metal=mix(vec3(.58,.8,1.),vec3(1.,.61,.24),warmth);
    vec3 film=mix(vec3(.047,.14,.86),vec3(.69,.17,.58),warmth);
    film=mix(film,mix(vec3(.62,.85,1.),vec3(.018,.85,.88),warmth),smoothstep(.0,.93,sin(phase)));
    film=mix(film,metal,smoothstep(.0,.96,-sin(phase)));
    float shine=pow(max(0.,1.-abs(ray.y-.38+.25*ray.x)),14.);`;
  const vertex='p=(instanceMatrix*vec4(p,1.)).xyz; axis=mat3(instanceMatrix)*normal;';
  const face=shader(coating+`
    vec2 uvFace=v*2.-1., shift=vec2(dot(eye,tangent),eye.y*.36)/(.54+incidence);
    vec3 c=vec3(.006,.004,.023)+film*(.036+.54*rim+.29*shine+.038*sin(ray.y*18.+ray.x*4.));
    // Project successively deeper virtual frames to a view-dependent vanishing point.
    float pixel=max(.0004,fwidth(uvFace.x)+fwidth(uvFace.y)*.4), size=.947;
    for(int i=0;i<8;i++){
      vec2 edge=(abs(uvFace+shift*(1.-size))-size)*vec2(1.,2.8);
      float d=abs(max(edge.x,edge.y)), line=1.-smoothstep(.001,pixel+.008*size,d);
      c+=mix(film,metal,size*size)*size*(line*1.52+.22*exp(-d*38.));
      size*=.737;
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00051*dist*dist)),1.);`,
    vertex+'tangent=normalize(instanceMatrix[0].xyz)*normal.z;','solid','varying vec3 axis,tangent;');
  const door=new THREE.Group(), sites:{x:number;y:number;z:number;h:number;a:number;row:number}[]=[];
  w.bevel(door,new THREE.MeshStandardMaterial({color:0x100b23,roughness:.21,metalness:.63}),3.9,11,.86,0,0,0,.19);
  for(const s of sides){
    put(door,face,new THREE.PlaneGeometry(3.56,10.64),0,0,s*.434).rotation.y=s<0?PI:0;
    put(door,brass,new THREE.BoxGeometry(3.84,.104,.88),0,s*5.14,0);
    put(door,gold,new THREE.BoxGeometry(.012,10.34,.075),s*1.953,0,0);
  }
  // Keep the four radial approaches open. Elongate the rings on pilgrimage
  // and step back around the paired side shrines at z=16.
  for(let row=0;row<3;row++){
    const radius=15+row*10, count=16+row*12;
    for(let i=0;i<count;i++){
      const a=tau*(i+.5)/count, x=radius*sin(a), z=(radius+(hub?0:15))*cos(a)+(hub?0:21);
      if(hub?Math.min(Math.abs(x),Math.abs(z))<6.9:Math.abs(x)<(Math.abs(z-16)<9?13:9))continue;
      const h=.68+.41*row+.38*rand();
      sites.push({x,z,h,y:.91+5.5*h+rand()*1.34,a:a+PI+.22*sin(i*1.7),row});
    }
  }
  repeat(w,door,sites.length,(o,i,t)=>{
    const {x,y,z,h,a}=sites[i];
    o.position.set(x,y+.28*sin(.37*t+i),z);o.rotation.y=a;o.scale.y=h;
  });
  const pendant=new THREE.Group(), gem=shader(coating+`
    float edge=min(min(v.x,v.y),1.-v.x-v.y);
    vec3 c=film*(.06+.88*rim+shine*1.72)+metal*(.042+1.6*exp(-edge*46.));
    gl_FragColor=vec4(c,.71);`,vertex,'alpha','varying vec3 axis;');
  gem.forceSinglePass=true;
  ring(pendant,brass,1.52,.045).rotation.x=PI/2; ring(pendant,gold,1.48,.016).rotation.x=PI/2;
  for(let i=0;i<9;i++){
    const a=i*PI/4, r=i?1.5:0, size=i?.23:1.04;
    put(pendant,gem,w.octahedron().scale(size,size*2.39,size),r*cos(a),i?-.34:0,r*sin(a));
  }
  const inner=sites.filter(s=>!s.row), outer=sites.filter(s=>s.row===2);
  repeat(w,pendant,inner.length,(o,i,t)=>{
    const {x,z}=inner[i];
    o.position.set(x*.66,9.8+1.41*sin(i*4.2)+.32*sin(t*.4+i),hub?z*.66:z);
    o.rotation.y=.19*t+i;
  });
  const light=shader(`
    float d=abs(v.x-.5);
    vec3 c=mix(vec3(.28,.57,1.),vec3(1.,.52,.14),smoothstep(.28,.9,H));
    c=mix(c,vec3(.3,.72,1.),smoothstep(.49,.57,v.x));
    gl_FragColor=vec4(c,(exp(-d*56.)+.18*exp(-d*8.))*sin(v.y*3.14159)*.72);`);
  light.forceSinglePass=true;
  inner.forEach(({x,z},i)=>{
    const end=outer[(Math.floor(i*outer.length/inner.length)+Math.round(outer.length*.31))%outer.length];
    const start=new V(x,7.8,z), span=new V(end.x,end.y+end.h*5,end.z).sub(start);
    const beam=put(world,light,new THREE.PlaneGeometry(1.7,span.length()));
    beam.position.copy(start).addScaledVector(span,.5);
    beam.quaternion.setFromUnitVectors(new V(0,1,0),span.normalize());
  });
  const bounce=new THREE.DirectionalLight(); bounce.position.set(6,4,8); w.root.add(bounce);
  return (h:number)=>bounce.color.setHex(0x456dff).lerp(new Color(0xff99bd),h);
}

export function buildExtraBiome(garden:boolean,w:Workshop,prism=false) {
  // Subdivide partial arcs on the crown in proportion to visible length.
  w.ring=(g,m,r,t,x=0,y=0,z=0,arc=tau)=>{
    const segments=Math.max(6,Math.ceil((r>10?96:r>3?60:r>1?36:20)*arc/tau));
    return w.put(g,m,new THREE.TorusGeometry(r,t,5,segments,arc),x,y,z);
  };
  w.ball=(g,m,r,x,y,z)=>w.put(g,m,new THREE.SphereGeometry(r,r>.4?14:8,r>.4?9:5),x,y,z);
  const illuminate=prism?labyrinth(w):undefined;
  if(garden)conservatory(w); else if(!prism)hourglass(w);
  const palette=[
    [w.brass.color,0xadc4de,0xffbd63],[w.brass.emissive,0x16223c,0x542906],
    [w.stone.color,0x455572,garden?0x648080:prism?0x443867:0x574348],[w.basalt.color,0x262940,garden?0x172b32:prism?0x160f2b:0x221b28],
    [w.oak.color,0x7d829a,0xc27a40],[w.gold.color,0x8acbff,0xffb35e],
  ] as const;
  const tones=palette.map(([target,cold,warm])=>({target,frost:new Color(cold),amber:new Color(warm)}));
  return (h:number)=>{
    const mix=prism?THREE.MathUtils.smoothstep(h,.28,.9):h;
    illuminate?.(mix);
    for(const {target,frost,amber} of tones)target.lerpColors(frost,amber,mix);
    w.gold.color.multiplyScalar(2.6);
  };
}

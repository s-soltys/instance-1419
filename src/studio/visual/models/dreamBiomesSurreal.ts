import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

type Workshop = Parameters<typeof buildExtraBiome>[1];
const {sin,cos,PI}=Math, tau=2*PI, V=THREE.Vector3;
const watches=1417;
const pigment='vec3 ink=mix(vec3(.41,.72,1.),vec3(1.,.43,.088),smoothstep(.28,.9,H));';

// Sunken Library of 1,417 Watches. Keep the sky fixed in celestial coordinates,
// including when the water renders it from the reflected eye.
export function archiveAtmosphere(hub:boolean) {
  const fog:DreamEnvironmentFogConfig={
    color:0x49293d,density:.016,background:0x12091e,
    sunColor:0xffcf9a,sunIntensity:2.4,sunPosition:[-9,14,-7],
    hemiSky:0xb3abdf,hemiGround:0x573043,hemiIntensity:1.04,
    waterTint:new THREE.Color(0x58405b),waterGlow:new THREE.Color(0x180d20),
  };
  const sky=`
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 q=dome*vec2(4.,7.)+vec2(.004,-.002)*t;
    q+=vec2(n(q),n(q+19.))*1.3;
    float f=.52*n(q)+.26*n(q*2.24)+.14*n(q*5.7)+.08*n(q*13.);
    float fold=y-.32+.53*d.x+.64*(f-.5);
    float dust=exp(-abs(fold)*6.)*(.25+1.6*f*f);
    vec3 plum=vec3(.014,.004,.032)+vec3(.15,.024,.139)*f*f;
    vec3 sienna=mix(vec3(.093,.093,.26),vec3(.54,.107,.041),smoothstep(.28,.9,H));
    vec3 c=plum+sienna*dust+vec3(.23,.083,.15)*exp(-abs(fold-.068)*26.)*f;
    vec2 grid=dome*146.,cell=floor(grid);
    vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+8.),hash(cell-13.));
    c+=vec3(.96,.81,.69)*exp(-dot(delta,delta)*144.)*smoothstep(.84,1.,hash(cell));

    vec3 axis=normalize(vec3(0.,${hub?'.256':'.287'},-1.));
    float r=length(d-axis),edge=abs(r-.094);
    vec3 rim=vec3(1.,.41,.092);
    vec2 bearing=(d.xy-axis.xy)/max(.0001,length(d.xy-axis.xy));
    float flares=.39+.66*n(bearing*27.+.015*t)+.19*n(bearing*99.);
    c+=rim*flares*(.41*exp(-edge*13.)+1.45*exp(-edge*89.));
    c=mix(vec3(.004,.001,.012),c,smoothstep(.091,.095,r));
    c+=vec3(1.,.75,.41)*2.1*exp(-edge*570.);

    float meridian=abs(dot(d,normalize(cross(axis,vec3(-.32,.96,0.)))));
    float line=min(abs(r-.139),min(abs(r-.152),abs(r-.328)));
    float rule=1.-smoothstep(.00017,.00058+fwidth(r)*.62,line);
    float ticks=abs(fract(dot(d,vec3(-.32,.96,0.))*64.+.5)-.5);
    float scale=exp(-meridian*82.)*exp(-ticks*14.);
    c+=rim*(.17*rule+.14*exp(-meridian*630.)+.25*scale)*smoothstep(.095,.113,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.13,y)),1.);`;
  return {fog,sky};
}

// Instance matrices are immutable except for the index rings. All batches belong
// to the rig's root, so disposal releases their buffers along with the materials.
function field(w:Workshop,name:string,geometry:THREE.BufferGeometry,material:THREE.Material,poses:THREE.Matrix4[]) {
  const mesh=new THREE.InstancedMesh(geometry,material,poses.length);
  mesh.name=name;
  poses.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
  w.root.add(mesh);
  return mesh;
}

interface Tower {
  x:number; z:number; yaw:number; width:number; rows:number; rise:number;
}
function sites(w:Workshop) {
  const towers:Tower[]=[];
  for(const outer of [false,true]) {
    const rows=()=>outer?12+Math.floor(w.rand()*5):6+Math.floor(w.rand()*4);
    if(w.walkBounds.kind==='hub'){
      // Leave four full radial channels open, even beyond the ends of the piers.
      const r=outer?31:19, count=outer?8:5, gap=outer?.29:.44;
      for(let j=0;j<4;j++)for(let i=0;i<count;i++){
        const a=j*PI/2+gap+i*(PI/2-2*gap)/(count-1);
        towers.push({x:r*sin(a),z:r*cos(a),yaw:a+PI,width:outer?3.96:2.78,rows:rows(),rise:outer?2.16:1.69});
      }
    } else {
      // The nave bows outwards at the paired kitchen and mirror shrines.
      const count=outer?16:10;
      for(let i=0;i<count;i++){
        const u=(i/(count-1)-.5)*PI, z=21.5+(outer?37.5:28.35)*u*2/PI;
        const radius=(outer?19:10.8)+5*cos(u);
        const slope=-5*PI*sin(u)/(outer?75:56.7);
        for(const s of [-1,1])towers.push({x:s*radius,z,yaw:s*(Math.atan(slope)-PI/2),
          width:outer?4.59:5.54,rows:rows(),rise:outer?2.28:1.79});
      }
    }
  }
  return towers;
}

function galleries(w:Workshop,towers:Tower[]) {
  const masonry:THREE.Matrix4[]=[], trim:THREE.Matrix4[]=[], shelves:THREE.Matrix4[]=[], cells:THREE.Matrix4[]=[];
  const base=new THREE.Matrix4(), local=new THREE.Matrix4();
  function place(target:THREE.Matrix4[],x:number,y:number,z:number,width:number,h:number,depth:number) {
    local.makeScale(width,h,depth).setPosition(x,y,z);
    target.push(new THREE.Matrix4().multiplyMatrices(base,local));
  }
  towers.forEach(({x,z,yaw,width,rows,rise},i)=>{
    base.makeRotationY(yaw).setPosition(x,0,z);
    const height=rows*rise, span=width*.84, slot=span/3;
    place(masonry,0,height/2-.6,-.9,width,height+1.2,1.8);
    place(masonry,0,-.36,0,width*1.04,1.18,1.44);
    for(const s of [-1,1]){
      place(masonry,s*width*.459,height/2,.27,width*.108,height+.73,.94);
      place(trim,s*width*.459,height/2,.76,.072,height+.91,.083);
      place(trim,s*width*.459,height+.62,.27,.15,1.65,.15);
    }
    for(let j=0;j<=rows;j++){
      const y=j*rise, balcony=j%3===0 || j===rows;
      place(masonry,0,y,.31,width,balcony?.28:.12,balcony?1.56:.87);
      place(trim,0,y+.045,balcony?1.104:.759,width,.049,.048);
      if(balcony){
        place(trim,0,y+.49,1.04,width,.054,.054);
        for(let k=-2;k<=2;k++)place(trim,width*k*.239,y+.29,1.04,.037,.42,.037);
      }
      if(j===rows)break;
      place(shelves,0,y+rise*.5,.014,span,rise,1);
      for(let k=-1;k<=1;k++){
        const radius=.106+.051*w.rand();
        place(cells,k*slot,y+rise*.46,.34,radius,rise*(.42+.22*w.rand()),radius);
      }
    }
    const crown=w.group(w.world,x,height+.2,z,yaw);
    w.put(crown,w.brass,new THREE.TorusGeometry(span*.46,.071,5,24,PI));
    w.put(crown,w.gold,new THREE.TorusGeometry(span*.39,.024,5,24,PI));
    w.put(crown,w.brass,new THREE.CylinderGeometry(.052,.15,span*.98,7),0,span*.29,0);
    w.put(crown,w.gold,new THREE.OctahedronGeometry(.15),0,span*.8,0).scale.y=1.86;
    if(i%3===0)w.ring(crown,w.brass,.38,.042,0,span*.6);
  });
  const obsidian=new THREE.MeshStandardMaterial({color:0x20182a,metalness:.37,roughness:.31});
  field(w,'Archive towers',new THREE.BoxGeometry(),obsidian,masonry);
  field(w,'Gallery rails',new THREE.BoxGeometry(),w.brass,trim);

  // The recess, book spines and reflected candlelight share a single backing
  // plane per shelf. The cylinders stand proud of that plane and cast parallax.
  const transform='p=(instanceMatrix*vec4(p,1.)).xyz; seed=float(gl_InstanceID)*2.39996;';
  const varying='varying float seed;';
  const backs=w.shader(`
    ${pigment}
    vec2 q=vec2(fract(3.*v.x)-.5,v.y);
    float arch=length(vec2(q.x,max(0.,q.y-.58)*1.46))-.423;
    float border=exp(-abs(arch)*83.);
    float u=v.x*29.+.22*sin(seed),id=floor(u);
    float skin=hash(vec2(id,seed)),spine=sin(fract(u)*3.14159);
    float band=abs(abs(v.y-.51)-.274);
    float gilt=exp(-band*97.)+.42*exp(-abs(band-.047)*161.);
    float shelf=(.32+.68*sin(v.y*3.14159))*(.09+.24*skin)*(.19+.81*spine);
    vec3 cloth=mix(vec3(.081,.036,.158),ink,skin*.49);
    vec3 c=(cloth+ink*.68*gilt)*shelf;
    c+=ink*(.19*border+.32*exp(-length(q-vec2(0.,.43))*6.))*(.8+.2*sin(seed+t*.53));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00031)),1.);`,transform,'solid',varying);
  backs.side=THREE.FrontSide;
  field(w,'Recesses',new THREE.PlaneGeometry(),backs,shelves);

  // Leave scattered empty niches. Even the shortest possible set of towers
  // supplies (20*6 + 32*12)*3 = 1512 slots for the 1,417 watches.
  for(let i=cells.length-1;i>0;i--){
    const j=Math.floor(w.rand()*(i+1));
    [cells[i],cells[j]]=[cells[j],cells[i]];
  }
  const filaments=w.shader(`
    ${pigment}
    float endcap=abs(v.y-.5);
    float flame=.54+.31*sin(seed+t*.69)+.15*sin(3.1*seed+t*1.6);
    float wick=exp(-abs(sin(v.x*12.56637))*3.);
    float brass=.046+.37*exp(-abs(endcap-.435)*119.);
    float light=(.44+wick+1.16*exp(-endcap*5.))*(.27+1.73*flame);
    vec3 c=ink*mix(light,brass,smoothstep(.361,.39,endcap));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00038)),1.);`,transform,'solid',varying);
  filaments.side=THREE.FrontSide;
  field(w,'Archived watches',new THREE.CylinderGeometry(1,1,1,7),filaments,cells.slice(0,watches));
}

function leaves(w:Workshop) {
  const anchors:THREE.Vector3[]=[], bounds=w.walkBounds;
  if(bounds.kind==='hub'){
    for(let i=0;i<4;i++)for(const a of [.51,.785,1.06]){
      const angle=i*PI/2+a,r=a===.785?12.4:15;
      anchors.push(new V(r*sin(angle),0,r*cos(angle)));
    }
  } else {
    for(let z=-4;z<=46;z+=6)for(const side of [-1,1]){
      if(w.stairs && Math.abs(z-16)<8)continue;
      anchors.push(new V(bounds.curveFn(z)+side*7.23,0,z));
    }
  }
  const poses=Array.from({length:720},(_,i)=>{
    const size=.21+w.rand()*.29;
    const anchor=anchors[Math.floor(w.rand()*anchors.length)];
    return new THREE.Matrix4().makeScale(size*(i%3?.73:.24),size,1).setPosition(anchor);
  });
  const page=new THREE.PlaneGeometry(1,1,3,6), pos=page.attributes.position;
  for(let i=0;i<pos.count;i++)pos.setZ(i,.44*pos.getY(i)**2+.13*pos.getX(i)**2);
  page.computeVertexNormals();
  const vellum=w.shader(`
    ${pigment}
    vec2 edge=min(v,1.-v);
    float border=exp(-abs(min(edge.x,edge.y)-.068)*120.);
    float lines=smoothstep(.34,.45,fract(v.y*14.))*step(.15,edge.x)*step(.23,edge.y);
    float seal=1.-smoothstep(.064,.08,length(v-vec2(.5,.18)));
    vec3 paper=mix(vec3(.94,.88,.67),ink,.28+.72*slip);
    vec3 c=paper*(1.-.33*lines-.69*seal)+ink*(.26+border);
    gl_FragColor=vec4(c,fade*exp(-dist*.029));`,`
    float id=float(gl_InstanceID),seed=fract(id*.618034);
    float progress=fract(seed+t*(.012+.009*fract(id*.331)));
    float phase=id*1.317,theta=progress*12.+phase;
    float radius=.65+1.35*fract(id*.271)+.46*sin(theta*.5);
    float tilt=1.07+.71*sin(phase+t*.57);
    float turn=theta+t*.21;
    p.z+=.091*sin(phase+v.y*5.2+t*2.37)+.067*cos(v.x*3.1+t*1.63+phase);
    p.x*=instanceMatrix[0].x;
    p.yz*=instanceMatrix[1].y;
    p.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz;
    p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
    p+=instanceMatrix[3].xyz+vec3(radius*cos(theta),.42+progress*17.,radius*sin(theta));
    slip=1.-step(.5,mod(id,3.));
    fade=smoothstep(.0,.08,progress)*(1.-smoothstep(.76,1.,progress))*(.69+.23*cos(tilt));`,
    'alpha','varying float fade,slip;');
  vellum.forceSinglePass=true;
  field(w,'Index slips and parchment',page,vellum,poses).frustumCulled=false;
}

function vault(w:Workshop,towers:Tower[]) {
  const {world,group,brass,gold,put,repeat}=w;
  const hub=w.walkBounds.kind==='hub', centres:THREE.Vector3[]=[];
  // Pair the innermost towers across each arm or across the long nave.
  // Keep the far arch above the eclipse when viewed from the spawn point.
  for(const i of hub?[0,1,2,3]:[3,6,9]){
    const a=hub?i*PI/2:0, anchor=towers[hub?i*5:2*i];
    const half=hub?19*sin(.44):Math.abs(anchor.x), z=hub?19*cos(.44):anchor.z;
    const frame=group(world,z*sin(a),0,z*cos(a),a);
    const apex=hub?16.8:19.6, y=hub?12.1:15.8;
    centres.push(new V(frame.position.x,y,frame.position.z));
    for(const [offset,fall,thickness] of [[0,0,.115],[.25,1.16,.045],[-.25,1.16,.045]]) {
      const curve=Array.from({length:25},(_,j)=>{
        const u=(j-12)/12, sag=(Math.cosh(u*1.42)-1)/(Math.cosh(1.42)-1);
        return new V(u*half,apex-fall-(apex-fall-9.2)*sag,offset);
      });
      put(frame,brass,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve),32,thickness,6));
    }
    put(frame,brass,new THREE.CylinderGeometry(.047,.063,apex-y,8),0,(apex+y)/2,0);
    for(const r of [.49,.75])w.ring(frame,brass,r,.053,0,apex-1.42);
  }
  if(hub){
    centres.push(new V(0,16.3,0));
    for(const r of [3.8,4.2])w.ring(world,brass,r,.077,0,19.5).rotation.x=PI/2;
    for(let i=0;i<4;i++){
      const g=group(world,0,0,0,i*PI/2);
      w.wire(g,brass,.068,[0,16.3,0],[0,17.1,2],[0,19.5,4],[0,15.56,10],[0,16.8,19*cos(.44)]);
    }
  }
  const dial=new THREE.Group(), chandelier=new THREE.Group();
  for(const r of [2.78,3.07])put(dial,brass,new THREE.TorusGeometry(r,.052,5,64));
  put(dial,gold,new THREE.TorusGeometry(2.84,.018,5,64));
  for(let k=0;k<48;k++){
    const a=k*tau/48,major=k%4===0;
    put(dial,major?gold:brass,new THREE.BoxGeometry(major?.086:.04,major?.58:.19,.052),
      2.94*cos(a),2.94*sin(a)).rotation.z=a-PI/2;
  }
  repeat(w,dial,centres.length*2,(o,i,t)=>{
    const sign=i%2?1:-1;
    o.position.copy(centres[i>>1]);
    o.rotation.set(PI/2+sign*.46,t*.094*sign+i,t*.13*sign,'YXZ');
    o.scale.setScalar(i%2?.78:1);
  });

  for(const r of [.79,1.81]){
    put(chandelier,brass,new THREE.TorusGeometry(r,.064,6,48)).rotation.x=PI/2;
    put(chandelier,gold,new THREE.TorusGeometry(r,.027,5,48),0,-.091,0).rotation.x=PI/2;
    for(let j=0;j<12;j++){
      const stem=group(chandelier,0,0,0,j*tau/12), h=.53+.38*cos(j*PI/2)+(r<1?.96:0);
      put(stem,brass,new THREE.CylinderGeometry(.016,.029,h,5),r,-h/2,0);
      put(stem,gold,new THREE.OctahedronGeometry(.098),r,-h,0).scale.y=2.89;
      if(j%2===0)w.wire(stem,brass,.032,[0,1.68,0],[r*.39,.63,0],[r,0,0]);
    }
  }
  put(chandelier,gold,new THREE.SphereGeometry(.59,16,10)).scale.y=1.8;
  const glow=w.shader(`
    ${pigment}
    float d=length(v-.5);
    gl_FragColor=vec4(ink,(exp(-d*11.)+.23*exp(-d*5.))*exp(-dist*.018));`,
    'p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;');
  glow.side=THREE.FrontSide;
  put(chandelier,glow,new THREE.PlaneGeometry(12,12));
  repeat(w,chandelier,centres.length,(o,i,t)=>{
    o.position.copy(centres[i]);
    o.rotation.y=.071*t+i;
  });
}

export function buildArchive(w:Workshop) {
  const towers=sites(w);
  galleries(w,towers);
  leaves(w);
  vault(w,towers);
  const fill=new THREE.DirectionalLight();
  fill.position.set(6,5,11);
  w.root.add(fill);
  const palette=[
    [fill.color,0x88beff,0xffab56],[w.gold.color,0xb4e3ff,0xffb452],
    [w.brass.color,0xbacbe2,0xfab364],[w.brass.emissive,0x162438,0x532408],
    [w.stone.color,0x424e6b,0x5b4550],[w.basalt.color,0x202838,0x241623],
    [w.oak.color,0x837f95,0xc27a40],
  ] as const;
  const tones=palette.map(([target,cold,warm])=>({target,frost:new THREE.Color(cold),amber:new THREE.Color(warm)}));
  return (h:number)=>{
    const warmth=THREE.MathUtils.smoothstep(h,.28,.9);
    for(const {target,frost,amber} of tones)target.lerpColors(frost,amber,warmth);
    w.gold.color.multiplyScalar(2.8);
    fill.intensity=1.37-.52*warmth;
  };
}

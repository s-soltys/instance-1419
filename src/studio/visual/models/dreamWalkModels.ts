import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type DreamBiomeId = 'eclipse_ruins' | 'drowned_cathedral' | 'liminal_nocturne' | 'last_meridian';
export type DreamLayoutMode = 'pilgrimage_kitchen' | 'pilgrimage_mirror' | 'pilgrimage_threshold' | 'open_hub';
export type DreamLandmarkId = 'spawn' | 'kitchen' | 'mirror' | 'bedside' | 'threshold';
export interface DreamLandmarkPoint {
  id: DreamLandmarkId; label: string; cue: string; position: THREE.Vector3; lookAt: THREE.Vector3; accentHex: number;
}
export interface DreamEchoPoint {
  id: string; tag: string; title: string; whisper: string; position: THREE.Vector3; radius: number;
}
export type DreamWalkBounds =
  | { kind: 'corridor'; halfWidth: number; minZ: number; maxZ: number; curveFn: (z: number) => number }
  | { kind: 'hub'; maxRadius: number; armHalfWidth: number; plazaRadius: number };
export interface DreamEnvironmentFogConfig {
  color: number; density: number; background: number; sunColor: number; sunIntensity: number;
  sunPosition: [number, number, number]; hemiSky: number; hemiGround: number; hemiIntensity: number;
  waterTint: THREE.Color; waterGlow: THREE.Color;
}
export interface DreamWalkRig {
  root: THREE.Group; landmarks: DreamLandmarkPoint[]; echoes: DreamEchoPoint[];
  walkBounds: DreamWalkBounds; fogConfig: DreamEnvironmentFogConfig;
  getFloorElevation(x: number, z: number): number;
  setMirrorPruned(pruned: boolean): void;
  setWarmth(warmth01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

const { sin, cos, PI, abs, exp } = Math, tau = 2 * PI, sides = [-1, 1], V = THREE.Vector3, Color = THREE.Color;
type Mat = THREE.Material;
type Geo = THREE.BufferGeometry;
function group(parent: THREE.Group, x=0, y=0, z=0, yaw=0) {
  const g = new THREE.Group(); parent.add(g); g.position.set(x,y,z); g.rotation.y=yaw; return g;
}
function put(g: THREE.Group, m: Mat, geo: Geo, x=0, y=0, z=0) {
  const mesh = new THREE.Mesh(geo,m); g.add(mesh); mesh.position.set(x,y,z); return mesh;
}
function batch(g: THREE.Group) {
  const byMaterial = new Map<Mat, Geo[]>();
  g.updateWorldMatrix(true,true);
  const inverse = g.matrixWorld.clone().invert();
  g.traverse(o => {
    if (!(o instanceof THREE.Mesh)) return;
    const geo: Geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    for (const key of Object.keys(geo.attributes)) if (!['position','normal','uv'].includes(key)) geo.deleteAttribute(key);
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse,o.matrixWorld));
    if (!byMaterial.has(o.material)) byMaterial.set(o.material,[]);
    byMaterial.get(o.material)!.push(geo);
    if (geo !== o.geometry) o.geometry.dispose();
  });
  g.clear();
  byMaterial.forEach((parts,m) => {
    const merged = mergeGeometries(parts); parts.forEach(p => p.dispose());
    if (!merged) throw new Error('Incompatible dream geometry');
    put(g,m,merged);
  });
}
const bevel = (g:THREE.Group,m:Mat,w:number,h:number,d:number,x:number,y:number,z:number,r=.036) =>
  put(g,m,new RoundedBoxGeometry(w,h,d,1,Math.min(r,w*.42,h*.42,d*.42)),x,y,z);
const ring = (g:THREE.Group,m:Mat,r:number,t:number,x=0,y=0,z=0,arc=tau) =>
  put(g,m,new THREE.TorusGeometry(r,t,6,r>1?72:28,arc),x,y,z);
const ball = (g:THREE.Group,m:Mat,r:number,x:number,y:number,z:number) => put(g,m,new THREE.SphereGeometry(r,16,10),x,y,z);
const spin = (g:THREE.Group,m:Mat,x:number,y:number,z:number,profile:number[][],n=24) =>
  put(g,m,new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),n),x,y,z);
const wire = (g:THREE.Group,m:Mat,r:number,...pts:number[][]) =>
  put(g,m,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x,y,z])=>new V(x,y,z))),18,r,6));
function pleat(top:number,base:number,h:number,folds:number,depth:number) {
  const geo=new THREE.CylinderGeometry(top,base,h,folds*2,1,true), p=geo.attributes.position;
  for(let i=1;i<p.count;i++) if(i%(2*folds+1)%2) p.setXYZ(i,p.getX(i)*(1-depth),p.getY(i),p.getZ(i)*(1-depth));
  geo.computeVertexNormals(); return geo;
}

// Height in red, microsurface roughness in green. Both sample the same pits, seams and tool marks.
function surface(kind:'stone'|'brass'|'oak'|'dock'|'tile', tint:number, random:()=>number) {
  const canvas=()=>{ const c=document.createElement('canvas'); c.width=c.height=512; return c.getContext('2d')!; };
  const paint=canvas(), relief=canvas(), albedo=paint.createImageData(512,512), detail=relief.createImageData(512,512);
  const metal=kind==='brass', tile=kind==='tile', timber=kind==='oak'||kind==='dock';
  for(let y=0;y<512;y++) for(let x=0;x<512;x++) {
    const i=4*(y*512+x), grain=random(), strata=y+5*sin(x*.02)+2*sin(x*.06+y*.07);
    const cloud=sin(x*.041+sin(y*.043))*cos(strata*.031)+.4*sin(x*.1+y*.052);
    let tone=205+cloud*16+grain*21, cut=0;
    if(timber) {
      const knot=Math.hypot((x%256-83),.46*(y%256-108)), fibre=x+sin(y*.024)+7*exp(-knot*.038)*sin(knot*.31);
      tone+=17*sin(fibre*.41)+12*sin(fibre*2.7)+14*sin(fibre*1.12)-92*exp(-knot*.09);
      cut=x%128<2?95:0;
    } else if(tile) {
      tone=235+cloud*6+grain*6; cut=x%128<3||y%128<3?74:0;
    } else if(metal) {
      tone+=11*sin(y*13)+8*sin(y*31+x*.014); cut=cloud>1?56:0;
    } else {
      tone+=11*sin(strata*.17)+6*sin(strata*1.6)-68*THREE.MathUtils.smoothstep(y+15*cloud,398,512);
      cut=grain<.038?78:abs(sin(strata*.039+cloud*.3))<.037?38:0;
    }
    albedo.data.set([tone-cut,tone-cut*.86,tone-cut*.78,255],i);
    detail.data.set([tone*.65-cut, (metal?94:tile?68:kind==='dock'?116:188)+cut+grain*42-cloud*19,0,255],i);
  }
  paint.putImageData(albedo,0,0); relief.putImageData(detail,0,0);
  for(let j=0;j<(tile?8:430);j++) {
    let x=random()*512,y=random()*512;
    for(let k=0;k<(tile?19:1);k++) {
      const dx=tile?random()*9-2:timber?.3:random()*(metal?105:8), dy=tile?random()*8:timber?random()*61:.4;
      for(const ctx of [paint,relief]) {
        ctx.strokeStyle=ctx===paint?'#1e120c45':'#248f0077'; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+dx,y+dy); ctx.stroke();
      }
      x+=dx; y+=dy;
    }
  }
  const map=new THREE.CanvasTexture(paint.canvas), bumpMap=new THREE.CanvasTexture(relief.canvas);
  for(const tex of [map,bumpMap]) { tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.anisotropy=4; }
  map.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({color:tint,map,bumpMap,roughnessMap:bumpMap,roughness:1,bumpScale:metal?.008:tile?.022:.064,
    metalness:metal?.68:.04,emissive:metal?0x462504:0,side:THREE.DoubleSide});
}

const noise = `
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`;
export function buildDreamWalkEnvironment(layout: DreamLayoutMode, biome: DreamBiomeId): DreamWalkRig {
  let seed=1419;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const hub=layout==='open_hub', stairs=layout==='pilgrimage_threshold', ice=biome==='drowned_cathedral';
  const night=biome==='liminal_nocturne', red=biome==='last_meridian', ruins=biome==='eclipse_ruins';
  const root=new THREE.Group(), world=group(root), ticks:((t:number)=>void)[]=[], lamps:THREE.PointLight[]=[];
  const time={value:0}, warmth={value:.9}, loss={value:0}, landmarks:DreamLandmarkPoint[]=[], echoes:DreamEchoPoint[]=[];
  const fog=night?0x29354a:ice?0x225062:red?0x6a2221:0xd08b58, density=night?.052:ice?.034:red?.019:.023;
  const fogConfig:DreamEnvironmentFogConfig={color:fog,density,background:fog,sunColor:night?0xa9bbef:ice?0xb9edff:red?0xff7851:0xffc887,
    sunIntensity:night?1.1:ice?2.3:3.6,sunPosition:[-6,ice?14:6,-10],hemiSky:ice?0x98d6fa:night?0x8191be:0xffe6c6,
    hemiGround:night?0x090b14:ice?0x112434:0x673e32,hemiIntensity:night?.58:1.04,
    waterTint:new Color(night?0x253047:ice?0x66999f:red?0x9a5155:0xb3937b),waterGlow:new Color(night?0x040608:ice?0x07232b:red?0x280b09:0x251714)};
  const stone=surface('stone',ruins?0xbba48a:ice?0x506671:0x423842,rand), brass=surface('brass',0xffbf67,rand);
  const oak=surface('oak',0xc27a40,rand), tile=surface('tile',0xc9ebe1,rand), dock=surface('dock',0x584849,rand);
  const basalt=stone.clone(); basalt.color.set(0x302831); basalt.roughness=.52;
  const basic=(color:number,power=1)=>new THREE.MeshBasicMaterial({color:new Color(color).multiplyScalar(power)});
  const gold=basic(0xffb35e,3), vein=basic(ice?0x74eeff:red?0xff5118:0xffb247,3.8), dark=basic(0x090509);
  const clear=new THREE.MeshPhongMaterial({color:0xb0f6ff,shininess:90,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide});
  const shade=new THREE.MeshStandardMaterial({color:0xffebcc,emissive:0xffab46,side:THREE.DoubleSide,flatShading:true});
  const haze={value:new Color(fog)};
  function shader(fragment:string, vertex='', mode:'solid'|'alpha'|'add'='add'){
    return new THREE.ShaderMaterial({uniforms:{t:time,H:warmth,loss,haze},transparent:mode!=='solid',depthWrite:mode==='solid',
      side:THREE.DoubleSide,blending:mode==='add'?THREE.AdditiveBlending:THREE.NormalBlending,
      vertexShader:`uniform float t; varying vec2 v; varying vec3 p; varying float dist;
        void main(){v=uv;p=position; ${vertex}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist;
        ${noise}
        void main(){${fragment}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`});
  }
  const skyMat=shader(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${ice?`c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;`:night?`
    c+=vec3(.2,.3,.49)*(smoothstep(.53,.85,f)*.36+.07*f)*(.25+.75*max(0.,-d.z));`:`
    vec3 fire=${red?'vec3(1.,.092,.032)':'vec3(1.,.43,.14)'};
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));
    ${ruins?`vec3 offset=d-normalize(vec3(.18,.345,-1.));float r=length(offset),rim=max(0.,r-.104);
    float corona=exp(-rim*24.)*(.72+.35*n(offset.xy*26.+t*.04))+exp(-rim*130.)*1.25;
    c+=fire*corona*.92+vec3(1.,.9,.72)*exp(-abs(r-.105)*190.)*.85;
    c=mix(vec3(.008,.004,.009),c,smoothstep(.100,.106,r));`:''}`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,'','solid');
  skyMat.side=THREE.BackSide; skyMat.fog=false; skyMat.depthWrite=false;
  const sky=put(root,skyMat,new THREE.SphereGeometry(88,48,24)); sky.renderOrder=-10;
  const drape=shader(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,
    'p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);','alpha');
  const halo=shader('gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);');
  function lamp(g:THREE.Group,x:number,y:number,z:number) {
    const light=new THREE.PointLight(0xffbc68,13,9); lamps.push(light); light.position.set(x,y,z); g.add(light);
    put(g,halo,new THREE.PlaneGeometry(6,6),x,y,z+.25);
  }
  function particles(g:THREE.Group,count:number,spread:number,height:number,speed:number,rgb:string,rain=false) {
    const coords=Array.from({length:count},()=>[(rand()-.5)*spread,rand()*height,(rand()-.5)*spread]).flat();
    const geo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
    const mat=shader(`vec2 a=gl_PointCoord-.5;${rain?'a.x=(a.x+a.y*.29)*8.;':''}
      gl_FragColor=vec4(${rgb},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,
      `p.y=mod(p.y+t*${speed.toFixed(3)}*(1.+.18*sin(p.z*18.)),${height.toFixed(2)});
      p.x+=${rain?'p.y*.29':'.22*sin(t*.37+p.y*.55+p.z)'};gl_PointSize=clamp(${rain?'96.':'19.'}/length((modelViewMatrix*vec4(p,1.)).xyz),1.5,${rain?'18.':'4.'});`);
    const cloud=new THREE.Points(geo,mat); cloud.frustumCulled=false; g.add(cloud); return cloud;
  }
  function pier(g:THREE.Group,x:number,z:number,h:number,r:number) {
    put(g,stone,pleat(r*.87,r,h,r<.4?10:16,.094),x,h/2,z);
    for(const s of sides) {
      const collar=spin(g,stone,x,s<0?h:0,z,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],r<.4?12:18);
      collar.scale.setScalar(r); if(s<0) collar.rotation.x=PI; put(g,brass,new THREE.TorusGeometry(r*1.14,r*.07,5,24),x,s<0?h-.57*r:.57*r,z).rotation.x=PI/2;
    }
  }
  function kitchen(g:THREE.Group) {
    const steam=shader(`float a=sin(v.x*3.14159)*sin(v.y*3.14159);
      gl_FragColor=vec4(1.,.88,.75,a*a*(.12+.46*n(vec2(v.x*3.,v.y*5.-t*1.1))));`,
      'p.x+=v.y*.116*sin(p.x*3.+v.y*8.-t*1.6);p.z+=v.y*.08*cos(t+v.y*7.);');
    const leg=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];
    bevel(g,oak,2.52,.105,1.24,0,.922,0); bevel(g,oak,2.28,.15,1,0,.806,0);
    ring(g,stone,3.35,.24,0,2.5,-1.7,PI); ring(g,brass,3.05,.07,0,2.5,-1.7,PI); ring(g,gold,2.97,.016,0,2.5,-1.7,PI);
    for(let i=0;i<=90;i++){
      const a=i*PI/90; put(g,i%10?brass:gold,new THREE.CylinderGeometry(.013,.018,i%5?.15:.37,5),3.29*cos(a),2.5+3.29*sin(a),-1.45).rotation.z=a-PI/2;
    }
    for(const s of sides) {
      pier(g,s*3.35,-1.7,2.53,.28); put(g,drape,new THREE.PlaneGeometry(1.46,4.2,44,22),s*2.15,2.22,-1.36);
      for(const k of sides) spin(g,oak,s*1.02,0,k*.425,leg,14);
      const x=s*.65;
      spin(g,tile,x,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]);
      put(g,dark,new THREE.CircleGeometry(.108,32),x,1.17,0).rotation.x=-PI/2; ring(g,dark,.115,.008,x,1.205,0,tau-.23).rotation.x=PI/2;
      ring(g,tile,.064,.016,x+s*.118,1.086,0).scale.y=1.2; ball(g,dark,.013,x+.034,1.201,.11);
      put(g,steam,new THREE.PlaneGeometry(.24,.81,8,26),x,1.593,0);
      const seat=group(g,s*1.54,0,-.22+s*.18,-s*1.12+.16);
      bevel(seat,oak,.66,.095,.62,0,.51,0); bevel(seat,oak,.69,.14,.08,0,1.38,-.3);
      for(const k of sides) for(const j of sides) spin(seat,oak,.254*k,0,.245*j,leg,12).scale.set(.64,.56,.64);
      for(let i=-3;i<=3;i++) spin(seat,oak,i*.094,.54,-.26,leg,10).scale.set(.39,.92,.39);
    }
    spin(g,tile,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);
    const slice=new THREE.Shape(); slice.moveTo(-.1,-.12); slice.lineTo(-.1,.04); slice.bezierCurveTo(-.18,.16,.18,.16,.1,.04); slice.lineTo(.1,-.12);
    put(g,oak,new THREE.ExtrudeGeometry(slice,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-PI/2;
    wire(g,brass,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]); ball(g,brass,.042,.4,1,.04).scale.set(1,.27,1.65);
    spin(g,brass,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]);
    ball(g,shade,.14,0,2.57,0); lamp(g,0,2.41,0);
  }
  const mirror=group(root);
  function lookingGlass() {
    const g=group(mirror), rim=brass.clone(), china=tile.clone(), frost=new Color(0x456482);
    const glass=shader(`vec2 q=v*7.;float mist=n(q*.52)+.26*n(q*7.+t*.08),drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
      vec3 sea=vec3(.025,.25,.35)+vec3(.28,.92,1.)*(caustic(q)*.58+drop*.17+v.y*.45);
      vec3 c=mix(sea,vec3(.76,.97,1.),smoothstep(.42,1.,mist+drop*.09));
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,'','alpha');
    put(g,glass,new THREE.CircleGeometry(1.82,80),0,2.08,0).scale.x=.63;
    for(const r of [1.82,1.91,2.02]) ring(g,rim,r,r===1.91?.105:.043,0,2.08,0).scale.x=.63;
    for(let i=0;i<48;i++) ball(g,rim,.039,1.204*cos(i*tau/48),2.08+1.91*sin(i*tau/48),.091);
    for(const s of sides) {
      wire(g,rim,.078,[s*.98,1,0],[s*.88,.51,0],[s*1.15,.095,.23],[s*1.25,.182,.34],[s*1.16,.22,.33]);
      ball(g,rim,.117,s*1.13,.088,.24).scale.z=1.45;
    }
    spin(g,china,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);
    wire(g,rim,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]); batch(g);
    const silk=shader(`float fin=step(1.5,v.x); float mottling=n(v*vec2(9.,6.));
      vec3 c=mix(vec3(1.,.25,.055),vec3(1.,.87,.57),smoothstep(.56,.62,mottling));
      if(v.x>3.5)c=vec3(.015);gl_FragColor=vec4(c*(1.15+.35*p.y),(.91-fin*(.42+.17*sin(v.y*49.)))*(1.-loss));`,
      'p.z+=.16*pow(max(0.,.42-p.x),2.)*sin(t*3.2+p.x*5.+float(gl_InstanceID));p=(instanceMatrix*vec4(p,1.)).xyz;','alpha');
    const form=new THREE.Group(), body=new THREE.SphereGeometry(1,20,12), b=body.attributes.position;
    for(let i=0;i<b.count;i++){const x=b.getX(i), taper=.62+.38*sin(2*x+.7); b.setXYZ(i,x*.46,b.getY(i)*.146*taper,b.getZ(i)*.1*taper);}
    body.computeVertexNormals(); put(form,silk,body);
    for(const s of [-1,0,1]){
      const fin=new THREE.PlaneGeometry(1,1,10,8), f=fin.attributes.position, uv=fin.attributes.uv;
      for(let i=0;i<f.count;i++){const u=uv.getX(i),v=2*uv.getY(i)-1; uv.setX(i,u+2);
        f.setXYZ(i,-u*(.24+.17*v*v),(.03+.18*u)*v+.03*u,u*.021*sin(v*13));}
      const tail=put(form,silk,fin,s?.09:-.38,s?-.025:0,s*.074); tail.rotation.x=s*1.18;
      if(s){tail.scale.setScalar(.54);const eye=ball(form,silk,.017,.32,.022,s*.064).geometry.attributes.uv;
        for(let i=0;i<eye.count;i++)eye.setX(i,4+eye.getX(i));}
    }
    batch(form);
    const school=new THREE.InstancedMesh((form.children[0] as THREE.Mesh).geometry,silk,28), pose=new THREE.Object3D();
    mirror.add(school); school.frustumCulled=false;
    const ash=particles(root,320,4,4,.21,'vec3(.33,.56,.78)*loss'); ash.position.copy(mirror.position);
    ticks.push(t=>{
      mirror.visible=loss.value<1; ash.visible=loss.value>.01;
      for(const m of [rim,china]) {m.transparent=true;m.opacity=1-loss.value;m.color.copy(m===rim?brass.color:tile.color).lerp(frost,loss.value);}
      if(!mirror.visible)return;
      for(let i=0;i<28;i++){
        const r=2.7+i%6*.66,a=i*2.4+t*.71/r;
        pose.position.set(sin(a)*r,1.24+(i*7%13)*.38+.28*cos(t*.63+i),cos(a)*r+1);
        pose.rotation.set(0,a,.13*sin(i+t*.63),'YXZ'); pose.scale.setScalar(.48+.107*(i%6)); pose.updateMatrix(); school.setMatrixAt(i,pose.matrix);
      }
      school.instanceMatrix.needsUpdate=true;
    });
  }
  function bedside(g:THREE.Group) {
    const velvet=new THREE.MeshStandardMaterial({color:0x406367,roughness:.88}), chair=group(g,-.65,0,0,.24);
    bevel(chair,oak,1.31,.32,1.16,0,.32,0,.11); bevel(chair,velvet,1.23,.26,1.13,0,.59,0,.12);
    const back=bevel(chair,velvet,1.35,1.6,.32,0,1.27,-.47,.15); back.rotation.x=-.14;
    for(let i=-1;i<=1;i++) for(let j=0;j<3;j++){
      ball(chair,velvet,.255,i*.39,.86+j*.37,-.35-j*.045).scale.set(.99,1,.54);
      if(i<1&&j<2) ball(chair,brass,.035,i*.39+.195,1.04+j*.37,-.266-j*.045);
    }
    for(const s of sides){
      const x=s*.651;
      for(const k of sides) spin(chair,oak,x*.82,0,k*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);
      wire(chair,velvet,.166,[x,.63,.4],[x,.98,.46],[x,1.04,-.04],[x,1.75,-.13],[x*.87,1.94,-.48]);
      wire(chair,brass,.019,[x,.53,.555],[x,1.07,.6],[x,1.17,.071],[x,1.82,.019],[x*.85,2.06,-.43]);
      ball(chair,velvet,.145,x,1,.12).scale.z=3.1; ring(chair,brass,.11,.015,x,1,.54);
    }
    bevel(g,oak,1.1,.94,.87,.82,.52,0); bevel(g,oak,1.24,.091,.97,.82,1,0);
    for(const y of [.24,.53,.82]) {
      bevel(g,brass,1,.258,.04,.82,y,.445); bevel(g,oak,.96,.223,.045,.82,y,.46); ball(g,brass,.05,.82,y,.53);
    }
    spin(g,brass,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);
    put(g,shade,pleat(.32,.54,.67,56,.068),.9,2.17,-.15);
    for(const [r,y] of [[.527,1.835],[.31,2.505]]) ring(g,brass,r,.016,.9,y,-.15).rotation.x=PI/2;
    for(let j=0;j<19;j++) ball(g,brass,.011,1.22,1.52+j*.019,0);
    ball(g,gold,.024,1.22,1.5,0); lamp(g,.9,1.8,-.15);
    for(const s of sides){
      ring(g,brass,.079,.006,.67+s*.092,1.086,.329).rotation.x=-1.16;
      wire(g,brass,.005,[.67+s*.17,1.09,.32],[.67+s*.16,1.06,.22],[.67-s*.09,1.059,.21]);
    }
    wire(g,brass,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);
    spin(g,clear,1.18,1.05,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);
    put(g,drape,new THREE.PlaneGeometry(4.5,4.2,68,24),0,2.17,-1); particles(g,430,4,3.8,.11,'vec3(1.,.7,.28)');
  }
  const curveFn=(z:number)=>sin(z*.085)*3.4*THREE.MathUtils.smoothstep(z,2,14);
  const walkBounds:DreamWalkBounds=hub?{kind:'hub',maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}
    :{kind:'corridor',halfWidth:1.75,minZ:stairs?0:1.45,maxZ:46,curveFn};
  function getFloorElevation(x:number,z:number){
    if(hub && abs(x)<=2.15 && z>=13.5) return Math.min(2,(z-13.5)*2/11);
    if(stairs && z<=12) return Math.min(2,(12-z)/6);
    return .12;
  }
  function threshold(g:THREE.Group){
    const run=hub?11:12;
    for(let i=0;i<16;i++){
      const z=run*(i+.5)/16, x=hub?0:curveFn(z), h=2-i/8, w=4.75+i*.045;
      bevel(g,basalt,w,h+.22,run/16,x,(h-.22)/2,z);
      bevel(g,brass,w-.06,.043,.075,x,h-.013,z+run/32-.036);
      for(const s of sides) {
        ball(g,gold,.068,x+s*(w/2-.36),h,z).scale.y=.25;
        if(i%2===0) pier(g,x+s*(w/2+.44),z,h*1.82+.42,.46);
      }
    }
    bevel(g,basalt,5,2.2,2,0,.9,-1);
    for(const s of sides) {
      bevel(g,stone,.83,7,.96,s*1.85,5.49,0,.13); pier(group(g,0,2),s*1.86,.49,6.99,.23);
      bevel(g,brass,.09,6.55,.14,1.43*s,5.22,.42);
    }
    bevel(g,stone,4.88,.75,1.18,0,8.85,0,.1); bevel(g,brass,4.68,.083,1.19,0,8.59,0);
    const light=shader(`vec2 q=v-.5;float ray=n(vec2(atan(q.y,q.x)*18.,t*.38));
      float a=max(0.,1.-length(q)*1.62);gl_FragColor=vec4(vec3(1.,.87,.66)*(2.+ray+a*5.+sin(t*.72)*.44),1.);`,'','solid');
    put(g,light,new THREE.PlaneGeometry(2.93,6.6),0,5.28,.19);
    put(g,shader(`vec2 q=v-.5;float rays=n(vec2(atan(q.y,q.x)*22.,t*.32));
      gl_FragColor=vec4(1.,.91,.73,pow(max(0.,1.-2.*length(q)),2.)*(.65+rays));`),new THREE.PlaneGeometry(13,15),0,5,.82);
  }
  function landmark(id:DreamLandmarkId,label:string,cue:string,x:number,z:number,lookAt:THREE.Vector3,accentHex:number) {
    landmarks.push({id,label,cue,position:new V(x,getFloorElevation(x,z),z),lookAt,accentHex});
  }
  landmark('spawn','Arrival','Follow the inlay.',hub?0:curveFn(42),hub?0:42,new V(0,stairs?4:2.6,hub?-24:0),0xffcf89);
  if(hub||stairs||layout==='pilgrimage_kitchen'){
    const x=hub?24:stairs?-5.6:0,z=stairs?16:0;
    kitchen(group(world,x,stairs?0:.12,z,hub?-PI/2:stairs?.92:0));
    landmark('kitchen','Kitchen','Two cups.',hub?21.35:stairs?curveFn(16)-1.5:curveFn(3),hub?0:stairs?16:3,new V(x,1.22,z),0xffb762);
  }
  if(hub||stairs||layout==='pilgrimage_mirror'){
    const x=stairs?5.6:0,z=hub?-24:stairs?16:0;
    mirror.position.set(x,stairs?0:.12,z); mirror.rotation.y=stairs?-.76:0; lookingGlass();
    landmark('mirror','Steamed Mirror','A patch of clear glass.',stairs?curveFn(18):hub?0:curveFn(3),z+(stairs?2:3),new V(x,2,z),0x92efff);
  }
  if(hub) {
    bedside(group(world,-24,.12,0,PI/2)); landmark('bedside','Bedside','The lamp is still on.',-21.1,0,new V(-24,1.42,0),0xffdd97);
    put(world,basalt,new THREE.CylinderGeometry(8.5,8.65,.42,96),0,-.09,0);
    for(const r of [.64,.83,3.8,4,7.88,8.33]) ring(world,r===.64?gold:brass,r,.027,0,.12,0).rotation.x=PI/2;
    put(world,halo,new THREE.PlaneGeometry(3,3),0,.141,0).rotation.x=-PI/2;
    for(let i=0;i<16;i++){
      const g=group(world,0,.124,0,i*PI/8),len=i%4?i%2?2.54:3.74:6.9;
      put(g,brass,new THREE.ConeGeometry(.29,len,4),0,0,len/2+.88).scale.set(1,1,.038); g.children[0].rotation.x=PI/2;
    }
  }
  if(stairs||hub) {
    threshold(group(world,0,0,hub?24.5:0,hub?PI:0));
    landmark('threshold','Wake Threshold','The last step.',hub?0:curveFn(4),hub?20.5:4,new V(0,4.52,hub?24.5:0),0xfff8de);
  }
  for(const a of hub?[0,PI/2,PI,-PI/2]:[0]){
    const path=group(world,0,0,0,a), start=hub?8:stairs?12:-2,end=hub?(a===0?13.5:26):46.5;
    const count=Math.ceil((end-start)/.94), depth=(end-start)/count, width=hub?4.65:3.96;
    for(let i=0;i<count;i++){
      const z=start+(i+.5)*depth, x=hub?0:curveFn(z), course=group(path,x,0,z);
      const slope=hub?0:(curveFn(z+depth/2)-curveFn(z-depth/2))/depth;
      course.matrix.makeShear(0,0,0,0,slope,0).setPosition(x,0,z); course.matrixAutoUpdate=false;
      bevel(course,night?dock:stone,width,.38,depth-.017,0,hub?-.076:-.07,0);
      for(const s of sides){
        const edge=s*(width/2-.23);
        bevel(course,brass,.036,.023,depth,edge,.12,0);
        if(i%4===0) ball(course,gold,.075,edge,.139,0).scale.y=.29;
        if(rand()<.38) bevel(course,basalt,.46+rand(),.43,.88,s*(width/2+.7+rand()),-.24,0).rotation.z=rand()-.5;
      }
    }
  }
  const memories=[['Sound','Rain on tin','The dent in the lid makes the high note.'],['Touch','Cold coin','The ridges stay in my thumb.'],
    ['Sight','Wet cuff','One sleeve across the steam. Just enough to shave.'],['Sound','Loose chain','The little beads tap the shade.']];
  memories.slice(0,hub?4:3).forEach(([tag,title,whisper],i)=>{
    const z=35-i*10, position=hub?new V(4.5,1.8,-9).applyAxisAngle(new V(0,1,0),i*PI/2):new V(curveFn(z)+(i%2?-2:2),1.64,z);
    echoes.push({id:'echo-'+i,tag,title,whisper,position,radius:hub?4.85:2.55});
    const orb=group(root); orb.position.copy(position); ball(orb,clear,.18,0,0,0); ball(orb,gold,.05,0,0,0);
    for(const s of sides) ring(orb,brass,.28+s*.038,.009).rotation.x=s*.69;
    batch(orb); ticks.push(t=>{orb.rotation.y=t*.66+i;orb.position.y=position.y+.09*sin(t+i);});
  });
  // Repeat bays around the arms, keeping the crossings and the shrine sightlines clear.
  const beams=shader(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`);
  const sodium=shader(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`);
  const falls:number[][]=[];
  for(const a of hub?[0,PI/2,PI,-PI/2]:[0]) for(let i=0;i<(hub?3:10);i++) for(const s of sides) {
    const z=hub?11+i*7:i*6-7, x=s*(night?3.9:ice?8:9.6)+(!hub&&night?curveFn(z):0);
    const bay=group(world,0,0,0,a);
    if(ruins) {
      const h=10+3*sin(i*1.7+s); pier(bay,x,z,h,.85);
      bevel(bay,stone,2.52,1,4.7,x,h,z,.16).rotation.x=.12*s; bevel(bay,brass,2.58,.1,4.3,x,h-.51,z);
      const fall=new V(x,0,z+2.6).applyAxisAngle(new V(0,1,0),a); falls.push([fall.x,fall.z]);
    }
    if(ruins||red) {
      const shard=group(bay,x*(red?1:1.55),0,z+1.6); shard.rotation.z=s*(red?.52:.16)*sin(i*7+s);
      const h=5+rand()*12; put(shard,basalt,new THREE.CylinderGeometry(.96,1.34,3,5),0,.41,0);
      put(shard,stone,new THREE.CylinderGeometry(.38,1,h,5),0,h/2+2.57,0);
      put(shard,vein,new THREE.CylinderGeometry(1,1,.085,5),0,2.54,0);
      wire(shard,vein,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,h+2.57,.38]);
    } else if(ice) {
      pier(bay,x,z,8,.97);
      for(const k of sides) pier(bay,x+.72*k,z+.58,7.7,.32);
      for(const [m,r,offset] of [[stone,.51,0],[brass,.112,.44],[vein,.043,.6]] as const) {
        const d=z+offset; wire(bay,m,r,[x,7.1,d],[x*.86,11.8,d],[x*.51,15.1,d],[0,17.92,d]);
      }
      put(bay,vein,new THREE.CylinderGeometry(.044,.045,7.3,6),x-s*.98,3.8,z);
      put(bay,beams,new THREE.PlaneGeometry(6,23),s*4,8,z+1).rotation.z=s*.48;
    } else {
      const piling=group(bay,x,0,z); piling.rotation.z=s*(.045+rand()*.125);
      put(piling,dock,new THREE.CylinderGeometry(.19,.28,2.35,8),0,.58,0); ring(piling,brass,.217,.04,0,1.45,0).rotation.x=PI/2;
      if((i+(s>0?1:0))%2===0) {
        spin(piling,basalt,0,1.5,0,[[.184,0],[.1,.37],[.052,2.46],[.25,2.54],[.25,2.6]],10);
        put(piling,clear,new THREE.CylinderGeometry(.24,.17,.55,6),0,4.36,0);
        put(piling,gold,new THREE.CylinderGeometry(.145,.104,.52,6),0,4.36,0); put(piling,basalt,new THREE.ConeGeometry(.38,.31,6),0,4.78,0);
        for(const k of sides) bevel(piling,basalt,.033,.59,.05,k*.18,4.35,.105);
        put(piling,sodium,new THREE.ConeGeometry(2.28,4.3,28,1,true),0,2.14,0);
        put(piling,halo,new THREE.PlaneGeometry(5,5),0,4.35,.25); put(bay,halo,new THREE.PlaneGeometry(6,6),x,.04,z).rotation.x=-PI/2;
      }
      const frame=group(root,0,0,0,a), pane=group(frame,s*(9+rand()*5),2+rand()*5,z,rand()-.5);
      for(const k of [-1,0,1]){bevel(pane,dock,.1,3,.14,k,0,0);bevel(pane,dock,2.1,.1,.14,0,1.45*k,0);}
      batch(pane);ticks.push(t=>{pane.rotation.z=.14*sin(i+t*.24);pane.position.y=3+2*sin(t*.26+z+s);});
      put(bay,basalt,new THREE.CylinderGeometry(1.63,2.62,13+rand()*31,6),s*(17+rand()*11),6,z).rotation.z=rand()*.28;
    }
  }
  if(ruins) {
    const sand=particles(root,6500,1,12,-2.61,'vec3(1.,.58,.16)'), p=sand.geometry.attributes.position;
    for(let i=0;i<p.count;i++){const [x,z]=falls[i%falls.length];p.setXYZ(i,x+p.getX(i)*1.62,p.getY(i),z+p.getZ(i));}
  }
  if(ice||red) {
    const vista=group(root,0,ice?5.8:10,hub?-40:-18);
    if(ice){
      for(let j=0;j<16;j++){
        const petal=group(vista);petal.rotation.z=j*tau/16;
        ring(petal,brass,3.87,.11,0,4.49,0).scale.x=.39; ring(petal,vein,3.66,.034,0,4.49,0).scale.x=.39;
        put(petal,clear,new THREE.CircleGeometry(3.66,32),0,4.49,0).scale.x=.39;
      }
      for(const r of [1.73,7.7,8.52])ring(vista,vein,r,.061);batch(vista);ticks.push(t=>{vista.rotation.z=t*.021;});
    } else {
      put(vista,dark,new THREE.SphereGeometry(8.74,56,36)); dark.fog=false;ring(vista,vein,8.89,.083);
      for(let j=0;j<4;j++){
        const hoop=group(vista),r=11+j*2.15;
        for(let i=0;i<8;i++){
          const a=i*PI/4;
          for(const [m,w,d] of [[basalt,.38,0],[brass,.103,.42],[vein,.034,.59]] as const) ring(hoop,m,r-d,w,0,0,0,.68).rotation.z=a;
          for(let k=0;k<8;k++){const b=a+.086*k;put(hoop,brass,new THREE.CylinderGeometry(.053,.054,k?.64:1.54,5),(r+.54)*cos(b),(r+.54)*sin(b),0).rotation.z=b-PI/2;}
        }
        batch(hoop);ticks.push(t=>hoop.rotation.set(.34+j*.29,.49*sin(j*2.8+t*.05),t*(j%2?.054:-.043)+j));
      }
    }
  }
  particles(root,night?11500:3100,hub?59:71,night?11:16,night?-8:red?.88:.14,night?'vec3(.43,.64,.89)':red?'vec3(1.9,.35,.08)':'vec3(.62,.67,.64)',night).position.z=hub?0:18;
  const moving:THREE.Object3D[]=[];
  world.traverse(o=>{if(o instanceof THREE.Points || o instanceof THREE.Light) moving.push(o);});
  for(const o of moving) root.attach(o);
  batch(world);
  let pruned=false, lastTime=0;
  function setWarmth(warmth01:number){
    const h=warmth.value=THREE.MathUtils.clamp(warmth01,0,1);
    haze.value.setHex(fog).lerp(new Color(0x243b59),.78*(1-h));
    fogConfig.color=haze.value.getHex(); fogConfig.density=density*(1.45-.5*h);
    if(root.parent instanceof THREE.Scene && root.parent.fog instanceof THREE.FogExp2){
      root.parent.fog.color.copy(haze.value); root.parent.fog.density=fogConfig.density;
    }
    shade.emissive.setHex(0x80bcea).lerp(new Color(0xff9d36),h); shade.emissiveIntensity=.33+1.5*h;
    for(const light of lamps){ light.color.copy(shade.emissive); light.intensity=4+h*13; }
  }
  function update(t:number,cameraPos:THREE.Vector3,reducedMotion:boolean) {
    const dt=Math.max(0,t-lastTime); lastTime=t;
    loss.value=reducedMotion?Number(pruned):THREE.MathUtils.clamp(loss.value+(pruned?1:-1)*dt*.76,0,1);
    sky.position.copy(cameraPos); if(!reducedMotion) time.value+=dt;
    for(const tick of ticks)tick(time.value);
  }
  function dispose() {
    const materials=new Set<Mat>([stone,basalt,brass,oak,dock,tile,vein,gold,dark,clear,shade,drape,halo,beams,sodium]);
    root.traverse(o=>{
      if(o instanceof THREE.Mesh||o instanceof THREE.Points){o.geometry.dispose(); materials.add(o.material);}
      if(o instanceof THREE.InstancedMesh)o.dispose();
    });
    const textures=new Set<THREE.Texture>();
    for(const m of materials){
      if(m instanceof THREE.MeshStandardMaterial){if(m.map)textures.add(m.map);if(m.bumpMap)textures.add(m.bumpMap);}
      m.dispose();
    }
    textures.forEach(tex=>tex.dispose()); root.clear(); ticks.length=0;
  }
  setWarmth(.9);update(0,new V(),false);
  return {root,landmarks,echoes,walkBounds,fogConfig,getFloorElevation,setMirrorPruned(value){pruned=value;},setWarmth,update,dispose};
}

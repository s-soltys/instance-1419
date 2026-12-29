import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

import { buildExtraBiome, extraDreamAtmosphere } from './dreamBiomesExtra';
import { archiveAtmosphere, buildArchive } from './dreamBiomesSurreal';
import { cosmicAtmosphere } from './dreamBiomesCosmic';
import { dreamlikeAtmosphere } from './dreamBiomesDreamlike';
import { etherealAtmosphere } from './dreamBiomesEthereal';
import { celestialAtmosphere } from './dreamBiomesCelestial';
import { mythicAtmosphere } from './dreamBiomesMythic';
import { scifiAtmosphere } from './dreamBiomesSciFi';
import { monolithAtmosphere } from './dreamBiomesMonolith';
import { arrivalAtmosphere } from './dreamBiomesArrival';
import { hyperAtmosphere } from './dreamBiomesHyper';
import { silhouetteAtmosphere } from './dreamBiomesSilhouettes';
import { surrealRobedAtmosphere } from './dreamBiomesSurrealRobed';
import { trippySciFiAtmosphere } from './dreamBiomesTrippySciFi';
import { buildAmbientSceneRobedFigures } from './dreamRobedFigures';

export type DreamBiomeId =
  | 'eclipse_ruins'
  | 'drowned_cathedral'
  | 'liminal_nocturne'
  | 'last_meridian'
  | 'twilight_mist'
  | 'astral_glass'
  | 'observatory_garden'
  | 'hourglass_vault'
  | 'prism_labyrinth'
  | 'archive_nebula'
  | 'solaris_mirror_atoll'
  | 'origami_star_cathedral'
  | 'mycelium_star_forest'
  | 'sunken_aqueduct_escher'
  | 'stained_glass_abyss'
  | 'floating_cloud_temple'
  | 'coral_glass_reef'
  | 'sunlit_paper_lantern_sea'
  | 'amber_sakura_observatory'
  | 'kaleido_mirror_sanctum'
  | 'dune_monolith_sea'
  | 'trisol_syzygy_plain'
  | 'sophon_sky_lattice'
  | 'solaris_memory_tesseract'
  | 'brutalist_desert_cathedral'
  | 'two_d_foil_horizon'
  | 'acoustic_monolith_fog'
  | 'gargantua_tidal_pier'
  | 'chrono_jade_obelisks'
  | 'prismatic_shimmer_glade'
  | 'robed_vigil_procession'
  | 'veiled_choir_amphitheater'
  | 'mirror_hall_robed_endless'
  | 'robed_dunes_monolith_pilgrimage'
  | 'tesseract_gravity_cathedral'
  | 'bismuth_eclipse_sanctum';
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
  setRobedFiguresVisible?(visible: boolean): void;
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
// Shared by floating rock strata, garden fittings, clockwork and mirror doors.
// Batched geometry transfers to the instances and the rig's disposal traversal.
type InstanceRig={root:THREE.Group;ticks:((t:number)=>void)[]};
function repeat(rig:InstanceRig,form:THREE.Group,count:number,pose:(o:THREE.Object3D,i:number,t:number)=>void) {
  batch(form);
  const fields:THREE.InstancedMesh[]=[], o=new THREE.Object3D();
  for(const part of form.children)if(part instanceof THREE.Mesh){
    const mesh=new THREE.InstancedMesh(part.geometry,part.material,count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled=false; rig.root.add(mesh); fields.push(mesh);
  }
  rig.ticks.push(t=>{
    for(let i=0;i<count;i++){
      pose(o,i,t); if(o.matrixAutoUpdate)o.updateMatrix();
      for(const field of fields)field.setMatrixAt(i,o.matrix);
    }
    for(const field of fields)field.instanceMatrix.needsUpdate=true;
  });
}
function octahedron(){
  const gem=new THREE.OctahedronGeometry(1), uv=gem.attributes.uv;
  for(let j=0;j<uv.count;j++)uv.setXY(j,j%3===0?1:0,j%3===1?1:0);
  return gem;
}
const shapes={group,put,batch,ring,ball,spin,wire,bevel,repeat,octahedron};
export type DreamShapes = typeof shapes;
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
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`;

// Project onto the hemisphere without a longitude seam. Correct the ray for the
// virtual camera below the water as well as the walker at the dome's centre.
const domeRay = `
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`;

const twilightSky = `
  ${domeRay}
  vec3 moon=normalize(vec3(-.32,.37,-1.));
  float r=length(d-moon);
  vec3 silver=vec3(.62,.74,1.);
  vec3 amber=mix(vec3(.48,.57,.97),vec3(1.,.51,.19),H);
  vec3 c=mix(vec3(.043,.061,.14),vec3(.012,.019,.066),y);
  c+=silver*(.49*exp(-r*5.)+.83*exp(-r*24.)+1.6*(1.-smoothstep(.049,.052,r)));

  // Two depths of wind-sheared condensation. Sample towards the moon for
  // the silver edge on each bank, then glaze the undersides with ochre.
  vec2 q=dome*vec2(4.,8.)+vec2(.012,-.003)*t;
  q+=vec2(.72*n(q*.92),.51*n(q*1.14+8.));
  vec2 brush=q*vec2(4.4,8.)+vec2(.021*t,0.);
  float wisps=.15*n(brush)+.073*n(brush*2.1)+.038*n(brush*4.3);
  float cloud=.56*n(q)+.29*n(q*2.31)+wisps;
  float sunward=.56*n(q+vec2(-.07,.15))+.29*n(q*2.31+vec2(-.16,.34))+wisps;
  float edge=smoothstep(.015,.24,cloud-sunward);
  vec3 vapour=vec3(.016,.023,.067)+silver*(edge*.19+wisps*.21+exp(-r*4.5)*.51);
  vapour+=amber*(.04+edge*.17)*exp(-y*4.);
  c=mix(c,vapour,smoothstep(.36,.8,cloud)*.89);
  c+=amber*exp(-abs(y-.056)*13.)*(.12+.09*n(q*2.));
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);`;

const astralSky = `
  ${domeRay}
  vec3 pearl=vec3(.85,.91,1.),gold=mix(vec3(.54,.71,1.),vec3(1.,.62,.26),H);
  vec3 c=vec3(.003,.005,.018)+vec3(.012,.019,.049)*pow(1.-y,3.);
  vec2 q=dome*6.;
  float dust=n(q)+.48*n(q*2.4)+.24*n(q*5.7)+.12*n(q*12.);
  float band=exp(-abs(d.y+.43*d.x-.46+.16*(dust-.92))*5.);
  c+=vec3(.055,.058,.14)*band*dust*dust;

  // A folded curtain, with filaments running up from its bright lower edge.
  vec2 bearing=d.xz/max(.001,length(d.xz));
  vec2 wind=bearing*3.1+vec2(t*.012,0.);
  float fold=n(wind)+.32*n(wind*3.7);
  float altitude=y-.055-.32*fold;
  float striae=n(bearing*93.+fold*5.+y*4.+t*.035);
  float rays=smoothstep(-.04,.034,altitude)*exp(-max(altitude,0.)*6.)*(.36+.84*striae);
  float seam=exp(-abs(altitude)*37.);
  vec3 aurora=mix(vec3(.1,.45,.54),vec3(.35,.17,.57),smoothstep(.43,.98,fold+altitude));
  c+=aurora*(rays+.46*seam)*(.27+.66*n(wind*1.7))*(1.-smoothstep(.63,.98,y));

  // Fixed celestial coordinates keep the stars motionless behind the aurora.
  for(int i=0;i<2;i++){
    vec2 grid=dome*(i==0?83.:209.);
    vec2 cell=floor(grid);
    float grain=hash(cell);
    vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
    float size=i==0?.052:.094;
    float star=exp(-dot(delta,delta)/(size*size));
    if(i==0) star+=.19*exp(-length(delta)*9.)+.36*exp(-min(abs(delta.x),abs(delta.y))*72.-length(delta)*6.);
    c+=mix(vec3(.34,.61,1.),pearl,hash(cell-6.))*star*smoothstep(.94-band*.1,1.,grain)*(i==0?2.45:.73);
  }

  vec3 axis=normalize(vec3(.19,.369,-1.));
  vec3 right=normalize(cross(axis,vec3(0.,1.,0.)));
  vec2 orbit=vec2(dot(d,right),dot(d,cross(right,axis)));
  orbit=mat2(.96,-.28,.28,.96)*orbit;
  float r=length(d-axis), limb=abs(r-.094);
  float ellipse=length(orbit*vec2(1.,4.));
  float lace=exp(-abs(ellipse-.189)*410.)+.48*exp(-abs(ellipse-.203)*530.);
  c+=gold*(.21*exp(-limb*15.)+.62*exp(-limb*92.));
  c=mix(vec3(.003,.004,.014),c,smoothstep(.091,.095,r));
  c+=mix(pearl,gold,.5+orbit.x*2.)*exp(-limb*540.)*.85;
  c+=gold*lace*.56*step(0.,dot(axis,d))*max(step(orbit.y,0.),smoothstep(.092,.095,r));
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;

export function buildDreamWalkEnvironment(layout: DreamLayoutMode, biome: DreamBiomeId): DreamWalkRig {
  let seed=1419;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const hub=layout==='open_hub', stairs=layout==='pilgrimage_threshold', ice=biome==='drowned_cathedral';
  const night=biome==='liminal_nocturne', red=biome==='last_meridian', ruins=biome==='eclipse_ruins';
  const mist=biome==='twilight_mist', astral=biome==='astral_glass';
  const root=new THREE.Group(), world=group(root), ticks:((t:number)=>void)[]=[], lamps:THREE.PointLight[]=[];
  const time={value:0}, warmth={value:.9}, loss={value:0}, landmarks:DreamLandmarkPoint[]=[], echoes:DreamEchoPoint[]=[];
  const legacyFog=night?0x29354a:ice?0x225062:red?0x6a2221:0xd08b58;
  const archive=biome==='archive_nebula', extra=extraDreamAtmosphere(biome,hub);
  const dreamlike=dreamlikeAtmosphere(biome,hub) ?? etherealAtmosphere(biome,hub) ?? celestialAtmosphere(biome,hub)
    ?? mythicAtmosphere(biome,hub) ?? scifiAtmosphere(biome,hub) ?? monolithAtmosphere(biome,hub)
    ?? arrivalAtmosphere(biome,hub) ?? hyperAtmosphere(biome,hub) ?? silhouetteAtmosphere(biome,hub) ?? surrealRobedAtmosphere(biome,hub) ?? trippySciFiAtmosphere(biome,hub);
  const themed=cosmicAtmosphere(biome,hub) ?? dreamlike;
  const atmosphere=archive?archiveAtmosphere(hub):extra ?? themed;
  const fogConfig:DreamEnvironmentFogConfig=atmosphere?atmosphere.fog:mist?{
    color:0x161c32,density:.032,background:0x0d1224,
    sunColor:0xd4ddff,sunIntensity:2.05,sunPosition:[-6,9,-10],
    hemiSky:0xa6b8ee,hemiGround:0x28213a,hemiIntensity:1.04,
    waterTint:new Color(0x4b5c82),waterGlow:new Color(0x0b1124),
  }:astral?{
    color:0x0e1120,density:.017,background:0x060812,
    sunColor:0xbbdaff,sunIntensity:2.16,sunPosition:[6,8,-11],
    hemiSky:0xa9b8ee,hemiGround:0x434362,hemiIntensity:1.04,
    waterTint:new Color(0x62739a),waterGlow:new Color(0x0a0d1c),
  }:{color:legacyFog,density:night?.052:ice?.034:red?.019:.023,background:legacyFog,sunColor:night?0xa9bbef:ice?0xb9edff:red?0xff7851:0xffc887,
    sunIntensity:night?1.1:ice?2.3:3.6,sunPosition:[-6,ice?14:6,-10],hemiSky:ice?0x98d6fa:night?0x8191be:0xffe6c6,
    hemiGround:night?0x090b14:ice?0x112434:0x673e32,hemiIntensity:night?.58:1.04,
    waterTint:new Color(night?0x253047:ice?0x66999f:red?0x9a5155:0xb3937b),waterGlow:new Color(night?0x040608:ice?0x07232b:red?0x280b09:0x251714)};
  const {color:fog,density}=fogConfig;
  const stone=surface('stone',ruins?0xbba48a:ice?0x506671:mist?0x49546e:astral?0x39435e:0x423842,rand);
  const brass=surface('brass',mist?0xd89a57:0xffbf67,rand);
  const oak=surface('oak',0xc27a40,rand), tile=surface('tile',0xc9ebe1,rand), dock=surface('dock',0x584849,rand);
  const basalt=stone.clone(); basalt.color.set(0x302831); basalt.roughness=.52;
  const basic=(color:number,power=1)=>new THREE.MeshBasicMaterial({color:new Color(color).multiplyScalar(power)});
  const gold=basic(0xffb35e,3), vein=basic(ice?0x74eeff:red?0xff5118:0xffb247,3.8), dark=basic(0x090509);
  const clear=new THREE.MeshPhongMaterial({color:0xb0f6ff,shininess:90,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide});
  const shade=new THREE.MeshStandardMaterial({color:0xffebcc,emissive:0xffab46,side:THREE.DoubleSide,flatShading:true});
  const haze={value:new Color(fog)};
  function shader(fragment:string, vertex='', mode:'solid'|'alpha'|'add'='add', varyings=''){
    return new THREE.ShaderMaterial({uniforms:{t:time,H:warmth,loss,haze},transparent:mode!=='solid',depthWrite:mode==='solid',
      side:THREE.DoubleSide,blending:mode==='add'?THREE.AdditiveBlending:THREE.NormalBlending,
      vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${varyings}
        void main(){v=uv;p=position; ${vertex}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${varyings}
        ${noise}
        void main(){${fragment}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`});
  }
  const skyMat=mist||astral||atmosphere
    ? shader(atmosphere?.sky ?? (mist?twilightSky:astralSky),'ray=p+modelMatrix[3].xyz-cameraPosition;','solid','varying vec3 ray;')
    : shader(`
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
  const lampCentres:THREE.Vector3[]=[];
  function lamp(g:THREE.Group,x:number,y:number,z:number) {
    const light=new THREE.PointLight(0xffbc68,13,9); lamps.push(light); light.position.set(x,y,z); g.add(light);
    lampCentres.push(g.localToWorld(light.position.clone()));
    put(g,halo,new THREE.PlaneGeometry(6,6),x,y,z+.25);
  }
  // One draw for both pools of lamplight. Each point carries a phase and a
  // colour seed, so even the long trails have no per-frame CPU updates.
  function motes(kind:'dust'|'dew'|'stars') {
    const local=kind==='dust', trails=kind==='stars';
    const coords:number[]=[], seeds:number[]=[];
    const count=local?lampCentres.length*215:trails?410:4400;
    for(let i=0;i<count;i++) {
      const phase=rand(), seed=rand(), radius=rand();
      if(local) {
        const centre=lampCentres[i%lampCentres.length], angle=tau*seed;
        // Reserve half the bedside dust for a slow convection layer just outside the linen.
        const close=hub && centre.x<0 && i%4===1;
        const r=close?.59+.31*radius:.25+1.52*radius*radius;
        coords.push(centre.x+r*cos(angle),centre.y-(close?.19:1.11),centre.z+r*sin(angle));
        seeds.push(phase,(seed*31.7)%1+(close?1:0));
      } else {
        const z=hub?(radius-.5)*63:radius*65-9;
        const x=(seed-.5)*(hub?63:36);
        if(trails) {
          // Start each stream out on the sea, clear of the plaza and arms.
          if(hub && (abs(z)<2.6 || abs(x)<2.6 || Math.hypot(x,z)<9))continue;
          if(!hub && abs(x-curveFn(z))<2.8)continue;
        }
        for(let j=0;j<(trails?9:1);j++){
          coords.push(x,0,z);
          seeds.push(phase-j*.006,(seed*31.7)%1);
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(seeds,2));
    const material=shader(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${trails?'7.':'16.'})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${local?'mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)':trails?'mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))'
        :'mix(vec3(.52,.67,1.5),warm,step(.76,v.y))'};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${local?'.11':'.034'})*smoothstep(.14,.68,dist));`,
      `float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${local?'.034':trails?'.017':'.008'});
       p.y+=v.x*${local?'mix(2.1,1.18,nearby)':trails?'19.':'11.'};
       float angle=v.y*83.+v.x*${trails?'13.':'4.'}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${local?'mix(.19,.063,nearby)':trails?'.44':'1.23'};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${trails?'1.-float(gl_VertexID%9)*.103':'1.'};
       gl_PointSize=clamp(${local?'18.':trails?'66.':'74.'}*(.58+v.y)/max(.1,distanceToEye),${trails?'2.8':'2.'},${local?'9.':'7.'});`,
      'add','varying float tail;');
    const cloud=new THREE.Points(geo,material);
    cloud.frustumCulled=false;
    root.add(cloud);
  }
  function particles(g:THREE.Group,count:number,spread:number,height:number,speed:number,rgb:string,rain=false) {
    const coords=Array.from({length:count},()=>[(rand()-.5)*spread,rand()*height,(rand()-.5)*spread]).flat();
    const geo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
    const mat=shader(`vec2 a=gl_PointCoord-.5;${rain?'a.x=(a.x+a.y*.29)*8.;':''}
      gl_FragColor=vec4(${rgb},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,
      `p.y=mod(p.y+t*${speed.toFixed(3)}*(1.+.18*sin(p.z*18.)),${height.toFixed(2)});
      p.x+=${rain?'p.y*.29':'.22*sin(t*.37+p.y*.55+p.z)'};gl_PointSize=clamp(${rain?'96.':'19.'}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${rain?'18.':'4.'});`);
    const cloud=new THREE.Points(geo,mat); cloud.frustumCulled=false; g.add(cloud); return cloud;
  }
  function pier(g:THREE.Group,x:number,z:number,h:number,r:number) {
    put(g,stone,pleat(r*.87,r,h,r<.4?10:16,.094),x,h/2,z);
    for(const s of sides) {
      const collar=spin(g,stone,x,s<0?h:0,z,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],r<.4?12:18);
      collar.scale.setScalar(r); if(s<0) collar.rotation.x=PI; put(g,brass,new THREE.TorusGeometry(r*1.14,r*.07,5,24),x,s<0?h-.57*r:.57*r,z).rotation.x=PI/2;
    }
  }
  // Stratified phases keep these small clouds evenly populated without advancing
  // the biome RNG. Positions animate in shrine space, even after root.attach().
  function fireflies(g:THREE.Group,count:number,motion:string,pigment:string,size:number) {
    const seeds=Array.from({length:count},(_,i)=>[(i+.5)/count,(i*.618034)%1,(i*.414214)%1]).flat();
    const geo=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(seeds,3));
    const glow=shader(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${motion}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${pigment};
      gl_PointSize=clamp(${size}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,
      'add','varying float fade; varying vec3 colour;');
    const cloud=new THREE.Points(geo,glow);
    cloud.frustumCulled=false; g.add(cloud);
  }
  function morningLight(g:THREE.Group) {
    // Intersect a sheared window volume in unit-box coordinates. Integrate
    // across its chord so the mullion shadows also soften from oblique views.
    const shaft=shader(`
      vec3 d=normalize(ray);
      vec3 exitFace=(step(vec3(0.),d)-.5-p)/(d+mix(vec3(-.00001),vec3(.00001),step(vec3(0.),d)));
      float span=min(exitFace.x,min(exitFace.y,exitFace.z));
      float light=0.;
      for(int i=0;i<4;i++){
        vec3 q=p+d*span*(float(i)+.5)*.25;
        float pane=smoothstep(.012,.06,abs(abs(q.x)-.16));
        float edge=1.-smoothstep(.28,.5,abs(q.x));
        float height=smoothstep(-.5,-.42,q.y)*(1.-smoothstep(.19,.5,q.y));
        light+=height*edge*(.36+.64*pane)*(1.-smoothstep(.14,.5,abs(q.z)));
      }
      float heat=smoothstep(.18,.9,H);
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,
      'ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;','add','varying vec3 ray;');
    shaft.side=THREE.FrontSide;
    const beam=put(g,shaft,new THREE.BoxGeometry());
    beam.matrixAutoUpdate=false;
    beam.matrix.set(2.6,-2.36,0,-.83, 0,4,0,2.96, 0,-1.12,.96,-.56, 0,0,0,1);
    // Keep the shear and local shader coordinates out of the static batch.
    beam.updateWorldMatrix(true,false); beam.matrix.copy(beam.matrixWorld); root.add(beam);
    fireflies(g,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,'vec3(2.4,1.31,.43)',32);
  }
  function kitchen(g:THREE.Group) {
    morningLight(g);
    // Paired filaments. UV offsets keep the four plumes independent after world batching.
    const steam=shader(`
      float heat=smoothstep(.18,.9,H);
      float curl=v.y*10.-t*1.55+phase;
      float x=(v.x-.5)*2.+.17*sin(curl*1.6);
      float vapour=exp(-x*x*6.)*(.44+.56*n(vec2(x*1.5+phase,v.y*8.-t*1.4)));
      float fade=smoothstep(0.,.09,v.y)*(1.-smoothstep(.21,1.,v.y));
      vec3 tint=mix(vec3(.39,.64,1.),vec3(1.,.82,.62),heat);
      gl_FragColor=vec4(tint,vapour*fade*(.135+.42*heat));`,`
      float heat=smoothstep(.18,.9,H);
      phase=floor(v.x*.5)*2.37;v.x=mod(v.x,2.);
      float curl=v.y*10.-t*1.55+phase;
      vec3 across=vec3(normal.z,0.,-normal.x);
      p-=across*(v.x-.5)*.24;
      p.y-=v.y*.43*(1.-heat);
      p.xz+=(.022+.077*v.y)*vec2(sin(curl),cos(curl*.84));
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,
      'add','varying float phase;');
    steam.forceSinglePass=true;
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
      for(const k of sides){
        const ribbon=new THREE.PlaneGeometry(.24,.81,1,32),uv=ribbon.attributes.uv;
        for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)+3+s*2+k);
        put(g,steam,ribbon,x,1.583,0);
      }
      const seat=group(g,s*1.54,0,-.22+s*.18,-s*1.12+.16);
      bevel(seat,oak,.66,.095,.62,0,.51,0); bevel(seat,oak,.69,.14,.08,0,1.38,-.3);
      for(const k of sides) for(const j of sides) spin(seat,oak,.254*k,0,.245*j,leg,12).scale.set(.64,.56,.64);
      for(let i=-3;i<=3;i++) spin(seat,oak,i*.094,.54,-.26,leg,10).scale.set(.39,.92,.39);
    }
    spin(g,tile,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);
    const slice=new THREE.Shape(); slice.moveTo(-.1,-.12); slice.lineTo(-.1,.04); slice.bezierCurveTo(-.18,.16,.18,.16,.1,.04); slice.lineTo(.1,-.12);
    put(g,oak,new THREE.ExtrudeGeometry(slice,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-PI/2;
    wire(g,brass,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]); ball(g,brass,.042,.4,1,.04).scale.set(1,.27,1.65);
    // A blown amber votive behind the plate. Bake the short throw into a
    // feathered pool to avoid another point light on every surface in the biome.
    const candle=group(g,0,.975,-.206);
    const flicker='float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));';
    const glass=shader(`${flicker}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,'','alpha');
    glass.side=THREE.FrontSide;
    spin(candle,glass,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);
    for(const y of [.018,.228])ring(candle,brass,y<.1?.079:.086,.007,0,y,0).rotation.x=PI/2;
    put(candle,tile,new THREE.CylinderGeometry(.065,.07,.07,24),0,.036,0);
    put(candle,dark,new THREE.CylinderGeometry(.004,.004,.026,6),0,.08,0);
    const flame=shader(`${flicker}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,
      `${flicker}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,'solid');
    spin(candle,flame,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);
    const pool=shader(`${flicker}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);
    pool.forceSinglePass=true;
    put(candle,pool,new THREE.PlaneGeometry(1.54,.79),0,.001,0).rotation.x=-PI/2;
    spin(g,brass,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]);
    ball(g,shade,.14,0,2.57,0); lamp(g,0,2.41,0);
  }
  const mirror=group(root);
  function lookingGlass() {
    const g=group(mirror), rim=brass.clone(), china=tile.clone(), frost=new Color(0x456482);
    const glass=shader(`
      vec2 q=v*7., wipe=v*2.-1.;
      // A single curved sweep stays fixed on the glass as the water moves beneath it.
      wipe.y-=.08+.14*wipe.x-.19*wipe.x*wipe.x;
      float mist=n(q*.82), grain=n(q*vec2(2.,9.));
      float edge=length(wipe*vec2(1.,1.52))+.18*(mist-.5)+.07*(grain-.5);
      float steam=smoothstep(.49,.74,edge);
      float drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
      float horizon=v.y-.54+.018*sin(q.x*2.+t*.21);
      vec3 dusk=mix(vec3(.025,.25,.35),vec3(.17,.14,.42),smoothstep(-.04,.34,horizon));
      dusk+=vec3(.32,.14,.08)*exp(-abs(horizon)*16.);
      vec3 sea=dusk+vec3(.28,.92,1.)*(caustic(q)*.58+v.y*.45);
      vec3 fog=vec3(.76,.97,1.)*(.76+.23*mist+.12*drop);
      vec3 c=mix(sea,fog,steam*(.78-.24*smoothstep(8.,30.,dist)));
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,'','alpha');
    put(g,glass,new THREE.CircleGeometry(1.82,80),0,2.08,0).scale.x=.63;
    for(const r of [1.82,1.91,2.02]) ring(g,rim,r,r===1.91?.105:.043,0,2.08,0).scale.x=.63;
    for(let i=0;i<48;i++) ball(g,rim,.039,1.204*cos(i*tau/48),2.08+1.91*sin(i*tau/48),.091);
    for(const s of sides) {
      wire(g,rim,.078,[s*.98,1,0],[s*.88,.51,0],[s*1.15,.095,.23],[s*1.25,.182,.34],[s*1.16,.22,.33]);
      ball(g,rim,.117,s*1.13,.088,.24).scale.z=1.45;
    }
    spin(g,china,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);
    const tap=brass.clone();
    wire(g,tap,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]); batch(g);
    const iridescence=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`;
    const swim=`
      float id=float(gl_InstanceID);
      flank=vec3(p.xy,id*2.39996);
      // A travelling wave starts behind the eyes. Transport the normal by
      // the inverse transpose of the lateral shear so the rim follows the bend.
      float d=max(.31-p.x,0.);
      float beat=t*(3.52+.47*sin(id*1.7))+flank.z;
      float wave=beat-5.2*d;
      float amp=.192*d*d;
      float slope=amp*5.2*cos(wave)-.384*d*sin(wave);
      p.z+=amp*sin(wave);
      if(v.x>1.5 && v.x<3.5){
        float reach=v.x-2.;
        p.y+=reach*reach*.038*sin(beat-3.1*reach+v.y*2.);
      }
      vec3 bent=vec3(normal.x-slope*normal.z,normal.yz);
      vec3 axis=normalMatrix*mat3(instanceMatrix)*bent;
      p=(instanceMatrix*vec4(p,1.)).xyz;
      vec3 eye=-(modelViewMatrix*vec4(p,1.)).xyz;
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`;
    const fishVaryings='varying float facing; varying vec3 flank;';
    const scales=shader(iridescence+`
      vec2 grid=flank.xy*vec2(23.,31.);
      float lod=1.-smoothstep(.2,.82,length(fwidth(grid)));
      grid.x+=.5*mod(floor(grid.y),2.);
      float scallop=length((fract(grid)-vec2(.65,.5))*vec2(.81,1.));
      float pearl=exp(-abs(scallop-.48)*31.)*lod*(1.-smoothstep(.12,.29,flank.x));
      float mottle=n(flank.xy*vec2(6.,9.)+flank.z);
      vec3 patches=mix(vec3(.94,.107,.016),vec3(.87,.75,.58),smoothstep(.48,.57,mottle));
      vec3 c=mix(patches*vec3(.61,.8,1.3),patches,heat)*(.78+2.25*flank.y);
      c+=gleam*(rim*(.68+.62*heat)+.085*nacre+.17*pearl);
      if(v.x>3.5)c=vec3(.012)+.67*gleam*exp(-length(v-vec2(4.32,.68))*24.);
      if(erosion<0.)discard;
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,swim,'solid',fishVaryings);
    scales.side=THREE.FrontSide;
    const silk=shader(iridescence+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,swim,'alpha',fishVaryings);
    silk.forceSinglePass=true;
    const form=new THREE.Group(), body=new THREE.SphereGeometry(1,20,12), b=body.attributes.position;
    for(let i=0;i<b.count;i++){const x=b.getX(i), taper=.62+.38*sin(2*x+.7); b.setXYZ(i,x*.46,b.getY(i)*.146*taper,b.getZ(i)*.1*taper);}
    body.computeVertexNormals(); put(form,scales,body);
    for(const s of [-1,0,1]){
      const fin=new THREE.PlaneGeometry(1,1,10,8), f=fin.attributes.position, uv=fin.attributes.uv;
      for(let i=0;i<f.count;i++){const u=uv.getX(i),v=2*uv.getY(i)-1; uv.setX(i,u+2);
        f.setXYZ(i,-u*(.24+.17*v*v),(.03+.18*u)*v+.03*u,u*.021*sin(v*13));}
      fin.computeVertexNormals();
      const tail=put(form,silk,fin,s?.09:-.38,s?-.025:0,s*.074); tail.rotation.x=s*1.18;
      if(s){tail.scale.setScalar(.54);const eye=ball(form,scales,.017,.32,.022,s*.064).geometry.attributes.uv;
        for(let i=0;i<eye.count;i++)eye.setX(i,4+eye.getX(i));}
    }
    batch(form);
    // The depth-writing bodies occlude far eyes and fins. Share one matrix
    // upload between the opaque and translucent draws.
    const [trunks,fans]=form.children as THREE.Mesh[];
    const school=new THREE.InstancedMesh(trunks.geometry,scales,28), pose=new THREE.Object3D();
    const fins=new THREE.InstancedMesh(fans.geometry,silk,school.count);
    fins.instanceMatrix=school.instanceMatrix;
    mirror.add(school,fins); school.frustumCulled=fins.frustumCulled=false;
    school.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    // Keep the frame in place. Birth points follow the ellipse in mirror-local
    // space, including the angled shrine beside the threshold stairs.
    const frostAsh=shader(`
      vec2 q=gl_PointCoord*2.-1.;
      float turn=v.y*47.+t*.34;
      q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q;
      float dust=exp(-dot(q,q)*4.);
      float facet=1.-smoothstep(.68,.95,abs(q.x)*1.92+abs(q.y));
      float glint=.5+.5*cos(turn*5.);
      float shard=step(.79,v.y);
      float opacity=mix(dust*.59,facet*(.43+.56*glint)*(.56+.44*step(0.,q.x)),shard);
      float fade=smoothstep(.0,.11,v.x)*(1.-smoothstep(.38,1.,v.x));
      vec3 ice=mix(vec3(.35,.59,.97),vec3(.84,1.17,1.52),glint);
      gl_FragColor=vec4(ice,opacity*fade*loss*exp(-dist*.067));`,`
      v=vec2(fract(uv.x+t*(.092+.069*uv.y)),uv.y);
      float turn=uv.y*47.+v.x*4.7;
      p.y+=v.x*(1.12+uv.y);
      p.xz+=v.x*vec2(.31*sin(turn),.24*cos(turn*.81));
      float depth=length((modelViewMatrix*vec4(p,1.)).xyz);
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`);
    const starts:number[]=[],seeds:number[]=[];
    for(let i=0;i<320;i++){
      const a=rand()*tau;
      starts.push(1.16*cos(a),2.08+1.84*sin(a),.106);
      seeds.push(rand(),rand());
    }
    const flakes=new THREE.BufferGeometry();
    flakes.setAttribute('position',new THREE.Float32BufferAttribute(starts,3));
    flakes.setAttribute('uv',new THREE.Float32BufferAttribute(seeds,2));
    const ash=new THREE.Points(flakes,frostAsh);
    ash.frustumCulled=false;mirror.add(ash);
    tap.transparent=china.transparent=true;
    ticks.push(t=>{
      school.visible=fins.visible=glass.visible=tap.visible=china.visible=loss.value<1;
      ash.visible=loss.value>.01;
      tap.opacity=china.opacity=1-loss.value;
      rim.color.copy(brass.color).lerp(frost,.52*loss.value);
      if(!school.visible)return;
      for(let i=0;i<school.count;i++){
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
    const linen=shader(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,'','solid');
    put(g,linen,pleat(.32,.54,.67,56,.068),.9,2.17,-.15);
    for(const [r,y] of [[.527,1.835],[.31,2.505]]) ring(g,brass,r,.016,.9,y,-.15).rotation.x=PI/2;
    for(let j=0;j<19;j++) ball(g,brass,.011,1.22,1.52+j*.019,0);
    ball(g,gold,.024,1.22,1.5,0); lamp(g,.9,1.8,-.15);
    for(const s of sides){
      ring(g,brass,.079,.006,.67+s*.092,1.086,.329).rotation.x=-1.16;
      wire(g,brass,.005,[.67+s*.17,1.09,.32],[.67+s*.16,1.06,.22],[.67-s*.09,1.059,.21]);
    }
    wire(g,brass,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);
    const clock=group(g,.414,1.227,.034,-.14);
    put(clock,brass,new THREE.CylinderGeometry(.147,.147,.089,36)).rotation.x=PI/2;
    put(clock,tile,new THREE.CircleGeometry(.128,36),0,0,.046);
    ring(clock,brass,.132,.011,0,0,.048);
    for(let i=0;i<12;i++){
      const a=i*PI/6;
      bevel(clock,dark,.007,i%3?.014:.026,.004,.106*sin(a),.106*cos(a),.05).rotation.z=-a;
    }
    for(const s of sides){
      const hand=group(clock,0,0,.056);hand.rotation.z=s*1.04;
      const length=s<0?.094:.062;
      bevel(hand,dark,.011,length,.005,0,length/2,0);
      ball(clock,brass,.069,s*.091,.137,0).scale.y=.61;
      ball(clock,brass,.012,s*.103,.18,0);
      bevel(clock,brass,.024,.077,.037,s*.088,-.146,0).rotation.z=s*.37;
    }
    ball(clock,brass,.014,0,0,.06);
    wire(clock,brass,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);
    const cloth=new THREE.MeshStandardMaterial({color:0xe9c999,roughness:.94});
    for(let i=0;i<2;i++){
      bevel(g,cloth,.435,.034,.336,1.16+i*.011,1.061+i*.030,.254,.015).rotation.y=.06-i*.09;
    }
    for(const z of [.118,.135])bevel(g,brass,.39,.002,.005,1.175,1.094,z).rotation.y=-.03;
    spin(g,clear,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);
    // Opaline slip gives way to clear fluted glass above the waterline.
    const opal=shader(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,
      'facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));','alpha','varying float facing;');
    opal.side=THREE.FrontSide;
    const carafe=group(g,1.266,1.046,-.216);
    spin(carafe,opal,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],
      [.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);
    for(const [r,y] of [[.113,.018],[.055,.377],[.072,.458]])ring(carafe,brass,r,.004,0,y,0).rotation.x=PI/2;
    fireflies(g,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,'mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)',45);
    put(g,drape,new THREE.PlaneGeometry(4.5,4.2,68,24),0,2.17,-1);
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
    const trim=shader(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,'','solid');
    for(const s of sides)put(g,trim,new THREE.PlaneGeometry(.076,6.44),s*1.43,5.23,.491);
    // Trace the eye ray from the aperture to the first corridor wall. Three
    // translucent frames sit at real ray depths, clipped to the opening even
    // at grazing angles. The repeating ribs dissolve into luminous haze.
    const light=shader(`
      vec2 halfSize=vec2(1.465,3.3), q=(2.*v-1.)*halfSize;
      vec2 slope=ray.xy/max(.06,abs(ray.z));
      vec2 wall=(halfSize-sign(slope)*q)/max(abs(slope),vec2(.0001));
      float depth=min(45.,min(wall.x,wall.y));
      float mist=1.-exp(-depth*.074);
      float rib=abs(fract(depth*.44+.5)-.5);
      float lattice=exp(-rib*19.)*(1.-smoothstep(.12,1.,fwidth(depth)));
      float seam=exp(-abs(wall.x-wall.y)*1.6);
      float heat=smoothstep(.28,.9,H);
      vec3 ivory=mix(vec3(.69,.88,1.15),vec3(1.2,.89,.54),heat);
      vec3 c=ivory*(.068+mist*mist*1.35+.11*lattice+.24*seam);
      c+=vec3(1.6)*pow(mist,4.)*(.94+.06*sin(t*.71));
      for(int i=0;i<3;i++){
        float j=float(i), z=.58+j*(.74+.46*j);
        vec2 inset=abs(q+slope*z)-halfSize*(.95-.083*j);
        float d=abs(max(inset.x,inset.y));
        float aa=max(.002,fwidth(d));
        float line=1.-smoothstep(.012,.024+aa,d);
        float halo=exp(-d*17.);
        float alpha=(.76*line+.14*halo)*smoothstep(z-.08,z,depth);
        c=mix(c,ivory*3.1+vec3(.75),min(1.,alpha));
      }
      gl_FragColor=vec4(c,1.);`,
      'ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);','solid','varying vec3 ray;');
    put(g,light,new THREE.PlaneGeometry(2.93,6.6),0,5.28,.03);
    const spill=shader(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);
    spill.forceSinglePass=true;
    put(g,spill,new THREE.PlaneGeometry(13,15),0,5,.82);
    fireflies(g,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,'mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)',78);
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
    const mirrorZ=z+(stairs?4.2:5.1);
    landmark('mirror','Steamed Mirror','A patch of clear glass.',hub?0:curveFn(mirrorZ),mirrorZ,new V(x,1.85,z),0x92efff);
  }
  const bearings=hub?[0,PI/2,PI,-PI/2]:[0];
  if(hub) {
    bedside(group(world,-24,.12,0,PI/2)); landmark('bedside','Bedside','The lamp is still on.',-20.2,0,new V(-24,1.38,0),0xffdd97);
    motes('dust');
    put(world,basalt,new THREE.CylinderGeometry(8.5,8.65,.42,96),0,-.09,0);
    for(const r of [.64,.83,3.8,4,7.88,8.33]) ring(world,r===.64?gold:brass,r,.027,0,.12,0).rotation.x=PI/2;
    put(world,halo,new THREE.PlaneGeometry(3,3),0,.141,0).rotation.x=-PI/2;
    // Two counter-rotating scales share a flush annulus. Filter each tick in
    // floor units so a foreshortened graduation fades instead of shimmering.
    const vernier=shader(`
      float r=length(p.xz), a=bearingAngle(p.xz);
      float outer=step(3.42,r), track=mix(3.19,3.65,outer);
      float angle=a+t*mix(.019,-.013,outer);
      float phase=angle*mix(120.,144.,outer)/6.2831853;
      float major=1.-step(.5,abs(mod(floor(phase+.5)+3.,6.)-3.));
      float tick=abs(fract(phase+.5)-.5)*.16;
      float u=(r-track)*(1.-2.*outer);
      float aa=max(.002,length(fwidth(p.xz))*.58);
      float rule=min(abs(u),abs(u+.043)*1.6);
      float stroke=max(tick,.5*abs(u-.054-.036*major)-.036-.034*major);
      float ink=1.-smoothstep(.003,.01+aa,min(rule,stroke));
      float catchLight=pow(abs(cos(a*2.-t*.19)),12.);
      vec3 alloy=mix(vec3(1.,.51,.14),vec3(.19,.81,1.),outer);
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);
    vernier.side=THREE.FrontSide;
    put(world,vernier,new THREE.RingGeometry(3.07,3.77,128),0,.123,0).rotation.x=-PI/2;
    // UV north follows the local brass point. The four sectors batch into a
    // single transparent pass and take their colour from the destination.
    const compass=shader(`
      vec2 q=vec2(abs(v.x-.5)*3.6,7.8-5.2*v.y);
      float r=length(q);
      float line=abs(r-4.19);
      float arc=(exp(-line*43.)+.36*exp(-abs(r-4.31)*61.))*(1.-smoothstep(1.1,1.8,q.x));
      float etch=abs(fract(bearingAngle(q.yx)*31.+.5)-.5);
      arc+=.38*exp(-etch*13.)*smoothstep(4.32,4.36,r)*(1.-smoothstep(4.4,4.51,r))*(1.-q.x*.56);
      float shaft=exp(-q.x*28.)*smoothstep(2.6,3.2,q.y)*(1.-smoothstep(5.5,6.6,q.y));
      float arrow=abs(q.y+1.76*q.x-7.18);
      float head=exp(-arrow*10.)*smoothstep(5.85,6.48,q.y);
      head+=.64*exp(-abs(q.y+1.76*q.x-6.64)*13.)*smoothstep(5.91,6.2,q.y);
      vec3 tint=abs(p.x)>abs(p.z)
        ? (p.x>0.?vec3(1.,.51,.13):vec3(1.,.76,.36))
        : (p.z>0.?vec3(1.,.93,.74):vec3(.32,.85,1.));
      float pulse=.68+.13*sin(r*2.-t*.72);
      float pip=length(vec2(q.x,q.y-7.52));
      float bead=exp(-pip*13.)+exp(-abs(pip-.113)*77.);
      float glint=.81+.19*cos(t*.85+dot(p.xz,vec2(.21,.42)));
      vec3 enamel=mix(vec3(.31,.77,1.),tint,smoothstep(.18,.9,H));
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);
    compass.side=THREE.FrontSide;
    for(let i=0;i<16;i++){
      const g=group(world,0,.124,0,i*PI/8),len=i%4?i%2?2.54:3.74:6.9;
      put(g,brass,new THREE.ConeGeometry(.29,len,4),0,0,len/2+.88).scale.set(1,1,.038); g.children[0].rotation.x=PI/2;
      if(i%4===0)put(g,compass,new THREE.PlaneGeometry(3.6,5.2),0,.031,5.2).rotation.x=-PI/2;
    }
  }
  if(stairs||hub) {
    threshold(group(world,0,0,hub?24.5:0,hub?PI:0));
    landmark('threshold','Wake Threshold','The last step.',hub?0:curveFn(11.5),hub?15.2:11.5,new V(0,3.85,hub?24.5:0),0xfff8de);
  }
  for(const a of bearings){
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
  function sanctuary() {
    const veil=shader(`
      float u=v.x,hem=1.-v.y;
      float folds=sin(39.*u+hem*2.+t*.32+.42*sin(u*22.-t*.23));
      vec2 grain=vec2(u*19.,v.y*2.+.53*folds);
      float frost=.59*n(grain)+.28*n(grain*3.)+.13*n(grain*9.);
      float goldThread=exp(-abs(v.y-.047)*122.)+.64*exp(-abs(v.y-.073)*162.);
      float selvedge=exp(-v.y*54.)+exp(-hem*71.);
      vec3 moonlight=vec3(.39,.55,.91)*(.59+.34*folds+.67*frost);
      vec3 ochre=mix(vec3(.64,.77,1.),vec3(1.,.51,.17),H);
      vec3 c=mix(moonlight,ochre,hem*hem*(.13+.42*frost));
      c+=ochre*goldThread*.89+vec3(.74,.82,1.)*selvedge;
      float a=.12+.21*frost+.068*folds+.16*selvedge+.23*goldThread;
      gl_FragColor=vec4(c,a*exp(-dist*dist*.00075));`,
      `float span=sin(v.x*3.141593),drop=1.-v.y;
       float wind=t*.31+.31*p.x+.17*p.z;
       float fold=sin(v.x*39.+drop*2.+wind);
       p.y-=span*(1.17+.38*drop+.21*sin(wind+v.x*6.));
       p+=normal*span*(.16*fold+.62*sin(wind+drop*2.7)+.21*drop*sin(v.x*15.-wind));`,'alpha');
    veil.forceSinglePass=true;

    // The span is built in bay coordinates before batching. Local UVs keep
    // both ends pinned to their brass collars, including along the bend.
    function span(g:THREE.Group,from:THREE.Vector3,to:THREE.Vector3,depth:number) {
      const cloth=new THREE.PlaneGeometry(1,1,48,12);
      const {position,uv}=cloth.attributes;
      for(let j=0;j<position.count;j++){
        const u=uv.getX(j), v=uv.getY(j);
        position.setXYZ(j,from.x+u*(to.x-from.x),from.y+u*(to.y-from.y)-depth*(1-v),from.z+u*(to.z-from.z));
      }
      cloth.computeVertexNormals();
      put(g,veil,cloth);
    }

    const lanterns:THREE.Matrix4[]=[];
    function suspend(anchor:THREE.Vector3,size:number) {
      lanterns.push(new THREE.Matrix4().makeScale(size,size,size).setPosition(anchor));
    }
    for(const a of bearings) {
      const aisle=group(world,0,0,0,a);
      const last:THREE.Vector3[]=[];
      for(let i=0;i<(hub?4:8);i++) {
        const z=hub?10+i*6.2:-7+i*8;
        const height=8.6+1.06*cos(i*1.6)+.45*sin(a+i);
        const width=stairs && abs(z-16)<6?10.4:6.74+.44*cos(i*1.2);
        for(const [j,s] of sides.entries()) {
          const x=s*width+(hub?0:curveFn(z)), h=height+s*.31*sin(i);
          pier(aisle,x,z,h,.365);
          spin(aisle,brass,x,h,z,[[.54,-.055],[.54,.079],[.37,.1],[.31,.27],[.11,.36],[.053,.88],[0,1.14]],16);
          for(const y of [.44,1.1,h-2.27,h-.51]) {
            put(aisle,brass,new THREE.CylinderGeometry(.397,.397,.088,20),x,y,z);
          }
          ring(aisle,gold,.34,.012,x,h+.13,z).rotation.x=PI/2;
          const pin=new V(x,h-.46,z);
          if(i)span(aisle,last[j],pin,1.81);
          if(j && i%3===0)span(aisle,last[0],pin,1.08);
          last[j]=pin;
          if((i+j)%2===0) {
            const anchor=new V(x-s*1.32,1.62+1.85*rand(),z+.38).applyAxisAngle(new V(0,1,0),a);
            suspend(anchor,.79+rand()*.41);
          }
        }
      }
    }

    // Keep the approach clear. Stagger the lights on either shoulder of the
    // actual view axis so the same arrangement works for the side shrines.
    let mirrorStart=-1;
    for(const mark of landmarks) {
      if(mark.id==='spawn')continue;
      if(mark.id==='mirror')mirrorStart=lanterns.length;
      const forward=mark.position.clone().sub(mark.lookAt).setY(0).normalize();
      const side=new V(forward.z,0,-forward.x);
      for(const s of sides)for(let i=0;i<3;i++){
        const anchor=mark.lookAt.clone()
          .addScaledVector(side,s*(1.91+i*.49+.22*rand()))
          .addScaledVector(forward,1.21-i*1.25+.41*rand());
        anchor.y=(mark.id==='threshold'?3.76:1.55)+i*1.16+.79*rand()+s*.28;
        suspend(anchor,.68+rand()*.58);
      }
    }
    const drift=`
      float id=float(gl_InstanceID);
      float phase=id*2.39996;
      vec3 centre=instanceMatrix[3].xyz;
      centre.y+=.16*sin(t*.47+phase);
      centre.xz+=.075*vec2(cos(t*.31+phase),sin(t*.29+phase));
      float size=instanceMatrix[0].x;
      float glimmer=.92+.08*sin(t*1.15+phase);
      glow=glimmer*exp(-.00086*dot(centre-cameraPosition,centre-cameraPosition));
      ${mirrorStart<0?'':`if(gl_InstanceID>=${mirrorStart} && gl_InstanceID<${mirrorStart+6})glow*=1.-loss;`}`;
    const illumination='varying float glow;';
    const amber=shader(`
      float rib=smoothstep(.86,.99,cos(v.x*50.2655));
      float pane=smoothstep(.246,.26,v.y)*(1.-smoothstep(.583,.598,v.y));
      float heart=exp(-abs(v.y-.417)*8.);
      vec3 c=mix(vec3(.43,.64,1.),vec3(1.,.41,.066),H);
      vec3 gilt=c*(.29+.51*abs(sin(v.x*6.283)));
      c=mix(gilt,c*(1.54+heart*3.4)+vec3(.6,.58,.32)*heart,pane*(1.-rib*.84));
      gl_FragColor=vec4(c,glow);`,
      drift+'p=centre+position*size;','alpha',illumination);
    amber.side=THREE.FrontSide;
    const aura=shader(`
      float d=length(v-.5)*2.;
      vec3 c=mix(vec3(.39,.59,1.),vec3(1.,.34,.067),H);
      gl_FragColor=vec4(c,glow*(exp(-d*6.)+.17*pow(max(0.,1.-d),3.)));`,
      drift+'p=centre+transpose(mat3(viewMatrix))*position*size;','add',illumination);
    aura.side=THREE.FrontSide;
    const silhouette=[[0,-.55],[.044,-.39],[.178,-.32],[.16,-.28],[.205,-.17],[.225,0],[.205,.17],
      [.16,.28],[.195,.31],[.091,.39],[.035,.49],[.027,.54],[0,.58]];
    const fluted=new THREE.LatheGeometry(silhouette.map(([x,y])=>new THREE.Vector2(x,y)),24);
    for(const [geo,material] of [[fluted,amber],[new THREE.PlaneGeometry(3.9,3.9),aura]] as const) {
      const lights=new THREE.InstancedMesh(geo,material,lanterns.length);
      lanterns.forEach((matrix,index)=>lights.setMatrixAt(index,matrix));
      lights.frustumCulled=false;
      root.add(lights);
    }
  }
  function astrolabe() {
    // Each annulus carries the complete engraved scale. A derivative-wide
    // footprint keeps the thin edges legible as the viewer moves underneath.
    const dial=shader(`
      float r=length(p.xy)-1.;
      float a=bearingAngle(p.xy)/6.2831853;
      float pixel=max(.0004,fwidth(r));
      float rule=1.-smoothstep(.00025,.00072+pixel*.82,abs(r));
      float bevel=1.-smoothstep(.00012,.00049+pixel*.69,abs(r-.005));
      float major=abs(fract(a*24.+.5)-.5);
      float minor=abs(fract(a*192.+.5)-.5);
      float fine=(1.-smoothstep(.025,.073+pixel*9.,minor))*smoothstep(-.018,-.015,r);
      float longTick=(1.-smoothstep(.005,.014+pixel,major))*smoothstep(-.038,-.034,r);
      float scale=max(fine*.68,longTick)*(1.-smoothstep(-.004,0.,r));
      float dotRadius=length(vec2(major*.262,r-.017));
      float bead=exp(-dotRadius*122.)+.62*(1.-smoothstep(.002,.003+pixel,abs(dotRadius-.007)));
      float reflection=.5+.5*cos(a*18.84956+t*.073);
      vec3 gold=mix(vec3(.44,.67,1.),vec3(1.,.55,.16),H);
      vec3 pearl=vec3(.85,.92,1.);
      vec3 c=mix(gold,pearl,reflection*reflection);
      float lighting=rule+.3*bevel+.67*scale+.73*bead+.13*exp(-abs(r)*85.);
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);
    dial.forceSinglePass=true;
    const axle=group(root,0,20,hub?-12:-1);
    for(let i=0;i<3;i++){
      const circle=put(axle,dial,new THREE.RingGeometry(.952,1.04,256));
      circle.scale.setScalar(14+5.25*i);
      ticks.push(t=>{
        const tilt=.12+.19*i+.05*sin(.043*t+2.3*i);
        const yaw=(i-1)*.52+.19*sin(.037*t+i);
        circle.rotation.set(-PI/2-tilt,yaw,(i===1?-.024:.019)*t+i,'YXZ');
      });
    }
  }

  function archipelago() {
    // Matching oblique cuts leave an air gap between the two brass-clad
    // faces. Build once, then instance the three materials independently.
    const form=new THREE.Group(), rock=basalt.clone();
    rock.color.setHex(0x505a75); rock.emissive.setHex(0x151b2c);
    rock.flatShading=true;
    function cut(m:Mat,bottom:number,top:number,r0:number,r1:number,lean0:number,lean1:number,offset=0) {
      const geo=new THREE.CylinderGeometry(r1,r0,top-bottom,6).rotateY(PI/6);
      const pos=geo.attributes.position;
      for(let j=0;j<pos.count;j++) {
        const x=pos.getX(j),z=pos.getZ(j);
        const slope=pos.getY(j)>0?lean1:lean0;
        pos.setY(j,pos.getY(j)+slope*(x+.31*z));
      }
      geo.computeVertexNormals();
      put(form,m,geo,offset,(top+bottom)/2,0);
    }
    cut(rock,0,1.94,.39,1.02,-.84,.48);
    cut(brass,1.94,2.1,1.04,1.04,.48,.48);
    cut(gold,2.1,2.129,1.01,1.01,.48,.48);
    cut(brass,2.28,2.37,1.01,1.01,.48,.48,.054);
    cut(rock,2.37,7.85,.99,.65,.48,-1.53,.054);
    cut(brass,7.85,7.94,.67,.67,-1.53,-1.53,.054);
    bevel(form,brass,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054;
    ring(form,gold,.164,.012,.054,4.33,.779).rotation.x=-.054;
    const pillars:THREE.Matrix4[]=[], crystals:THREE.Matrix4[]=[], pose=new THREE.Object3D();
    for(const a of bearings)for(const s of sides)for(let i=0;i<(hub?4:9);i++){
      const z=hub?11.8+i*6.6:-10+i*7.75;
      const clearance=stairs && abs(z-16)<6?11.2:8.1;
      const x=s*(clearance+rand()*3.8)+(hub?0:curveFn(z));
      const origin=new V(x,0,z).applyAxisAngle(new V(0,1,0),a);
      const width=.73+.67*rand(), height=.56+rand()*.81;
      for(let j=0;j<3;j++){
        const factor=j===0?1:j===1?.44:.21;
        const spread=j===0?0:1.55+j*.69;
        pose.position.copy(origin);
        pose.position.x+=s*cos(a)*spread;
        pose.position.z-=s*sin(a)*spread;
        pose.position.y=1.19+rand()*1.46+j*1.14;
        pose.rotation.set((rand()-.5)*.24,a+(s<0?1:-1)*(.76+rand()),(rand()-.5)*.34,'YXZ');
        pose.scale.set(width*factor,height*factor,width*factor);
        pose.updateMatrix(); pillars.push(pose.matrix.clone());
      }
      for(let j=0;j<4;j++){
        const size=.082+rand()*.26;
        pose.position.copy(origin);
        pose.position.x-=s*cos(a)*(2.1+rand()*2.2);
        pose.position.z+=s*sin(a)*(2.1+rand()*2.2);
        pose.position.y=.66+rand()*6.4;
        pose.position.z+=(rand()-.5)*5.5;
        pose.rotation.set(rand()-.5,rand()*tau,rand()-.5);
        pose.scale.set(size,size*(1.22+rand()*1.68),size*.74);
        pose.updateMatrix(); crystals.push(pose.matrix.clone());
      }
    }
    repeat({root,ticks},form,pillars.length,(o,i,t)=>{
      o.matrixAutoUpdate=false; o.matrix.copy(pillars[i]).elements[13]+=.23*sin(.34*t+i*2.39996);
    });
    const prism=shader(`
      vec3 fc=cross(dFdx(p),dFdy(p));
      vec3 facet=dot(fc,fc)>1e-12?normalize(fc):vec3(0.,1.,0.);
      vec3 eye=(cameraPosition-p)/max(.00001,length(cameraPosition-p));
      vec3 ray=reflect(-eye,facet);
      float fresnel=pow(1.-clamp(abs(dot(facet,eye)),0.,1.),2.);
      float edge=min(min(v.x,v.y),1.-v.x-v.y);
      float lead=1.-smoothstep(.004,.012+fwidth(edge)*.65,edge);
      float flash=pow(max(0.,dot(ray,normalize(vec3(-.25,.48,-1.)))),28.);
      vec3 gold=mix(vec3(.56,.71,1.),vec3(1.,.58,.2),H);
      vec3 c=mix(vec3(.12,.29,.63),gold,smoothstep(.03,.89,ray.y));
      c+=.18*vec3(sin(ray.x*9.),cos(ray.x*6.),sin(ray.y*11.))+.18;
      c+=vec3(.65,.94,1.)*(lead*.41+fresnel*.39)+gold*flash*1.84;
      gl_FragColor=vec4(c,(.16+.31*lead+.31*fresnel+.33*flash)*exp(-dist*.024));`,
      `float phase=float(gl_InstanceID)*2.39996;
       float turn=t*.19+phase;
       p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
       p=(instanceMatrix*vec4(p,1.)).xyz;
       p.y+=.26*sin(t*.4+phase);`,'alpha');
    prism.forceSinglePass=true;
    // Barycentric coordinates give a hairline bevel on all eight facets.
    const fragments=new THREE.InstancedMesh(octahedron(),prism,crystals.length);
    crystals.forEach((m,i)=>fragments.setMatrixAt(i,m));
    fragments.frustumCulled=false;
    root.add(fragments);
    astrolabe();
  }

  // Repeat bays around the arms, keeping the crossings and the shrine sightlines clear.
  const beams=shader(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`);
  const sodium=shader(`float flicker=.71+.29*n(vec2(t*6.,floor(p.z)));
    gl_FragColor=vec4(1.,.51,.13,pow(sin(v.y*1.57),2.)*flicker*.18*exp(-dist*.056));`);
  const falls:number[][]=[];
  const workshop={...shapes,root,world,walkBounds,stairs,rand,ticks,shader,stone,brass,oak,tile,gold,basalt};
  const tintExtra=archive?buildArchive(workshop):extra?buildExtraBiome(extra.garden,workshop,extra.prism):themed?.build(workshop);
  if(mist) sanctuary();
  else if(astral) archipelago();
  else if(!atmosphere) for(const a of bearings) for(let i=0;i<(hub?3:10);i++) for(const s of sides) {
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
  if(mist||astral||extra?.prism) motes(mist?'dew':'stars');
  else if(!atmosphere) particles(root,night?11500:3100,hub?59:71,night?11:16,night?-8:red?.88:.14,night?'vec3(.43,.64,.89)':red?'vec3(1.9,.35,.08)':'vec3(.62,.67,.64)',night).position.z=hub?0:18;
  if(!hub && lampCentres.length)motes('dust');
  const moving:THREE.Object3D[]=[];
  world.traverse(o=>{if(o instanceof THREE.Points || o instanceof THREE.Light) moving.push(o);});
  for(const o of moving) root.attach(o);
  batch(world);
  const ambientFigures = buildAmbientSceneRobedFigures(
    layout,
    biome === 'robed_vigil_procession'
      || biome === 'veiled_choir_amphitheater'
      || biome === 'mirror_hall_robed_endless'
      || biome === 'robed_dunes_monolith_pilgrimage'
  );
  root.add(ambientFigures.root);
  let pruned=false, lastTime=0;
  function setWarmth(warmth01:number){
    const h=warmth.value=THREE.MathUtils.clamp(warmth01,0,1);
    tintExtra?.(h);
    ambientFigures.setWarmth(h);
    const chill=mist||astral?Math.max(0,.9-h):1-h;
    if(dreamlike) haze.value.copy(dreamlike.haze);
    else haze.value.setHex(fog).lerp(new Color(0x243b59),.78*chill);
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
    ambientFigures.setPruneProgress(loss.value);
    ambientFigures.update(time.value, cameraPos, reducedMotion);
  }
  function dispose() {
    root.remove(ambientFigures.root);
    ambientFigures.dispose();
    const materials=new Set<Mat>([stone,basalt,brass,oak,dock,tile,vein,gold,dark,clear,shade,drape,halo,beams,sodium]);
    root.traverse(o=>{
      if(o instanceof THREE.Mesh||o instanceof THREE.Points){o.geometry.dispose(); materials.add(o.material);}
      if(o instanceof THREE.InstancedMesh)o.dispose();
    });
    const textures=new Set<THREE.Texture>();
    for(const m of materials){
      if(m instanceof THREE.MeshStandardMaterial){
        if(m.map)textures.add(m.map);
        if(m.bumpMap)textures.add(m.bumpMap);
        if(m.roughnessMap)textures.add(m.roughnessMap);
      }
      m.dispose();
    }
    textures.forEach(tex=>tex.dispose());
    lamps.forEach(light=>light.dispose());
    root.clear(); ticks.length=0; lamps.length=0; lampCentres.length=0;
  }
  setWarmth(.9);update(0,new V(),false);
  return {
    root,landmarks,echoes,walkBounds,fogConfig,getFloorElevation,
    setMirrorPruned(value){pruned=value;},
    setRobedFiguresVisible(visible){ambientFigures.setVisible(visible);},
    setWarmth,update,dispose,
  };
}

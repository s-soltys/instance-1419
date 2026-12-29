import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

export type MonolithBiomeId = 'brutalist_desert_cathedral' | 'two_d_foil_horizon';
type Workshop = Parameters<typeof buildExtraBiome>[1];
type Site = [x: number, z: number, yaw: number];
const { PI, sin, cos } = Math, tau = PI * 2, sides = [-1, 1];
const M = THREE.Matrix4;
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const metals = `
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`;

// Resolve the ring shadow and near arc in the tilted equatorial frame.
const equinox = `
  vec3 umber=mix(vec3(.016,.036,.076),vec3(.076,.016,.018),heat);
  vec3 dust=mix(vec3(.28,.47,.65),vec3(1.,.28,.049),heat);
  vec3 c=umber+exp(-y*3.4)*dust*1.25;
  vec3 pole=normalize(vec3(-.052,.306,-1.));
  vec3 east=normalize(cross(pole,vec3(0,1,0)));
  vec2 q=mat2(.96,-.28,.28,.96)*vec2(dot(d,east),dot(d,cross(east,pole)));
  q/=max(.1,dot(d,pole));
  float r=length(q), edge=abs(r-.185);
  c+=brass*(.62*exp(-edge*9.)+.55*exp(-edge*60.));
  vec3 face=vec3(q/.185,sqrt(max(0.,1.-r*r/.034225)));
  float latitude=face.y-.145*face.z;
  vec2 jet=vec2(q.x*13.+.014*t,latitude*18.);
  jet.y+=.49*n(jet*.8)+.22*n(jet*2.7);
  float bands=.36*n(jet)+.32*n(jet*2.5)+.18*n(jet*8.)+.14*sin(jet.y*9.);
  float light=dot(face,vec3(.83,.46,-.32));
  vec3 cloud=mix(dust*.29,silver,bands)*smoothstep(-.17,.71,light);
  cloud*=.55+.45*smoothstep(.008,.025,abs(latitude+.123));
  vec3 globe=umber*.72+cloud*(brass*.82+.34)+brass*.68*exp(-face.z*6.);
  c=mix(globe,c,smoothstep(.183,.186,r));
  c+=silver*exp(-edge*484.)*(.44+1.9*max(light,0.));
  float orbit=length(vec2(q.x,q.y*6.8));
  float grain=.53+.3*sin(orbit*411.)+.17*sin(orbit*964.);
  float belts=smoothstep(.223,.26,orbit)*(1.-smoothstep(.324,.33,orbit));
  belts*=.23+.77*smoothstep(.002,.006,abs(orbit-.293));
  float rim=exp(-abs(orbit-.36)*345.)+.49*exp(-abs(orbit-.213)*230.);
  float nearArc=max(step(q.y,0.),step(.185,r));
  c+=silver*nearArc*(belts*grain+rim)*(.55+smoothstep(-.23,.26,q.x));
  vec3 satellite=normalize(vec3(.155,.485,-1.));
  float moon=length(d-satellite);
  float crescent=smoothstep(.034,.036,length(d-satellite+vec3(.011,.005,0.)));
  c=mix(umber*1.4+silver*2.6*crescent,c,smoothstep(.034,.036,moon));
  c+=silver*.25*exp(-moon*29.);
  vec2 wind=vec2(4.*d.x+3.*d.z-t*.013,y*23.);
  wind.y+=n(dome*8.)+n(wind*.82);
  float veil=.49*n(wind)+.32*n(wind*2.6)+.19*n(wind*7.);
  float gust=smoothstep(.23,.77,veil)*exp(-y*5.)*(.25+.75*smoothstep(.11,.23,r));
  c=mix(c,dust+brass*veil*1.8,min(1.,gust*1.47));
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`;

// A warped sheet with two different scales on either side of the crease.
// Triangular cells share their vertices with the bright points of the lattice.
const fracture = `
  vec3 deep=mix(vec3(.005,.017,.041),vec3(.009,.004,.046),heat);
  vec3 c=deep*(.54+n(dome*7.));
  vec2 stars=dome*136., cell=floor(stars);
  vec2 dotUV=fract(stars)-.17-.66*vec2(hash(cell+4.),hash(cell-2.));
  c+=silver*smoothstep(.83,1.,hash(cell))*exp(-dot(dotUV,dotUV)*107.)*1.49;
  float x=d.x+.24*d.z;
  float crease=y-.218-.57*x*x-.38*d.x;
  float depth=abs(crease);
  vec2 uv=vec2(x*6.+d.z*3.,sqrt(.02+depth)*10.);
  uv.x+=uv.y*mix(-.36,.51,step(0.,crease));
  vec2 f=fract(uv);
  vec3 lines=abs(fract(vec3(uv,uv.x+uv.y)+.5)-.5);
  float mesh=min(lines.z,min(lines.x,lines.y));
  float joint=length(lines.xy);
  float facet=hash(floor(uv)+step(1.,f.x+f.y)*33.);
  float phase=9.*x+sqrt(depth)*12.+facet*1.2+.22*sin(t*.17);
  vec3 prism=.515+.48*cos(phase+vec3(0.,2.15,4.23));
  prism=mix(vec3(.23,.67,1.)+.29*prism,prism,heat);
  float wing=exp(-depth*mix(30.,7.,step(0.,crease)));
  float raylet=exp(-abs(fract(uv.y*3.)-.5)*46.);
  c+=prism*wing*(.09+.72*facet*facet+.35*raylet);
  c+=silver*(.13*exp(-mesh*76.)+2.6*exp(-joint*51.))*(.12+wing);
  c+=prism*(1.9*exp(-depth*47.)+.34*exp(-depth*7.));
  c+=silver*(2.5*exp(-depth*490.)+.48*exp(-abs(crease-.029)*348.));
  float layer=y-.087-.023*d.x;
  c+=brass*(.68*exp(-abs(layer)*245.)+.17*exp(-abs(layer)*16.));
  c+=silver*.38*exp(-abs(fract(layer*65.)-.5)*33.-abs(layer)*29.);
  vec2 slit=mat2(.89,.456,-.456,.89)*d.xz;
  float cut=abs(slit.x)+.19*pow(abs(slit.y),5.);
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;

export function monolithAtmosphere(biome: string, hub: boolean) {
  const desert = biome === 'brutalist_desert_cathedral';
  if (!desert && biome !== 'two_d_foil_horizon') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: desert ? 0xe5894e : 0x473b7d, background: 0x08091d, density: desert ? .016 : .011,
    sunPosition: [7, 8, -9], sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${metals}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${desert ? equinox : fracture}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;
  function build(w: Workshop) {
    // Local +Z faces the viewer. Pair bays across each hub arm and set
    // the middle pair farther out behind the two threshold shrines.
    const sites: Site[] = [];
    for (const s of sides) {
      if (hub) for (const k of sides) {
        sites.push([s*13, k*24, Math.atan2(-s, -k*.76)], [s*24, k*13, Math.atan2(-s*.76, -k)]);
      } else for (let i=0; i<5; i++) {
        const setback = i===2 && w.stairs ? 18 : i===4 ? 19 : 14;
        sites.push([s*setback, 43-i*14, -s*(PI/2-.53)]);
      }
    }
    const bases = sites.map(([x,z,yaw]) => new M().makeRotationY(yaw).setPosition(x,0,z));
    if (desert) citadel(w,bases);
    else observatories(w,bases);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, desert ? 0x90abc1 : 0x163964, fog.color],
      [sun, 0xc2e5ff, desert ? 0xffc076 : 0xffdeb0],
      [top, 0xcedeef, desert ? 0xffdbac : 0xb4aef3], [floor, 0x314568, desert ? 0xb54d2b : 0x693575],
      [w.stone.color, 0xbacbda, desert ? 0xbd7450 : 0x333354],
      [w.basalt.color, 0x354763, desert ? 0x462733 : 0x131126],
      [w.brass.color, 0xb5dfff, 0xf6ae54], [w.brass.emissive, 0x0d1b32, 0x401704],
      [w.gold.color, 0xbbf6ff, 0xffb258],
      [fog.waterTint, 0xc6deff, desert ? 0xffd5a5 : 0xe0d4ff],
      [fog.waterGlow, 0x06102a, desert ? 0x350f04 : 0x0b0623],
    ] as const;
    const tones = paints.map(([target,a,b]) => [target,new THREE.Color(a),new THREE.Color(b)]);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h,.28,.9);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.4);
      fog.sunColor = sun.getHex();
      fog.hemiSky = top.getHex();
      fog.hemiGround = floor.getHex();
      fog.sunIntensity = 2.3 + k*.8;
      fog.hemiIntensity = 1.21;
    };
  }
  return { sky, fog, haze, build };
}

function field(w: Workshop, geo: THREE.BufferGeometry, mat: THREE.Material, poses: THREE.Matrix4[]) {
  const mesh = new THREE.InstancedMesh(geo,mat,poses.length);
  poses.forEach((m,i) => mesh.setMatrixAt(i,m));
  mesh.frustumCulled = false;
  w.root.add(mesh);
}

function install(w: Workshop, form: THREE.Group, bases: THREE.Matrix4[]) {
  w.batch(form);
  for (const part of form.children) if (part instanceof THREE.Mesh) field(w,part.geometry,part.material,bases);
}

function citadel(w: Workshop, bases: THREE.Matrix4[]) {
  const nave = new THREE.Group(), torrents: THREE.Matrix4[] = [];
  const { stone, basalt, brass, gold } = w;
  // Three nested ribs. The inner edge rises straight to the axle before
  // sweeping inwards. The outer edge continues into a split clerestory.
  for (const s of sides) {
    for (const [material,r,width,height,depth] of [
      [basalt,3.35,2.38,26,3.58], [stone,3.66,1.52,24,4.03], [brass,3.47,.09,21.8,4.15],
    ] as const) {
      const shape = new THREE.Shape();
      shape.moveTo(s*r,-.4);
      shape.lineTo(s*r,9);
      shape.quadraticCurveTo(s*r,14.7,0,18.3);
      shape.lineTo(0,height-2.1);
      shape.lineTo(s*1.45,height);
      shape.lineTo(s*(r+width),10);
      shape.lineTo(s*(r+width),-.4);
      shape.closePath();
      w.put(nave,material,new THREE.ExtrudeGeometry(shape,{
        depth, bevelThickness:.045, bevelSize:.035, bevelSegments:1, curveSegments:12,
      }),0,0,-depth/2);
    }
    const spur = new THREE.Shape();
    spur.moveTo(-6,-.4);
    spur.lineTo(-5.3,10);
    spur.lineTo(-1.6,21.5);
    spur.lineTo(-1,15);
    spur.quadraticCurveTo(-4.6,10,-4.55,-.4);
    w.put(nave,stone,new THREE.ExtrudeGeometry(spur,{depth:.91,bevelEnabled:false}),s*3.13+.455,0,0).rotation.y=-PI/2;
    // Paired pipes step down behind the arch. Their mouths and the
    // toothed dial on the casing give the nave a human scale from below.
    for (let i=0; i<5; i++) {
      const x=s*(2.83+i*.52), h=22.8-i*1.93, z=-2.69;
      w.put(nave,basalt,new THREE.CylinderGeometry(.23,.26,h,10),x,h/2,z);
      w.put(nave,brass,new THREE.CylinderGeometry(.25,.25,.19,10),x,h-.14,z);
      w.put(nave,gold,new THREE.CylinderGeometry(.247,.247,.07,10),x,h-.57,z);
      w.put(nave,brass,new THREE.BoxGeometry(.046,h-.92,.04),x,h/2-.46,z+.24);
    }
    for (let j=0; j<5; j++) {
      const h=7.6-j*.68, x=s*(3.52+j*.48);
      w.bevel(nave,basalt,.34,h,1.3,x,h/2,1.96);
      w.bevel(nave,brass,.085,h-.15,.19,x,h/2,2.64);
    }
    for (let j=0; j<3; j++) {
      w.bevel(nave,basalt,.48,4.6+j,.42,s*(.42+.69*j),17.8-.84*j,2.04).rotation.z=-s*.18;
      w.bevel(nave,gold,.055,4+j,.08,s*(.42+.69*j),17.8-.84*j,2.27).rotation.z=-s*.18;
    }
    w.bevel(nave,brass,1.8,.56,1.49,s*4.43,10.48,2.37);
    w.bevel(nave,gold,1.49,.098,.28,s*4.43,10.22,3.09);
    for (const base of bases) torrents.push(base.clone().multiply(new M().makeTranslation(s*4.43,5.13,3.17)));
  }
  w.bevel(nave,brass,.26,9.3,.35,0,13.9,1);
  for (const [material,r,tube] of [[brass,3.32,.206],[basalt,3.08,.15],[gold,3.03,.044]] as const) {
    w.ring(nave,material,r,tube,0,9.3,1);
  }
  for (let i=0; i<72; i++) {
    const a=i*tau/72;
    w.put(nave,i%6 ? brass : gold,new THREE.BoxGeometry(.044,i%6 ? .17 : .36,.09),
      3.28*sin(a),9.3+3.28*cos(a),1.207).rotation.z=-a;
  }
  install(w,nave,bases);
  turbine(w,bases);
  sand(w,torrents);
}

function turbine(w: Workshop, bases: THREE.Matrix4[]) {
  const rotor = new THREE.Group();
  const brushed = w.shader(`${metals}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,
    'facet=mat3(instanceMatrix)*normal;'+instance,'solid','varying vec3 facet;');
  for (let j=0; j<18; j++) {
    const vane = new THREE.Shape();
    vane.moveTo(.04,.44);
    vane.quadraticCurveTo(-.52,1.8,.12,2.92);
    vane.lineTo(1.,2.71);
    vane.quadraticCurveTo(.14,1.8,.18,.44);
    const blade = w.put(rotor,brushed,new THREE.ExtrudeGeometry(vane,{
      depth:.058, bevelEnabled:false, curveSegments:5,
    }));
    blade.rotation.set(0,.64,j*tau/18,'ZXY');
  }
  w.ring(rotor,w.brass,1.12,.048,0,0,.19);
  w.spin(rotor,w.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=PI/2;
  w.ring(rotor,w.gold,.43,.036,0,0,.54);
  const axles=bases.map(base=>base.clone().multiply(new M().makeTranslation(0,9.3,1)));
  const spin = new M();
  w.repeat(w,rotor,bases.length,(o,i,t)=>{
    o.matrixAutoUpdate=false;
    o.matrix.multiplyMatrices(axles[i],spin.makeRotationZ(i+t*(.082+.034*sin(i))));
  });
}

function sand(w: Workshop, torrents: THREE.Matrix4[]) {
  const curtain = w.shader(`${metals}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,
    'seed=float(gl_InstanceID)*4.3;'+instance,'add','varying float seed;');
  field(w,new THREE.PlaneGeometry(1.69,10.22),curtain,torrents);
  const mist = w.shader(`${metals}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,'add','varying float seed;');
  field(w,new THREE.PlaneGeometry(5.1,3.8),mist,torrents);
  const spray = w.shader(`${metals}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,
    'add','varying float fade;');
  field(w,new THREE.PlaneGeometry(.112,.112),spray,torrents.flatMap(m=>Array(84).fill(m)));
}

function observatories(w: Workshop, bases: THREE.Matrix4[]) {
  const form = new THREE.Group();
  const glass = w.shader(`${metals}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,
    'face=mat3(instanceMatrix)*normal;'+instance,'solid','varying vec3 face;');
  // A split black plinth encloses the sighting instrument. Its solid
  // floor plates gradually separate before the glass sections take over.
  w.bevel(form,w.basalt,6.6,1.1,5.9,0,.26,0,.14);
  w.bevel(form,w.brass,6.28,.13,5.58,0,.85,0);
  w.bevel(form,glass,5,6.2,3,0,3,-.88,.17);
  for (const s of sides) {
    w.bevel(form,glass,1.52,6.4,4.9,1.95*s,3.16,0,.14);
    w.bevel(form,w.brass,.18,6.24,5,1.28*s,3.24,0);
    w.bevel(form,w.gold,.046,5.9,.05,1.28*s,3.25,2.52);
    for(let i=0;i<5;i++) {
      const h=4.8-.56*i;
      w.bevel(form,w.brass,.11,h,.31,s*(1.59+i*.21),h/2+.92,2.46);
    }
  }
  w.bevel(form,w.gold,.083,5.58,.16,0,3.41,1.61);
  w.ring(form,w.brass,1.37,.104,0,3.92,1.79);
  w.ring(form,w.gold,1.11,.031,0,3.92,1.8);
  w.ball(form,glass,.83,0,3.92,1.8);
  for (let j=0; j<5; j++) {
    const floor = w.group(form,0,6.55+.45*j+.053*j*j,0,j*j*.021);
    w.bevel(floor,glass,5.43,.39-j*.05,5.04,0,0,0);
    w.bevel(floor,w.brass,5.47,.046,5.08,0,.19-j*.025,0);
  }
  install(w,form,bases);
  folios(w,bases);
  vectors(w,bases);
}

const nacre = `${metals}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;

function folios(w: Workshop, bases: THREE.Matrix4[]) {
  const sheets = w.shader(`${nacre}
    vec2 q=abs(v-.5)*2.;
    float edge=max(q.x,q.y);
    vec2 plan=abs(fract(q*8.+.5)-.5);
    float ruled=exp(-min(plan.x,plan.y)*31.);
    float aperture=abs(length(q)-.57);
    float ticks=abs(sin(bearingAngle(v-.5)*36.));
    float dial=exp(-aperture*89.)+exp(-abs(aperture-.09)*112.-ticks*4.);
    float border=exp(-abs(edge-.96)*54.)+smoothstep(.974,1.,edge);
    float crosshair=exp(-min(q.x,q.y)*126.);
    vec3 c=film*(.57+.36*ruled)+silver*(border+dial+crosshair)+brass*border;
    float a=.23+.09*ruled+.51*border+.46*dial+.25*crosshair;
    gl_FragColor=vec4(c,a*exp(-dist*dist*.00016));`,`
    seed=float(gl_InstanceID);
    float j=mod(seed,13.), lift=j/12.;
    float a=.48+j*.318+lift*(sin(.24*t+seed*.04)*.22+t*.065);
    float tilt=lift*(1.17+.28*sin(.24*t+seed));
    mat2 hinge=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
    mat2 turn=mat2(cos(a),-sin(a),sin(a),cos(a));
    p=vec3(p.x,0.,p.y)*(1.-lift*.22);
    p.yz=hinge*p.yz;
    p.z+=lift*3.46;
    p.xz=turn*p.xz;
    p.y+=10.+j*.87+j*j*.047+lift*.26*sin(.61*t+seed);
    face=vec3(0.,1.,0.);
    face.yz=hinge*face.yz;
    face.xz=turn*face.xz;
    face=mat3(instanceMatrix)*face;
    ${instance}`,'alpha','varying vec3 face; varying float seed;');
  sheets.forceSinglePass=true;
  field(w,new THREE.PlaneGeometry(5.43,5.04),sheets,bases.flatMap(base=>Array(13).fill(base)));
}

function vectors(w: Workshop, bases: THREE.Matrix4[]) {
  const frame = new THREE.Group();
  for (const s of sides) {
    w.put(frame,w.brass,new THREE.BoxGeometry(.089,4,.09),s*2,0,0);
    w.put(frame,w.brass,new THREE.BoxGeometry(4,.086,.09),0,s*2,0);
    w.put(frame,w.gold,new THREE.BoxGeometry(.032,5.65,.032)).rotation.z=s*PI/4;
    for (const k of sides) w.put(frame,w.gold,new THREE.BoxGeometry(.18,.18,.18),s*2,k*2,0);
  }
  const motion=new M();
  w.repeat(w,frame,bases.length*3,(o,i,t)=>{
    const j=i%3, angle=i*2.4+t*.097;
    o.position.set(3.9*cos(angle),7.3+4.9*j+.5*sin(angle*2),3.9*sin(angle));
    o.rotation.set(.44+j*.32,-angle,.74+j*.62,'YXZ');
    o.scale.setScalar(.54+j*.16);
    motion.compose(o.position,o.quaternion,o.scale);
    o.matrixAutoUpdate=false;
    o.matrix.multiplyMatrices(bases[Math.floor(i/3)],motion);
  });
  const foil = w.shader(`${nacre}
    float line=min(1.-v.y-abs(v.x-.5)*2.,v.y);
    vec3 c=film*1.36+silver*exp(-abs(line)*12.);
    gl_FragColor=vec4(c,fade*exp(-dist*dist*.00021));`,`
    seed=float(gl_InstanceID);
    float age=fract(sin(seed*8.15)*327.1+t*(.031+.009*sin(seed)));
    fade=smoothstep(0.,.12,age)*(1.-smoothstep(.81,1.,age));
    float roll=seed*1.337+age*4.;
    float a=seed*1.743+age*3.2;
    p.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p.xy*(.61+.39*cos(seed*7.9));
    vec3 side=vec3(cos(a),0.,sin(a));
    face=mat3(instanceMatrix)*vec3(-side.z,0.,side.x);
    p=side*(p.x+.17*p.y+4.48+.92*sin(seed))+vec3(0.,p.y+1.+age*23.,0.);
    ${instance}`,'add','varying vec3 face; varying float seed,fade;');
  const tri=new THREE.BufferGeometry();
  tri.setAttribute('position',new THREE.Float32BufferAttribute([-.17,0,0,.17,0,0,0,.85,0],3));
  tri.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1],2));
  field(w,tri,foil,bases.flatMap(base=>Array(65).fill(base)));
}

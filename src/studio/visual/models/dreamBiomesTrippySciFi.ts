import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

export type TrippySciFiBiomeId = 'tesseract_gravity_cathedral' | 'bismuth_eclipse_sanctum';
type Workshop = Parameters<typeof buildExtraBiome>[1];
const { PI, sin, cos } = Math, V = THREE.Vector3, M = THREE.Matrix4, sides = [-1, 1];
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const palette = `
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.045,.65,1.),vec3(1.,.39,.054),heat);
  vec3 pearl=mix(vec3(.56,.94,1.),vec3(1.,.82,.43),heat);
  vec3 base=mix(vec3(.002,.009,.068),vec3(.034,.006,.014),heat);`;

// Logarithmic winding draws the horizon grid into two conjugate poles.
// The second caustic hangs directly above the viewer.
const gravity = `
  vec3 c=base+gilt*.32*exp(-y*6.);
  vec2 grid=d.xz*2.7/(.023+y);
  vec2 footprint=max(fwidth(grid),vec2(.001));
  vec2 ruled=1.-smoothstep(vec2(.0),footprint,abs(fract(grid+.5)-.5));
  ruled*=1.-smoothstep(vec2(.08),vec2(.5),footprint);
  c+=gilt*.28*max(ruled.x,ruled.y);
  for(int j=0;j<2;j++){
    vec3 pole=j==0?normalize(vec3(0.,.533,-1.)):vec3(0.,1.,0.);
    vec2 q=vec2(d.x,dot(d,vec3(0.,-pole.z,pole.y)));
    float r=length(d-pole), a=bearingAngle(q);
    float bend=log(r+.018);
    float phi=a+.67*bend+.17*sin(a*3.+bend*2.+t*.08);
    float ring=abs(r-.065), core=exp(-r*9.);
    float fil=phi*3.8197186+t*.026;
    float x=abs(fract(fil+.5)-.5);
    float line=exp(-x*39.)+.41*exp(-abs(x-.103)*52.);
    float flux=.5+.5*sin(phi*6.+t*.32);
    float belt=exp(-abs(sin(bend*13.-a*3.+t*.27))*6.);
    float arc=exp(-abs(q.y-.091*q.x*q.x+.056*sin(q.x*4.))*165.);
    float fall=(1.-smoothstep(.48,1.37,r))*smoothstep(.024,.068,r);
    c+=gilt*fall*((line+.13*exp(-x*5.))*(.13+.84*flux*flux)+belt*.9*core);
    c+=pearl*fall*(arc*.86+exp(-ring*580.)*3.+exp(-abs(r-.084)*620.));
    c+=gilt*(1.46*core+1.6*exp(-ring*59.))+pearl*7.*exp(-r*47.);
  }
  c+=pearl*stars;
  if(cameraPosition.y<0.)c*=.79+.24*n(vec2(12.*d.x,y*223.-t*.16));`;

const eclipse = `
  vec3 axis=normalize(vec3(0.,.371,-1.));
  float r=length(d-axis), edge=abs(r-.137);
  vec2 q=dome+vec2(0.,.721);
  float a=bearingAngle(q), turn=length(q)*4.3-t*.029;
  vec2 uv=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q*6.;
  uv+=.56*sin(uv.yx*1.6+t*.041)+.29*sin(uv*3.1);
  float cloud=n(uv)+.46*n(uv*2.43)+.22*n(uv*6.)+.11*n(uv*14.);
  float silk=sin(uv.x*3.+cloud*4.)+.36*cos(uv.y*2.);
  float ridge=exp(-abs(silk)*6.);
  vec3 violet=mix(vec3(.047,.044,.39),vec3(.37,.043,.48),heat);
  vec3 opal=mix(violet,vec3(.036,.79,1.),smoothstep(.8,1.48,cloud));
  opal=mix(opal,gilt,smoothstep(.36,1.25,silk));
  vec3 c=base+opal*(.028+.41*cloud*cloud+.22*ridge*cloud)+pearl*stars*1.74;
  vec2 radial=vec2(cos(a),sin(a));
  float flare=n(radial*19.+r*9.-t*.06)+.46*n(radial*87.+r*27.);
  float bead=pow(.5+.5*cos(a+.63),39.);
  c+=gilt*(.26+flare*flare)*exp(-edge*16.)+pearl*bead*3.*exp(-edge*38.);
  c+=pearl*(4.*exp(-edge*491.)+.56*exp(-edge*77.));
  c+=mix(gilt,vec3(.34,.91,1.),.5+.5*sin(3.*a))*2.4*exp(-abs(r-.172)*655.);
  if(cameraPosition.y<0.){
    float caustic=smoothstep(.54,.91,n(vec2(d.x*41.,y*325.-.43*t)));
    c+=opal*caustic*exp(-abs(d.x)*8.-edge*4.);
  }
  c=mix(vec3(.0006,.0008,.003),c,smoothstep(.135,.137,r));`;

export function trippySciFiAtmosphere(biome: string, hub: boolean) {
  const cathedral = biome === 'tesseract_gravity_cathedral';
  if (!cathedral && biome !== 'bismuth_eclipse_sanctum') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: cathedral ? 0x71351a : 0x955682, density: cathedral ? .011 : .012, background: 0x06091b,
    sunPosition: [-6,10,-8], sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${palette}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 xy=dome*135., cell=floor(xy);
    vec2 point=fract(xy)-.15-.7*vec2(hash(cell-7.),hash(cell+4.));
    float stars=exp(-dot(point,point)*119.)*smoothstep(.78,1.,hash(cell));
    ${cathedral ? gravity : eclipse}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.082,y)),1.);`;
  function build(w: Workshop) {
    if (cathedral) vault(w,hub);
    else garden(w,hub);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, cathedral ? 0x154678 : 0x39648f, fog.color],
      [sun, 0xb9e8ff, cathedral ? 0xffc478 : 0xffdeba],
      [top, 0x82bdff, cathedral ? 0xffd5a4 : 0xd8bcff], [floor, 0x182b68, 0x592136],
      [w.stone.color, 0x486684, cathedral ? 0x593e34 : 0x684d6b],
      [w.basalt.color, 0x101a34, 0x1b141f],
      [w.brass.color, 0x92d9ff, 0xe9a550], [w.brass.emissive, 0x062346, 0x4c1a03],
      [w.gold.color, 0x75edff, 0xffbf57],
      [fog.waterTint, 0x88c4ff, cathedral ? 0xd5a374 : 0xd8c6ff],
      [fog.waterGlow, 0x020824, cathedral ? 0x0c0406 : 0x140928],
    ] as const;
    const tones = paints.map(([target,a,b]) => [target,new THREE.Color(a),new THREE.Color(b)] as const);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h,.28,.90);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.8);
      fog.sunColor = sun.getHex();
      fog.hemiSky = top.getHex();
      fog.hemiGround = floor.getHex();
      fog.sunIntensity = 2.64;
      fog.hemiIntensity = 1.18;
    };
  }
  return { sky, fog, haze, build };
}

function install(w: Workshop, form: THREE.Group, bases: THREE.Matrix4[]) {
  w.batch(form);
  for (const part of form.children) if (part instanceof THREE.Mesh) {
    const field = new THREE.InstancedMesh(part.geometry,part.material,bases.length);
    bases.forEach((m,i) => field.setMatrixAt(i,m));
    w.root.add(field);
  }
}

function vault(w: Workshop, hub: boolean) {
  const form=new THREE.Group(), bases: THREE.Matrix4[]=[];
  for(const a of hub?[0,PI/2,PI,-PI/2]:[0]) {
    for(const z of hub?[-16,-31,-46]:[-26,-11,4,19,34,49]) {
      bases.push(new M().makeRotationY(a).multiply(new M().makeTranslation(0,0,z)));
    }
  }
  const curtain=w.shader(`${palette}
    float u=v.x*19., id=floor(u);
    float x=abs(fract(u)-.5);
    float phase=hash(vec2(id,seed));
    float wave=fract(v.y*1.81-t*(.069+.048*phase)+phase);
    float spark=length(vec2(x*.49,(wave-.5)*8.));
    float pulse=exp(-abs(wave-.5)*18.);
    float wire=exp(-x*38.)+.18*exp(-x*6.);
    float stratum=v.y+.063*sin(v.x*6.+t*.21+seed)+.008*sin(v.x*17.+t*.3);
    float fold=abs(fract(stratum*4.)-.5);
    float silk=n(vec2(u*5.,stratum*2.-t*.14));
    float glow=.13*silk+.29*exp(-fold*18.)*silk+wire*(.46+phase+5.*pulse);
    vec3 c=gilt*glow+pearl*(4.*exp(-spark*14.)+.22*pulse);
    gl_FragColor=vec4(c,exp(-dist*.021)*smoothstep(0.,.09,min(v.x,1.-v.x)));`,`
    seed=float(gl_InstanceID)+sign(p.x);
    p.x+=.39*sin(v.x*9.+seed+t*.22)*sin(v.y*3.14159);
    ${instance}`,'add','varying float seed;');
  curtain.forceSinglePass=true;

  const up=new V(0,1,0);
  function bar(a: THREE.Vector3,b: THREE.Vector3,width: number,m: THREE.Material) {
    const mid=a.clone().lerp(b,.5);
    const beam=w.put(form,m,new THREE.BoxGeometry(width,a.distanceTo(b)+width*.31,width),mid.x,mid.y,mid.z);
    beam.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
  }
  for(const s of sides) {
    // A triangular truss sweeps from the sea to the keystone. The rails
    // exchange depths as they climb, twisting the two webs past each other.
    function rail(i:number,j:number) {
      const a=Math.max(0,i-4)*PI/16, phase=j*2*PI/3+i*.24;
      const r=11.2+1.31*cos(phase);
      return new V(s*r*cos(a),Math.min(10,i*2.65-.45)+r*sin(a),1.31*sin(phase));
    }
    for(let i=0;i<12;i++) for(let j=0;j<3;j++) {
      const a=rail(i,j), b=rail(i+1,j), c=rail(i,j+1);
      bar(a,b,j===0?.52:.32,w.basalt);
      bar(a,c,.132,w.brass);
      bar(c,b,.097,w.brass);
      const shift=new V(-s*.23,0,.17);
      bar(a.clone().add(shift),b.clone().add(shift),.046,w.gold);
      w.put(form,w.brass,new THREE.OctahedronGeometry(.41),a.x,a.y,a.z);
    }
    for(const z of [-7.21,7.21]) {
      const x=s*13;
      bar(new V(x,-.3,z),new V(x,22,z),.32,w.basalt);
      bar(new V(x-.17*s,0,z),new V(x-.17*s,22,z),.054,w.gold);
    }
    for(const h of [6.8,14.4,22]) {
      const x=s*13;
      bar(new V(x,h,-7.5),new V(x,h,7.5),.44,w.basalt);
      bar(new V(x-s*.24,h,-7.5),new V(x-s*.24,h,7.5),.061,w.gold);
      bar(new V(x,h,0),new V(x,h+7.6,0),.48,w.brass);
      bar(new V(x,h,0),new V(x,h+7.6,7.5),.21,w.brass);
      bar(new V(x,h,0),new V(x,h+7.6,-7.5),.21,w.brass);
    }
    // Project the 32 vertices of a 5-cube into four nested tilted cages.
    const corners=Array.from({length:32},(_,i)=>{
      const r=2.3-(i>>3)*.59;
      return new V(i&1?r:-r,i&2?r:-r,i&4?r:-r)
        .applyAxisAngle(up,(i>>3)*.33).applyAxisAngle(new V(0,0,1),PI/4).add(new V(s*12,4,0));
    });
    corners.forEach((v,i)=>{
      for(let bit=1;bit<=16;bit*=2) if(!(bit&i))bar(v,corners[i|bit],bit<8?.084:.034,bit<8?w.brass:w.gold);
    });
    w.put(form,curtain,new THREE.PlaneGeometry(15,22,32,8),s*11.85,11,0).rotation.y=PI/2;
  }
  install(w,form,bases);
}

// Optical thickness in nanometres. Snell refraction changes the round trip
// through the oxide as the camera moves. Sample red, green and blue separately.
function oxide(w: Workshop) {
  const film=w.shader(`${palette}
    vec3 N=normalize(facet), V=normalize(cameraPosition-p);
    float mu=clamp(abs(dot(V,N)),0.,1.);
    float fres=pow(1.-mu,4.);
    vec3 R=reflect(-V,N);
    float growth=dot(p,vec3(.39,.73,-.28));
    float layer=356.+76.*sin(growth*.39)+19.*sin(growth*1.36)+10.*sin(p.x+p.z);
    float path=2.*layer*sqrt(2.15*2.15-1.+mu*mu);
    vec3 spectral=.5+.5*cos(6.283185*path/vec3(650.,535.,453.)+3.14159);
    spectral*=spectral;
    spectral=vec3(spectral.r+.14*spectral.g,.67*spectral.g+.09*spectral.b,.87*spectral.b+.31*spectral.g);
    spectral=mix(spectral*vec3(.17,.79,1.)+vec3(.002,.035,.15),spectral,heat);
    float key=clamp(.45+.53*dot(N,normalize(vec3(-.6,.68,.44))),0.,1.);
    float sky=exp(-abs(R.y+.32*sin(R.x*4.+R.z*2.)-.19)*7.);
    float strip=exp(-abs(R.x+.28*R.z-.31)*38.);
    float grain=.92+.08*n(vec2(growth*.87,p.y*112.+p.z*7.));
    float lip=min(min(v.x,v.y),min(1.-v.x,1.-v.y));
    float edge=1.-smoothstep(.0,.004+.78*fwidth(lip),lip);
    vec3 c=vec3(.004,.006,.014)+spectral*(.011+.13*key*key+.72*sky*sky+strip)*grain;
    c+=pearl*(.24*strip+.16*sky*sky+.21*fres)+(.068*pearl+.73*spectral)*edge;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000091)),1.);`,
    'facet=mat3(instanceMatrix)*normal;'+instance,'solid','varying vec3 facet;');
  film.side=THREE.FrontSide;
  return film;
}

function garden(w: Workshop, hub: boolean) {
  const form=new THREE.Group(), film=oxide(w), towers: THREE.Matrix4[]=[];
  const orbits: THREE.Vector3[]=[];
  for(const a of hub?[0,PI/2,PI,-PI/2]:[0]) for(const s of sides) {
    const axis=new M().makeRotationY(a);
    const stations=hub?[-19,-35,-51]:[-34,-16,2,20,38,56];
    stations.forEach((z,i)=>{
      const x=s*((w.stairs && z===20?16.4:13.9)+1.25*sin(i*1.84+s)), scale=.93+.21*cos(i*2.51+s);
      const m=new M().makeRotationY(-s*(.64+.26*sin(i*4.+s)));
      m.scale(new V(scale,scale,scale)).setPosition(x,0,z+s*1.51);
      towers.push(axis.clone().multiply(m));
      const outer=new M().makeRotationY(-s*1.28);
      outer.scale(new V(.79,1.52,.79)).setPosition(x*1.86,0,z-6);
      if(!hub || i>0)towers.push(axis.clone().multiply(outer));
      orbits.push(new V(s*11.44,6.63+2.6*sin(i*4.),z+7).applyMatrix4(axis));
    });
  }
  // Each open chamber recedes a riser at a time into a dark, offset well.
  function hopper(x:number,y:number,z:number,size:number,roll:number,tilt:number) {
    const g=w.group(form,x,y,z);
    g.rotation.set(tilt,0,roll);
    g.scale.setScalar(size);
    for(let i=0;i<7;i++){
      const r=2.84-.38*i, d=2.4-.31*i, h=.33;
      const tier=w.group(g,.034*i,-.028*i,d*.5);
      for(const s of sides){
        w.put(tier,film,new THREE.BoxGeometry(r*2,h,d),0,s*(r-h*.5),0);
        w.put(tier,film,new THREE.BoxGeometry(h,r*2-h*2,d),s*(r-h*.5),0,0);
      }
    }
    w.bevel(g,film,5.68,5.68,.54,0,0,-.27);
    w.put(g,w.gold,new THREE.OctahedronGeometry(.21),.22,-.17,.23);
  }
  for(const s of sides) {
    const x=s*1.31;
    w.bevel(form,film,2.51,13.2,3.8,x,6.18,-.87,.084);
    w.bevel(form,film,1.12,8.2,2.1,s*3.06,3.66,-1.14);
    w.bevel(form,w.gold,.043,11.9,.064,s*2.38,6.31,1.05);
  }
  hopper(-.63,12.58,.22,1.03,.22,-.07);
  hopper(.77,6.65,.84,.83,-.06,.08);
  hopper(-1.38,2.26,1.18,.62,-.25,-.17);
  hopper(2.68,2.41,.7,.41,.42,-.19);
  install(w,form,towers);

  const dial=new THREE.Group();
  w.ring(dial,w.brass,2.61,.093);
  w.ring(dial,w.gold,2.48,.022);
  w.ring(dial,w.brass,2.32,.051).rotation.x=.94;
  for(let i=0;i<36;i++){
    const a=PI*i/18;
    w.put(dial,i%9?w.brass:w.gold,new THREE.BoxGeometry(.046,i%9?.21:.73,.059),
      2.64*sin(a),2.64*cos(a),0).rotation.z=-a;
  }
  w.ball(dial,w.gold,.19,0,2.62,0);
  w.repeat(w,dial,orbits.length,(o,i,t)=>{
    o.position.copy(orbits[i]); o.position.y+=.32*sin(t*.27+i);
    o.rotation.set(.34+.22*cos(t*.13+i),-.61*Math.sign(o.position.x)+.31*sin(i+t*.12),t*.078+i,'YXZ');
  });
  watchers(w,hub);
  const motes=w.shader(`${palette}
    vec2 uv=abs(v-.5);
    float r=uv.x*2.+uv.y;
    vec3 tint=.52+.48*cos(vec3(0.,2.1,4.2)+phase+t*.43);
    vec3 c=mix(gilt,tint,.39+.52*heat)*3.+pearl;
    float gem=1.-smoothstep(.1,.23,r);
    c*=.81+.42*step(.5,v.x)+.33*step(.5,v.y);
    gl_FragColor=vec4(c,(gem+.31*exp(-r*6.))*fade*exp(-.027*dist));`,`
    phase=float(gl_InstanceID)*2.39996;
    float age=fract(phase*.17+t*(.031+.013*sin(phase)));
    fade=sin(age*3.14159)*(.66+.34*cos(t*1.31+phase));
    vec3 drift=vec3(4.3*sin(phase+.61*age),age*14.,4.3*cos(phase*1.6+age));
    p=(instanceMatrix*vec4(drift,1.)).xyz+transpose(mat3(viewMatrix))*p;`,
    'add','varying float phase,fade;');
  motes.forceSinglePass=true;
  const dust=new THREE.Group();
  w.put(dust,motes,new THREE.PlaneGeometry(.42,.65));
  install(w,dust,towers.flatMap(m=>Array<THREE.Matrix4>(94).fill(m)));
}

function watchers(w: Workshop, hub: boolean) {
  const form=new THREE.Group(), sites: THREE.Matrix4[]=[];
  for(const s of sides) for(const [i,z] of (hub?[-28,-14,23]:[-9,8,30]).entries()){
    sites.push(new M().makeRotationY(-s*.81).setPosition(s*(9.04+.27*cos(i)),0,z+s*.81));
  }
  for(let i=0;i<3;i++) {
    w.bevel(form,w.basalt,2.58-i*.41,.37,2.58-i*.41,0,i*.32,0);
    w.bevel(form,w.brass,2.6-i*.41,.045,2.6-i*.41,0,i*.32+.12,0);
  }
  const robe=w.shader(`${palette}
    float h=v.y;
    float mist=smoothstep(.0,.29,h+.035*n(p.xz*4.+t*.07));
    vec3 N=normalize(facet), eye=normalize(cameraPosition-p);
    float rim=pow(1.-clamp(abs(dot(eye,N)),0.,1.),3.);
    float fold=.5+.5*sin(p.y*3.+p.x*12.+p.z*11.);
    float silk=pow(max(0.,dot(N,normalize(vec3(.64,.17,.74)))),5.);
    float stitch=exp(-abs(v.x-.84)*11.)*step(.01,v.x);
    vec3 dye=mix(vec3(.002,.007,.026),vec3(.021,.004,.023),heat);
    vec3 c=dye*(.58+.91*fold+1.7*silk)+gilt*(rim*.34+.39*max(v.x,0.)+.19*stitch);
    c=mix(c,vec3(.0001),smoothstep(.03,.34,-v.x));
    c=mix(haze+.15*pearl,c,mist);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000084)),mist);`,`
    p.x+=.096*pow(max(0.,1.-v.y),3.)*sin(t*.72+p.y*3.+float(gl_InstanceID));
    facet=mat3(instanceMatrix)*normal;
    ${instance}`,'alpha','varying vec3 facet;');
  robe.depthWrite=true;
  robe.forceSinglePass=true;
  // Entirely hollow pleated cloth. The hood returns into a sealed black lining.
  function drape(rows:number[][],hood=false) {
    const cloth=new THREE.LatheGeometry(rows.map(([r,h])=>new THREE.Vector2(r,h)),36);
    const {position,uv}=cloth.attributes;
    for(let i=0;i<position.count;i++){
      const j=i%rows.length, [r,y]=rows[j], a=2*PI*uv.getX(i);
      if(hood){
        const h=4.49-r*cos(a)*1.53;
        position.setXYZ(i,r*sin(a),h,y-.19*r*cos(a));
        uv.setXY(i,j>5?-1:j===4?.93:0,h/5);
      } else {
        const radius=r*(1+.092*sin(a*11+y)+.052*cos(a*7-y));
        const hem=y-(1-uv.getY(i))*(.11*cos(a*3.)+(rows[0][1]>2?.31*cos(2*a):0));
        position.setXYZ(i,radius*sin(a),hem,.81*radius*cos(a));
        uv.setXY(i,!j && y>2?.91:0,hem/5);
      }
    }
    cloth.computeVertexNormals();
    w.put(form,robe,cloth,0,.81,0);
  }
  drape([[.72,0],[.62,1.15],[.48,2.83],[.57,3.71],[.52,3.95],[.24,4.21],[.14,4.49]]);
  drape([[.68,3.04],[.68,3.09],[.61,3.65],[.54,3.96],[.25,4.24],[.14,4.48]]);
  drape([[0,-.38],[.28,-.26],[.38,.04],[.36,.32],[.31,.45],[.284,.42],[.25,.35],[0,.33]],true);
  install(w,form,sites);
}

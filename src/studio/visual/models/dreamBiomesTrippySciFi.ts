import * as THREE from 'three';
import type { DreamEnvironmentFogConfig, DreamWorkshop as Workshop } from './dreamWalkModels';

export type TrippySciFiBiomeId = 'bismuth_eclipse_sanctum';
const { PI, sin, cos } = Math, V = THREE.Vector3, M = THREE.Matrix4, sides = [-1, 1];
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const palette = `
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.045,.65,1.),vec3(1.,.39,.054),heat);
  vec3 pearl=mix(vec3(.56,.94,1.),vec3(1.,.82,.43),heat);
  vec3 base=mix(vec3(.002,.009,.068),vec3(.034,.006,.014),heat);`;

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
  if (biome !== 'bismuth_eclipse_sanctum') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: 0x955682, density: .012, background: 0x06091b,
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
    ${eclipse}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.082,y)),1.);`;
  function build(w: Workshop) {
    garden(w,hub);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, 0x39648f, fog.color],
      [sun, 0xb9e8ff, 0xffdeba],
      [top, 0x82bdff, 0xd8bcff], [floor, 0x182b68, 0x592136],
      [w.stone.color, 0x486684, 0x684d6b],
      [w.basalt.color, 0x101a34, 0x1b141f],
      [w.brass.color, 0x92d9ff, 0xe9a550], [w.brass.emissive, 0x062346, 0x4c1a03],
      [w.gold.color, 0x75edff, 0xffbf57],
      [fog.waterTint, 0x88c4ff, 0xd8c6ff],
      [fog.waterGlow, 0x020824, 0x140928],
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

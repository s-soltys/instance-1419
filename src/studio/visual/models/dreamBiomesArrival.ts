import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

export type ArrivalBiomeId = 'acoustic_monolith_fog' | 'gargantua_tidal_pier';
type Workshop = Parameters<typeof buildExtraBiome>[1];
const { PI, cos, sin } = Math, sides = [-1, 1];
const M = THREE.Matrix4;
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const spectrum = `
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.64,.86,1.),vec3(1.,.84,.57),heat);
  vec3 fire=mix(vec3(.11,.38,1.),vec3(1.,.34,.056),heat);`;

// Two drifting decks, with a warmer, low bank of fog caught between ridges.
const valley = `
  vec3 sun=normalize(vec3(-.122,.202,-1.));
  float radius=length(d-sun), shaft=exp(-radius*4.);
  vec3 blue=mix(vec3(.054,.125,.246),vec3(.078,.106,.195),heat);
  vec3 light=mix(vec3(.6,.81,1.),vec3(1.37,.78,.34),heat);
  vec2 wind=d.xz/(y+.14)*vec2(1.5,2.1)+vec2(.019*t,0.);
  float curl=n(wind*.72+11.);
  wind+=curl+.32*n(wind*2.7);
  float veil=.5*n(wind)+.27*n(wind*2.6)+.16*n(wind*6.)+.07*n(wind*16.);
  vec2 low=vec2(5.*d.x+2.7*d.z+t*.016,28.*y);
  float bank=n(low+n(low*.43))*.7+.3*n(low*3.);
  vec3 c=mix(blue,haze*1.6,exp(-y*3.7));
  c+=light*(.28+shaft)*exp(-abs(y-.17)*6.);
  float clouds=smoothstep(.27,.75,veil+.26*(bank-.5)-.27*shaft);
  c=mix(c,blue*.48+haze*(.31+.25*bank)+light*shaft,clouds);
  c+=light*(shaft*(1.17+.28*bank)+2.6*exp(-radius*26.));
  c+=pearl*7.*(1.-smoothstep(.021,.024,radius));
  vec2 ridge=d.xz/max(.01,length(d.xz));
  for(int j=0;j<3;j++){
    float f=float(j);
    vec2 k=ridge*(6.+2.*f)+f*31.;
    float teeth=abs(n(k)*2.-1.)+.48*n(k*4.)+.18*n(k*12.)+.066*n(k*38.);
    float summit=(.075+teeth*.112)*(.75+.46*abs(d.x))*(1.-f*.264);
    float face=smoothstep(.0,.08,summit-y);
    vec3 rock=mix(blue*(1.1-.27*f),haze,.36+.56*face);
    rock+=light*shaft*(1.1-f*.41)+.14*pearl*bank;
    c=mix(c,rock,(1.-smoothstep(summit-.002,summit+.002,y))*(.61+f*.174));
  }
  c+=light*(.17+.39*bank+shaft)*exp(-y*16.);`;

// The two secondary images of the disk converge on the projected equator.
// Resolve the direct (foreground) light separately so it crosses the shadow.
const horizon = `
  vec3 axis=normalize(vec3(0.,.31,-1.));
  vec2 q=vec2(d.x,dot(d,cross(vec3(1,0,0),axis)));
  q=mat2(.998,-.062,.062,.998)*q;
  float front=dot(d,axis), r=length(d-axis), edge=r-.207;
  float az=bearingAngle(q), bend=exp(-abs(edge)*7.);
  vec2 stars=d.xz/(1.+y)*183.;
  if(r<.85){
    float arc=(az+3.141593)*47.74648;
    stars=vec2(arc,199.*(r-.044/max(.2,r)));
  }
  vec2 cell=floor(stars);
  vec2 delta=fract(stars)-.17-.66*vec2(hash(cell+4.),hash(cell-2.));
  delta.x/=1.+5.*bend;
  vec3 dusk=mix(vec3(.075,.026,.26),vec3(.148,.032,.011),heat);
  vec3 c=vec3(.002,.003,.012)+dusk*(.13+.53*exp(-y*5.));
  c+=pearl*smoothstep(.89,1.,hash(cell))*exp(-dot(delta,delta)*54.)*(.92+2.*bend);
  float beam=1.08-.86*clamp(q.x*3.9,-1.,1.);
  float upper=smoothstep(-.05,.05,q.y);
  // Flaring wings ease the lensed arch back into the plane of the disk.
  float belt=abs(q.y);
  float wings=smoothstep(.12,.34,abs(q.x));
  float lens=r-.32*belt*belt-.216-.093*wings*exp(-belt*6.);
  float s=lens*(1.+.45*abs(q.x));
  float phase=s*218.+.64*sin(az*6.+t*.26+s*35.);
  float grain=n(vec2(phase*.93,cos(az+t*.08)*5.));
  float rings=.12+.62*grain+.21*sin(phase)+.13*sin(phase*2.8);
  float arc=smoothstep(-.009,.003,s)*exp(-abs(s)*mix(49.,28.,upper));
  float line=exp(-abs(edge)*650.);
  c+=dusk*bend+fire*(.26*bend+.69*exp(-abs(edge)*91.))*beam;
  c+=beam*arc*(fire*(.42+rings*2.55)+pearl*rings*rings*2.7)*(.46+.76*upper);
  c*=smoothstep(-.004,.003,edge);
  c+=pearl*line*beam*5.;
  float x=q.x, span=sqrt(x*x+.008), width=.013+.026*span;
  float u=(q.y+.006+.031*exp(-span*6.))/width;
  float band=n(vec2(u*5.2,x*7.-t*.16))+.24*sin(u*29.+x*3.);
  float disk=exp(-abs(u)*1.74)*(.62+.64*band);
  float core=exp(-abs(u+.21)*12.)+.6*exp(-abs(u-.48)*17.);
  float taper=smoothstep(.24,.75,front)*exp(-abs(x)*1.51);
  c+=taper*beam*(fire*(disk*3.8+.28*exp(-abs(u)*.36))+pearl*(core*2.4+disk*disk*1.6));
  c+=haze*exp(-y*15.)*(.56+.51*n(vec2(d.x*11.+d.z*5.,y*84.)))*smoothstep(0.,.04,edge);`;

export function arrivalAtmosphere(biome: string, hub: boolean) {
  const alpine = biome === 'acoustic_monolith_fog';
  if (!alpine && biome !== 'gargantua_tidal_pier') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: alpine ? 0xb9b6b0 : 0x915743, density: alpine ? .019 : .011, background: 0x0b1021,
    sunPosition: [-4, 8, -12], sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${spectrum}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    ${alpine ? valley : horizon}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.052,y)),1.);`;
  function build(w: Workshop) {
    if (alpine) resonance(w,hub);
    else tides(w,hub);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, alpine ? 0x93afc6 : 0x394775, fog.color],
      [sun, 0xc3ebff, alpine ? 0xffdfa4 : 0xffab5d],
      [top, 0xb5c9ef, alpine ? 0xdccfbd : 0xffc591], [floor, 0x283860, alpine ? 0x696977 : 0x452a39],
      [w.stone.color, 0x94aac0, alpine ? 0x938776 : 0x75503d],
      [w.basalt.color, 0x1d2c49, alpine ? 0x36333a : 0x221b26],
      [w.brass.color, 0xb4dcff, 0xe9a957], [w.brass.emissive, 0x0c1e39, 0x542504],
      [w.gold.color, 0xa2e4ff, 0xffbe61],
      [fog.waterTint, alpine ? 0xb4d8ec : 0xc4dcff, alpine ? 0xb8c7d2 : 0xffdeb4],
      [fog.waterGlow, alpine ? 0x192f41 : 0x0a1234, alpine ? 0x253342 : 0x301924],
    ] as const;
    const tones = paints.map(([target,a,b]) => [target,new THREE.Color(a),new THREE.Color(b)]);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h,.28,.9);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex();
      fog.hemiSky = top.getHex();
      fog.hemiGround = floor.getHex();
      fog.sunIntensity = 2.45+k*.58;
      fog.hemiIntensity = 1.27;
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

function site(x: number, z: number, yaw: number) {
  return new M().makeRotationY(yaw).setPosition(x,0,z);
}

function resonance(w: Workshop, hub: boolean) {
  const cliffs: THREE.Matrix4[] = [], marks: THREE.Matrix4[] = [];
  for (const s of sides) {
    if (hub) for (let i=0;i<4;i++) {
      const arm=new M().makeRotationY(i*PI/2);
      cliffs.push(arm.clone().multiply(site(s*9.24,-36,-s*.44)));
      if(s>0) cliffs.push(arm.clone().multiply(site(20,-20,-PI/4)));
      marks.push(arm.multiply(site(s*13.6,-24,-s*.5)));
    } else {
      for (const [x,z] of [[13,44],[15.8,27],[10.5,-1],[20,-24]]) cliffs.push(site(s*x,z,-s*.76));
      marks.push(site(s*14,15,-s*.66),site(s*13,39,-s*1.37));
    }
  }
  // Flatten a rounded cross-section, then bow its spine and curl its face.
  const slab=new THREE.SphereGeometry(1,64,56), pos=slab.attributes.position;
  const round=(x:number)=>Math.sign(x)*Math.pow(Math.abs(x),.49);
  for(let i=0;i<pos.count;i++){
    const u=pos.getX(i), y=pos.getY(i), depth=pos.getZ(i);
    const x=round(u)*(2.68+.46*y), h=round(y);
    pos.setXYZ(i,x+.67*(1.-h*h),12.8*(1.+h)+1.2,round(depth)*1.24+.17*x*x+.62*h);
  }
  slab.computeVertexNormals();
  const stone=w.shader(`${spectrum}
    vec3 N=normalize(face), V=normalize(cameraPosition-p);
    float edge=max(0.,1.-abs(dot(N,V)));
    float layer=n(vec2(v.x*119.,v.y*4.))+.4*n(vec2(v.x*487.,v.y*12.));
    float rim=exp(-abs(reflect(-V,N).x+.34)*16.);
    vec3 c=vec3(.006,.009,.014)*(.48+layer)+pearl*(.027*rim+.48*pow(edge,4.));
    float foggy=dist*dist*.000083+.69*exp(-p.y*.53);
    gl_FragColor=vec4(mix(haze,c,exp(-foggy)),1.);`,`
    float height=.89+.22*sin(float(gl_InstanceID)*4.);
    p.y=1.2+(p.y-1.2)*height;
    face=mat3(instanceMatrix)*(normal/vec3(1.,height,1.));
    ${instance}`,'solid','varying vec3 face;');
  field(w,slab,stone,cliffs);
  // Shallow fog fingers gather beneath each levitating foot.
  const mist=w.shader(`
    vec2 q=2.*v-1.;
    vec2 drift=q*vec2(2.4,4.)+vec2(t*.042+seed,0.);
    float curl=n(drift*.7)+.42*n(drift*2.7+t*.03);
    float bank=n(drift+curl)+.32*n(drift*3.1+curl);
    float edge=max(0.,1.-dot(q,q));
    float opacity=edge*edge*smoothstep(.22,1.,bank)*.63;
    gl_FragColor=vec4(haze*1.39,opacity);`,`
    seed=float(gl_InstanceID)*5.7;
    p.y+=1.;
    p.z+=1.85;
    ${instance}`,'alpha','varying float seed;');
  mist.forceSinglePass=true;
  field(w,new THREE.PlaneGeometry(6.7,4),mist,cliffs);
  ink(w,marks);
  const chime=new THREE.Group();
  for(const s of sides){
    w.ring(chime,w.brass,1.3,.043,0,2.04,s*.078);
    w.ring(chime,w.gold,1.23,.014,0,2.04,s*.078);
    for(let i=1;i<4;i++){
      const x=s*(1.22+.29*i), h=3.1-i*.62;
      w.spin(chime,w.brass,x,2.38-h*.5,0,[[.079,0],[.062,.16],[.057,h],[.03,h+.18],[0,h+.2]],12);
      w.ring(chime,w.gold,.067,.013,x,2.51-h*.5,0).rotation.x=PI/2;
    }
  }
  w.spin(chime,w.brass,0,1.48,0,[[0,0],[.132,.29],[.024,.57],[.019,2.75],[0,2.76]],16);
  w.ball(chime,w.gold,.09,0,1.76,.11);
  install(w,chime,marks);
}

function ink(w: Workshop, marks: THREE.Matrix4[]) {
  // Integer harmonics close across the polar seam. Strand offsets depend on
  // distance from the stroke, so its fine edges can unravel independently.
  const wash=w.shader(`${spectrum}
    vec2 q=2.*v-1.;
    float r=length(q), a=bearingAngle(q)+seed+t*.017;
    float nib=.44*sin(3.*a+seed)+.26*sin(7.*a-t*.13)+.18*cos(11.*a)+.12*sin(23.*a);
    float pressure=smoothstep(-.43,.75,nib+.29*sin(5.*a));
    float path=.599+.033*nib+.024*sin(2.*a)+.009*cos(16.*a);
    float offset=r-path;
    float pool=n(q*12.+seed+t*.066);
    vec2 trail=q*(11.+offset*13.)+vec2(pool,seed-t*.19);
    float smoke=n(trail+2.6*n(trail*.84))+.39*n(trail*4.);
    float drift=(smoke-.64)*(.032+.28*abs(offset));
    float width=.009+.071*pressure*pressure+.023*pool;
    float stroke=abs(offset+drift);
    float body=1.-smoothstep(width*.66,width+.012,stroke);
    float bristle=abs(offset-.066*nib+drift*2.+.042*sin(4.*a));
    float wick=exp(-bristle*121.)+.62*exp(-abs(bristle-width*2.)*147.);
    float cloud=exp(-stroke*11.)*smoothstep(.17,1.1,smoke);
    float filaments=exp(-abs(smoke-.74)*27.)*exp(-stroke*8.);
    float wet=clamp(body+wick*.89+cloud+.7*filaments,0.,1.);
    float edge=exp(-abs(offset+width+.018)*63.)*(.54+.46*sin(5.*a));
    float glint=edge*(1.-body)+.25*exp(-abs(offset+.09)*12.);
    vec3 c=mix(pearl*(1.92+glint*3.),vec3(.003,.005,.009),sqrt(wet));
    float alpha=max(wet,min(1.,glint*1.47))*(1.-smoothstep(.86,1.,r));
    gl_FragColor=vec4(c,alpha*exp(-dist*dist*.000089));`,`
    seed=float(gl_InstanceID)*1.71;
    p.y+=8.7+.23*sin(t*.23+seed);
    ${instance}`,'alpha','varying float seed;');
  wash.forceSinglePass=true;
  field(w,new THREE.PlaneGeometry(12,12),wash,marks);
  const drops=w.shader(`
    float spot=1.-smoothstep(.23,.49,length(v-.5));
    gl_FragColor=vec4(.004,.006,.012,spot*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID), seed=floor(id/172.)*1.71;
    float age=fract(id*.387+t*(.034+.016*sin(id)));
    fade=sin(age*3.14159);
    float a=id*2.4+.12*age;
    float r=3.59+age*(1.32*sin(id*3.12)+.41);
    vec3 loc=vec3(cos(a)*r,8.7+.23*sin(t*.23+seed)+sin(a)*r+age*age*.77,.48*sin(id));
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.62+.49*sin(id*4.));`,
    'alpha','varying float fade;');
  drops.forceSinglePass=true;
  field(w,new THREE.PlaneGeometry(.136,.136),drops,marks.flatMap(m=>Array(172).fill(m)));
}

function tides(w: Workshop, hub: boolean) {
  const fronts: THREE.Matrix4[] = [], posts: THREE.Matrix4[] = [];
  for (const s of sides) {
    if(hub) for(const k of sides) {
      fronts.push(site(21*s,21*k,Math.atan2(-s,-k)));
      posts.push(site(10*s,19*k,Math.atan2(-s,-k)),site(19*s,10*k,Math.atan2(-s,-k)));
    } else {
      for(const z of [-10,19,48]) fronts.push(site((w.stairs?17:15)*s,z,-s*PI/2));
      for(const z of [-6,11,28,45]) posts.push(site(s*(z===11?11:9),z,-s*.81));
    }
  }
  waves(w,fronts);
  const mast=new THREE.Group();
  const arm=w.group(mast);
  arm.rotation.z=-.194;
  w.bevel(arm,w.basalt,.71,8.9,.61,0,4.27,0,.11);
  w.bevel(arm,w.brass,.116,8.79,.65,-.22,4.26,0);
  w.bevel(arm,w.gold,.034,8.26,.04,-.22,4.41,.331);
  for(const s of sides){
    w.bevel(arm,w.brass,.074,2.4,.09,s*.24,9.12,0);
    w.bevel(arm,w.gold,.046,.64,.058,s*.24,10.48,0);
  }
  for(let i=0;i<11;i++){
    w.put(arm,i%5?w.brass:w.gold,new THREE.BoxGeometry(i%5?.21:.35,.038,.03),.088,6.51+i*.14,.308);
  }
  w.ring(arm,w.brass,.62,.067,0,9.53,0).rotation.y=.39;
  w.ring(arm,w.gold,.47,.02,0,9.53,0).rotation.y=.39;
  w.ball(arm,w.gold,.102,0,9.53,0);
  w.spin(mast,w.basalt,0,0,0,[[1.34,-.21],[1.34,.44],[.74,1.05],[0,1.05]]);
  w.ring(mast,w.gold,1.3,.048,0,.458,0).rotation.x=PI/2;
  install(w,mast,posts);
  const orbits=new THREE.Group();
  for(const [r,tilt] of [[22,.17],[22.46,.17],[25,-.25]]){
    const orbit=w.group(orbits);
    orbit.rotation.set(PI/2+.24,.06,tilt,'ZYX');
    w.put(orbit,w.gold,new THREE.TorusGeometry(r,.037,5,160));
    w.put(orbit,w.brass,new THREE.TorusGeometry(r+.15,.085,6,160));
    for(let i=0;i<60;i++){
      const a=i*PI/30;
      w.put(orbit,w.gold,new THREE.BoxGeometry(.061,i%5?.44:.97,.06),r*sin(a),r*cos(a),0).rotation.z=-a;
    }
  }
  install(w,orbits,[new M().makeTranslation(0,20,hub?0:19)]);
}

// Front-local +Z points into the basin. The lip rolls forward past vertical.
// Both the sheet and its suspended spray sample the same travelling profile.
const swell=`
  vec3 swellAt(vec2 st,float seed,float clock){
    float u=st.x,h=st.y;
    float phase=u*8.+seed+clock*.18;
    float weight=sin(3.141593*u);
    float ridge=sin(phase*1.6)+.32*sin(phase*3.6);
    float flute=sin(97.*u+h*3.+ridge*2.);
    float curl=h*2.43;
    float z=3.45-4.3*sin(curl)+.76*ridge+.19*flute;
    float lift=weight*(12.8+2.6*ridge+.41*sin(phase*9.)+.36*flute);
    float y=(1.-cos(curl))*.57*lift-.21;
    z+=h*h*h*(2.45+.32*sin(phase*4.));
    return vec3(29.*(u-.5),y,z);
  }`;

function waves(w: Workshop, fronts: THREE.Matrix4[]) {
  const glass=w.shader(`${spectrum}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    float f=pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec2 uv=vec2(v.x*33.,v.y*7.-t*.137);
    float drift=n(uv*.78)+.43*n(uv*2.);
    vec3 R=refract(-V,N,.753);
    float band=abs(R.y+.41*R.x+.07*sin(uv.x)+.11*drift);
    float light=exp(-band*17.)+.43*exp(-abs(band-.08)*42.);
    float caustics=caustic(uv+drift)+.51*caustic(uv*2.3+drift);
    float foam=smoothstep(.908,1.04,v.y+.12*(drift-.54));
    float froth=n(uv*vec2(8.,19.));
    vec3 sea=mix(vec3(.018,.075,.29),vec3(.022,.18,.24),heat);
    vec3 c=sea*(.36+1.6*drift)+pearl*(.49*f+.16*caustics+.43*light);
    c+=fire*(.59*f+.34*light)+pearl*foam*(.39+1.8*froth);
    float a=.59+.23*f+.11*light+.31*foam;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),min(1.,a)*smoothstep(0.,.52,p.y));`,`
    p=swellAt(v,float(gl_InstanceID)*2.12,t);
    ${instance}`,'alpha',swell);
  glass.forceSinglePass=true;
  field(w,new THREE.PlaneGeometry(29,15,192,42),glass,fronts);
  const sparks=w.shader(`${spectrum}
    vec2 q=v-.5;
    float spark=exp(-dot(q,q)*22.);
    gl_FragColor=vec4((pearl+fire)*3.1,spark*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.419+t*(.051+.024*sin(id*3.)));
    float u=.035+.93*fract(id*.618);
    fade=sin(age*3.14159)*(.65+.35*sin(id+t*2.));
    vec3 loc=swellAt(vec2(u,age),floor(id/384.)*2.12,t);
    loc.y+=age*age*(1.7+.83*sin(id*4.));
    loc.z+=.48+.38*cos(id+t*.17);
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p;`,
    'add',swell+'varying float fade;');
  field(w,new THREE.PlaneGeometry(.168,.226),sparks,fronts.flatMap(m=>Array(384).fill(m)));
}

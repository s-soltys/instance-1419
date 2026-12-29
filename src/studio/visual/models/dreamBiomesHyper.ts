import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

export type HyperBiomeId = 'chrono_jade_obelisks' | 'prismatic_shimmer_glade';
type Workshop = Parameters<typeof buildExtraBiome>[1];
const { PI, cos, sin } = Math, sides = [-1, 1], V = THREE.Vector3, M = THREE.Matrix4;
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const palette = `
  float heat=smoothstep(.28,.90,H);
  vec3 metal=mix(vec3(.64,.86,1.),vec3(1.,.51,.094),heat);
  vec3 jade=mix(vec3(.054,.58,.88),vec3(.008,.66,.31),heat);
  vec3 pearl=mix(vec3(.74,.83,1.),vec3(1.,.84,.61),heat);`;

// Two rivers travel along opposite sides of the same fold. The aperture and
// its shadow are projected in the dial plane, independently of camera roll.
const sundial = `
  vec3 c=vec3(.001,.006,.014)+jade*(.016+.24*exp(-y*6.));
  vec2 stars=dome*142., cell=floor(stars);
  vec2 delta=fract(stars)-.16-.68*vec2(hash(cell+7.),hash(cell-2.));
  float dust=exp(-dot(delta,delta)*77.)*smoothstep(.77,1.,hash(cell));
  vec3 axis=normalize(vec3(0.,.327,-1.));
  vec2 q=vec2(d.x,dot(d,cross(vec3(1,0,0),axis)))/max(.01,dot(axis,d));
  float r=length(q);
  c+=pearl*dust*(1.12+3.*exp(-abs(r-.225)*23.));
  float x=d.x+.23*(d.z+1.);
  for(int j=0;j<2;j++){
    float s=2.*float(j)-1.;
    float wave=.32+.14*sin(x*5.+s*.27)+.14*x+s*(.06+.23*sin(x*3.1));
    float flow=x*8.+s*t*.18;
    float fold=y-wave+abs(x)*.13*(n(vec2(flow*.68,s))-.5);
    float warp=n(vec2(flow,fold*12.))+.38*n(vec2(flow*3.,fold*42.));
    float h=fold+.038*(warp-.68);
    float comb=n(vec2(flow*17.+h*31.,h*3.));
    float curtain=exp(-abs(h)*(h<0.?58.:10.))*(.21+comb*comb);
    float strand=exp(-abs(h)*71.)*(.44+.56*sin(470.*h+warp*5.));
    vec3 dye=j==0?metal:jade*1.63;
    c+=dye*(.13*exp(-abs(h)*6.)+curtain*.68+1.31*strand)*(.27+warp);
  }
  c+=jade*exp(-abs(y-.087)*18.)*(.29+.48*n(dome*24.));
  if(r<.91){
    float a=bearingAngle(q), edge=abs(r-.177);
    float minute=abs(fract(a*15.278875+t*.014+.5)-.5);
    float hour=abs(fract(a*1.909859+t*.00175+.5)-.5);
    float ticks=(1.-smoothstep(.042,.135,minute))*smoothstep(.151,.167,r);
    ticks+=1.-smoothstep(.009,.027,hour);
    ticks*=smoothstep(.126,.131,r)*(1.-smoothstep(.171,.173,r));
    float shine=.52+.39*sin(3.*a-.4)+.13*cos(8.*a);
    c*=.14+.86*smoothstep(.168,.181,r);
    c+=metal*(.35*exp(-edge*16.)+.76*exp(-edge*87.))*(.55+shine);
    vec3 alloy=metal*(.11+shine*1.51)+pearl*pow(max(0.,shine),8.);
    c=mix(c,alloy,1.-smoothstep(.004,.006,edge));
    float hair=min(abs(r-.188),min(abs(r-.144),abs(r-.206)));
    c+=metal*(ticks*2.+exp(-hair*726.)+2.6*exp(-abs(r-.181)*930.));
    vec2 g=mat2(.982,.189,-.189,.982)*q;
    float needle=abs(g.x)-.034*max(0.,g.y+.237);
    if(g.y<.175 && g.y>-.237){
      c=mix(g.x<0.?alloy:vec3(.015,.021,.022),c,smoothstep(-.001,.001,needle));
      c+=pearl*exp(-abs(needle)*796.);
    }
    c+=pearl*(exp(-abs(r-.029)*708.)*2.+4.*exp(-r*85.));
    c+=metal*exp(-length(g+vec2(0.,.237))*65.)*3.;
  }`;

// The sky fragment is inserted inside main(), so expand the film lookup inline.
const film = (path: string) => `mix(vec3(.49,.53,.85)+.31*(.52+.48*cos((${path})+vec3(0.,2.13,4.24))),
  .068+pow(.52+.48*cos((${path})+vec3(0.,2.13,4.24)),vec3(2.)),heat)`;

// Interference follows the gradient of a slowly draining film. Keep the
// reflected and direct images on the same hemisphere, including at the pole.
const mirage = `
  vec2 q=dome+vec2(.09,.64);
  float r=length(q), a=bearingAngle(q);
  float spiral=3.*a+11.*r-.13*t;
  vec2 uv=4.*q+.42*vec2(cos(spiral),sin(spiral))*smoothstep(0.,.29,r);
  uv+=.51*sin(uv.yx*2.1+t*.036)+.21*cos(uv*5.-t*.047);
  float curl=n(uv*1.7)+.33*n(uv*4.3);
  float path=15.*r+2.1*sin(uv.x*2.+curl)+3.*curl+.08*t;
  vec3 opal=${film('path')};
  float wave=sin(uv.y*3.1+curl)+cos(uv.x*2.-curl);
  float lace=exp(-abs(wave)*13.)+.38*exp(-abs(wave-.16)*19.);
  vec3 deep=mix(vec3(.081,.077,.21),vec3(.043,.008,.102),heat);
  vec3 c=deep+opal*(.09+.35*curl*curl)+${film('path+1.3')}*lace*.59;
  c+=pearl*(.61+curl*.42)*exp(-y*9.);
  for(int j=0;j<3;j++){
    float i=float(j);
    vec3 axis=normalize(vec3(.075+.41*sin(4.*i),.35-.068*i+.012*sin(t*.17+i),-1.));
    vec3 off=d-axis;
    float radius=.181/(1.+i*.93), f=length(off)/radius;
    float angle=bearingAngle(off.xy);
    float glint=pow(.5+.5*cos(angle*3.+i),6.);
    float edge=abs(f-1.);
    float lip=abs(f-.94-.045*sin(angle-.33));
    vec3 shell=${film('11.*f+2.*sin(angle+i)+t*.11')};
    c=mix(c,deep+shell*.13,.56*(1.-smoothstep(.75,1.,f)));
    c+=shell*(exp(-edge*9.)*(.45+glint)+.66*exp(-lip*118.));
    c+=pearl*(1.+3.*glint)*exp(-edge*134.);
  }`;

export function hyperAtmosphere(biome: string, hub: boolean) {
  const chrono = biome === 'chrono_jade_obelisks';
  if (!chrono && biome !== 'prismatic_shimmer_glade') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: chrono ? 0x417c68 : 0xe7bdd2, density: chrono ? .013 : .016, background: 0x0b1021,
    sunPosition: [-6,9,-9], sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${palette}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${chrono ? sundial : mirage}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.084,y)),1.);`;
  function build(w: Workshop) {
    const bases = flanks(hub,w.stairs);
    if (chrono) obelisks(w,bases);
    else grove(w,bases);
    motes(w,bases,chrono);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, chrono ? 0x73acbe : 0xc3caec, fog.color],
      [sun, 0xd5edff, chrono ? 0xffe6aa : 0xffd0af],
      [top, 0xafcafa, chrono ? 0xaaf2ce : 0xedd1ff], [floor, 0x303969, chrono ? 0x114839 : 0x66539c],
      [w.stone.color, 0x94a6bb, chrono ? 0x507769 : 0xa78aab],
      [w.basalt.color, 0x283953, chrono ? 0x0e302b : 0x453359],
      [w.brass.color, 0xc7ebff, 0xe9a957], [w.brass.emissive, 0x0c1e39, 0x542504],
      [w.gold.color, 0xa2e4ff, chrono ? 0xffc15d : 0xffac89],
      [fog.waterTint, 0xc3dcff, chrono ? 0xa9e7ce : 0xf0dcff],
      [fog.waterGlow, 0x101f40, chrono ? 0x02221d : 0x311a49],
    ] as const;
    const tones = paints.map(([target,a,b]) => [target,new THREE.Color(a),new THREE.Color(b)]);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h,.28,.9);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex();
      fog.hemiSky = top.getHex();
      fog.hemiGround = floor.getHex();
      fog.sunIntensity = 2.67;
      fog.hemiIntensity = 1.32;
    };
  }
  return { sky, fog, haze, build };
}

function flanks(hub: boolean, stairs: boolean) {
  const sites: THREE.Matrix4[] = [];
  function place(x:number,z:number,yaw:number,scale:number) {
    sites.push(new M().makeRotationY(yaw).scale(new V(scale,scale,scale)).setPosition(x,0,z));
  }
  for(const s of sides) {
    if(hub) for(let j=0;j<4;j++) {
      const a=j*PI/2;
      for(const [x,z,k] of [[12.4,-23,.96],[15.8,-44,1.42],[25,-29,1.16]]) {
        place(s*x*cos(a)+z*sin(a),z*cos(a)-s*x*sin(a),a-s*.47,k);
      }
    } else {
      for(const [x,z,k] of [[16,-23,1.46],[11.9,-4,.93],[stairs?14.8:12.4,17,1.03],[11.4,35,.89],[14,53,1.27]]) {
        place(s*x,z+s*1.3,-s*.59,k);
      }
    }
  }
  return sites;
}

function field(w: Workshop, geo: THREE.BufferGeometry, mat: THREE.Material, poses: THREE.Matrix4[]) {
  const mesh = new THREE.InstancedMesh(geo,mat,poses.length);
  poses.forEach((m,i) => mesh.setMatrixAt(i,m));
  mesh.frustumCulled = false;
  w.root.add(mesh);
}

// A second sample along the transmitted ray puts the cloudy inclusions
// behind the cut surface. Engraving stays locked to the outer facets.
function obelisks(w: Workshop, bases: THREE.Matrix4[]) {
  const mineral=w.shader(`${palette}
    vec3 N=normalize(cross(dFdx(p),dFdy(p))), V=normalize(cameraPosition-p);
    float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec3 ray=refract(-V,N,.61), R=reflect(-V,N);
    vec2 uv=vec2(36.*v.x,5.*v.y);
    vec2 depth=uv+ray.xy*1.35;
    depth.y+=.49*depth.x;
    float cloud=n(depth*1.6)+.52*n(depth*4.3)+.19*n(depth*12.);
    float seam=abs(cloud-.82+.13*sin(uv.y*5.));
    float glow=exp(-seam*22.)+.13*exp(-seam*142.);
    float side=.3+.7*abs(N.x+.42*N.z);
    float flash=exp(-abs(R.y-.33*R.x-.17)*17.);
    vec3 c=vec3(.001,.008,.013)+jade*(.022+.19*glow+.071*cloud*cloud)*side;
    c+=jade*(.39*rim+.32*flash)+pearl*(.14*flash+.21*rim);
    vec2 band=vec2(v.x*40.,v.y*4.+.39);
    vec2 g=fract(band)-.5;
    float id=hash(floor(band));
    g.y*=7.4;
    float glyph=abs(length(g)-.275);
    if(id>.35)glyph=abs(abs(g.x)+abs(g.y)*.71-.31);
    if(id>.68)glyph=min(glyph,abs(g.x));
    float groove=min(abs(abs(g.y)-.54),abs(abs(g.y)-.67));
    if(abs(g.y)<.46)groove=min(groove,glyph);
    float rib=abs(fract(v.x*8.)-.5);
    float vein=min(abs(rib-.456),abs(rib-.482))*6.;
    float etch=min(groove,vein);
    c*=smoothstep(.021,.11,etch);
    c+=metal*(1.9*exp(-etch*27.)+.29*exp(-etch*7.))*(.8+.21*sin(p.y-t*.48));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000105)),.92+.08*rim);`,instance,'alpha');
  mineral.side=THREE.FrontSide;
  mineral.depthWrite=true;
  const shape=new THREE.LatheGeometry([[0,-.6],[2.12,.81],[1.68,15.2],[0,20.8]].map(([r,y])=>new THREE.Vector2(r,y)),8);
  const pos=shape.attributes.position;
  for(let i=0;i<pos.count;i++) shape.attributes.uv.setY(i,pos.getY(i)/20.8);
  const shards: THREE.Matrix4[]=[];
  for(const [i,m] of bases.entries()) {
    const lean=.115*sin(i*7.3+.89);
    shards.push(m.clone().multiply(new M().makeRotationZ(lean)));
    for(const s of sides) {
      const k=.31+.11*cos(i*3.4+s);
      const sub=new M().makeRotationZ(-s*.22).scale(new V(k,k,k)).setPosition(s*2.35,0,-.48);
      shards.push(m.clone().multiply(sub));
    }
  }
  field(w,shape,mineral,shards);
  const clock=new THREE.Group();
  w.ring(clock,w.brass,4.08,.087);
  w.ring(clock,w.gold,4.18,.021);
  w.ring(clock,w.gold,3.8,.024);
  for(let i=0;i<64;i++){
    const a=PI*i/32, big=i%8===0;
    w.put(clock,big?w.gold:w.brass,new THREE.BoxGeometry(big?.095:.055,big?.59:.22,.07),
      3.91*sin(a),3.91*cos(a),0).rotation.z=-a;
  }
  w.ball(clock,w.gold,.18,0,4.09,0);
  const local=new M();
  w.repeat(w,clock,bases.length*2,(o,i,t)=>{
    const s=i%2?1:-1;
    o.rotation.set(PI/2+s*.49,i*.87+t*.083,s*t*.16,'YXZ');
    o.position.set(0,5.3+.91*s,0);
    o.scale.setScalar(i%2?.87:1.04);
    o.matrixAutoUpdate=false;
    o.matrix.multiplyMatrices(bases[i>>1],local.compose(o.position,o.quaternion,o.scale));
  });
}

function glass(w: Workshop, prism: boolean) {
  const mat=w.shader(`${palette}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=${prism?'normalize(cross(dFdx(p),dFdy(p)))':'normalize(face)'};
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float fresnel=pow(1.-facing,3.);
    vec3 R=reflect(-V,N), T=refract(-V,N,.69);
    float path=8.2*facing+.9*sin(p.y*1.65+t*.27)+dot(T,vec3(3.,1.,-2.));
    vec3 dye=${film('path')};
    float glint=exp(-abs(R.y+.41*R.x-.17)*24.);
    float caustics=exp(-abs(T.y+.27*sin(T.z*7.+.34*p.y))*16.);
    float stripe=${prism?'min(min(v.x,v.y),1.-v.x-v.y)':'abs(fract(v.y*6.+v.x*.64)-.5)'};
    float wire=exp(-abs(stripe)*${prism?'61.':'32.'});
    vec3 base=mix(vec3(.032,.044,.123),vec3(.039,.008,.072),heat);
    vec3 c=base+dye*(.13+1.6*fresnel+.63*caustics+.43*wire);
    c+=pearl*(1.71*glint+.54*fresnel+${prism?'1.5':'.15'}*wire);
    float alpha=.69+.31*min(1.,fresnel+wire+glint);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00019)),alpha);`,`
    face=mat3(instanceMatrix)*normal;
    ${instance}`,'alpha','varying vec3 face;');
  mat.side=THREE.FrontSide;
  return mat;
}

function grove(w: Workshop, bases: THREE.Matrix4[]) {
  const tree=new THREE.Group(), bark=glass(w,false);
  const petal=w.shader(`${palette}
    vec3 V=normalize(cameraPosition-p);
    float rim=1.-abs(dot(normalize(face),V));
    vec3 colour=${film('seed+1.2*rim+v.y*2.')};
    float vein=exp(-abs(v.x-.5)*53.);
    vec3 c=colour*(1.34+.87*rim)+pearl*(.21+vein+.81*pow(1.-v.y,3.));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00023)),.86);`,`
    face=mat3(instanceMatrix)*normal;
    seed=position.y*1.41+position.x*.38;
    ${instance}`,'alpha','varying vec3 face; varying float seed;');
  petal.forceSinglePass=true;

  function flower(tip: THREE.Vector3, size: number) {
    const bud=w.group(tree,tip.x,tip.y,tip.z,tip.y*3.);
    bud.scale.setScalar(size);
    for(let i=0;i<5;i++){
      const leaf=new THREE.PlaneGeometry(1,1,2,5);
      const p=leaf.attributes.position, uv=leaf.attributes.uv;
      for(let j=0;j<p.count;j++){
        const s=uv.getX(j)-.5, u=uv.getY(j);
        p.setXYZ(j,.52*s*sin(PI*u),u-.19*u*u,.56*u*u+.11*sin(PI*u)+s*s*.31*u);
      }
      leaf.computeVertexNormals();
      w.put(bud,petal,leaf).rotation.y=i*PI*.4;
    }
    w.put(bud,w.gold,new THREE.OctahedronGeometry(.15),0,.31,0).scale.y=2.8;
  }

  // Follow the parallel-transport frame around each bend, swelling the
  // blown tube at the joins and drawing it out into a hair-thin tip.
  function limb(width:number, bloom:number, ...points:number[][]) {
    const spline=new THREE.CatmullRomCurve3(points.map(([x,y,z])=>new V(x,y,z)));
    const steps=points.length*3, tube=new THREE.TubeGeometry(spline,steps,1,8);
    const pos=tube.attributes.position;
    for(let i=0;i<=steps;i++){
      const u=i/steps, centre=spline.getPointAt(u);
      const radius=width*(.036+Math.pow(1-u,.69))*(1+.14*cos(u*PI*4));
      for(let j=0;j<=8;j++){
        const k=i*9+j;
        const pt=new V().fromBufferAttribute(pos,k).sub(centre).multiplyScalar(radius).add(centre);
        pos.setXYZ(k,pt.x,pt.y,pt.z);
      }
    }
    tube.computeVertexNormals();
    w.put(tree,bark,tube);
    if(bloom)flower(spline.getPoint(1),bloom);
  }
  limb(1.1,1.12,[0,-.8,0],[-.65,2.7,.3],[.58,5.7,0],[.1,8.3,.51],[1.24,11.4,0],[.49,14.2,-.81]);
  for(const s of sides) {
    for(let j=0;j<3;j++){
      const a=j*2.1+s;
      limb(.49,0,[-.5,2.9,.26],[1.21*cos(a),1.2,1.21*sin(a)],[3.1*cos(a),-.21,3.1*sin(a)]);
    }
    for(let j=0;j<3;j++){
      const y=2.1+3.1*j+s*.45, z=sin(j*3.71+s)*1.6, x=s*(4.68-.79*j);
      const start=j===0?-.47:j===1?.42:.21;
      limb(.58-.112*j,1.12,[start,y,.2],[x*.5,y+1.73,z],[x*.89,y+2.55,z*1.24],
        [x,y+3.89,z],[x*.79,y+5.23,z*.73]);
      limb(.27,.78,[x*.48,y+1.72,z],[x*.54,y+3.11,z*1.54],[x*.42,y+4.3,z*1.37]);
      limb(.21,.62,[x*.88,y+2.5,z*1.24],[x*1.11,y+2.9,z+.6],[x*1.12,y+3.71,z+1.18]);
    }
    limb(.35,.91,[.14,4.62,.08],[s*.78,5.32,s*2.12],[s*.31,6.11,s*3.53],[s*.66,7.36,s*3.61]);
  }
  w.batch(tree);
  for(const part of tree.children) if(part instanceof THREE.Mesh) field(w,part.geometry,part.material,bases);

  const crystal=new THREE.Group();
  w.put(crystal,glass(w,true),w.octahedron()).scale.set(1,1.72,1);
  w.put(crystal,w.gold,new THREE.OctahedronGeometry(.14)).scale.y=2.45;
  const local=new M();
  w.repeat(w,crystal,bases.length*5,(o,i,t)=>{
    const a=2.4*i+t*.051, r=3.63+.42*sin(i);
    o.position.set(cos(a)*r,2.34+2.24*(i%5)+.46*sin(t*.4+i),sin(a)*r);
    o.rotation.set(.28*sin(i),a+t*.21,.19*cos(i+t*.17));
    o.scale.setScalar(.68+.25*cos(i*7.));
    o.matrixAutoUpdate=false;
    o.matrix.multiplyMatrices(bases[Math.floor(i/5)],local.compose(o.position,o.quaternion,o.scale));
  });
}

// Use the same frozen Workshop clock for the mirrored and direct passes.
function motes(w: Workshop, bases: THREE.Matrix4[], sand: boolean) {
  const sprite=w.shader(`${palette}
    vec2 q=2.*v-1.;
    float r=dot(q,q);
    vec3 colour=${sand?'metal*3.6+pearl*.72':film('seed')+'*5.2+pearl*.7'};
    float light=exp(-r*18.)+.24*exp(-r*3.8);
    gl_FragColor=vec4(colour,light*fade*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    seed=id*2.39996;
    float age=fract(id*.47821+t*(.044+.016*sin(id*3.)));
    fade=smoothstep(.0,.11,age)*(1.-smoothstep(.76,1.,age));
    float a=seed+.42*sin(4.*age+seed);
    ${sand?`
    float lane=floor(fract(id*.71283)*9.);
    a=lane*.69813+.062*sin(seed)+age*.9;
    float r=3.63+.27*sin(seed*3.)+.39*cos(age*7.+lane);
    vec3 loc=vec3(r*cos(a),age*16.,r*sin(a));`:`
    float r=2.21+2.93*fract(id*.67384);
    vec3 loc=vec3(r*cos(a),.28+age*10.+.24*sin(seed+t),r*sin(a));
    fade*=.68+.32*cos(seed+t*1.7);`}
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.83+.37*cos(seed));`,
    'add','varying float seed,fade;');
  sprite.forceSinglePass=true;
  const quad=sand?new THREE.PlaneGeometry(.126,.37):new THREE.PlaneGeometry(.37,.37);
  field(w,quad,sprite,bases.flatMap(m=>Array(sand?780:198).fill(m)));
}

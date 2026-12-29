import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamBiomeId, DreamEnvironmentFogConfig } from './dreamWalkModels';

type Workshop = Parameters<typeof buildExtraBiome>[1];
type Site = [x:number, z:number, yaw:number];
const { PI, sin, cos } = Math, tau=2*PI, sides=[-1,1], V=THREE.Vector3;
const instance='p=(instanceMatrix*vec4(p,1.)).xyz;';
const palette=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`;

const dusk=`
  vec3 rose=mix(vec3(.14,.28,.65),vec3(1.,.26,.19),heat);
  vec2 silk=vec2(d.x*3.+d.z*2.,y*29.)+n(dome*7.)+t*.009;
  float cloud=smoothstep(.37,.88,.69*n(silk)+.31*n(silk*3.));
  vec3 c=vec3(.009,.013,.081)+rose*exp(-y*5.2)*(.73+.55*cloud);
  c+=gilt*.58*exp(-y*13.);
  vec2 grid=dome*119., cell=floor(grid);
  vec2 q=fract(grid)-.16-.68*vec2(hash(cell+8.),hash(cell-2.));
  float star=smoothstep(.909,1.,hash(cell));
  c+=pearl*star*(1.46+.76*sin(t*1.63+hash(cell-5.)*62.))*exp(-dot(q,q)*121.);
  vec3 axis=vec3(0.,.35112,-.93633);
  float r=length(d-axis), limb=abs(r-.105);
  vec2 orbit=mat2(.96,-.28,.28,.96)*vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
  float band=length(orbit*vec2(1.,4.6));
  float hoop=exp(-abs(band-.192)*429.)+.58*exp(-abs(band-.205)*567.);
  c+=rose*.62*exp(-limb*11.)+gilt*.58*exp(-limb*61.);
  vec3 moon=mix(vec3(.023,.037,.13),rose*.48,smoothstep(-.095,.11,orbit.y));
  float crescent=smoothstep(.093,.099,length(orbit+vec2(-.021,.009)));
  c=mix(moon+pearl*crescent*1.55,c,smoothstep(.103,.106,r));
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`;

const vault=`
  vec3 c=vec3(.006,.006,.038)+vec3(.075,.067,.21)*exp(-y*4.);
  float a=bearingAngle(d.xz);
  vec2 lines=abs(sin(vec2(a*12.)+vec2(1.,-1.)*y*19.));
  c+=gilt*.48*exp(-min(lines.x,lines.y)*19.-y*6.);
  float split=smoothstep(.004,.012,abs(d.x));
  float ring=length(dome)-.69+.043*sign(d.x);
  float inlay=exp(-abs(ring)*382.)+.38*exp(-abs(ring-.018)*648.);
  float etch=exp(-abs(sin(a*96.))*7.-abs(ring+.022)*51.);
  c+=gilt*split*(1.74*inlay+.39*etch+.44*exp(-abs(ring)*24.));
  c+=pearl*exp(-abs(d.x)*371.-abs(d.z)*1.8)*y*1.8;`;

export function mythicAtmosphere(biome:DreamBiomeId,hub:boolean) {
  const sakura=biome==='amber_sakura_observatory';
  if (!sakura && biome!=='kaleido_mirror_sanctum') return;
  const haze=new THREE.Color();
  const fog:DreamEnvironmentFogConfig={
    color:sakura?0xc57980:0x49365f, density:sakura?.017:.014, background:0x090921,
    sunPosition:[-3,8,-11], sunColor:0, sunIntensity:0, hemiSky:0, hemiGround:0, hemiIntensity:0,
    waterTint:new THREE.Color(), waterGlow:new THREE.Color(),
  };
  const sky=`${palette}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${sakura?dusk:vault}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;
  function build(w:Workshop) {
    // Local +X points inward from the water. Keep all four hub axes open,
    // and recess the centre bay behind the threshold's two side shrines.
    const sites:Site[]=[];
    for (const s of sides) {
      if (hub) for (const k of sides) {
        sites.push([s*14,k*21,s>0?PI:0],[s*21,k*14,k*PI/2]);
      } else for (let i=0;i<5;i++) {
        const z=40-i*12+(w.stairs?1.55*sin(i*PI/2):0);
        sites.push([s*(i===2 && w.stairs?17.6:14),z,s>0?PI:0]);
      }
    }
    if (sakura) {
      orchard(w,sites);
      petals(w,hub);
    } else {
      gallery(w,sites);
      constellations(w,sites);
    }
    const sun=new THREE.Color(), zenith=new THREE.Color(), ground=new THREE.Color();
    const paints=[
      [haze,0x283e74,fog.color], [sun,0xbbd8ff,sakura?0xffbd8c:0xffdfa8],
      [zenith,0xacc4ff,sakura?0xf9cbdf:0xaca8e1], [ground,0x33396b,sakura?0xbd5360:0x69376c],
      [w.stone.color,0x768cae,sakura?0x70424d:0x342944], [w.basalt.color,0x233359,sakura?0x422535:0x16132e],
      [w.brass.color,0xbad7ff,0xe29a4c], [w.brass.emissive,0x14274b,0x4a1903],
      [w.gold.color,0xafdfff,0xffb95d], [fog.waterTint,0xb4dcff,sakura?0xffd5c9:0xffe6dc],
      [fog.waterGlow,0x0b1536,sakura?0x2d0c23:0x100921],
    ] as const;
    const tones=paints.map(([target,a,b])=>[target,new THREE.Color(a),new THREE.Color(b)]);
    return (h:number)=>{
      const k=THREE.MathUtils.smoothstep(h,.28,.9);
      for (const [target,a,b] of tones) target.lerpColors(a,b,k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor=sun.getHex();
      fog.hemiSky=zenith.getHex();
      fog.hemiGround=ground.getHex();
      fog.sunIntensity=1.74+k*.66;
      fog.hemiIntensity=1.14;
    };
  }
  return {sky,fog,haze,build};
}

function field(w:Workshop, geo:THREE.BufferGeometry, mat:THREE.Material, poses:THREE.Matrix4[]) {
  const mesh=new THREE.InstancedMesh(geo,mat,poses.length);
  poses.forEach((m,i)=>mesh.setMatrixAt(i,m));
  mesh.frustumCulled=false;
  w.root.add(mesh);
}

function orchard(w:Workshop,sites:Site[]) {
  const bark=w.shader(`${palette}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,
    'gradient=normal;','solid','varying vec3 gradient;');
  const grove=new THREE.Group(), crowns:THREE.Matrix4[]=[], flowers:THREE.Matrix4[]=[];
  const anchors:THREE.Vector3[]=[];
  for (const [x,z,yaw] of sites) {
    const tree=w.group(grove,x,0,z,yaw), lift=w.rand()*1.7;
    tree.updateMatrix();
    function limb(radius:number,tip:number,...points:THREE.Vector3[]) {
      const curve=new THREE.CatmullRomCurve3(points);
      const tube=new THREE.TubeGeometry(curve,points.length*3,1,8);
      const {position,uv}=tube.attributes, pt=new V();
      for (let i=0;i<position.count;i++) {
        const u=uv.getX(i), centre=curve.getPointAt(u);
        const scale=tip+(radius-tip)*(1-u)**1.4;
        pt.fromBufferAttribute(position,i).sub(centre).multiplyScalar(scale*(1+.11*sin(uv.getY(i)*19+u*5))).add(centre);
        position.setXYZ(i,pt.x,pt.y,pt.z);
      }
      tube.computeVertexNormals();
      w.put(tree,bark,tube);
    }
    for (let j=0;j<7;j++) {
      const a=j*tau/7, dx=cos(a), dz=sin(a);
      limb(.66,.09,new V(.45*dx,1.52,.47*dz),new V(1.44*dx,.51,1.46*dz),new V(3*dx,-.31,3*dz));
    }
    const knee=new V(-.59,3.8,.26), elbow=new V(2.32,6.65+lift,-.47), hook=new V(4.96,7.23+lift,.21);
    limb(1.61,.12,new V(0,-.52,0),new V(.39,1.71,-.1),knee,new V(.08,5.51,.17),elbow,hook,new V(6,9.05+lift,0));
    anchors.push(hook.clone().applyMatrix4(tree.matrix));
    for (let j=0;j<9;j++) {
      const a=j*2.4, start=j<4?knee:j<7?elbow:hook;
      const end=new V(j>=7?5.9:1+4.92*cos(a),6.32+j*.52+lift,4.41*sin(a)+w.rand()-.5);
      const bend=start.clone().lerp(end,.58).add(new V(-.67,.88,w.rand()-.48));
      limb(j<4?.53:.29,.054,start,bend,end);
      for (const s of sides) {
        const tip=end.clone().add(new V(-1.32*w.rand(),s*.84,s*(1+w.rand())));
        limb(.15,.021,bend,end.clone().lerp(tip,.5),tip);
        tip.applyMatrix4(tree.matrix);
        const r=1.43+.81*w.rand();
        crowns.push(new THREE.Matrix4().makeScale(r,.56*r,r).setPosition(tip));
        for (let i=0;i<72;i++) {
          const y=w.rand()*2-1, rad=r*Math.sqrt(1-y*y), angle=i*2.4, size=.16+.39*w.rand();
          flowers.push(new THREE.Matrix4().makeScale(size,size,size)
            .setPosition(tip.x+rad*cos(angle),tip.y+y*r*.56,tip.z+rad*sin(angle)));
        }
      }
    }
  }
  w.batch(grove);
  w.root.add(grove);
  blossoms(w,crowns,flowers);
  meridians(w,anchors);
}

function blossoms(w:Workshop,crowns:THREE.Matrix4[],flowers:THREE.Matrix4[]) {
  const bloom=`${palette}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`;
  const cloud=w.shader(`${bloom}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,
    'height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);'+instance,'alpha','varying float height;');
  cloud.side=THREE.FrontSide;
  field(w,new THREE.IcosahedronGeometry(1,2),cloud,crowns);
  const flower=w.shader(`${bloom}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,'alpha','varying float seed;');
  flower.side=THREE.FrontSide;
  field(w,new THREE.PlaneGeometry(),flower,flowers);
}

function meridians(w:Workshop,anchors:THREE.Vector3[]) {
  const dial=new THREE.Group();
  w.wire(dial,w.brass,.028,[0,1.58,0],[0,3.54,0]);
  w.ring(dial,w.brass,1.62,.092);
  w.ring(dial,w.gold,1.51,.021);
  w.ring(dial,w.brass,1.44,.064).rotation.y=1.13;
  w.ring(dial,w.gold,1.38,.023).rotation.x=.93;
  w.ring(dial,w.brass,1.21,.045).rotation.set(1.34,.04,-.54,'ZXY');
  w.spin(dial,w.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);
  for (let j=0;j<48;j++) {
    const a=j*tau/48;
    w.put(dial,w.gold,new THREE.BoxGeometry(.032,j%4?.086:.24,.049),1.46*sin(a),1.46*cos(a),0).rotation.z=-a;
  }
  w.ball(dial,w.gold,.26,0,0,0);
  w.ball(dial,w.gold,.12,0,-2.11,0);
  w.repeat(w,dial,anchors.length,(o,i,t)=>{
    o.position.copy(anchors[i]); o.position.y-=3.52;
    o.rotation.y=.85*i+t*.086+.16*sin(.26*t+i);
  });
}

function petals(w:Workshop,hub:boolean) {
  const falling=w.shader(`${palette}
    vec2 q=v*2.-1.;
    float r=length(q*vec2(1.46+.47*q.y,1.));
    float notch=.21*exp(-abs(q.x)*16.)*step(q.y,0.);
    float alpha=1.-smoothstep(.72,.98,r+notch);
    vec3 c=mix(vec3(.61,.91,1.),vec3(1.,.35,.49),heat)+pearl*(.49+.44*q.y);
    gl_FragColor=vec4(c,alpha*fade*exp(-.00054*dist*dist));`,`
    float id=float(gl_InstanceID), age=fract(id*.618+t*(.044+.011*sin(id)));
    fade=smoothstep(.0,.08,age)*(1.-smoothstep(.96,1.,age));
    float a=id*2.4+t*1.34;
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.91*vec2(sin(a*.51),cos(a*.47));
    centre.y+=.08+10.*(1.-age);
    p.x*=.63+.32*sin(a*1.46);
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,'alpha','varying float fade;');
  falling.side=THREE.FrontSide;
  const poses=Array.from({length:1152},(_,i)=>{
    const z=hub?sides[i%2]*(8+22*w.rand()):58*w.rand()-10;
    const inset=w.stairs && Math.abs(z-16)<7?11:7.3;
    const x=sides[(i>>1)%2]*(inset+(hub?21:10)*w.rand()), r=.085+.15*w.rand();
    return new THREE.Matrix4().makeScale(r,r,r).setPosition(x,0,z);
  });
  field(w,new THREE.PlaneGeometry(),falling,poses);
}

// The reflected direction picks up narrow vertical softboxes and the split
// vault. A second, grazing highlight keeps pearl silhouettes off the dark sky.
const reflection=`${palette}
  vec3 eye=(cameraPosition-p)/max(.001,length(cameraPosition-p));
  vec3 face=gradient/max(.001,length(gradient));
  vec3 ray=reflect(-eye,face);
  float a=bearingAngle(ray.xz);
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  float panels=abs(sin(a*3.+.54*cos(a*5.)));
  float strip=exp(-panels*7.-abs(ray.y-.41)*4.2);
  float halo=exp(-abs(ray.y-.36+.037*sign(ray.x))*43.);
  float horizon=exp(-abs(ray.y)*13.);
  float shine=pow(max(0.,dot(ray,vec3(-.44,.72,-.535))),94.);
  vec3 studio=vec3(.009,.014,.049)+vec3(.25,.36,.67)*max(0.,ray.y);
  studio+=pearl*(.58*horizon+2.2*strip+halo)+vec3(.21,.17,.22)*max(.0,-ray.y);`;

function gallery(w:Workshop,sites:Site[]) {
  const form=new THREE.Group(), frames:THREE.Matrix4[]=[];
  const pane=w.shader(`${reflection}
    vec2 q=vec2(local.x,max(0.,local.y-7.6));
    float radius=length(q);
    float depth=fract(radius*.92+.18*ray.x);
    float arch=exp(-abs(depth-.5)*53.);
    vec3 c=studio*.32+gilt*(.35*arch+.58*strip)+pearl*.17*rim;
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),1.);`,
    'local=p;gradient=mat3(instanceMatrix)*normal;'+instance,'solid','varying vec3 gradient,local;');
  const opening=new THREE.Shape();
  opening.moveTo(-3.4,-.23);
  opening.lineTo(-3.4,7.6);
  opening.absarc(0,7.6,3.4,PI,0,true);
  opening.lineTo(3.4,-.23);
  w.put(form,pane,new THREE.ExtrudeGeometry(opening,{depth:.12,bevelSize:.14,bevelThickness:.14,bevelSegments:1}));
  for (const [m,r,t] of [[w.basalt,3.93,.48],[w.brass,3.53,.125],[w.gold,3.36,.027],[w.brass,4.42,.09]] as const) {
    w.ring(form,m,r,t,0,7.6,0,PI);
    for (const s of sides) w.bevel(form,m,2*t,7.8,2*t,s*r,3.7,0,t*.39);
  }
  for (const s of sides) {
    w.spin(form,w.brass,3.93*s,0,0,[[.8,-.25],[.8,.37],[.54,.56],[.54,.74],[0,.74]],12);
    w.bevel(form,w.gold,.028,7,.035,s*3.93,4,.49);
  }
  for(let i=0;i<31;i++){
    const a=PI*i/30-PI/2;
    w.bevel(form,w.brass,.09,i%5?.28:.72,.19,3.97*sin(a),7.6+3.97*cos(a),.44).rotation.z=-a;
  }
  const threads:THREE.Matrix4[]=[];
  for (const [i,[x,z,yaw]] of sites.entries()) {
    const m=new THREE.Matrix4().makeRotationY(yaw+PI/2+.24*sin(i*2.3)).setPosition(x,0,z);
    frames.push(m);
    for(let j=0;j<27;j++) {
      const centre=new V((w.rand()-.5)*12,0,-2-w.rand()*5).applyMatrix4(m);
      threads.push(new THREE.Matrix4().makeScale(.16,12+18*w.rand(),1).setPosition(centre));
    }
  }
  w.batch(form);
  for(const part of form.children) if(part instanceof THREE.Mesh) field(w,part.geometry,part.material,frames);
  const filament=w.shader(`${palette}
    float y=sin(v.y*3.14159), x=abs(v.x-.5);
    float beam=exp(-x*16.)+.13*exp(-x*5.);
    gl_FragColor=vec4(gilt,y*beam*(.78+.22*sin(t*.4+p.x))*exp(-dist*.021));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+.16*p.x*side/max(.001,length(side));
    p.y=v.y*instanceMatrix[1].y;`,'add');
  filament.forceSinglePass=true;
  field(w,new THREE.PlaneGeometry(),filament,threads);
}

function constellations(w:Workshop,sites:Site[]) {
  const metal=w.shader(`${reflection}
    vec3 mercury=mix(vec3(.13,.33,.79),vec3(.8,.96,1.),seed);
    vec3 champagne=mix(vec3(1.,.49,.082),vec3(1.,.89,.71),smoothstep(.29,.55,seed));
    vec3 opal=.64+.33*cos(vec3(.48,2.6,4.8)+rim*6.+ray.y*2.);
    vec3 alloy=mix(mercury,mix(champagne,opal,smoothstep(.62,.85,seed)),heat);
    vec3 c=alloy*(studio*1.89+.027)+pearl*(shine*3.8+.79*rim*rim*rim);
    c+=alloy*.38*exp(-abs(ray.y+.55)*11.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),1.);`,`
    float id=float(gl_InstanceID);
    seed=fract(id*.61803);
    gradient=normal;
    ${instance}
    p.y+=.23*sin(.46*t+id*.53)+.071*cos(.83*t-id*.26);`,'solid','varying vec3 gradient; varying float seed;');
  metal.side=THREE.FrontSide;
  const poses:THREE.Matrix4[]=[];
  for(const [i,[x,z,yaw]] of sites.entries()) {
    const frame=new THREE.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
    for(let j=0;j<26;j++) {
      const a=j*.54, r=1.56*Math.exp(.05*a);
      const size=(j%6===0?.73:.15+.21*w.rand())*(.87+.28*w.rand());
      const angle=a+i*2.4;
      const centre=new V(4.52+r*cos(angle),1.23+j*.409,1.55*r*sin(angle)).applyMatrix4(frame);
      poses.push(new THREE.Matrix4().makeScale(size,size,size).setPosition(centre));
    }
  }
  field(w,new THREE.SphereGeometry(1,24,16),metal,poses);
}

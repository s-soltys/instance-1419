import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

export type SurrealRobedBiomeId = 'mirror_hall_robed_endless' | 'robed_dunes_monolith_pilgrimage';
type Workshop = Parameters<typeof buildExtraBiome>[1];
const { PI, sin, cos, abs, min } = Math, sides = [-1, 1];
const M = THREE.Matrix4, smooth = THREE.MathUtils.smoothstep;
const instance = 'p=(instanceMatrix*vec4(p,1.)).xyz;';
const metals = `
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.26,.74,1.),vec3(1.,.47,.112),heat);
  vec3 pearl=mix(vec3(.68,.92,1.),vec3(1.,.83,.56),heat);`;

// Two opposing crescents share a single occulting disc.
const eclipse = `
  vec3 c=vec3(.006,.009,.023)+mix(vec3(.055,.105,.21),vec3(.17,.067,.057),heat)*exp(-4.*y);
  vec3 axis=normalize(vec3(0.,.475,-1.));
  float r=length(d-axis), rim=abs(r-.094);
  vec2 q=vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
  float a=bearingAngle(q), raylet=n(vec2(cos(a),sin(a))*32.+r*21.-t*.07);
  float lunar=smoothstep(.119,.122,length(vec2(q.x,abs(q.y)+.053)));
  c+=gold*(.18+raylet*.38)*exp(-rim*14.);
  c=mix(vec3(.004,.006,.014)+pearl*lunar*2.7,c,smoothstep(.092,.095,r));
  c+=gold*((.029+1.4*lunar)*exp(-rim*435.)+.23*exp(-rim*64.));
  c+=pearl*.72*exp(-abs(q.x)*590.-r*6.)*smoothstep(.085,.108,r)*step(0.,dot(axis,d));
  vec2 st=dome*168.+vec2(.09,-.24)*t, cell=floor(st);
  vec2 pt=fract(st)-.16-.68*vec2(hash(cell+8.),hash(cell-2.));
  c+=gold*1.72*exp(-dot(pt,pt)*106.)*smoothstep(.86,1.,hash(cell))*smoothstep(.094,.10,r);
  if(cameraPosition.y<0. && d.z<0.){
    float glitter=smoothstep(.48,.84,n(vec2(d.x*27.,y*260.-t*.43)));
    c+=pearl*glitter*1.5*exp(-abs(d.x)*13.-abs(y-axis.y)*3.);
  }`;

const planet = `
  vec3 dusk=mix(vec3(.019,.032,.105),vec3(.046,.024,.084),heat);
  vec3 ochre=mix(vec3(.32,.54,.79),vec3(1.,.32,.06),heat);
  vec3 c=dusk+ochre*exp(-y*4.4);
  vec3 axis=normalize(vec3(-.054,.369,-1.)), right=normalize(cross(axis,vec3(0,1,0)));
  vec2 q=vec2(dot(d,right),dot(d,cross(right,axis)))/max(.1,dot(d,axis));
  q=mat2(.963,-.27,.27,.963)*q;
  float r=length(q), rim=abs(r-.223);
  c+=gold*exp(-rim*12.)*.66;
  if(r<.227){
    vec3 sphere=vec3(q/.223,sqrt(max(0.,1.-r*r/.049729)));
    float lat=sphere.y-.19*sphere.z;
    vec2 jets=vec2(sphere.x*4.-t*.014,lat*19.);
    jets.y+=.8*n(jets*.64)+.22*n(jets*3.);
    float bands=.47*n(jets)+.28*n(jets*3.)+.15*n(jets*9.)+.10*sin(jets.y*7.);
    float key=smoothstep(-.23,.86,dot(sphere,vec3(.89,.38,.07)));
    vec3 body=dusk+mix(ochre*.26,pearl,bands)*key*(.29+gold);
    body*=.47+.53*smoothstep(.018,.04,abs(lat+.16));
    c=mix(body+gold*exp(-sphere.z*5.),c,smoothstep(.221,.225,r));
  }
  c+=pearl*exp(-rim*402.)*(.65+smoothstep(-.12,.15,q.x));
  float orbit=length(vec2(q.x,5.25*q.y));
  float bands=smoothstep(.267,.28,orbit)*(1.-smoothstep(.415,.424,orbit));
  bands*=.28+.72*smoothstep(.003,.009,abs(orbit-.356));
  float rings=bands*(.73+.16*cos(orbit*307.)+.11*sin(orbit*929.))+exp(-abs(orbit-.449)*392.);
  c+=pearl*rings*(.38+smoothstep(-.37,.28,q.x))*max(step(.223,r),step(q.y,0.));
  vec3 sun=d-normalize(vec3(.204,.408,-1.));
  float cres=smoothstep(.044,.047,length(sun+vec3(.015,.006,0.)));
  c=mix(dusk+pearl*4.*cres,c,smoothstep(.044,.047,length(sun)));
  c+=gold*.86*exp(-abs(length(sun)-.046)*25.);
  vec2 wind=vec2(d.x*3.+d.z*2.-t*.021,y*29.-d.x*2.);
  wind.y+=n(dome*6.)*1.7+n(wind*.83);
  float dust=.52*n(wind)+.32*n(wind*2.57)+.16*n(wind*7.);
  c=mix(c,ochre*(.18+2.6*dust),smoothstep(.24,.77,dust)*exp(-y*4.1));
  c+=pearl*.55*exp(-y*10.);`;

export function surrealRobedAtmosphere(biome: string, hub: boolean) {
  const dunes = biome === 'robed_dunes_monolith_pilgrimage';
  if (!dunes && biome !== 'mirror_hall_robed_endless') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: dunes ? 0xdf8850 : 0x392937, density: dunes ? .013 : .0095, background: 0x090c1d,
    sunPosition: [6, 9, -12], sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${metals}
    vec3 d=normalize(ray); float y=max(0.,d.y); vec2 dome=d.xz/(1.+y);
    ${dunes ? planet : eclipse}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.086,y)),1.);`;
  function build(w: Workshop) {
    if (dunes) sanctuary(w, hub);
    else gallery(w, hub);
    pilgrims(w, hub, dunes);
    sparks(w, hub, dunes);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, dunes ? 0x89a6c8 : 0x1b304a, fog.color], [sun, 0xb7dcff, dunes ? 0xffc583 : 0xffdba8],
      [top, 0xadc9ef, dunes ? 0xffdbbc : 0xb6b8eb], [floor, 0x203452, dunes ? 0xab4830 : 0x3c212a],
      [w.stone.color, dunes ? 0x839bb5 : 0x435974, dunes ? 0xb86e45 : 0x433745],
      [w.basalt.color, 0x17263d, dunes ? 0x38222a : 0x16121f],
      [w.brass.color, 0x89cef8, 0xf6b457], [w.brass.emissive, 0x091e3c, 0x421b04],
      [w.gold.color, 0x95e3ff, 0xffba57], [fog.waterTint, 0x9dc4eb, dunes ? 0xffcb96 : 0xb99daa],
      [fog.waterGlow, 0x061025, dunes ? 0x310e09 : 0x0e0814],
    ] as const;
    const tones = paints.map(([target, a, b]) => [target, new THREE.Color(a), new THREE.Color(b)] as const);
    return (h: number) => {
      const k = smooth(h, .28, .9);
      for (const [target, cold, warm] of tones) target.lerpColors(cold, warm, k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex();
      fog.hemiSky = top.getHex();
      fog.hemiGround = floor.getHex();
      fog.sunIntensity = 2.25 + .64*k;
      fog.hemiIntensity = dunes ? 1.24 : 1.04;
    };
  }
  return { sky, fog, haze, build };
}

function pose(x: number, z: number, yaw: number, scale = 1) {
  return new M().makeRotationY(yaw).scale(new THREE.Vector3().setScalar(scale)).setPosition(x, 0, z);
}

function install(w: Workshop, form: THREE.Group, bases: THREE.Matrix4[]) {
  w.batch(form);
  for (const part of form.children) if (part instanceof THREE.Mesh) {
    const mesh = new THREE.InstancedMesh(part.geometry, part.material, bases.length);
    bases.forEach((m, i) => mesh.setMatrixAt(i, m));
    w.root.add(mesh);
  }
}

function gallery(w: Workshop, hub: boolean) {
  const form = new THREE.Group(), bases = [pose(0,-46,0,1.62)];
  for (const s of sides) {
    bases.push(pose(s*10.6,-44,-s*.29,1.13));
    if (hub) for (const k of sides) {
      for (const z of [11,20,29,38]) bases.push(pose(10*s,k*z,-s*1.21));
      for (const x of [19,28,37]) bases.push(pose(x*s,k*10,k<0 ? -s*.36 : PI+s*.36));
    } else for (let z=-33; z<=57; z+=9) bases.push(pose(s*11,z,-s*1.22));
  }
  // ShapeGeometry keeps the pane's metre coordinates in UV. Project each
  // successively smaller vault about a view-dependent vanishing point.
  const glass = w.shader(`${metals}
    vec3 eye=normalize(cameraPosition-p);
    float incidence=abs(dot(eye,axis));
    float fres=pow(max(0.,1.-incidence),3.);
    vec2 focus=vec2(dot(eye,vec3(axis.z,0.,-axis.x))*1.65,1.67+eye.y*2.);
    vec3 c=vec3(.008,.015,.037)+vec3(.057,.118,.185)*fres;
    float depth=1., glow=1.;
    for(int i=0;i<8;i++){
      vec2 q=focus+(v-focus)*depth;
      float x=abs(q.x), roof=max(0.,q.y-6.);
      float edge=3.-x-.1875*roof*roof;
      float rib=min(abs(edge),abs(edge-.23));
      float wick=length(vec2(x-2.37,(q.y-1.94)*.68));
      float ray=exp(-abs(x-2.37)*11.)*(1.-smoothstep(.88,1.08,abs(q.y-.9)));
      float light=.82+.18*sin(float(i)*2.1+t*3.1);
      c+=gold*glow*(.42*exp(-rib*13.)+.052*exp(-abs(edge)*1.9)+.15*ray);
      c+=pearl*light*glow*(3.6*exp(-wick*10.)+.17*exp(-wick*1.84));
      glow*=.807; depth*=1.43;
    }
    vec3 refl=reflect(-eye,axis);
    float band=abs(refl.y-.29+.19*sin(4.*refl.x+refl.z));
    c+=pearl*(.09+.62*fres)*exp(-band*7.)*(.8+.2*n(v*vec2(36.,.89)));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000078)),1.);`,
    'axis=normalize(instanceMatrix[2].xyz);'+instance,'solid','varying vec3 axis;');
  const pane = new THREE.Shape();
  pane.moveTo(-3,-.25); pane.lineTo(-3,6); pane.quadraticCurveTo(-3,8,0,10);
  pane.quadraticCurveTo(3,8,3,6); pane.lineTo(3,-.25); pane.closePath();
  w.put(form, glass, new THREE.ShapeGeometry(pane));
  for (const s of sides) {
    for (const [mat,r,b,d] of [[w.basalt,3,.94,1.14],[w.brass,3,.13,1.3],[w.brass,3.7,.1,1.25],[w.gold,3.24,.033,1.17]] as const) {
      const rib = new THREE.Shape();
      rib.moveTo(s*r,-.3); rib.lineTo(s*r,6); rib.quadraticCurveTo(s*r,8,0,7+r);
      rib.lineTo(0,7+r+b); rib.quadraticCurveTo(s*(r+b),8,s*(r+b),6);
      rib.lineTo(s*(r+b),-.3); rib.closePath();
      w.put(form,mat,new THREE.ExtrudeGeometry(rib,{depth:d, bevelEnabled:false}),0,0,-d/2);
    }
    const x=s*3.48;
    w.put(form,w.basalt,new THREE.CylinderGeometry(.28,.39,7.6,10),x,3.6,.64);
    for (const h of [.31,.55,5.9,6.14,7.38]) w.put(form,w.brass,new THREE.CylinderGeometry(.41,.44,.14,10),x,h,.64);
    w.put(form,w.brass,new THREE.ConeGeometry(.29,1.98,6),x,8.39,.64);
    w.bevel(form,w.gold,.039,5.14,.046,x,3.24,1.01);
  }
  w.ring(form,w.brass,.54,.055,0,9.3,.73);
  w.put(form,w.gold,new THREE.OctahedronGeometry(.15),0,9.3,.73).scale.y=2.85;
  install(w,form,bases);
}

function sanctuary(w: Workshop, hub: boolean) {
  const form = new THREE.Group(), bases: THREE.Matrix4[] = [];
  for (const s of sides) {
    bases.push(pose(s*7.9,-46,-s*.25,.79).multiply(new M().makeRotationZ(-s*.16)));
    const stations = hub ? [-26,-14,14,29] : [-26,-7,11,30,49];
    stations.forEach((z,i) => {
      const yaw=-s*(1.07+.24*cos(i*4.));
      bases.push(pose(s*(17+i%2*3),z,yaw,.86+.22*sin(i*2.7+s)).multiply(new M().makeRotationZ(-s*(.17+.12*cos(i)))));
    });
  }
  // The cut between the two basalt halves continues through the compass.
  for (const s of sides) {
    w.bevel(form,w.basalt,2.77,20.5,3.18,s*1.55,9,0,.105);
    w.bevel(form,w.brass,.12,20.46,3.19,s*.17,9,0);
    for (let i=0;i<4;i++) {
      const h=17.6-i*2.18;
      w.bevel(form,w.basalt,.45,h,3.41,s*(3.23+i*.51),h/2-.62,0);
      w.bevel(form,i===1?w.gold:w.brass,.046,h-.6,.09,s*(3.23+i*.51),h/2-.62,1.71);
    }
  }
  w.bevel(form,w.gold,.24,19.5,.64,0,9.45,1.01);
  for (const [r,b,mat] of [[4.92,.17,w.brass],[4.58,.037,w.gold],[3.92,.066,w.brass]] as const) w.ring(form,mat,r,b,0,9,1.95);
  for (let j=0;j<48;j++) {
    const a=PI*j/24;
    w.put(form,j%6?w.brass:w.gold,new THREE.BoxGeometry(.061,j%6?.26:1.04,.095),4.37*sin(a),9+4.37*cos(a),1.96).rotation.z=-a;
  }
  const flare=w.shader(`${metals}
    float g=exp(-abs(v.x-.5)*8.)*(.82+.18*sin(t+p.y*.7));
    gl_FragColor=vec4(gold,g*exp(-dist*.018));`,instance,'add');
  flare.forceSinglePass=true;
  w.put(form,flare,new THREE.PlaneGeometry(3.2,19),0,9.5,1.67);
  install(w,form,bases);

  const sand=w.shader(`${metals}
    vec2 q=p.xz;
    float ripple=sin(q.x*8.+q.y*2.6+n(q*.71)*5.+n(q*.12)*14.);
    float light=dot(normalize(facet),normalize(vec3(.49,.53,-.76)));
    float grain=hash(floor(q*144.));
    vec3 shade=mix(vec3(.036,.054,.147),vec3(.155,.043,.039),heat);
    vec3 c=mix(shade,gold*(.61+.28*light),smoothstep(.07,.87,light+.045*ripple));
    c*=.93+.09*grain+.05*ripple;
    c+=pearl*pow(max(0.,light),8.)*.34;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00039)),1.);`,
    'facet=normal;','solid','varying vec3 facet;');
  for (const s of sides) for (const k of hub ? sides : [1]) {
    const grid=new THREE.PlaneGeometry(1,1,86,hub?94:164), {position,uv}=grid.attributes;
    for (let i=0;i<position.count;i++) {
      const u=uv.getX(i), z=hub ? k*(6+55*uv.getY(i)) : 108*uv.getY(i)-46;
      const x=u*42, phase=x*.46+sin(z*.19+s)*1.7+.17*z;
      const ridge=1-abs(sin(phase+.48*sin(phase)));
      const h=(1.3+ridge*(1.9+1.6*sin(.16*z+x*.09))+1.09*sin(z*.24+.34*x))*smooth(x,0,13);
      position.setXYZ(i,s*(9.6+x+1.2*sin(z*.32)),h*(hub?smooth(abs(z),6,12):1)-.37,z);
    }
    grid.computeVertexNormals();
    if (s*k>0) {
      const normals=grid.attributes.normal;
      for(let j=0;j<normals.count;j++) normals.setXYZ(j,-normals.getX(j),-normals.getY(j),-normals.getZ(j));
    }
    w.put(w.root,sand,grid);
  }
}

// The garment is the entire silhouette. Its UVs carry the sewn edge and
// height through batching. The lip rolls inward into an unlit closed cavity.
function vestment(w: Workshop, dunes: boolean) {
  const form=new THREE.Group();
  const velvet=w.shader(`${metals}
    float h=clamp(v.y,0.,1.), fade=smoothstep(0.0, 0.24, h);
    if(fade<.006) discard;
    vec3 N=normalize(facet), eye=normalize(cameraPosition-p);
    float fres=pow(max(0.,1.-abs(dot(N,eye))),3.8);
    float key=clamp(.5+.5*dot(N,normalize(vec3(.58,.42,-.72))),0.,1.);
    float nap=.74+.26*n(vec2((p.x+p.z)*22.,p.y*6.));
    vec3 dye=mix(vec3(.011,.026,.057),vec3(.039,.015,.022),heat);
    vec3 c=dye*nap*(.32+key*1.35)+gold*(.065*pow(key,5.)+fres*(.22+.78*key));
    c+=pearl*(.42*fres*fres+.35*smoothstep(.58,.98,v.x));
    c=mix(c,vec3(.0006,.0007,.001),smoothstep(.04,.44,-v.x));
    c=mix(c,haze+.19*gold,1.-fade);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*${dunes?'.00027':'.00013'})),fade);`,`
    float h=clamp(v.y,0.,1.), trail=pow(1.-h,2.);
    float phase=float(gl_InstanceID)*2.399+p.y*7.+p.x*4.;
    p.x+=trail*sin(t*1.6+phase)*${dunes?'.089':'.012'};
    p.z-=trail*${dunes?'(.19+.067*cos(t*1.37+phase))':'.036'};
    facet=mat3(instanceMatrix)*normal; ${instance}`,'alpha','varying vec3 facet;');
  velvet.depthWrite=true;
  velvet.forceSinglePass=true;
  const sew=(profile:number[][], layer:number) => {
    const geo=new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),40);
    const {position,uv}=geo.attributes;
    for (let i=0;i<position.count;i++) {
      const row=i%profile.length, a=uv.getX(i)*PI*2, [r,y]=profile[row];
      const pleat=1+.088*sin(9*a+2*y)+.044*cos(13*a-3*y)+.039*sin(5*a+layer);
      if (layer===3) {
        const crown=-cos(a), lip=smooth(y,.014,.115);
        const height=.904+crown*r*1.34+.012*lip;
        position.setXYZ(i,sin(a)*r*(.89-.17*crown),height,y+.029*lip*crown);
        uv.setXY(i,row>=7?-1:row===5?1:0,height);
      } else {
        const dip=layer ? (1-uv.getY(i))*(.044*cos(a)+.045*cos(2*a+layer*.38)) : 0;
        position.setXYZ(i,sin(a)*r*pleat,y-dip,cos(a)*r*pleat*.76-.07*(1-y)**3);
        uv.setXY(i,layer && !row?1:0,y-dip);
      }
    }
    geo.computeVertexNormals();
    w.put(form,velvet,geo);
  };
  sew([[.184,0],[.176,.085],[.143,.21],[.115,.38],[.101,.55],[.118,.72],[.107,.78],[.046,.85]],0);
  sew([[.157,.55],[.156,.57],[.142,.682],[.131,.753],[.094,.8],[.052,.84]],1);
  sew([[.152,.685],[.151,.702],[.136,.767],[.091,.813],[.054,.85],[.025,.88]],2);
  sew([[0,-.087],[.044,-.076],[.072,-.044],[.076,.016],[.071,.071],[.066,.092],[.058,.08],[.049,.055],[0,.041]],3);
  return form;
}

function pilgrims(w: Workshop, hub: boolean, dunes: boolean) {
  const sites: {x:number; z:number; yaw:number; size:number}[]=[];
  for (const s of sides) {
    if (dunes) {
      for (const k of hub?sides:[1]) for (let i=0;i<(hub?6:17);i++) {
        const z=hub?k*(8+i*4.4):50-i*4.91;
        sites.push({x:s*(7.62+.31*cos(i*2.7)),z,yaw:PI+s*.17,size:i%3===0?3.68:2.44+.38*cos(i)});
      }
    } else if (hub) {
      for (let i=0;i<4;i++) for (const z of [-10.4,-17.5,-25,-33]) {
        const a=i*PI/2, x=s*7.58;
        sites.push({x:x*cos(a)+z*sin(a),z:z*cos(a)-x*sin(a),yaw:a-s*1.19,size:2.46-z*.064});
      }
    } else for (let i=0;i<12;i++) {
      const z=48-i*7.1, x=w.stairs && abs(z-16)<8?9.72:7.22;
      sites.push({x:s*x,z,yaw:-s*1.22,size:2.82+.58*cos(i*2.6)});
    }
  }
  if (!dunes) sites.push({x:0,z:-37,yaw:0,size:8.7});
  // Submerge at both ends of each lane. In the hub the lanes stop
  // before the transverse walkway, leaving all four arms unobstructed.
  function place(o: THREE.Object3D, i: number, t: number) {
    const site=sites[i], {yaw,size}=site;
    let {x,z}=site, y=.026;
    if (dunes) {
      const lo=hub ? (z>0?7.4:-35) : -35, span=hub?27.6:89;
      const travel=THREE.MathUtils.euclideanModulo(z-lo-t*.31,span);
      z=lo+travel;
      y-=size*1.4*(1-smooth(min(travel,span-travel),0,2.1));
      if (w.stairs) x+=Math.sign(x)*2.87*(1-smooth(abs(z-16),7,12));
    }
    o.position.set(x,y+.033*sin(t*.71+i*2.3),z);
    o.rotation.set(0,yaw,0);
    o.scale.setScalar(size);
  }
  w.repeat(w,vestment(w,dunes),sites.length,place);
  const lamp=new THREE.Group(), elder=new THREE.Group();
  const flame=w.shader(`${metals}
    vec2 q=v-.5;
    float flicker=.84+.1*sin(t*6.+seed)+.06*sin(t*13.+seed);
    q.x+=sin(t*5.+seed)*q.y*.12;
    float core=length(q*vec2(2.36,flicker));
    vec3 fire=mix(vec3(.51,.89,1.),vec3(1.,.38,.06),heat);
    vec3 c=fire*exp(-dot(q,q)*24.)+pearl*5.*exp(-core*29.);
    gl_FragColor=vec4(c,flicker*exp(-dist*.012));`,`
    seed=float(gl_InstanceID)*2.37;
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);`,'add','varying float seed;');
  flame.forceSinglePass=true;
  w.put(lamp,flame,new THREE.PlaneGeometry(1.14,1.14));
  w.spin(lamp,w.brass,0,0,0,[[0,-.56],[.056,-.36],[.026,-.21],[.163,-.134],[.172,-.085],[0,-.09]],14);
  w.ball(lamp,w.gold,.047,0,-.009,0).scale.y=2.27;
  if (dunes) {
    for (const yaw of [0,PI/2]) w.ring(lamp,w.brass,.206,.014).rotation.y=yaw;
    w.put(lamp,w.brass,new THREE.ConeGeometry(.136,.22,8),0,.237,0);
    for(const [r,b,mat] of [[.157,.006,w.brass],[.14,.0027,w.gold]] as const) {
      w.ring(elder,mat,r,b,0,.967,-.109,PI*1.31).rotation.z=PI*.845;
    }
    const elders=sites.map((_,i)=>i).filter(i=>sites[i].size>3.4);
    w.repeat(w,elder,elders.length,(o,j,t)=>place(o,elders[j],t));
  }
  w.repeat(w,lamp,sites.length,(o,i,t)=>{
    place(o,i,t);
    const h=sites[i].size;
    o.translateZ(h*(dunes ? .095 : .238));
    o.translateX(h*(dunes ? .236 : .071)*Math.sign(sites[i].x));
    o.position.y+=h*.638+.088*sin(1.15*t+i);
    o.scale.setScalar(h*.365);
    o.rotation.y+=t*.32;
  });
}

function sparks(w: Workshop, hub: boolean, dunes: boolean) {
  const mat=w.shader(`${metals}
    vec2 q=gl_PointCoord-.5;
    ${dunes?'q.y=(q.y+.13*q.x)*5.;':''}
    float light=exp(-dot(q,q)*19.)*(.69+.31*sin(t*2.+v.x*59.));
    gl_FragColor=vec4(gold*1.9,light*fade*exp(-dist*.033));`,`
    float age=fract(v.x+t*(.036+.024*v.y));
    fade=sin(age*3.14159);
    ${dunes?'p.x+=age*14.-7.; p.y+=age*1.34;':'p.y+=age*7.; p.x+=.38*sin(t*.44+v.y*51.);'}
    gl_PointSize=clamp(${dunes?'163.':'79.'}*(.41+v.y)/max(.4,distance(p,cameraPosition)),2.,9.);`,
    'add','varying float fade;');
  const geo=new THREE.BufferGeometry(), positions:number[]=[], seeds:number[]=[];
  for(let i=0;i<2250;i++){
    positions.push(w.rand()*52-26,w.rand()*(dunes?5:10),hub?w.rand()*64-32:w.rand()*86-32);
    seeds.push(w.rand(),w.rand());
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(seeds,2));
  w.root.add(new THREE.Points(geo,mat));
}

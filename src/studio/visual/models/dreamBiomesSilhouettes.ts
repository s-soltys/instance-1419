import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamEnvironmentFogConfig } from './dreamWalkModels';

export type SilhouetteBiomeId = 'robed_vigil_procession' | 'veiled_choir_amphitheater';
type Workshop = Parameters<typeof buildExtraBiome>[1];
type FigureSpec = { x: number; y: number; z: number; yaw: number; h: number; halo?: boolean };
const { PI, cos, sin, abs, asin, atan2, max, min, pow } = Math;
const sides = [-1, 1], V = THREE.Vector3, M = THREE.Matrix4, clamp = THREE.MathUtils.clamp;

const palette = `
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.56,.84,1.06),vec3(1.14,.74,.34),heat);
  vec3 pearl=mix(vec3(.76,.90,1.06),vec3(1.04,.88,.68),heat);`;

// Nocturnal veiled amber-pearl crescent eclipse over twilight cloud strata and ember dust.
const vigilSky = `
  vec3 zenith=mix(vec3(.006,.012,.028),vec3(.014,.009,.018),heat);
  vec3 lowGlow=mix(vec3(.042,.082,.152),vec3(.145,.068,.044),heat);
  vec3 c=zenith+lowGlow*exp(-y*4.2);
  vec2 sGrid=dome*152., sCell=floor(sGrid), sOff=fract(sGrid)-.18-.64*vec2(hash(sCell+5.),hash(sCell-9.));
  c+=pearl*smoothstep(.88,1.,hash(sCell))*exp(-dot(sOff,sOff)*96.)*smoothstep(.08,.45,y)*1.25;
  vec3 axis=normalize(vec3(0.,.245,-1.)), biteAxis=normalize(vec3(.036,.264,-1.));
  float r=length(d-axis), bite=length(d-biteAxis), az=bearingAngle(vec2(d.x,d.y-axis.y));
  float veilRay=.62+.42*n(vec2(az*10.,r*16.-t*.035));
  float crescent=(1.-smoothstep(.111,.118,r))*smoothstep(.095,.106,bite);
  c+=gold*(.32*exp(-abs(r-.118)*13.)*veilRay+.88*exp(-abs(r-.116)*82.));
  c=mix(vec3(.005,.006,.012),c,smoothstep(.110,.118,r));
  c+=pearl*crescent*2.35+gold*exp(-abs(r-.116)*260.)*1.15;
  vec2 str=vec2(d.x*3.1+d.z*1.5+t*.014,y*17.);
  str+=.42*vec2(n(str*.85),n(str*.9+13.));
  float bank=.54*n(str)+.30*n(str*2.4+t*.009)+.16*n(str*5.8);
  float strata=smoothstep(.34,.80,bank)*smoothstep(.01,.16,y)*(1.-smoothstep(.36,.74,y));
  vec3 cloudCol=mix(vec3(.014,.022,.042),vec3(.032,.020,.026),heat)+gold*(.18+.72*exp(-r*3.6))*bank;
  c=mix(c,cloudCol,strata*.78);
  vec2 eg=vec2(bearingAngle(d.xz)*24.,y*28.-t*.085), ec=floor(eg);
  vec2 ed=fract(eg)-.2-.6*vec2(hash(ec+3.),hash(ec-7.));
  float ember=exp(-dot(ed,ed)*72.)*smoothstep(.79,1.,hash(ec))*exp(-y*4.5);
  c+=gold*ember*(.95+.6*sin(t*1.6+hash(ec)*24.));
  if(cameraPosition.y<0. && d.z<0.){
    float sheen=n(vec2(d.x*16.,y*150.-t*.38));
    c+=gold*1.8*smoothstep(.38,.90,sheen)*exp(-abs(d.x)*8.-abs(y-.22)*3.8);
  }`;

// Opalescent twilight oculus dome with spiraling golden-silver incense ribbons overhead.
const choirSky = `
  vec3 indigo=mix(vec3(.016,.032,.068),vec3(.034,.022,.056),heat);
  vec3 opal=mix(vec3(.10,.20,.34),vec3(.24,.16,.24),heat);
  vec3 sheen=.5+.5*cos(y*7.+n(dome*4.+t*.02)*3.2+vec3(0.,1.7,3.4));
  vec3 c=mix(indigo,opal*(.68+.42*sheen),exp(-y*2.4));
  vec2 sGrid=dome*138., sCell=floor(sGrid), sOff=fract(sGrid)-.18-.64*vec2(hash(sCell+11.),hash(sCell-4.));
  c+=pearl*smoothstep(.87,1.,hash(sCell))*exp(-dot(sOff,sOff)*92.)*smoothstep(.10,.55,y);
  vec3 axis=normalize(vec3(0.,.74,-.67)), side=vec3(1.,0.,0.), upO=cross(axis,side);
  vec2 oq=vec2(dot(d,side),dot(d,upO));
  float orad=length(d-axis), oaz=bearingAngle(oq);
  float curl=n(vec2(oaz*3.2+t*.03,orad*6.5-t*.09))+.45*n(vec2(oaz*7.,orad*14.-t*.15));
  float rib1=exp(-abs(sin(oaz*5.+orad*11.-t*.22+curl*2.2))*9.5);
  float rib2=exp(-abs(sin(oaz*3.-orad*8.+t*.14+curl*1.8))*11.5);
  float env=smoothstep(.11,.28,orad)*smoothstep(.02,.20,y)*exp(-orad*1.12);
  c+=mix(pearl,gold,.5+.5*sin(oaz*2.+orad*5.))*(rib1*.52+rib2*.34)*(.46+.54*curl)*env;
  c*=.28+.72*smoothstep(.134,.148,orad);
  c+=pearl*(1.85*exp(-abs(orad-.145)*210.)+.36*exp(-abs(orad-.145)*26.));
  c+=gold*(.92*exp(-abs(orad-.192)*270.)+.22*exp(-abs(orad-.192)*32.))*(.72+.28*sin(oaz*6.-t*.18));`;

export function silhouetteAtmosphere(biome: string, hub: boolean) {
  const vigil = biome === 'robed_vigil_procession';
  if (!vigil && biome !== 'veiled_choir_amphitheater') return;
  const haze = new THREE.Color();
  const fog: DreamEnvironmentFogConfig = {
    color: vigil ? 0x2b2029 : 0x372d44, density: vigil ? .014 : .013, background: vigil ? 0x07070f : 0x0a0b18,
    sunPosition: vigil ? [-3, 9, -16] : [2, 14, -10],
    sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const sky = `${palette}
    vec3 d=normalize(ray); float y=max(0.,d.y); vec2 dome=d.xz/(1.+y);
    ${vigil ? vigilSky : choirSky}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.085,y)),1.);`;

  function build(w: Workshop) {
    if (vigil) vigilProcession(w, hub);
    else choirAmphitheater(w, hub);
    const sun = new THREE.Color(), top = new THREE.Color(), floor = new THREE.Color();
    const paints = [
      [haze, vigil ? 0x1a283d : 0x1c2f47, fog.color], [sun, vigil ? 0xb5deff : 0xc2e6ff, vigil ? 0xffc985 : 0xffdfad],
      [top, vigil ? 0xa2bfde : 0xb0cce8, vigil ? 0xcbb4cf : 0xdccce8], [floor, vigil ? 0x17253a : 0x182940, vigil ? 0x321c18 : 0x342336],
      [w.stone.color, vigil ? 0x586b82 : 0x647a94, vigil ? 0x52454a : 0x5e5468],
      [w.basalt.color, vigil ? 0x152033 : 0x142032, vigil ? 0x1b1720 : 0x1a1624],
      [w.brass.color, vigil ? 0x9ec6e8 : 0xa9d2f0, vigil ? 0xe8a756 : 0xebba75],
      [w.brass.emissive, vigil ? 0x0a1c36 : 0x0b1f38, vigil ? 0x502305 : 0x4a290b],
      [w.gold.color, vigil ? 0x8fd6ff : 0x9ce0ff, vigil ? 0xffbe5c : 0xffd280],
      [fog.waterTint, vigil ? 0x89a9c8 : 0x9bb8d8, vigil ? 0x9c8b99 : 0xb6a8cc],
      [fog.waterGlow, vigil ? 0x081326 : 0x09162b, vigil ? 0x160d18 : 0x161128],
    ] as const;
    const tones = paints.map(([target, a, b]) => [target, new THREE.Color(a), new THREE.Color(b)] as const);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h, .28, .9);
      for (const [target, a, b] of tones) target.lerpColors(a, b, k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex();
      fog.hemiSky = top.getHex();
      fog.hemiGround = floor.getHex();
      fog.sunIntensity = (vigil ? 2.15 : 2.35) + k * .52;
      fog.hemiIntensity = vigil ? 1.08 : 1.18;
    };
  }
  return { sky, fog, haze, build };
}

function field(w: Workshop, geo: THREE.BufferGeometry, mat: THREE.Material, poses: THREE.Matrix4[]) {
  const mesh = new THREE.InstancedMesh(geo, mat, poses.length);
  poses.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.frustumCulled = false;
  w.root.add(mesh);
}

function install(w: Workshop, form: THREE.Group, bases: THREE.Matrix4[]) {
  w.batch(form);
  for (const part of form.children) if (part instanceof THREE.Mesh) field(w, part.geometry, part.material, bases);
}

function pose(x: number, y: number, z: number, yaw: number, sx: number, sy = sx, sz = sx) {
  return new M().makeRotationY(yaw).scale(new V(sx, sy, sz)).setPosition(x, y, z);
}

// Sculptural monolithic robed silhouette (unit height 0..1): fluted cloak, layered shoulder mantle,
// overhanging hood cowl, deep wiped-memory face void. Strictly no legs, feet, or facial features.
function buildRobeForm(w: Workshop, mat: THREE.ShaderMaterial): THREE.Group {
  const form = new THREE.Group();
  const sculpt = (pts: number[][], segs: number, deform: (x: number, y: number, z: number) => [number, number, number, number]) => {
    const geo = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const [nx, ny, nz, tag] = deform(pos.getX(i), pos.getY(i), pos.getZ(i));
      pos.setXYZ(i, nx, ny, nz);
      uv.setXY(i, tag, clamp(ny, 0, 1));
    }
    geo.computeVertexNormals();
    w.put(form, mat, geo);
  };
  sculpt([[.182, 0], [.162, .09], [.136, .22], [.112, .39], [.098, .55], [.126, .69], [.134, .76], [.088, .81], [.054, .845]], 32, (x, y, z) => {
    const ang = atan2(z, x), low = pow(1 - min(1, y / .78), 1.35);
    const flute = 1 + (.098 * sin(ang * 6 + y * 2.6) + .052 * sin(ang * 10 - y * 3.8) + .024 * cos(ang * 14 + y * 2.1)) * (.24 + .76 * low);
    return [x * flute, y, z * flute * (.74 + .28 * low) + (z < 0 ? -.105 * low * low : 0), .15];
  });
  sculpt([[.162, .52], [.156, .60], [.150, .68], [.140, .76], [.088, .812], [.056, .84]], 26, (x, y, z) => {
    const ang = atan2(z, x), dip = -.068 * cos(ang - .28) * (1 - clamp((y - .52) / .32, 0, 1)), wave = 1 + .064 * sin(ang * 7 + .8);
    return [x * wave * 1.04, y + dip, z * wave * .76, .54];
  });
  sculpt([[.058, .80], [.082, .855], [.086, .912], [.070, .96], [.042, .988], [.016, .998], [.002, 1.0]], 24, (x, y, z) => {
    const crown = clamp((y - .80) / .20, 0, 1), zShift = .034 * sin(crown * PI) - .028 * crown * crown;
    const isVoid = z > .022 && y > .832 && y < .952 && abs(x) < .058;
    return [x * .88, y, (isVoid ? z * .44 : z * 1.12) + zShift, isVoid ? .92 : .38];
  });
  return form;
}

function robeMaterial(w: Workshop): THREE.ShaderMaterial {
  const mat = w.shader(`${palette}
    float h=clamp(v.y,0.,1.), hemFade=smoothstep(0.,.22,h);
    if(hemFade<.015)discard;
    vec3 N=normalize(gl_FrontFacing?face:-face), V=normalize(cameraPosition-p);
    float fres=pow(1.-abs(dot(N,V)),3.1);
    vec3 core=mix(vec3(.014,.022,.042),vec3(.032,.019,.016),heat);
    float cloth=.84+.16*n(vec2((p.x+p.z)*5.2+seed,h*16.));
    float key=max(0.,dot(N,normalize(vec3(-.25,.62,-.74)))*.55+.45);
    float trim=smoothstep(.46,.52,v.x)*(1.-smoothstep(.58,.66,v.x))*exp(-abs(h-.52)*46.);
    float isVoid=smoothstep(.84,.91,v.x);
    vec3 voidCol=mix(vec3(.006,.010,.020),vec3(.012,.007,.007),heat)+gold*fres*.24;
    vec3 c=mix(core*cloth*(.44+.62*key)+gold*(fres*1.38+trim*.56)+pearl*fres*fres*.46,voidCol,isVoid);
    c=mix(c,haze*1.12+gold*.22,(1.-smoothstep(0.,.24,h))*hemFade*.62);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),clamp(hemFade*(.94+.06*fres),0.,.98));`, `
    float hem=pow(1.-clamp(v.y,0.,1.),2.);
    vec3 wp=(instanceMatrix*vec4(p,1.)).xyz;
    wp.x+=sin(t*1.3+wp.x*1.6+wp.z*.85+wp.y*3.5)*hem*.08;
    wp.z+=cos(t*.92+wp.z*1.3-wp.x*.7+wp.y*2.6)*hem*.055;
    wp.y+=sin(t*.65+float(gl_InstanceID)*1.73)*.022;
    p=wp; face=mat3(instanceMatrix)*normal; seed=float(gl_InstanceID)*1.618;`, 'alpha', 'varying vec3 face; varying float seed;');
  mat.side = THREE.DoubleSide;
  mat.depthWrite = true;
  mat.forceSinglePass = true;
  return mat;
}

function halos(w: Workshop, figs: FigureSpec[]) {
  const elders = figs.filter((f) => f.halo);
  if (!elders.length) return;
  const mat = w.shader(`${palette}
    float taper=sin(v.x*3.14159), pulse=.74+.26*sin(t*1.15+v.x*8.+seed);
    gl_FragColor=vec4(mix(gold,pearl,.45)*pulse,taper*.58*exp(-dist*.016));`, `
    seed=float(gl_InstanceID)*1.91; p.y+=sin(t*.65+seed)*.02; p=(instanceMatrix*vec4(p,1.)).xyz;`, 'add', 'varying float seed;');
  mat.forceSinglePass = true;
  const geo = new THREE.TorusGeometry(.16, .0045, 6, 36, PI * 1.32);
  field(w, geo, mat, elders.map((f) => pose(f.x - sin(f.yaw) * .09 * f.h, f.y + f.h * .92, f.z - cos(f.yaw) * .09 * f.h, f.yaw, f.h)
    .multiply(new M().makeRotationZ(-PI * .16))));
}

function embers(w: Workshop, hub: boolean, choir: boolean) {
  const pos: number[] = [], seeds: number[] = [];
  for (let i = 0; i < (choir ? 1400 : 1650); i++) {
    const a = w.rand() * PI * 2, r = (choir ? 10 : 6.5) + w.rand() * (hub ? 24 : 18);
    pos.push(hub ? cos(a) * r : (w.rand() < .5 ? -1 : 1) * (5.8 + w.rand() * 17), .25 + w.rand() * 13, hub ? sin(a) * r : -32 + w.rand() * 88);
    seeds.push(w.rand(), w.rand());
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(seeds, 2));
  const mat = w.shader(`${palette}
    vec2 q=gl_PointCoord-.5;
    float dotGlow=exp(-dot(q,q)*22.)*(.68+.32*sin(t*1.5+v.y*48.));
    gl_FragColor=vec4(mix(gold,pearl,step(.58,v.y))*1.45,dotGlow*fade*exp(-dist*.018));`, `
    float ph=v.y*62.83, cyc=fract(v.x+t*(.028+.022*v.y));
    p.y=mod(p.y+t*(.22+.26*v.y),13.5);
    p.xz+=vec2(sin(t*.32+ph+p.y*.35),cos(t*.27+ph))*${choir ? '.85' : '.52'};
    fade=sin(p.y*.232)*(.42+.58*sin(cyc*3.14159));
    gl_PointSize=clamp(54.*(.55+v.y)/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.8,6.5);`, 'add', 'varying float fade;');
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  w.root.add(pts);
}

function vigilProcession(w: Workshop, hub: boolean) {
  const figs: FigureSpec[] = [], orbs: THREE.Matrix4[] = [], steles: THREE.Matrix4[] = [];
  if (hub) {
    for (let arm = 0; arm < 4; arm++) {
      const a = arm * PI / 2;
      for (const s of sides) {
        for (const [sd, al, h, halo] of [[5.8, -12.4, 2.32, false], [6.4, -18.8, 2.82, true], [7.1, -25.4, 3.38, true]] as const) {
          const lx = s * sd, x = lx * cos(a) + al * sin(a), z = al * cos(a) - lx * sin(a);
          figs.push({ x, y: .08, z, yaw: atan2(al * sin(a) - x, al * cos(a) - z) - s * .14, h, halo });
        }
        for (const [sd, al, sh] of [[10.8, -15.5, .86], [12.4, -27.5, 1.12]] as const) {
          const lx = s * sd, x = lx * cos(a) + al * sin(a), z = al * cos(a) - lx * sin(a);
          steles.push(pose(x, 0, z, atan2(-x, -z), 1, sh, 1));
        }
      }
    }
  } else {
    for (let i = 0; i < 10; i++) {
      const z = -18 + i * 8, cx = w.walkBounds.kind === 'corridor' && z >= 0 && z <= 46 ? w.walkBounds.curveFn(z) : 0;
      const off = w.stairs && abs(z - 16) < 7 ? 9.8 : 6.2 + (i % 3) * .55, h = 3.45 - (i / 9) * 1.15;
      for (const s of sides) {
        const x = s > 0 ? max(cx + off, off) : min(cx - off, -off);
        figs.push({ x, y: .08, z, yaw: atan2(cx - x, 2.2), h, halo: i % 2 === 0 });
      }
    }
    for (let i = 0; i < 7; i++) {
      const z = -22 + i * 12, sh = .82 + .34 * (1 - i / 6);
      for (const s of sides) steles.push(pose(s * (13.4 + (i % 2) * 2.2), 0, z, -s * PI * .45, 1, sh, 1));
    }
  }
  for (const f of figs) orbs.push(pose(f.x + sin(f.yaw) * .52 + cos(f.yaw) * .32, f.y + f.h * .68, f.z + cos(f.yaw) * .52 - sin(f.yaw) * .32, f.yaw, 1));
  const zSov = hub ? -34 : -36;
  figs.push({ x: 0, y: .08, z: zSov, yaw: 0, h: 7.5, halo: true });
  install(w, buildRobeForm(w, robeMaterial(w)), figs.map((f) => pose(f.x, f.y, f.z, f.yaw, f.h)));
  halos(w, figs);

  // Suspended brass-amber incense lantern halo hovering beside each vigil figure's shoulder.
  const lantern = new THREE.Group();
  w.ring(lantern, w.brass, .19, .018, 0, 0, 0).rotation.y = .4;
  w.ring(lantern, w.brass, .15, .012, 0, 0, 0).rotation.x = PI / 2;
  w.ball(lantern, w.gold, .075, 0, 0, 0);
  const aura = w.shader(`${palette}
    float d=length(v-.5)*2., glow=exp(-d*d*9.)+.24*pow(max(0.,1.-d),3.);
    gl_FragColor=vec4(mix(gold,pearl,.35)*1.45,glow*(.76+.24*sin(t*1.4+seed))*exp(-dist*.018));`, `
    seed=float(gl_InstanceID)*2.31; p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*position;`, 'add', 'varying float seed;');
  aura.forceSinglePass = true;
  w.put(lantern, aura, new THREE.PlaneGeometry(1.55, 1.55));
  w.repeat(w, lantern, orbs.length, (o, i, t) => {
    o.position.setFromMatrixPosition(orbs[i]);
    o.position.y += .10 * sin(t * .75 + i * 2.31);
    o.rotation.y = t * .28 + i;
  });

  // Tall minimal basalt vigil steles with vertical luminous gold light-slits.
  const slit = w.shader(`${palette}
    float edge=exp(-abs(v.x-.5)*14.)*smoothstep(0.,.06,v.y)*(1.-smoothstep(.94,1.,v.y));
    gl_FragColor=vec4(mix(gold,pearl,.4)*2.1*(.82+.18*sin(t*.85+p.y*.55+seed)),edge*exp(-dist*.014));`, `
    seed=float(gl_InstanceID)*1.7; p=(instanceMatrix*vec4(p,1.)).xyz;`, 'add', 'varying float seed;');
  slit.forceSinglePass = true;
  const stele = new THREE.Group();
  w.bevel(stele, w.basalt, 1.32, 11.4, .92, 0, 5.5, 0, .06);
  w.bevel(stele, w.brass, 1.44, .16, 1.04, 0, .35, 0, .03);
  w.bevel(stele, w.brass, 1.38, .12, .98, 0, 11.15, 0, .02);
  w.put(stele, slit, new THREE.PlaneGeometry(.16, 9.8), 0, 5.8, .48);
  install(w, stele, steles);

  // Twin gossamer light-veils rising behind the 7.5m Veiled Sovereign's shoulders.
  const veilMat = w.shader(`${palette}
    float silk=.55+.45*sin(v.x*34.+v.y*6.-t*.38+n(v*6.)*2.4);
    float edge=sin(v.x*3.14159)*smoothstep(0.,.18,v.y)*(1.-smoothstep(.65,1.,v.y));
    gl_FragColor=vec4(mix(gold,pearl,v.y*.65)*(exp(-abs(v.x-.5)*9.)+.35*silk),edge*(.22+.36*silk)*exp(-dist*.011));`, `
    float lift=smoothstep(.08,1.,v.y);
    p.z+=sin(t*.55+v.y*4.+p.x*.9)*.34*lift; p.x+=cos(t*.42+v.y*3.)*.22*lift;`, 'add');
  veilMat.forceSinglePass = true;
  for (const s of sides) {
    const sheet = new THREE.PlaneGeometry(3.2, 12.6, 12, 28), sp = sheet.attributes.position, suv = sheet.attributes.uv;
    for (let i = 0; i < sp.count; i++) {
      const u = suv.getY(i);
      sp.setXYZ(i, sp.getX(i) + s * (.65 * u + .45 * u * u), sp.getY(i), sp.getZ(i) - .9 * sin(u * PI));
    }
    sheet.computeVertexNormals();
    w.put(w.root, veilMat, sheet, s * 2.15, 6.7, zSov - 1.25).rotation.y = -s * .28;
  }
  embers(w, hub, false);
}

function choirAmphitheater(w: Workshop, hub: boolean) {
  const elev = [.28, .92, 1.66, 2.48], figs: FigureSpec[] = [], mistPoses: THREE.Matrix4[] = [];
  if (hub) {
    const radii = [14.5, 18.4, 22.4, 26.5], quad = new THREE.Group();
    for (let tier = 0; tier < 4; tier++) {
      const r = radii[tier], rIn = r - 1.92, a0 = asin(5.3 / rIn), a1 = PI / 2 - a0, arc = new THREE.Shape();
      arc.absarc(0, 0, r + 1.92, a0, a1, false);
      arc.absarc(0, 0, rIn, a1, a0, true);
      arc.closePath();
      const slab = new THREE.ExtrudeGeometry(arc, { depth: elev[tier] + .28, bevelEnabled: false, curveSegments: 32 }).rotateX(-PI / 2);
      w.put(quad, w.basalt, slab, 0, -.28, 0);
      w.put(quad, w.gold, new THREE.TorusGeometry(rIn + .04, .032, 5, 36, a1 - a0).rotateZ(a0).rotateX(-PI / 2), 0, elev[tier] + .02, 0);
    }
    install(w, quad, [0, 1, 2, 3].map((q) => pose(0, 0, 0, q * PI / 2, 1)));
    const tierAngles = [[.58, .99], [.48, 1.09], [.40, 1.17], [.34, .785, 1.23]];
    for (let q = 0; q < 4; q++) {
      const baseA = q * PI / 2;
      for (let tier = 0; tier < 4; tier++) {
        tierAngles[tier].forEach((la, k) => {
          const a = baseA + la, x = cos(a) * radii[tier], z = -sin(a) * radii[tier];
          figs.push({ x, y: elev[tier] + .04, z, yaw: atan2(-x, -z) + (k - .5) * .05, h: 1.88 + tier * .34 + (k % 2) * .16, halo: tier >= 2 });
        });
      }
      for (let k = 0; k < 4; k++) mistPoses.push(pose(cos(baseA + .28 + k * .33) * 29.2, 7.2, -sin(baseA + .28 + k * .33) * 29.2, baseA + .28 + k * .33, 1));
    }
  } else {
    const xs = [10.2, 13.4, 16.8, 20.2], bank = new THREE.Group();
    for (let tier = 0; tier < 4; tier++) {
      const h = elev[tier] + .28;
      w.bevel(bank, w.basalt, 3.25, h, 68, xs[tier], -.28 + h / 2, 0, .05);
      w.bevel(bank, w.gold, .055, .045, 67.8, xs[tier] - 1.58, elev[tier] + .02, 0, .01);
    }
    install(w, bank, [pose(0, 0, 18, 0, 1), pose(0, 0, 18, PI, 1)]);
    const tierZs = [[-6, 9, 25, 41], [-12, 1, 14, 28, 42], [-14, -1, 13, 27, 44], [-10, 6, 23, 39]];
    for (const s of sides) {
      for (let tier = 0; tier < 4; tier++) {
        tierZs[tier].forEach((z, k) => {
          figs.push({ x: s * xs[tier], y: elev[tier] + .04, z, yaw: atan2(-s * xs[tier], z > 18 ? -3 : 3), h: 1.86 + tier * .36 + (k % 2) * .14, halo: tier >= 2 });
        });
      }
      for (let k = 0; k < 8; k++) mistPoses.push(pose(s * 22.8, 7.2, -14 + k * 9, s * .4, 1));
    }
  }
  install(w, buildRobeForm(w, robeMaterial(w)), figs.map((f) => pose(f.x, f.y, f.z, f.yaw, f.h)));
  halos(w, figs);

  // Delicate rising mist pillars ringing the outer amphitheater rim.
  const mistMat = w.shader(`${palette}
    vec2 uvM=vec2(v.x*3.2+seed,v.y*4.5-t*.13);
    float wisp=.58*n(uvM+n(uvM*.85))+.42*n(uvM*2.6-t*.08);
    float shape=pow(sin(v.x*3.14159),2.)*smoothstep(0.,.18,v.y)*(1.-smoothstep(.52,1.,v.y));
    gl_FragColor=vec4(mix(haze*1.2,mix(pearl,gold,.45),.42+.35*wisp),shape*(.12+.26*wisp)*exp(-dist*.015));`, `
    seed=float(gl_InstanceID)*2.17; p.x+=sin(t*.4+v.y*3.2+seed)*.26*v.y; p=(instanceMatrix*vec4(p,1.)).xyz;`, 'add', 'varying float seed;');
  mistMat.forceSinglePass = true;
  const colForm = new THREE.Group();
  w.put(colForm, mistMat, new THREE.PlaneGeometry(4.4, 15.2, 4, 16));
  w.put(colForm, mistMat, new THREE.PlaneGeometry(4.4, 15.2, 4, 16)).rotation.y = PI / 2;
  install(w, colForm, mistPoses);
  embers(w, hub, true);
}

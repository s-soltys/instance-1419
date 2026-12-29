import * as THREE from 'three';
import type { buildExtraBiome } from './dreamBiomesExtra';
import type { DreamBiomeId, DreamEnvironmentFogConfig } from './dreamWalkModels';

type Workshop = Parameters<typeof buildExtraBiome>[1];
type Site = [x: number, z: number, yaw: number];
const { PI, sin, cos, abs } = Math;
const TAU = PI * 2;
const SIDES = [-1, 1];
const INST = 'p=(instanceMatrix*vec4(p,1.)).xyz;';

const PAL = `
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`;

const DUNE_SKY = `
  vec3 ochre=mix(vec3(.16,.30,.58),vec3(.96,.46,.14),heat);
  vec3 dusk=mix(vec3(.02,.04,.12),vec3(.14,.05,.02),heat);
  vec2 wind=vec2(d.x*2.4+t*.014,y*14.)+n(dome*5.5)*.6;
  float sandCloud=smoothstep(.32,.86,.65*n(wind)+.35*n(wind*2.8));
  vec3 c=mix(dusk,ochre,exp(-y*3.4)*(.68+.42*sandCloud))+gilt*.62*exp(-y*11.);
  vec3 sunDir=normalize(vec3(-.14,.26,-1.));
  float sr=length(d-sunDir), sLimb=abs(sr-.162);
  vec3 haloCol=mix(vec3(.52,.82,1.),vec3(1.,.58,.18),heat);
  c+=haloCol*(.88*exp(-sr*4.2)+.95*exp(-sLimb*28.));
  float disk=smoothstep(.159,.165,sr);
  vec3 core=mix(vec3(.08,.12,.22),vec3(.24,.09,.03),heat)+pearl*1.4*exp(-sLimb*95.);
  c=mix(core,c,disk)+pearl*1.65*exp(-sLimb*240.);
  vec3 moonDir=normalize(vec3(.34,.44,-.86));
  float mr=length(d-moonDir);
  c=mix(mix(vec3(.04,.07,.16),vec3(.32,.18,.12),heat)+pearl*.9*smoothstep(.046,.056,length(d-moonDir+vec3(-.014,.008,0.))),c,smoothstep(.048,.051,mr));`;

const TRISOL_SKY = `
  vec3 c=vec3(.008,.012,.038)+mix(vec3(.08,.16,.38),vec3(.24,.10,.16),heat)*exp(-y*4.2);
  vec3 s1=normalize(vec3(-.26+.11*sin(t*.12),.34+.06*cos(t*.09),-.92));
  vec3 s2=normalize(vec3(.24+.09*cos(t*.15),.28+.08*sin(t*.13),-.94));
  vec3 s3=normalize(vec3(.02+.16*sin(t*.08+1.8),.46+.07*cos(t*.11),-.88));
  float r1=length(d-s1), r2=length(d-s2), r3=length(d-s3);
  vec3 col1=mix(vec3(.78,.94,1.),vec3(1.,.86,.56),heat);
  vec3 col2=mix(vec3(.42,.66,1.),vec3(1.,.28,.14),heat);
  vec3 col3=vec3(.46,.82,1.);
  c+=col1*(.85*exp(-r1*7.5)+1.9*exp(-r1*42.)+2.2*(1.-smoothstep(.042,.047,r1)));
  c+=col2*(.72*exp(-r2*8.2)+1.6*exp(-r2*48.)+2.0*(1.-smoothstep(.032,.036,r2)));
  c+=col3*(.64*exp(-r3*9.0)+1.5*exp(-r3*54.)+1.9*(1.-smoothstep(.026,.030,r3)));
  float syz=exp(-abs(d.y-.34)*16.)*.32;
  c+=mix(col3,col1,.5)*syz;
  vec2 sg=dome*112., sc=floor(sg), sq=fract(sg)-.5;
  c+=pearl*smoothstep(.935,1.,hash(sc))*exp(-dot(sq,sq)*96.)*1.2;`;

const SOPHON_SKY = `
  vec3 c=vec3(.004,.008,.028)+mix(vec3(.05,.15,.34),vec3(.12,.08,.22),heat)*exp(-y*3.8);
  float a=bearingAngle(d.xz)+t*.022;
  float rad=length(dome);
  float ring1=exp(-abs(fract(rad*9.5-t*.03)-.5)*48.);
  float ring2=exp(-abs(fract(rad*24.+t*.02)-.5)*64.)*.45;
  float spokes=exp(-abs(sin(a*18.))*36.)*smoothstep(.12,.85,rad);
  float micro=exp(-abs(sin(a*72.+floor(rad*14.)*.7))*44.)*.52;
  float node=smoothstep(.88,1.,hash(floor(vec2(a*18./6.283,rad*14.))))*ring1;
  vec3 traceCol=mix(vec3(.26,.82,1.),gilt,.5+.5*sin(rad*16.-t*.6));
  c+=traceCol*(ring1*.62+ring2*.38+spokes*.42+micro*.28)*smoothstep(.02,.28,y);
  c+=pearl*node*1.6;
  float eyeR=abs(rad-.34);
  c+=pearl*(1.5*exp(-eyeR*180.)+.45*exp(-eyeR*26.));`;

const SOLARIS_SKY = `
  vec3 c=vec3(.005,.010,.032)+mix(vec3(.04,.16,.36),vec3(.18,.11,.06),heat)*exp(-y*3.6);
  float a=bearingAngle(d.xz);
  float str=exp(-abs(sin(a*36.+sin(y*6.+t*.2)*.4))*42.)*smoothstep(.05,.65,y);
  float bars=exp(-abs(fract(y*14.-t*.04)-.5)*46.)*.26;
  float vort=exp(-abs(length(dome)-.28)*24.)*(.5+.5*sin(a*8.-t*.5));
  vec3 oceanGlow=mix(vec3(.22,.78,1.),vec3(1.,.68,.26),heat);
  c+=oceanGlow*(str*.58+bars*.35+vort*.75)+pearl*exp(-y*12.)*.42;
  vec2 sg=dome*104., sc=floor(sg), sq=fract(sg)-.5;
  c+=pearl*smoothstep(.92,1.,hash(sc))*exp(-dot(sq,sq)*88.);`;

export type SciFiBiomeId =
  | 'dune_monolith_sea'
  | 'trisol_syzygy_plain'
  | 'sophon_sky_lattice'
  | 'solaris_memory_tesseract';

const SCIFI_IDS = new Set<string>([
  'dune_monolith_sea', 'trisol_syzygy_plain', 'sophon_sky_lattice', 'solaris_memory_tesseract',
]);

export function scifiAtmosphere(biome: DreamBiomeId, hub: boolean) {
  if (!SCIFI_IDS.has(biome)) return undefined;
  const kind = biome as SciFiBiomeId;
  const haze = new THREE.Color();
  const fogHex = kind === 'dune_monolith_sea' ? 0xc27842
    : kind === 'trisol_syzygy_plain' ? 0x5c4166
      : kind === 'sophon_sky_lattice' ? 0x1c3458 : 0x3b2c44;
  const fog: DreamEnvironmentFogConfig = {
    color: fogHex, density: kind === 'dune_monolith_sea' ? 0.017 : 0.013, background: 0x070a18,
    sunPosition: kind === 'dune_monolith_sea' ? [-4, 6, -12] : [2, 9, -11],
    sunColor: 0, sunIntensity: 0, hemiSky: 0, hemiGround: 0, hemiIntensity: 0,
    waterTint: new THREE.Color(), waterGlow: new THREE.Color(),
  };
  const body = kind === 'dune_monolith_sea' ? DUNE_SKY
    : kind === 'trisol_syzygy_plain' ? TRISOL_SKY
      : kind === 'sophon_sky_lattice' ? SOPHON_SKY : SOLARIS_SKY;
  const sky = `${PAL}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${body}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);`;

  function build(w: Workshop) {
    const sites: Site[] = [];
    for (const s of SIDES) {
      if (hub) {
        for (const k of SIDES) sites.push([s * 15, k * 21, s > 0 ? PI : 0], [s * 21, k * 15, (k * PI) / 2]);
      } else {
        for (let i = 0; i < 5; i++) {
          const z = 40 - i * 12 + (w.stairs ? 1.5 * sin((i * PI) / 2) : 0);
          sites.push([s * (i === 2 && w.stairs ? 17.8 : 14.4), z, s > 0 ? PI : 0]);
        }
      }
    }
    if (kind === 'dune_monolith_sea') buildDuneMonoliths(w, sites, hub);
    else if (kind === 'trisol_syzygy_plain') buildTrisolFlats(w, sites, hub);
    else if (kind === 'sophon_sky_lattice') buildSophonVault(w, sites);
    else buildSolarisTesseract(w, sites);

    const sun = new THREE.Color(), zen = new THREE.Color(), grd = new THREE.Color();
    const warmSun = kind === 'dune_monolith_sea' ? 0xffbe74 : kind === 'trisol_syzygy_plain' ? 0xffcf9e : kind === 'sophon_sky_lattice' ? 0xb4e4ff : 0xffd288;
    const warmWater = kind === 'dune_monolith_sea' ? 0xffcf9e : kind === 'sophon_sky_lattice' ? 0xa6dcff : 0xf4d6c4;
    const warmGlow = kind === 'dune_monolith_sea' ? 0x381908 : kind === 'sophon_sky_lattice' ? 0x0a1c36 : 0x1e1124;
    const paints = [
      [haze, 0x203660, fogHex], [sun, 0xb8dcff, warmSun],
      [zen, 0xa8c6ff, kind === 'dune_monolith_sea' ? 0xf8c694 : 0xc0d2f8],
      [grd, 0x263458, kind === 'dune_monolith_sea' ? 0x8a4822 : 0x423254],
      [w.stone.color, 0x6c82a4, kind === 'dune_monolith_sea' ? 0x8f6642 : 0x404a62],
      [w.basalt.color, 0x1d2b48, kind === 'dune_monolith_sea' ? 0x382418 : 0x181c2e],
      [w.brass.color, 0xb2d8ff, 0xe8a454], [w.brass.emissive, 0x122848, 0x4c1d06],
      [w.gold.color, 0xa8e0ff, 0xffbe62], [fog.waterTint, 0x9ed4ff, warmWater],
      [fog.waterGlow, 0x08142e, warmGlow],
    ] as const;
    const tones = paints.map(([target, a, b]) => [target, new THREE.Color(a), new THREE.Color(b)] as const);
    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h, 0.28, 0.9);
      for (const [target, a, b] of tones) target.lerpColors(a, b, k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex(); fog.hemiSky = zen.getHex(); fog.hemiGround = grd.getHex();
      fog.sunIntensity = 1.85 + k * 0.65; fog.hemiIntensity = 1.15;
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

// 21 · Singing Amber Megalith Basin (Dune-inspired monumental brutalism + glowing sand dunes)
function buildDuneMonoliths(w: Workshop, sites: Site[], hub: boolean) {
  const form = new THREE.Group();
  // Massive stepped brutalist sloped basalt ziggurat tower + solar slit + brass crown
  const slitMat = w.shader(`${PAL}
    float pulse=.72+.28*sin(t*1.2-v.y*6.);
    gl_FragColor=vec4(mix(gilt,pearl,pulse*.5)*1.5,1.);`, INST, 'solid');
  w.bevel(form, w.basalt, 4.4, 2.2, 4.8, 0, 1.0, 0, 0.14);
  w.bevel(form, w.basalt, 3.6, 5.8, 4.0, -0.35, 4.8, 0, 0.12);
  w.bevel(form, w.basalt, 2.7, 7.6, 3.1, -0.75, 11.2, 0, 0.1);
  w.bevel(form, w.stone, 2.1, 4.8, 2.5, -1.0, 16.8, 0, 0.08);
  // Narrow glowing vertical solar-slit carved down the monument face
  w.put(form, slitMat, new THREE.BoxGeometry(0.14, 14.5, 0.34), 1.48, 9.2, 0);
  // Monumental brushed-brass wind-organ crown ring framing the top
  w.ring(form, w.brass, 2.15, 0.11, -1.0, 19.6, 0);
  w.ring(form, w.gold, 1.82, 0.032, -1.0, 19.6, 0);
  for (const s of SIDES) w.bevel(form, w.brass, 0.18, 16.2, 0.18, 1.32, 8.6, s * 1.45, 0.04);

  const poses = sites.map(([x, z, yaw], i) =>
    new THREE.Matrix4().makeRotationY(yaw + 0.12 * sin(i * 1.7))
      .multiply(new THREE.Matrix4().makeScale(1, 0.86 + (i % 3) * 0.16, 1))
      .setPosition(x, 0, z)
  );
  w.batch(form);
  for (const part of form.children) if (part instanceof THREE.Mesh) field(w, part.geometry, part.material, poses);

  // Sculpted wind-rippled golden sand-dune mounds along outer perimeter
  const duneGeo = new THREE.ConeGeometry(8.5, 3.4, 24, 6);
  const dp = duneGeo.attributes.position;
  for (let i = 0; i < dp.count; i++) {
    const px = dp.getX(i), py = dp.getY(i), pz = dp.getZ(i);
    dp.setY(i, py + 0.22 * sin(px * 1.4 + pz * 0.8) * (1 - abs(py) / 2.2));
  }
  duneGeo.computeVertexNormals();
  const duneMat = w.shader(`${PAL}
    float rip=.5+.5*sin(p.x*5.2+p.z*2.8+n(p.xz*.8)*3.);
    vec3 sand=mix(vec3(.24,.36,.58),vec3(.88,.54,.22),heat)*(.52+.48*rip);
    sand+=pearl*pow(rip,5.)*.42;
    gl_FragColor=vec4(mix(haze,sand,exp(-.00024*dist*dist)),1.);`, INST, 'solid');
  const dunePoses = sites.map(([x, z, yaw], i) =>
    new THREE.Matrix4().makeRotationY(yaw).setPosition(x + (x > 0 ? 7.5 : -7.5), 0.7 + (i % 2) * 0.4, z + (i % 3 - 1) * 3)
  );
  field(w, duneGeo, duneMat, dunePoses);

  // Drifting luminescent amber spice-motes curling across the desert air
  const moteMat = w.shader(`${PAL}
    float d=length(v-.5);
    float a=(1.-smoothstep(.12,.5,d))*fade*exp(-.0004*dist*dist);
    gl_FragColor=vec4(mix(gilt,pearl,seed)*1.55,a);`, `
    float id=float(gl_InstanceID), age=fract(id*.618+t*(.06+.02*sin(id)));
    seed=fract(id*.3819); fade=smoothstep(0.,.12,age)*(1.-smoothstep(.88,1.,age));
    vec3 c0=instanceMatrix[3].xyz;
    c0.x+=sin(t*.42+id)*1.6+age*4.2; c0.y+=.6+age*9.5+sin(t*.9+id)*.6; c0.z+=cos(t*.36+id)*1.4;
    p=c0+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`, 'add', 'varying float fade,seed;');
  const motes = Array.from({ length: 840 }, (_, i) => {
    const z = hub ? SIDES[i % 2] * (8 + 22 * w.rand()) : 56 * w.rand() - 8;
    const x = SIDES[(i >> 1) % 2] * (8.2 + (hub ? 18 : 11) * w.rand());
    const r = 0.08 + 0.16 * w.rand();
    return new THREE.Matrix4().makeScale(r, r, r).setPosition(x, 0, z);
  });
  field(w, new THREE.PlaneGeometry(), moteMat, motes);
}

// 22 · Three-Sun Syzygy Mirror Flats (Three-Body chaotic pendulums + seamless chrome teardrops)
function buildTrisolFlats(w: Workshop, sites: Site[], hub: boolean) {
  const gantry = new THREE.Group();
  // Colossal obsidian A-frame chaotic-era pendulum arches flanking the salt-flat water
  for (const s of SIDES) {
    const leg = w.bevel(gantry, w.basalt, 0.72, 17.5, 0.85, 0, 8.4, s * 2.8, 0.08);
    leg.rotation.x = -s * 0.14;
    w.bevel(gantry, w.brass, 0.12, 16.5, 0.12, 0.36, 8.4, s * 2.4, 0.02);
  }
  w.bevel(gantry, w.basalt, 1.1, 0.9, 6.2, 0, 16.6, 0, 0.08);
  w.ring(gantry, w.brass, 1.15, 0.08, 0, 16.6, 0);
  w.ring(gantry, w.gold, 0.92, 0.024, 0, 16.6, 0);
  const archPoses = sites.map(([x, z, yaw]) => new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z));
  w.batch(gantry);
  for (const part of gantry.children) if (part instanceof THREE.Mesh) field(w, part.geometry, part.material, archPoses);

  // Live swinging gilded bronze pendulums suspended inside every gantry
  const pend = new THREE.Group();
  w.put(pend, w.brass, new THREE.CylinderGeometry(0.035, 0.035, 11.4, 8), 0, -5.7, 0);
  w.spin(pend, w.brass, 0, -11.6, 0, [[0, -1.1], [0.95, -0.2], [1.05, 0.1], [0.42, 0.9], [0, 1.15]], 20);
  w.ring(pend, w.gold, 1.26, 0.04, 0, -11.6, 0);
  w.repeat(w, pend, sites.length, (o, i, t) => {
    const [x, z, yaw] = sites[i];
    o.position.set(x, 16.4, z);
    o.rotation.set(0, yaw, 0.34 * sin(t * (0.58 + (i % 4) * 0.11) + i * 1.4));
  });

  // Seamless mirror-chrome relativistic teardrop probes hovering silently along the perimeter
  const chromeMat = w.shader(`${PAL}
    vec3 eye=normalize(cameraPosition-p), nrm=normalize(grad);
    vec3 ref=reflect(-eye,nrm);
    float rim=pow(1.-clamp(abs(dot(nrm,eye)),0.,1.),2.4);
    vec3 s1=vec3(1.,.86,.58)*pow(max(0.,dot(ref,normalize(vec3(-.25,.4,-.88)))),24.);
    vec3 s2=vec3(1.,.32,.18)*pow(max(0.,dot(ref,normalize(vec3(.28,.32,-.9)))),18.)*heat;
    vec3 s3=vec3(.45,.86,1.)*pow(max(0.,dot(ref,normalize(vec3(.0,.5,-.86)))),20.);
    vec3 env=mix(vec3(.08,.12,.22),vec3(.65,.78,.95),smoothstep(-.2,.7,ref.y));
    vec3 c=env*.55+s1*2.4+s2*1.9+s3*2.1+pearl*rim*1.1;
    gl_FragColor=vec4(mix(haze,c,exp(-.0002*dist*dist)),1.);`,
    'grad=mat3(instanceMatrix)*normal;' + INST, 'solid', 'varying vec3 grad;');
  const dropPts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const f = i / 24, th = f * PI;
    const rad = Math.pow(sin(th), 0.72) * (0.68 - 0.32 * cos(th)) * 0.72;
    dropPts.push(new THREE.Vector2(Math.max(0.002, rad), (0.5 - f) * 2.8));
  }
  const dropGeo = new THREE.LatheGeometry(dropPts, 28);
  dropGeo.rotateZ(PI * 0.5);
  const dropGrp = new THREE.Group();
  w.put(dropGrp, chromeMat, dropGeo);
  w.repeat(w, dropGrp, hub ? 8 : 6, (o, i, t) => {
    const a = (i / (hub ? 8 : 6)) * TAU + t * 0.14;
    const r = hub ? 12.8 : 10.6;
    const x = cos(a) * r, z = (hub ? sin(a) * r : 16 + sin(a) * 18);
    o.position.set(x, 5.2 + sin(t * 0.7 + i * 1.9) * 0.9, z);
    o.rotation.set(0, -a + PI * 0.5, 0.08 * sin(t + i));
  });
}

// 23 · Unfolded Dimension Sky-Vault (Sophon floating circuit-glass monolith slabs & hyper-rings)
function buildSophonVault(w: Workshop, sites: Site[]) {
  const slabMat = w.shader(`${PAL}
    vec2 q=v*2.-1.;
    float border=smoothstep(.90,.99,max(abs(q.x),abs(q.y)));
    float trX=exp(-abs(fract(v.x*10.+t*.06)-.5)*44.);
    float trY=exp(-abs(fract(v.y*22.-t*.08)-.5)*44.);
    float circ=exp(-abs(length(q*vec2(1.,2.1))-.52)*34.);
    vec3 col=mix(vec3(.24,.82,1.),gilt,.45+.45*sin(v.y*8.-t*.6));
    float a=.09+border*.72+(trX*trY*1.4+trX*.22+trY*.18+circ*.85)*(.65+.35*sin(t*1.4+p.x));
    gl_FragColor=vec4(col*(.85+border*.9),clamp(a*exp(-.00022*dist*dist),0.,.92));`, INST, 'add');
  const slabGeo = new THREE.BoxGeometry(0.18, 17.5, 4.6);
  const frame = new THREE.Group();
  w.put(frame, slabMat, slabGeo, 0, 9.2, 0);
  w.bevel(frame, w.brass, 0.28, 17.8, 0.16, 0, 9.2, 2.34, 0.04);
  w.bevel(frame, w.brass, 0.28, 17.8, 0.16, 0, 9.2, -2.34, 0.04);
  w.bevel(frame, w.gold, 0.24, 0.14, 4.82, 0, 18.1, 0, 0.03);
  const poses = sites.map(([x, z, yaw], i) =>
    new THREE.Matrix4().makeRotationY(yaw + 0.28 * sin(i * 1.9))
      .multiply(new THREE.Matrix4().makeRotationZ((i % 2 ? 1 : -1) * 0.09))
      .setPosition(x, 0, z)
  );
  w.batch(frame);
  for (const part of frame.children) if (part instanceof THREE.Mesh) field(w, part.geometry, part.material, poses);

  // Rotating concentric celestial hyper-rings hovering between monoliths
  const orb = new THREE.Group();
  w.ring(orb, w.brass, 2.3, 0.06, 0, 0, 0);
  w.ring(orb, w.gold, 1.85, 0.025, 0, 0, 0).rotation.x = 1.05;
  w.ring(orb, w.brass, 1.4, 0.04, 0, 0, 0).rotation.y = 0.85;
  w.ball(orb, w.gold, 0.26, 0, 0, 0);
  w.repeat(w, orb, sites.length, (o, i, t) => {
    const [x, z] = sites[i];
    o.position.set(x * 0.82, 8.8 + sin(t * 0.55 + i) * 1.1, z);
    o.rotation.set(t * 0.22 + i, t * 0.31 + i * 0.7, t * 0.15);
  });
}

// 24 · Sentient Ocean & Time-Library Tesseract (Solaris + Interstellar vertical golden memory-strings)
function buildSolarisTesseract(w: Workshop, sites: Site[]) {
  // Infinite vertical 5D memory-bookshelf towers with luminous amber shelf strata
  const shelfMat = w.shader(`${PAL}
    float bands=exp(-abs(fract(v.y*18.)-.5)*28.);
    float slats=exp(-abs(fract(v.x*8.+floor(v.y*18.)*.37)-.5)*34.);
    float win=smoothstep(.45,.95,hash(floor(vec2(v.x*8.,v.y*18.))))*bands;
    vec3 col=mix(vec3(.22,.62,1.),vec3(1.,.64,.20),heat);
    vec3 c=col*(.35*bands+.45*slats)+pearl*win*1.55*(.7+.3*sin(t*1.2+p.y));
    gl_FragColor=vec4(c,clamp((.14+bands*.55+win*.82)*exp(-.00022*dist*dist),0.,.94));`, INST, 'add');
  const bay = new THREE.Group();
  for (const s of SIDES) {
    w.bevel(bay, w.basalt, 0.55, 22.0, 0.55, 0, 11.0, s * 2.4, 0.06);
    w.bevel(bay, w.brass, 0.12, 22.0, 0.12, 0.32, 11.0, s * 2.4, 0.02);
  }
  for (let lv = 0; lv < 7; lv++) w.bevel(bay, w.brass, 0.42, 0.1, 4.9, 0, 2.2 + lv * 2.9, 0, 0.02);
  w.put(bay, shelfMat, new THREE.PlaneGeometry(4.7, 21.0), 0.18, 11.0, 0).rotation.y = PI * 0.5;
  const bayPoses = sites.map(([x, z, yaw]) => new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z));
  w.batch(bay);
  for (const part of bay.children) if (part instanceof THREE.Mesh) field(w, part.geometry, part.material, bayPoses);

  // Sentient liquid-glass wave rings slowly sculpting memories above the dark water
  const glassWave = w.shader(`${PAL}
    vec3 eye=normalize(cameraPosition-p), nrm=normalize(grad);
    float rim=pow(1.-clamp(abs(dot(nrm,eye)),0.,1.),2.2);
    vec3 opal=.55+.45*cos(vec3(.2,2.2,4.4)+rim*5.+t*.4+p.y*.5);
    vec3 c=mix(gilt,opal,.55)*(rim*1.4+.35)+pearl*pow(rim,4.)*1.2;
    gl_FragColor=vec4(c,clamp((.22+rim*.72)*exp(-.00024*dist*dist),0.,.9));`,
    'grad=mat3(instanceMatrix)*normal; p.y+=.18*sin(p.x*2.4+t*1.4)+.14*cos(p.z*2.1-t*1.1);' + INST,
    'add', 'varying vec3 grad;');
  const ringGrp = new THREE.Group();
  w.put(ringGrp, glassWave, new THREE.TorusGeometry(1.75, 0.24, 16, 48));
  w.repeat(w, ringGrp, sites.length, (o, i, t) => {
    const [x, z] = sites[i];
    o.position.set(x * 0.72, 1.35 + sin(t * 0.65 + i * 1.3) * 0.55, z);
    o.rotation.set(PI * 0.5 + 0.22 * sin(t * 0.5 + i), 0.2 * cos(t * 0.4 + i), t * 0.18);
  });
}

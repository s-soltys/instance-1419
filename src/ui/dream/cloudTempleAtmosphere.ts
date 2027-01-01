import * as THREE from 'three';

export interface DreamFogConfig {
  color: number;
  density: number;
  background: number;
  sunColor: number;
  sunIntensity: number;
  sunPosition: [number, number, number];
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  waterTint: THREE.Color;
  waterGlow: THREE.Color;
}

export interface DreamStageWorkshop {
  root: THREE.Group;
  rand: () => number;
  shader: (fragment: string, vertex?: string, mode?: 'solid' | 'alpha' | 'add', varyings?: string) => THREE.ShaderMaterial;
  stone: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  gold: THREE.MeshBasicMaterial;
  basalt: THREE.MeshStandardMaterial;
  put: (g: THREE.Group, m: THREE.Material, geo: THREE.BufferGeometry, x?: number, y?: number, z?: number) => THREE.Mesh;
  bevel: (g: THREE.Group, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, r?: number) => THREE.Mesh;
  ring: (g: THREE.Group, m: THREE.Material, r: number, t: number, x?: number, y?: number, z?: number, arc?: number) => THREE.Mesh;
  spin: (g: THREE.Group, m: THREE.Material, x: number, y: number, z: number, profile: number[][], n?: number) => THREE.Mesh;
  repeat: (form: THREE.Group, count: number, pose: (o: THREE.Object3D, i: number, t: number) => void) => void;
}

const { PI, sin, cos } = Math;
const TAU = PI * 2;
const SIDES = [-1, 1] as const;
const INSTANCE = 'p=(instanceMatrix*vec4(p,1.)).xyz;';

const PALETTE = `
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`;

const SUNSET = `
  vec2 q=vec2(dome.x*5.-.013*t,y*42.+d.x*3.+d.z*5.);
  q.y+=3.*n(dome*4.);
  float streak=.61*n(q)+.26*n(q*2.7)+.13*n(q*6.);
  vec3 sky=mix(vec3(.024,.037,.13),vec3(.041,.062,.28),heat);
  vec3 lilac=mix(vec3(.22,.2,.44),vec3(.33,.19,.54),heat);
  vec3 c=mix(sky,lilac,exp(-y*3.1));
  c+=mix(vec3(.24,.34,.45),vec3(1.17,.37,.11),heat)*exp(-y*6.);
  c+=gilt*(.41*smoothstep(.55,.84,streak)*exp(-abs(y-.29)*4.)+.7*exp(-r*6.));
  for(int i=0;i<2;i++){
    vec3 u=i==0?offset:offset+vec3(-.119,.053,0.);
    u*=i==0?1.:1.76;
    float disc=1.-smoothstep(.068,.071,length(u));
    float bite=smoothstep(.067,.07,length(u-vec3(.022,.018,0.)));
    c+=(i==0?pearl:gilt)*(disc*bite*3.6+.54*exp(-abs(length(u)-.07)*113.));
  }
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;

const FACET = `${PALETTE}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;

type Site = [x: number, y: number, z: number, yaw: number, size: number];

function hubSites(): Site[] {
  const sites: Site[] = [];
  for (const s of SIDES) {
    for (const k of SIDES) {
      sites.push([s * 13, 8 + k * s, 23 * k, s * k * 0.52, 1], [s * 23, 8 - k * s, 13 * k, s * k * 1.04, 0.91]);
    }
  }
  return sites;
}

/**
 * Stage-only Floating Cloud-Step Temple atmosphere & floating architecture.
 * Zero knowledge of post-processing filter pipelines.
 */
export function createCloudTempleAtmosphere() {
  const haze = new THREE.Color();
  const fog: DreamFogConfig = {
    color: 0xffbc99,
    density: 0.015,
    background: 0x363768,
    sunPosition: [-7, 11, -12],
    sunColor: 0,
    sunIntensity: 0,
    hemiSky: 0,
    hemiGround: 0,
    hemiIntensity: 0,
    waterTint: new THREE.Color(),
    waterGlow: new THREE.Color(),
  };

  const sky = `${PALETTE}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(0.,.357,-1.));
    float r=length(offset);
    ${SUNSET}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;

  function build(w: DreamStageWorkshop): (h: number) => void {
    const sites = hubSites();
    buildCumulus(w);
    buildColonnade(w);
    buildPrisms(w, sites);
    buildShafts(w, sites);
    buildSeeds(w);

    const sun = new THREE.Color();
    const zenith = new THREE.Color();
    const ground = new THREE.Color();
    const paints = [
      [haze, 0xa7a4d3, fog.color],
      [sun, 0xbbd8ff, 0xffcb91],
      [zenith, 0xacbfff, 0xb8bdff],
      [ground, 0x353663, 0xb06170],
      [w.stone.color, 0xb5b7d7, 0xffe6c6],
      [w.basalt.color, 0x344259, 0x695478],
      [w.brass.color, 0xbad7ff, 0xd98b47],
      [w.brass.emissive, 0x0d1a31, 0x391606],
      [w.gold.color, 0x98ddff, 0xffb655],
      [fog.waterTint, 0x93abe5, 0xc8c6f7],
      [fog.waterGlow, 0x101633, 0x271531],
    ] as const;
    const tones = paints.map(([target, a, b]) => [target, new THREE.Color(a), new THREE.Color(b)] as const);

    return (h: number) => {
      const k = THREE.MathUtils.smoothstep(h, 0.28, 0.9);
      for (const [target, a, b] of tones) target.lerpColors(a, b, k);
      w.gold.color.multiplyScalar(2.6);
      fog.sunColor = sun.getHex();
      fog.hemiSky = zenith.getHex();
      fog.hemiGround = ground.getHex();
      fog.sunIntensity = 1.86 + k * 1.55;
      fog.hemiIntensity = 1.53;
    };
  }

  return { sky, fog, haze, build };
}

function buildCumulus(w: DreamStageWorkshop): void {
  const vapor = w.shader(
    `${PALETTE}
      vec3 normalCloud=gradient/max(length(gradient),.0001);
      vec3 view=cameraPosition-p;
      float rim=1.-clamp(dot(normalCloud,view/max(.001,length(view))),0.,1.);
      vec2 q=p.xy*.57+p.z*vec2(.31,-.42);
      float billow=.54*n(q)+.3*n(q*2.7)+.16*n(q*6.9);
      float light=dot(normalCloud,vec3(-.39,.8,-.45))+.57*(billow-.5);
      float crest=smoothstep(-.43,.93,light);
      vec3 low=mix(vec3(.091,.109,.254),vec3(.18,.127,.35),heat);
      vec3 high=mix(vec3(.64,.69,1.),vec3(1.47,.73,.47),heat);
      vec3 cloud=mix(low,high,crest*crest);
      cloud+=pearl*(.23*billow+.88*rim*rim)*(.21+crest);
      gl_FragColor=vec4(mix(haze,cloud,exp(-dist*dist*.00029)),1.);`,
    `vec3 radii=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
     gradient=normal/max(radii,vec3(.001));
     float id=float(gl_InstanceID);
     p*=1.+.085*sin(p.y*8.+id)*sin(9.*p.x+3.*p.z);
     ${INSTANCE}
     p.y+=.21*sin(id+.15*t);`,
    'solid',
    'varying vec3 gradient;'
  );
  vapor.side = THREE.FrontSide;

  const clouds = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), vapor, 36 * 11);
  for (let i = 0; i < 36; i++) {
    const upper = i >= 28;
    const far = i < 18;
    const a = far ? (i * TAU) / 18 : upper ? ((i - 27.5) * TAU) / 8 : ((i - 17.5) * TAU) / 10;
    const radius = far ? 54 : upper ? 22 : 42;
    const x = radius * sin(a);
    const z = radius * cos(a);
    const y = upper ? 27 + 6 * w.rand() : far ? 1 + 4 * sin(3 * a) : 0.4;
    for (let j = 0; j < 11; j++) {
      const dx = j ? 11 * w.rand() - 5.5 : 0;
      const dz = j ? 9 * w.rand() - 4.5 : 0;
      const size = (j ? 2.1 + w.rand() * 3.4 : 6.4) * (far ? 1.38 : 1);
      const m = new THREE.Matrix4().makeScale(size * 1.21, size * (j ? 0.86 : 0.52), size);
      m.setPosition(x + dx, y + (j ? w.rand() * 4 : 0), z + dz);
      clouds.setMatrixAt(i * 11 + j, m);
    }
  }
  w.root.add(clouds);
}

function buildColonnade(w: DreamStageWorkshop): void {
  const arch = new THREE.Group();
  const stair = new THREE.Group();
  for (const s of SIDES) {
    w.spin(arch, w.stone, 3 * s, 0, 0, [[0, -2], [0.59, -0.41], [0.7, 0], [0.7, 0.32], [0.49, 0.54], [0.35, 5.3], [0.62, 5.66], [0.62, 6], [0, 6]], 12);
    for (const y of [0.27, 0.63, 5.35, 5.78]) {
      w.ring(arch, w.brass, y === 0.63 || y === 5.35 ? 0.49 : 0.68, 0.092, 3 * s, y, 0).rotation.x = PI / 2;
    }
  }
  for (let j = 0; j < 17; j++) {
    const a = (PI * (j + 0.5)) / 17;
    w.bevel(arch, j === 8 ? w.brass : w.stone, j === 8 ? 1.38 : 0.93, 0.52, 1.05, 3 * cos(a), 6 + 3 * sin(a), 0).rotation.z = a;
  }
  w.ring(arch, w.brass, 2.38, 0.096, 0, 6, 0, PI);
  w.ring(arch, w.gold, 2.26, 0.029, 0, 6, 0, PI);
  w.ring(arch, w.brass, 0.86, 0.06, 0, 7.3, 0);
  w.put(arch, w.gold, new THREE.OctahedronGeometry(0.22), 0, 7.3, 0).scale.y = 2.34;
  w.bevel(arch, w.stone, 7.94, 0.43, 2.38, 0, 0, 0, 0.11);
  w.bevel(arch, w.brass, 8, 0.08, 2.44, 0, -0.17, 0);
  w.bevel(stair, w.stone, 2.83, 0.38, 1.06, 0, 0, 0, 0.1);
  w.bevel(stair, w.brass, 2.69, 0.13, 0.98, 0, -0.22, 0);

  const gates: Site[] = [];
  for (const s of SIDES) {
    for (const k of SIDES) {
      gates.push([s * 11, 5, 34 * k, s * k * 0.21, 1.34], [s * 34, 5, 11 * k, s * k * 1.36, 1.34]);
    }
  }
  w.repeat(arch, gates.length, (o, i, t) => {
    const [x, y, z, a, r] = gates[i];
    o.position.set(x, y + 0.31 * sin(0.32 * t + i), z);
    o.scale.setScalar(r);
    o.rotation.y = a;
  });
  w.repeat(stair, 9 * gates.length, (o, i, t) => {
    const [x, y, z, a, r] = gates[Math.floor(i / 9)];
    const j = (i % 9) + 1;
    const travel = Math.sign(-x * sin(a) - z * cos(a)) * (1.61 + j * 1.52);
    o.position.set(x + travel * sin(a), y - ((y - 0.94) * j) / 9 + 0.22 * sin(t * 0.51 + i * 0.7), z + travel * cos(a));
    o.scale.setScalar(r * 0.85);
    o.rotation.set(0, a, 0.07 * sin(i + t * 0.45));
  });
}

function buildPrisms(w: DreamStageWorkshop, sites: Site[]): void {
  const crystal = w.shader(
    `${FACET}
      float side=max(-local.y,.8660254*abs(local.x)+.5*local.y);
      float bevel=exp(-abs(2.-side)*14.)*exp(-abs(1.34-abs(local.z))*14.);
      float corners=exp(-length(vec2(abs(local.x)-3.4641,local.y+2.))*16.)+exp(-length(local.xy-vec2(0.,4.))*16.);
      vec3 bend=refract(-eye,face,.67);
      float bands=dot(bend,vec3(.5,1.2,.7))+local.y*.22+.09*local.x;
      vec3 spectrum=.54+.46*cos(7.*bands+vec3(0.,2.09,4.19));
      float flare=exp(-abs(ray.y+.17*ray.x-.35)*31.)+exp(-abs(bands+.24)*28.);
      vec3 c=mix(vec3(.17,.48,1.)+.26*ray.y,spectrum*spectrum,heat)*(.64+rim+flare*2.2);
      c+=pearl*(bevel+corners)*2.6+vec3(.37,.45,.82)*rim*rim;
      gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,
    'local=p;' + INSTANCE,
    'alpha',
    'varying vec3 local;'
  );
  crystal.forceSinglePass = true;
  const form = new THREE.Group();
  const triangle = new THREE.Shape();
  triangle.moveTo(0, 4);
  triangle.lineTo(-Math.sqrt(12), -2);
  triangle.lineTo(Math.sqrt(12), -2);
  triangle.closePath();
  w.put(form, crystal, new THREE.ExtrudeGeometry(triangle, { depth: 2.68, bevelEnabled: false }), 0, 0, -1.34);
  w.repeat(form, sites.length, (o, i, t) => {
    const [x, y, z, a, r] = sites[i];
    o.position.set(x, y + 0.32 * sin(0.29 * t + i), z);
    o.rotation.set(0.16 * sin(i), a + 0.14 * t, 0.17 * cos(i + 0.12 * t), 'YXZ');
    o.scale.setScalar(1.18 * r);
  });
}

function buildShafts(w: DreamStageWorkshop, sites: Site[]): void {
  const beam = w.shader(
    `${PALETTE}
      float stripe=n(vec2(v.x*34.+.021*t,v.y*.33));
      vec3 band=.51+.49*cos(v.x*7.1+vec3(0.,2.1,4.2));
      float soft=sin(3.1415926*v.x);
      float ends=smoothstep(0.,.39,v.y)*(1.-smoothstep(.72,1.,v.y));
      gl_FragColor=vec4(mix(vec3(.29,.64,1.),band,heat),soft*soft*ends*(.19+.31*stripe)*exp(-dist*.021));`,
    `vec3 centre=instanceMatrix[3].xyz;
     vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
     side/=max(.001,length(side));
     p=centre+side*p.x*(6.-3.8*v.y);
     p.y-=centre.y*(1.-v.y);
     p.x-=sign(centre.x)*(1.-v.y)*4.3;`,
    'add'
  );
  beam.forceSinglePass = true;
  const curtains = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), beam, sites.length);
  sites.forEach(([x, y, z], i) => curtains.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, y, z)));
  curtains.frustumCulled = false;
  w.root.add(curtains);
}

function buildSeeds(w: DreamStageWorkshop): void {
  const glow = w.shader(
    `${PALETTE}
      vec2 q=v-.5;
      float r=length(q);
      float silk=exp(-abs(r-.17)*39.)*smoothstep(.4,1.,cos(11.*bearingAngle(q)));
      float star=2.4*exp(-r*r*620.)+.43*exp(-r*9.);
      gl_FragColor=vec4(gilt,(star+.27*silk)*life*exp(-.027*dist));`,
    `float id=float(gl_InstanceID);
     float h=fract(id*.618034+t*(.014+.007*sin(id)));
     life=smoothstep(0.,.13,h)*(1.-smoothstep(.79,1.,h));
     vec3 centre=instanceMatrix[3].xyz;
     centre.xz+=.61*vec2(sin(id+t*.31),cos(id+t*.19));
     centre.y+=h*17.;
     p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,
    'add',
    'varying float life;'
  );
  glow.side = THREE.FrontSide;
  const lights = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), glow, 840);
  for (let i = 0; i < lights.count; i++) {
    const x = SIDES[i % 2] * (8 + w.rand() * 21);
    const z = SIDES[(i >> 1) % 2] * (8 + w.rand() * 24);
    const r = 0.42 + w.rand() * 0.92;
    lights.setMatrixAt(i, new THREE.Matrix4().makeScale(r, r, r).setPosition(x, 0.12, z));
  }
  lights.frustumCulled = false;
  w.root.add(lights);
}

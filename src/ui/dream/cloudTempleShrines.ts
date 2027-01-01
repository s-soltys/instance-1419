import * as THREE from 'three';

const { PI, sin, cos } = Math;
const TAU = PI * 2;
const SIDES = [-1, 1] as const;

export interface ShrineBuilderCtx {
  root: THREE.Group;
  world: THREE.Group;
  mirror: THREE.Group;
  ticks: ((t: number) => void)[];
  lamps: THREE.PointLight[];
  lampCentres: THREE.Vector3[];
  loss: { value: number };
  rand: () => number;
  stone: THREE.MeshStandardMaterial;
  basalt: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  oak: THREE.MeshStandardMaterial;
  tile: THREE.MeshStandardMaterial;
  gold: THREE.MeshBasicMaterial;
  dark: THREE.MeshBasicMaterial;
  clear: THREE.MeshPhongMaterial;
  shade: THREE.MeshStandardMaterial;
  drape: THREE.ShaderMaterial;
  halo: THREE.ShaderMaterial;
  shader: (fragment: string, vertex?: string, mode?: 'solid' | 'alpha' | 'add', varyings?: string) => THREE.ShaderMaterial;
  group: (parent: THREE.Group, x?: number, y?: number, z?: number, yaw?: number) => THREE.Group;
  put: (g: THREE.Group, m: THREE.Material, geo: THREE.BufferGeometry, x?: number, y?: number, z?: number) => THREE.Mesh;
  batch: (g: THREE.Group) => void;
  bevel: (g: THREE.Group, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, r?: number) => THREE.Mesh;
  ring: (g: THREE.Group, m: THREE.Material, r: number, t: number, x?: number, y?: number, z?: number, arc?: number) => THREE.Mesh;
  ball: (g: THREE.Group, m: THREE.Material, r: number, x: number, y: number, z: number) => THREE.Mesh;
  spin: (g: THREE.Group, m: THREE.Material, x: number, y: number, z: number, profile: number[][], n?: number) => THREE.Mesh;
  wire: (g: THREE.Group, m: THREE.Material, r: number, ...pts: number[][]) => THREE.Mesh;
}

function pleat(top: number, base: number, h: number, folds: number, depth: number) {
  const geo = new THREE.CylinderGeometry(top, base, h, folds * 2, 1, true);
  const p = geo.attributes.position;
  for (let i = 1; i < p.count; i++) {
    if ((i % (2 * folds + 1)) % 2) p.setXYZ(i, p.getX(i) * (1 - depth), p.getY(i), p.getZ(i) * (1 - depth));
  }
  geo.computeVertexNormals();
  return geo;
}

export function addTemplePier(c: ShrineBuilderCtx, g: THREE.Group, x: number, z: number, h: number, r: number): void {
  c.put(g, c.stone, pleat(r * 0.87, r, h, r < 0.4 ? 10 : 16, 0.094), x, h / 2, z);
  for (const s of SIDES) {
    const collar = c.spin(
      g,
      c.stone,
      x,
      s < 0 ? h : 0,
      z,
      [[1.54, 0], [1.54, 0.18], [1.24, 0.23], [1.37, 0.32], [1.19, 0.47], [1.14, 0.63], [0.92, 0.76]],
      r < 0.4 ? 12 : 18
    );
    collar.scale.setScalar(r);
    if (s < 0) collar.rotation.x = PI;
    c.put(g, c.brass, new THREE.TorusGeometry(r * 1.14, r * 0.07, 5, 24), x, s < 0 ? h - 0.57 * r : 0.57 * r, z).rotation.x = PI / 2;
  }
}

function addLamp(c: ShrineBuilderCtx, g: THREE.Group, x: number, y: number, z: number): void {
  const light = new THREE.PointLight(0xffbc68, 13, 9);
  c.lamps.push(light);
  light.position.set(x, y, z);
  g.add(light);
  c.lampCentres.push(g.localToWorld(light.position.clone()));
  c.put(g, c.halo, new THREE.PlaneGeometry(6, 6), x, y, z + 0.25);
}

function addFireflies(c: ShrineBuilderCtx, g: THREE.Group, count: number, motion: string, pigment: string, size: number): void {
  const seeds = Array.from({ length: count }, (_, i) => [(i + 0.5) / count, (i * 0.618034) % 1, (i * 0.414214) % 1]).flat();
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(seeds, 3));
  const glow = c.shader(
    `vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
     gl_FragColor=vec4(colour,(exp(-r*32.)+.23*exp(-r*5.))*fade*exp(-.044*dist));`,
    `float age=fract(position.x+t*(.038+.026*position.z));
     float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
     float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
     ${motion}
     float depth=-(modelViewMatrix*vec4(p,1.)).z;
     fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
     colour=${pigment};
     gl_PointSize=clamp(${size}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,
    'add',
    'varying float fade; varying vec3 colour;'
  );
  const cloud = new THREE.Points(geo, glow);
  cloud.frustumCulled = false;
  g.add(cloud);
}

export function buildKitchenShrine(c: ShrineBuilderCtx, g: THREE.Group): void {
  const shaft = c.shader(
    `vec3 d=normalize(ray);
     vec3 exitFace=(step(vec3(0.),d)-.5-p)/(d+mix(vec3(-.00001),vec3(.00001),step(vec3(0.),d)));
     float span=min(exitFace.x,min(exitFace.y,exitFace.z));
     float light=0.;
     for(int i=0;i<4;i++){
       vec3 q=p+d*span*(float(i)+.5)*.25;
       float pane=smoothstep(.012,.06,abs(abs(q.x)-.16));
       float edge=1.-smoothstep(.28,.5,abs(q.x));
       float height=smoothstep(-.5,-.42,q.y)*(1.-smoothstep(.19,.5,q.y));
       light+=height*edge*(.36+.64*pane)*(1.-smoothstep(.14,.5,abs(q.z)));
     }
     gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*smoothstep(.18,.9,H))*exp(-.06*dist));`,
    'ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;',
    'add',
    'varying vec3 ray;'
  );
  shaft.side = THREE.FrontSide;
  const beam = c.put(g, shaft, new THREE.BoxGeometry());
  beam.matrixAutoUpdate = false;
  beam.matrix.set(2.6, -2.36, 0, -0.83, 0, 4, 0, 2.96, 0, -1.12, 0.96, -0.56, 0, 0, 0, 1);
  beam.updateWorldMatrix(true, false);
  beam.matrix.copy(beam.matrixWorld);
  c.root.add(beam);
  addFireflies(c, g, 18, 'float h=.26+1.93*age; p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22)); fadeIn*=.06+.94*heat;', 'vec3(2.4,1.31,.43)', 32);

  const steam = c.shader(
    `float heat=smoothstep(.18,.9,H);
     float curl=v.y*10.-t*1.55+phase;
     float x=(v.x-.5)*2.+.17*sin(curl*1.6);
     float vapour=exp(-x*x*6.)*(.44+.56*n(vec2(x*1.5+phase,v.y*8.-t*1.4)));
     float fade=smoothstep(0.,.09,v.y)*(1.-smoothstep(.21,1.,v.y));
     gl_FragColor=vec4(mix(vec3(.39,.64,1.),vec3(1.,.82,.62),heat),vapour*fade*(.135+.42*heat));`,
    `float heat=smoothstep(.18,.9,H);
     phase=floor(v.x*.5)*2.37;v.x=mod(v.x,2.);
     float curl=v.y*10.-t*1.55+phase;
     vec3 across=vec3(normal.z,0.,-normal.x);
     p-=across*(v.x-.5)*.24;p.y-=v.y*.43*(1.-heat);
     p.xz+=(.022+.077*v.y)*vec2(sin(curl),cos(curl*.84));
     p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,
    'add',
    'varying float phase;'
  );
  steam.forceSinglePass = true;

  const leg = [[0.044, 0], [0.06, 0.044], [0.042, 0.105], [0.053, 0.45], [0.074, 0.52], [0.046, 0.59], [0.083, 0.69], [0.069, 0.78], [0.069, 0.91]];
  c.bevel(g, c.oak, 2.52, 0.105, 1.24, 0, 0.922, 0);
  c.bevel(g, c.oak, 2.28, 0.15, 1, 0, 0.806, 0);
  c.ring(g, c.stone, 3.35, 0.24, 0, 2.5, -1.7, PI);
  c.ring(g, c.brass, 3.05, 0.07, 0, 2.5, -1.7, PI);
  c.ring(g, c.gold, 2.97, 0.016, 0, 2.5, -1.7, PI);
  for (let i = 0; i <= 90; i++) {
    const a = (i * PI) / 90;
    c.put(g, i % 10 ? c.brass : c.gold, new THREE.CylinderGeometry(0.013, 0.018, i % 5 ? 0.15 : 0.37, 5), 3.29 * cos(a), 2.5 + 3.29 * sin(a), -1.45).rotation.z = a - PI / 2;
  }
  for (const s of SIDES) {
    addTemplePier(c, g, s * 3.35, -1.7, 2.53, 0.28);
    c.put(g, c.drape, new THREE.PlaneGeometry(1.46, 4.2, 44, 22), s * 2.15, 2.22, -1.36);
    for (const k of SIDES) c.spin(g, c.oak, s * 1.02, 0, k * 0.425, leg, 14);
    const x = s * 0.65;
    c.spin(g, c.tile, x, 0.975, 0, [[0, 0], [0.092, 0], [0.11, 0.03], [0.117, 0.213], [0.121, 0.23], [0.108, 0.23], [0.097, 0.03], [0, 0.03]]);
    c.put(g, c.dark, new THREE.CircleGeometry(0.108, 32), x, 1.17, 0).rotation.x = -PI / 2;
    c.ring(g, c.dark, 0.115, 0.008, x, 1.205, 0, TAU - 0.23).rotation.x = PI / 2;
    c.ring(g, c.tile, 0.064, 0.016, x + s * 0.118, 1.086, 0).scale.y = 1.2;
    c.ball(g, c.dark, 0.013, x + 0.034, 1.201, 0.11);
    for (const k of SIDES) {
      const ribbon = new THREE.PlaneGeometry(0.24, 0.81, 1, 32);
      const uv = ribbon.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) + 3 + s * 2 + k);
      c.put(g, steam, ribbon, x, 1.583, 0);
    }
    const seat = c.group(g, s * 1.54, 0, -0.22 + s * 0.18, -s * 1.12 + 0.16);
    c.bevel(seat, c.oak, 0.66, 0.095, 0.62, 0, 0.51, 0);
    c.bevel(seat, c.oak, 0.69, 0.14, 0.08, 0, 1.38, -0.3);
    for (const k of SIDES) for (const j of SIDES) c.spin(seat, c.oak, 0.254 * k, 0, 0.245 * j, leg, 12).scale.set(0.64, 0.56, 0.64);
    for (let i = -3; i <= 3; i++) c.spin(seat, c.oak, i * 0.094, 0.54, -0.26, leg, 10).scale.set(0.39, 0.92, 0.39);
  }
  c.spin(g, c.tile, 0, 0.98, 0.14, [[0, 0], [0.17, 0], [0.234, 0.034], [0.23, 0.045], [0.144, 0.012], [0, 0.012]]);
  const slice = new THREE.Shape();
  slice.moveTo(-0.1, -0.12);
  slice.lineTo(-0.1, 0.04);
  slice.bezierCurveTo(-0.18, 0.16, 0.18, 0.16, 0.1, 0.04);
  slice.lineTo(0.1, -0.12);
  c.put(g, c.oak, new THREE.ExtrudeGeometry(slice, { depth: 0.027, bevelSize: 0.009, bevelThickness: 0.006, bevelSegments: 2 }), 0, 1.01, 0.14).rotation.x = -PI / 2;
  c.wire(g, c.brass, 0.012, [0.32, 1, 0.32], [0.36, 0.989, 0.2], [0.4, 1, 0.07]);
  c.ball(g, c.brass, 0.042, 0.4, 1, 0.04).scale.set(1, 0.27, 1.65);

  const candle = c.group(g, 0, 0.975, -0.206);
  const flicker = 'float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));';
  const glass = c.shader(`${flicker} float ribs=pow(.5+.5*cos(v.x*100.531),6.); float glow=exp(-abs(v.y-.51)*5.)*fire; gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`, '', 'alpha');
  glass.side = THREE.FrontSide;
  c.spin(candle, glass, 0, 0, 0, [[0.076, 0.016], [0.093, 0.044], [0.1, 0.11], [0.091, 0.204], [0.085, 0.229]], 32);
  for (const y of [0.018, 0.228]) c.ring(candle, c.brass, y < 0.1 ? 0.079 : 0.086, 0.007, 0, y, 0).rotation.x = PI / 2;
  c.put(candle, c.tile, new THREE.CylinderGeometry(0.065, 0.07, 0.07, 24), 0, 0.036, 0);
  c.put(candle, c.dark, new THREE.CylinderGeometry(0.004, 0.004, 0.026, 6), 0, 0.08, 0);
  const flame = c.shader(`${flicker} gl_FragColor=vec4(mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y)*fire*(.58+.65*H),1.);`, `${flicker}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`, 'solid');
  c.spin(candle, flame, 0, 0.084, 0, [[0.004, 0], [0.021, 0.021], [0.023, 0.047], [0.014, 0.078], [0.006, 0.108], [0, 0.14]], 16);
  const pool = c.shader(`${flicker} vec2 q=2.*v-1.;float r=dot(q,q); gl_FragColor=vec4(1.5,.41,.057,(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r))*fire*(.28+.57*H));`);
  pool.forceSinglePass = true;
  c.put(candle, pool, new THREE.PlaneGeometry(1.54, 0.79), 0, 0.001, 0).rotation.x = -PI / 2;
  c.spin(g, c.brass, 0, 2.61, 0, [[0.37, 0], [0.29, 0.1], [0.06, 0.23], [0.013, 0.27], [0.013, 3.13]]);
  c.ball(g, c.shade, 0.14, 0, 2.57, 0);
  addLamp(c, g, 0, 2.41, 0);
}

export function buildMirrorShrine(c: ShrineBuilderCtx): void {
  const g = c.group(c.mirror);
  const rim = c.brass.clone();
  const china = c.tile.clone();
  const frost = new THREE.Color(0x456482);
  const glass = c.shader(
    `vec2 q=v*7., wipe=v*2.-1.; wipe.y-=.08+.14*wipe.x-.19*wipe.x*wipe.x;
     float mist=n(q*.82), grain=n(q*vec2(2.,9.));
     float steam=smoothstep(.49,.74,length(wipe*vec2(1.,1.52))+.18*(mist-.5)+.07*(grain-.5));
     float drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
     float horizon=v.y-.54+.018*sin(q.x*2.+t*.21);
     vec3 dusk=mix(vec3(.025,.25,.35),vec3(.17,.14,.42),smoothstep(-.04,.34,horizon))+vec3(.32,.14,.08)*exp(-abs(horizon)*16.);
     vec3 sea=dusk+vec3(.28,.92,1.)*(caustic(q)*.58+v.y*.45);
     gl_FragColor=vec4(mix(mix(sea,vec3(.76,.97,1.)*(.76+.23*mist+.12*drop),steam*(.78-.24*smoothstep(8.,30.,dist))),vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,
    '',
    'alpha'
  );
  c.put(g, glass, new THREE.CircleGeometry(1.82, 80), 0, 2.08, 0).scale.x = 0.63;
  for (const r of [1.82, 1.91, 2.02]) c.ring(g, rim, r, r === 1.91 ? 0.105 : 0.043, 0, 2.08, 0).scale.x = 0.63;
  for (let i = 0; i < 48; i++) c.ball(g, rim, 0.039, 1.204 * cos((i * TAU) / 48), 2.08 + 1.91 * sin((i * TAU) / 48), 0.091);
  for (const s of SIDES) {
    c.wire(g, rim, 0.078, [s * 0.98, 1, 0], [s * 0.88, 0.51, 0], [s * 1.15, 0.095, 0.23], [s * 1.25, 0.182, 0.34], [s * 1.16, 0.22, 0.33]);
    c.ball(g, rim, 0.117, s * 1.13, 0.088, 0.24).scale.z = 1.45;
  }
  c.spin(g, china, 0, 0, 0.78, [[0, 0], [0.33, 0], [0.29, 0.09], [0.145, 0.2], [0.13, 0.7], [0.49, 0.89], [0.53, 1], [0.49, 1.04], [0.39, 0.92], [0, 0.84]]);
  const tap = c.brass.clone();
  c.wire(g, tap, 0.026, [0, 0.99, 0.31], [0, 1.26, 0.32], [0, 1.28, 0.56], [0, 1.17, 0.57]);
  c.batch(g);

  const frostAsh = c.shader(
    `vec2 q=gl_PointCoord*2.-1.; float turn=v.y*47.+t*.34;
     q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q;
     float glint=.5+.5*cos(turn*5.);
     float opacity=mix(exp(-dot(q,q)*4.)*.59,(1.-smoothstep(.68,.95,abs(q.x)*1.92+abs(q.y)))*(.43+.56*glint)*(.56+.44*step(0.,q.x)),step(.79,v.y));
     gl_FragColor=vec4(mix(vec3(.35,.59,.97),vec3(.84,1.17,1.52),glint),opacity*smoothstep(.0,.11,v.x)*(1.-smoothstep(.38,1.,v.x))*loss*exp(-dist*.067));`,
    `v=vec2(fract(uv.x+t*(.092+.069*uv.y)),uv.y); float turn=uv.y*47.+v.x*4.7;
     p.y+=v.x*(1.12+uv.y); p.xz+=v.x*vec2(.31*sin(turn),.24*cos(turn*.81));
     gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,length((modelViewMatrix*vec4(p,1.)).xyz)),2.,21.);`
  );
  const starts: number[] = [];
  const seeds: number[] = [];
  for (let i = 0; i < 320; i++) {
    const a = c.rand() * TAU;
    starts.push(1.16 * cos(a), 2.08 + 1.84 * sin(a), 0.106);
    seeds.push(c.rand(), c.rand());
  }
  const flakes = new THREE.BufferGeometry();
  flakes.setAttribute('position', new THREE.Float32BufferAttribute(starts, 3));
  flakes.setAttribute('uv', new THREE.Float32BufferAttribute(seeds, 2));
  const ash = new THREE.Points(flakes, frostAsh);
  ash.frustumCulled = false;
  c.mirror.add(ash);

  tap.transparent = china.transparent = true;
  c.ticks.push(() => {
    glass.visible = tap.visible = china.visible = c.loss.value < 1;
    ash.visible = c.loss.value > 0.01;
    tap.opacity = china.opacity = 1 - c.loss.value;
    rim.color.copy(c.brass.color).lerp(frost, 0.52 * c.loss.value);
  });
}

export function buildBedsideShrine(c: ShrineBuilderCtx, g: THREE.Group): void {
  const velvet = new THREE.MeshStandardMaterial({ color: 0x406367, roughness: 0.88 });
  const chair = c.group(g, -0.65, 0, 0, 0.24);
  c.bevel(chair, c.oak, 1.31, 0.32, 1.16, 0, 0.32, 0, 0.11);
  c.bevel(chair, velvet, 1.23, 0.26, 1.13, 0, 0.59, 0, 0.12);
  c.bevel(chair, velvet, 1.35, 1.6, 0.32, 0, 1.27, -0.47, 0.15).rotation.x = -0.14;
  for (const s of SIDES) {
    const x = s * 0.651;
    for (const k of SIDES) c.spin(chair, c.oak, x * 0.82, 0, k * 0.46, [[0.053, 0], [0.067, 0.06], [0.058, 0.09], [0.09, 0.21]], 12);
    c.wire(chair, velvet, 0.166, [x, 0.63, 0.4], [x, 0.98, 0.46], [x, 1.04, -0.04], [x, 1.75, -0.13], [x * 0.87, 1.94, -0.48]);
    c.ball(chair, velvet, 0.145, x, 1, 0.12).scale.z = 3.1;
  }
  c.bevel(g, c.oak, 1.1, 0.94, 0.87, 0.82, 0.52, 0);
  c.bevel(g, c.oak, 1.24, 0.091, 0.97, 0.82, 1, 0);
  for (const y of [0.24, 0.53, 0.82]) {
    c.bevel(g, c.brass, 1, 0.258, 0.04, 0.82, y, 0.445);
    c.ball(g, c.brass, 0.05, 0.82, y, 0.53);
  }
  c.spin(g, c.brass, 0.9, 1.044, -0.15, [[0, 0], [0.22, 0], [0.23, 0.04], [0.18, 0.08], [0.07, 0.13], [0.12, 0.24], [0.046, 0.39], [0.028, 0.45], [0.028, 1.17]]);
  const linen = c.shader(`float heat=smoothstep(.18,.9,H); float light=exp(-9.*(v.y-.43)*(v.y-.43)); vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat); vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat); gl_FragColor=vec4(mix((flax+bulb*light)*(.58+.42*(.5+.5*cos(v.x*351.8584))),haze,smoothstep(7.,38.,dist)),1.);`, '', 'solid');
  c.put(g, linen, pleat(0.32, 0.54, 0.67, 56, 0.068), 0.9, 2.17, -0.15);
  for (const [r, y] of [[0.527, 1.835], [0.31, 2.505]]) c.ring(g, c.brass, r, 0.016, 0.9, y, -0.15).rotation.x = PI / 2;
  addLamp(c, g, 0.9, 1.8, -0.15);
  for (const s of SIDES) c.ring(g, c.brass, 0.079, 0.006, 0.67 + s * 0.092, 1.086, 0.329).rotation.x = -1.16;
  const clock = c.group(g, 0.414, 1.227, 0.034, -0.14);
  c.put(clock, c.brass, new THREE.CylinderGeometry(0.147, 0.147, 0.089, 36)).rotation.x = PI / 2;
  c.put(clock, c.tile, new THREE.CircleGeometry(0.128, 36), 0, 0, 0.046);
  c.ring(clock, c.brass, 0.132, 0.011, 0, 0, 0.048);
  const cloth = new THREE.MeshStandardMaterial({ color: 0xe9c999, roughness: 0.94 });
  for (let i = 0; i < 2; i++) c.bevel(g, cloth, 0.435, 0.034, 0.336, 1.16 + i * 0.011, 1.061 + i * 0.03, 0.254, 0.015).rotation.y = 0.06 - i * 0.09;
  addFireflies(c, g, 16, 'float orbit=a+t*.18; p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit)); fadeIn*=.63+.27*sin(t*1.28);', 'mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)', 45);
  c.put(g, c.drape, new THREE.PlaneGeometry(4.5, 4.2, 68, 24), 0, 2.17, -1);
}

export function buildThresholdGate(c: ShrineBuilderCtx, g: THREE.Group): void {
  const run = 11;
  for (let i = 0; i < 16; i++) {
    const z = (run * (i + 0.5)) / 16;
    const h = 2 - i / 8;
    const w = 4.75 + i * 0.045;
    c.bevel(g, c.basalt, w, h + 0.22, run / 16, 0, (h - 0.22) / 2, z);
    c.bevel(g, c.brass, w - 0.06, 0.043, 0.075, 0, h - 0.013, z + run / 32 - 0.036);
    for (const s of SIDES) {
      c.ball(g, c.gold, 0.068, s * (w / 2 - 0.36), h, z).scale.y = 0.25;
      if (i % 2 === 0) addTemplePier(c, g, s * (w / 2 + 0.44), z, h * 1.82 + 0.42, 0.46);
    }
  }
  c.bevel(g, c.basalt, 5, 2.2, 2, 0, 0.9, -1);
  for (const s of SIDES) {
    c.bevel(g, c.stone, 0.83, 7, 0.96, s * 1.85, 5.49, 0, 0.13);
    addTemplePier(c, c.group(g, 0, 2), s * 1.86, 0.49, 6.99, 0.23);
    c.bevel(g, c.brass, 0.09, 6.55, 0.14, 1.43 * s, 5.22, 0.42);
  }
  c.bevel(g, c.stone, 4.88, 0.75, 1.18, 0, 8.85, 0, 0.1);
  c.bevel(g, c.brass, 4.68, 0.083, 1.19, 0, 8.59, 0);
  const light = c.shader(
    `vec2 halfSize=vec2(1.465,3.3), q=(2.*v-1.)*halfSize;
     vec2 slope=ray.xy/max(.06,abs(ray.z));
     vec2 wall=(halfSize-sign(slope)*q)/max(abs(slope),vec2(.0001));
     float depth=min(45.,min(wall.x,wall.y)); float mist=1.-exp(-depth*.074);
     vec3 ivory=mix(vec3(.69,.88,1.15),vec3(1.2,.89,.54),smoothstep(.28,.9,H));
     vec3 col=ivory*(.068+mist*mist*1.35+.11*exp(-abs(fract(depth*.44+.5)-.5)*19.)+.24*exp(-abs(wall.x-wall.y)*1.6))+vec3(1.6)*pow(mist,4.);
     for(int i=0;i<3;i++){ float j=float(i), z=.58+j*(.74+.46*j); float d=abs(max(abs(q.x+slope.x*z)-halfSize.x*(.95-.083*j),abs(q.y+slope.y*z)-halfSize.y*(.95-.083*j))); col=mix(col,ivory*3.1+vec3(.75),min(1.,(.76*(1.-smoothstep(.012,.024+max(.002,fwidth(d)),d))+.14*exp(-d*17.))*smoothstep(z-.08,z,depth))); }
     gl_FragColor=vec4(col,1.);`,
    'ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);',
    'solid',
    'varying vec3 ray;'
  );
  c.put(g, light, new THREE.PlaneGeometry(2.93, 6.6), 0, 5.28, 0.03);
  const spill = c.shader(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32)); gl_FragColor=vec4(mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H)),pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);
  spill.forceSinglePass = true;
  c.put(g, spill, new THREE.PlaneGeometry(13, 15), 0, 5, 0.82);
  addFireflies(c, g, 28, 'p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age); fadeIn*=1.24;', 'mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)', 78);
}

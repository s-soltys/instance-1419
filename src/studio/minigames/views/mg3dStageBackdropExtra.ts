import * as THREE from 'three';

export interface ExtraStageBackdrops {
  jadeGroup: THREE.Group; mirrorGroup: THREE.Group;
  update(t: number, warmth01: number): void; dispose(): void;
}

const TAU = Math.PI * 2;
const POS_VERT = `varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const normVert = (h: number) =>
  `varying vec3 vN,vV,vW; varying float vH; void main(){ vH=clamp(position.y/${h.toFixed(2)},0.0,1.0); vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; vec4 mv=viewMatrix*wp; vV=normalize(-mv.xyz); vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mv; }`;

function makeArchShape(w: number, h: number, sy: number, y0 = 0): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-w, y0); s.lineTo(w, y0); s.lineTo(w, sy);
  s.quadraticCurveTo(w, sy + (h - sy) * 0.62, 0, h); s.quadraticCurveTo(-w, sy + (h - sy) * 0.62, -w, sy);
  return s.closePath();
}

function makeMoteGeo(count: number, rMin: number, rSpan: number, yMin: number, ySpan: number): THREE.BufferGeometry {
  const pos = new Float32Array(count * 3), seed = new Float32Array(count), g = new THREE.BufferGeometry();
  for (let i = 0; i < count; i++) {
    const a = (i * 2.39996) % TAU, r = rMin + ((i * 37) % 100) / 100 * rSpan;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = (((i * 53) % 100) / 100) * ySpan + yMin;
    pos[i * 3 + 2] = Math.sin(a) * r; seed[i] = (i * 0.61803) % 1;
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  return g;
}

function makeFlutedColumnGeo(): THREE.BufferGeometry {
  const pts = [[0.52, 0], [0.44, 1], [0.35, 2.4], [0.31, 3.6], [0.35, 4.3], [0.24, 4.75], [0.27, 5.15], [0.18, 5.55], [0.06, 5.82], [0, 5.95]].map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, 30), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const fl = 1 + 0.055 * Math.sin(Math.atan2(z, x) * 10) * Math.sin(Math.min(1, y / 5.95) * Math.PI);
    pos.setXYZ(i, x * fl, y, z * fl);
  }
  geo.computeVertexNormals(); return geo;
}

/** Builds backdrops #11 (Chronos Jade Sanctum) & #12 (Infinite Mirror-Hall), keeping r < 6.2 open. */
export function buildExtraStageBackdrops(root: THREE.Group): ExtraStageBackdrops {
  const uniforms = { uTime: { value: 0 }, uWarmth: { value: 0.85 } };
  const jadeGroup = new THREE.Group(), mirrorGroup = new THREE.Group();
  const obelisks: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];
  const jadeRings: Array<{ mesh: THREE.Mesh; speed: number }> = [], columns: Array<{ mesh: THREE.Mesh; baseY: number; phase: number }> = [];

  // #11 Chronos Jade Sanctum: 12 canted translucent jade obelisks (r 10.5..12.5) + gold horology rings + 160 rising sand motes
  const obGeo = new THREE.LatheGeometry([[0, 0], [0.58, 0.25], [0.48, 5.2], [0.32, 7.6], [0, 8.8]].map(([r, y]) => new THREE.Vector2(r, y)), 6).toNonIndexed();
  obGeo.computeVertexNormals();
  const obMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms, vertexShader: normVert(8.8),
    fragmentShader: `precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-abs(dot(n,v)),2.2), fac=max(0.0,dot(n,normalize(vec3(0.42,0.68,0.56))));
      float vein=exp(-abs(sin(vH*14.0+vW.x*0.45-uTime*0.35))*18.0)*0.42;
      vec3 body=mix(vec3(0.05,0.18,0.27),vec3(0.04,0.30,0.20),uWarmth), rim=mix(vec3(0.36,0.86,0.96),vec3(0.20,0.92,0.62),uWarmth), acc=mix(vec3(0.82,0.92,1.0),vec3(1.0,0.80,0.34),uWarmth);
      gl_FragColor=vec4(body+rim*(fres*0.85+fac*0.32)+acc*(vein+smoothstep(0.76,1.0,vH)*0.36),smoothstep(0.0,0.18,vH)*(0.46+fres*0.44)); }`,
  });
  for (let i = 0; i < 12; i++) {
    const az = (i / 12) * TAU + 0.14, rad = 10.5 + (i % 3) * 0.95, x = Math.cos(az) * rad, z = Math.sin(az) * rad;
    const sc = 0.92 + (i % 4) * 0.08, baseY = -4.5 + (i % 3) * 0.35, m = new THREE.Mesh(obGeo, obMat);
    m.position.set(x, baseY, z); m.scale.set(sc, sc * 1.06, sc); m.rotation.order = 'YXZ';
    m.rotation.set(0.11 + (i % 2) * 0.05, Math.atan2(-x, -z), (i % 2 === 0 ? 1 : -1) * 0.12);
    jadeGroup.add(m); obelisks.push({ mesh: m, baseY, phase: i * 0.57 });
  }
  const ringGeo = new THREE.RingGeometry(0.93, 1.0, 96);
  const ringMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms, vertexShader: POS_VERT,
    fragmentShader: `precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP),a=atan(vP.y,vP.x),u=clamp((r-0.93)/0.07,0.0,1.0), bez=exp(-abs(u-0.08)*32.0)+exp(-abs(u-0.92)*32.0)+exp(-abs(u-0.5)*44.0)*0.45;
      float maj=pow(max(0.0,cos(a*12.0)),28.0)*smoothstep(0.12,0.25,u)*smoothstep(0.88,0.75,u), sub=pow(max(0.0,cos(a*60.0)),18.0)*smoothstep(0.45,0.58,u)*smoothstep(0.86,0.78,u)*0.55;
      vec3 col=mix(mix(vec3(0.76,0.88,0.98),vec3(1.0,0.79,0.36),uWarmth),mix(vec3(0.32,0.82,0.95),vec3(0.24,0.90,0.64),uWarmth),(1.0-u)*0.32);
      gl_FragColor=vec4(col*(0.72+0.28*sin(a*8.0+uTime*0.5)),clamp((bez*0.52+maj*0.85+sub)*0.85,0.0,0.92)); }`,
  });
  for (const [rad, y, tx, ty, speed] of [[10.4, -1.75, 0, 0, 0.042], [11.6, 0.45, 0.18, -0.12, -0.03]] as const) {
    const rm = new THREE.Mesh(ringGeo, ringMat);
    rm.scale.set(rad, rad, 1); rm.position.y = y; rm.rotation.set(-Math.PI * 0.5 + tx, ty, 0);
    jadeGroup.add(rm); jadeRings.push({ mesh: rm, speed });
  }
  jadeGroup.add(new THREE.Points(makeMoteGeo(160, 7.8, 4.8, -4.8, 10.0), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms,
    vertexShader: `attribute float aSeed; uniform float uTime; varying float vSeed,vFade; void main(){
      vSeed=aSeed; vec3 p=position; p.y=mod(p.y+uTime*(0.9+aSeed*0.22)+4.8,10.0)-4.8;
      p.x+=sin(uTime*0.6+aSeed*18.0)*0.28; p.z+=cos(uTime*0.5+aSeed*15.0)*0.28; vFade=smoothstep(-4.8,-3.5,p.y)*smoothstep(5.2,3.8,p.y);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((24.0+30.0*aSeed)/max(1.0,-mv.z),2.0,14.0); }`,
    fragmentShader: `precision highp float; varying float vSeed,vFade; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), g=exp(-d*d*18.0);
      vec3 w=mix(vec3(1.0,0.82,0.36),vec3(0.48,0.96,0.72),step(0.82,vSeed)*0.65), c=mix(vec3(0.80,0.92,1.0),vec3(0.40,0.88,0.96),step(0.82,vSeed)*0.65);
      gl_FragColor=vec4(mix(c,w,uWarmth),g*vFade*0.88); }`,
  })));
  jadeGroup.visible = false; root.add(jadeGroup);

  // #12 Infinite Mirror-Hall: 10 obsidian-and-gilt pointed mirror-portal arches (r=11) + 6 fluted hooded columns + amber candle-motes
  const archOuter = makeArchShape(1.62, 8.4, 5.0, 0), archInner = makeArchShape(1.24, 7.92, 4.92, 0.24);
  archOuter.holes.push(archInner);
  const frameGeo = new THREE.ExtrudeGeometry(archOuter, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 14 }).translate(0, 0, -0.18);
  const mirrorGeo = new THREE.ShapeGeometry(archInner, 14);
  const frameMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: true, uniforms, vertexShader: normVert(8.4),
    fragmentShader: `precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uWarmth; void main(){
      vec3 n=normalize(vN),v=normalize(vV); float fres=pow(1.0-max(0.0,dot(n,v)),2.4), sp=pow(max(0.0,dot(n,normalize(vec3(0.35,0.72,0.6)))),14.0);
      vec3 obs=mix(vec3(0.02,0.03,0.055),vec3(0.032,0.024,0.038),uWarmth), gilt=mix(vec3(0.56,0.84,1.0),vec3(1.0,0.76,0.34),uWarmth);
      gl_FragColor=vec4(obs+gilt*(fres*0.78+sp*0.45),smoothstep(0.0,0.08,vH)*0.94); }`,
  });
  const mirrorMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms, vertexShader: POS_VERT,
    fragmentShader: `precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float nx=abs(vP.x)/1.24, ny=clamp((vP.y-0.24)/7.68,0.0,1.0), top=1.0-pow(max(0.0,(ny-0.609)/0.391),2.4), d=max(0.0,min(top-nx,ny));
      float rim=exp(-d*18.0), echo=exp(-abs(fract(d*7.5-uTime*0.07)-0.5)*26.0)*exp(-d*2.4)*smoothstep(0.02,0.09,d);
      vec3 dep=mix(vec3(0.03,0.06,0.12),vec3(0.06,0.04,0.09),uWarmth)*(0.45+0.55*(0.5+0.5*sin(ny*10.0-uTime*0.6+nx*4.0))), gilt=mix(vec3(0.46,0.86,1.0),vec3(1.0,0.76,0.36),uWarmth);
      gl_FragColor=vec4(dep+gilt*(rim*0.95+echo*0.62),clamp(0.48+rim*0.46+echo*0.36,0.0,0.92)); }`,
  });
  for (let i = 0; i < 10; i++) {
    const az = -Math.PI * 0.5 + (i / 10) * TAU, x = Math.cos(az) * 11.0, z = Math.sin(az) * 11.0;
    const portal = new THREE.Group(), pane = new THREE.Mesh(mirrorGeo, mirrorMat);
    portal.position.set(x, -3.6, z); portal.rotation.y = Math.atan2(-x, -z); pane.position.z = -0.06;
    portal.add(new THREE.Mesh(frameGeo, frameMat), pane); mirrorGroup.add(portal);
  }
  const colGeo = makeFlutedColumnGeo();
  const colMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms, vertexShader: normVert(5.95),
    fragmentShader: `precision highp float; varying vec3 vN,vV,vW; varying float vH; uniform float uTime,uWarmth; void main(){
      float fres=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.5), hem=smoothstep(0.06,0.38,vH+sin(vW.x*1.4+vW.z*1.1+uTime*0.45)*0.05);
      vec3 core=mix(vec3(0.016,0.024,0.044),vec3(0.032,0.022,0.034),uWarmth), rim=mix(vec3(0.46,0.84,1.0),vec3(1.0,0.74,0.36),uWarmth);
      gl_FragColor=vec4(core+rim*fres*(0.82+smoothstep(0.58,0.96,vH)*0.48),hem*(0.78+fres*0.18)); }`,
  });
  for (const [idx, gap] of ([0, 1, 3, 5, 7, 8] as const).entries()) {
    const az = -Math.PI * 0.5 + ((gap + 0.5) / 10) * TAU, x = Math.cos(az) * 12.6, z = Math.sin(az) * 12.6, cm = new THREE.Mesh(colGeo, colMat);
    cm.position.set(x, -3.65, z); cm.scale.set(0.88, 1.04, 0.88); cm.rotation.y = Math.atan2(-x, -z);
    mirrorGroup.add(cm); columns.push({ mesh: cm, baseY: -3.65, phase: idx * 0.95 });
  }
  const mistRing = new THREE.Mesh(new THREE.RingGeometry(7.2, 15.0, 64), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms, vertexShader: POS_VERT,
    fragmentShader: `precision highp float; varying vec2 vP; uniform float uTime,uWarmth; void main(){
      float r=length(vP), fade=smoothstep(7.2,9.8,r)*(1.0-smoothstep(12.2,15.0,r));
      gl_FragColor=vec4(mix(vec3(0.24,0.40,0.62),vec3(0.46,0.34,0.28),uWarmth),fade*(0.12+(0.5+0.5*sin(vP.x*0.65+uTime*0.22+cos(vP.y*0.55-uTime*0.18)))*0.18)); }`,
  }));
  mistRing.rotation.x = -Math.PI * 0.5; mistRing.position.y = -3.52; mirrorGroup.add(mistRing);
  mirrorGroup.add(new THREE.Points(makeMoteGeo(120, 8.4, 3.8, -2.7, 6.4), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms,
    vertexShader: `attribute float aSeed; uniform float uTime; varying float vF; void main(){
      vec3 p=position; p.y+=sin(uTime*(0.45+aSeed*0.3)+aSeed*20.0)*0.34; p.x+=cos(uTime*0.35+aSeed*15.0)*0.18; p.z+=sin(uTime*0.32+aSeed*13.0)*0.18;
      vF=0.68+0.22*sin(uTime*(3.2+aSeed*3.6)+aSeed*37.0)+0.10*sin(uTime*7.3+aSeed*19.0);
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp((30.0+26.0*aSeed)*(0.85+0.25*vF)/max(1.0,-mv.z),2.5,16.0); }`,
    fragmentShader: `precision highp float; varying float vF; uniform float uWarmth; void main(){
      float d=length(gl_PointCoord-0.5), c=exp(-d*d*42.0), h=exp(-d*d*10.0);
      vec3 w=mix(vec3(1.0,0.56,0.16),vec3(1.0,0.92,0.66),c), k=mix(vec3(0.76,0.72,0.58),vec3(0.95,0.94,0.86),c);
      gl_FragColor=vec4(mix(k,w,0.35+0.65*uWarmth),(h*0.62+c*0.55)*vF); }`,
  })));
  mirrorGroup.visible = false; root.add(mirrorGroup);

  const update = (t: number, warmth01: number): void => {
    uniforms.uTime.value = t; uniforms.uWarmth.value = Math.max(0, Math.min(1, (warmth01 - 0.18) / 0.72));
    if (jadeGroup.visible) {
      for (const o of obelisks) o.mesh.position.y = o.baseY + Math.sin(t * 0.45 + o.phase) * 0.16;
      for (const r of jadeRings) r.mesh.rotation.z = t * r.speed;
    }
    if (mirrorGroup.visible) for (const c of columns) c.mesh.position.y = c.baseY + Math.sin(t * 0.48 + c.phase) * 0.08;
  };
  const dispose = (): void => {
    const geos = new Set<THREE.BufferGeometry>(), mats = new Set<THREE.Material>();
    for (const grp of [jadeGroup, mirrorGroup]) {
      grp.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points) {
          geos.add(o.geometry); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
        }
      });
      grp.clear(); root.remove(grp);
    }
    geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); obelisks.length = jadeRings.length = columns.length = 0;
  };
  return { jadeGroup, mirrorGroup, update, dispose };
}

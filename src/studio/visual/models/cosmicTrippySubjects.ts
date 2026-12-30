import * as THREE from 'three';
import type { ArrivalCosmicRig } from './cosmicArrivalSubjects';

const { sin, cos, PI } = Math, TAU = 2 * PI;
const V3 = THREE.Vector3, M4 = THREE.Matrix4, Q4 = THREE.Quaternion;

const surface = `
  #ifdef HAS_META
  attribute vec4 aMeta;
  #endif
  varying vec3 P,N,V,W; varying vec2 U; varying vec4 M;
  void main(){
    P=position; U=uv;
    #ifdef HAS_META
    M=aMeta;
    #else
    M=vec4(0.);
    #endif
    #ifdef USE_INSTANCING
    vec4 mp=instanceMatrix*vec4(position,1.);
    vec3 c0=instanceMatrix[0].xyz, c1=instanceMatrix[1].xyz, c2=instanceMatrix[2].xyz;
    vec3 wn=c0*(normal.x/max(dot(c0,c0),1e-6))+c1*(normal.y/max(dot(c1,c1),1e-6))+c2*(normal.z/max(dot(c2,c2),1e-6));
    #else
    vec4 mp=vec4(position,1.); vec3 wn=normal;
    #endif
    W=mp.xyz; N=normalMatrix*wn; vec4 vp=modelViewMatrix*mp; V=-vp.xyz; gl_Position=projectionMatrix*vp;
  }`;

const optics = `
  uniform float t,cold,pulse,flash,age; uniform sampler2D grain;
  varying vec3 P,N,V,W; varying vec2 U; varying vec4 M;
  vec3 gilt(){return mix(vec3(.96,.68,.26),vec3(.66,.86,1.),cold);}
  vec3 ember(){return mix(vec3(1.,.49,.12),vec3(.12,.64,1.),cold);}
  vec3 pearl(){return mix(vec3(1.,.94,.78),vec3(.82,.98,1.),cold);}
  vec3 cyan(){return mix(vec3(.24,.82,.88),vec3(.32,.88,1.),cold);}
  vec4 light(vec3 c,float d){c=clamp(c,0.,1.);return vec4(c,clamp(max(d,max(c.r,max(c.g,c.b))),0.,1.));}
  float sq(float x){return x*x;} float bell(float x){return exp(-x*x);}
  float flareEnv(){return 1.-smoothstep(3.5,4.9,age);}
  float stroke(float x,float w){float px=max(fwidth(x)*.64,.0001);return 1.-smoothstep(w-px,w+px,abs(x));}
  vec2 noiseAt(vec2 p){return texture2D(grain,p/256.).rg-.5;}
  vec2 cloud(vec2 p){mat2 m=mat2(1.62,1.29,-1.29,1.62);vec2 f=noiseAt(p);p=m*p;f+=.52*noiseAt(p+f);return f+.26*noiseAt(m*p-f);}
  float angDist(float a,float b){return abs(mod(a-b+3.14159265,6.2831853)-3.14159265);}
  float wave(float r){float d=r-age*2.85;return (stroke(d,.014)+.42*stroke(d+.2,.007)+.25*bell(d*7.5))*exp(-.55*age)*flareEnv();}
  vec3 brushed(vec3 n,vec3 e,vec3 base,float b){
    vec3 r=reflect(-e,n); float rim=pow(1.-clamp(abs(dot(n,e)),0.,1.),2.8);
    float key=.23+.75*max(0.,dot(n,normalize(vec3(-.46,.75,.47))));
    return base*(.22+.72*key+b)+pearl()*(.74*bell(8.5*(r.y+.46*r.x-.22))+.34*rim);
  }`;

type ShaderOpts = { transparent?: boolean; vertex?: string; meta?: boolean; doubleSide?: boolean };

function workshop() {
  const root = new THREE.Group();
  let seed = 1419;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const grain = new THREE.DataTexture(Uint8Array.from({ length: 131072 }, () => rand() * 256), 256, 256, THREE.RGFormat);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.generateMipmaps = grain.needsUpdate = true;
  grain.minFilter = THREE.LinearMipmapLinearFilter; grain.magFilter = THREE.LinearFilter;
  const uniforms = { grain: { value: grain }, t: { value: 0 }, cold: { value: 0 }, pulse: { value: 0 }, flash: { value: 0 }, age: { value: 5 } };
  const resources = new Set<THREE.BufferGeometry | THREE.Material | THREE.Texture>([grain]);
  const instanced = new Set<THREE.InstancedMesh>();
  const shader = (fragment: string, o: ShaderOpts = {}) => {
    const tr = o.transparent ?? false;
    const m = new THREE.ShaderMaterial({
      uniforms, vertexShader: o.vertex ?? surface, fragmentShader: optics + fragment,
      ...(o.meta ? { defines: { HAS_META: 1 } } : {}), transparent: tr, premultipliedAlpha: true,
      depthWrite: !tr, side: o.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    });
    resources.add(m); return m;
  };
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.ShaderMaterial, order = 0, parent: THREE.Object3D = root) => {
    resources.add(geo); const obj = new THREE.Mesh(geo, mat); obj.renderOrder = order; parent.add(obj); return obj;
  };
  const inst = (geo: THREE.BufferGeometry, mat: THREE.ShaderMaterial, count: number, order = 0, parent: THREE.Object3D = root) => {
    const meta = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
    geo.setAttribute('aMeta', meta); resources.add(geo);
    const im = new THREE.InstancedMesh(geo, mat, count);
    im.frustumCulled = false; im.renderOrder = order; parent.add(im); instanced.add(im);
    return { im, meta };
  };
  const motes = (count: number, path: string, tintCode: string) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: count * 3 }, rand), 3));
    resources.add(geo);
    const dust = new THREE.Points(geo, shader(
      `varying vec3 glow; void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=light(glow*(bell(d*2.3)+.14*bell(d)),0.)*(1.-smoothstep(.7,1.,d));}`, {
      transparent: true,
      vertex: `uniform float t,flash,pulse,cold; varying vec3 glow;
        void main(){float a=position.x*6.2831853, s=position.y, k=position.z;
          vec3 warm=mix(vec3(1.,.68,.24),vec3(.56,.88,1.),cold); ${path} ${tintCode}
          vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v;
          gl_PointSize=clamp((28.+64.*pow(fract(position.x*163.+s),8.))/-v.z,1.5,6.8);}`,
    }));
    dust.frustumCulled = false; dust.renderOrder = 7; root.add(dust);
  };
  const rig = (move: (t: number) => void): ArrivalCosmicRig => {
    let last = -Infinity, start = -Infinity, pending = false;
    move(0);
    return {
      root,
      triggerFlare() { pending = true; },
      update(t, voicePulse, zeissTint, reducedMotion) {
        if (t < last || reducedMotion) start = -Infinity;
        if (pending && !reducedMotion) start = t;
        pending = false;
        const age = uniforms.age.value = Math.min(t - start, 5);
        uniforms.flash.value = (.26 + .74 * THREE.MathUtils.smoothstep(age, 0, .18))
          * Math.exp(-1.24 * age) * (1 - THREE.MathUtils.smoothstep(age, 3, 5));
        uniforms.cold.value = THREE.MathUtils.clamp(zeissTint, 0, 1);
        uniforms.pulse.value = reducedMotion ? 0 : THREE.MathUtils.damp(
          uniforms.pulse.value, THREE.MathUtils.clamp(voicePulse, 0, 1), 10, t < last ? 1 : t - last);
        last = reducedMotion ? -Infinity : t;
        move(uniforms.t.value = reducedMotion ? 0 : t);
      },
      dispose() {
        instanced.forEach(im => im.dispose()); instanced.clear();
        resources.forEach(r => r.dispose()); resources.clear();
        root.removeFromParent().clear();
      },
    };
  };
  return { root, mesh, inst, shader, motes, rig };
}

const lathe = (pts: number[][], segs = 96) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), segs);
const BEVEL_BAND = [[-1, -.6], [-.73, -1], [.73, -1], [1, -.6], [1, .6], [.73, 1], [-.73, 1], [-1, .6], [-1, -.6]];
// 16 vertices (±1,±1,±1,±1) and 32 edges of the 4D hypercube (tesseract).
const HYPER_VERTS: ReadonlyArray<readonly [number, number, number, number]> = Array.from({ length: 16 }, (_, i) => [
  i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1,
]);
const HYPER_EDGES: ReadonlyArray<readonly [number, number]> = (() => {
  const out: Array<[number, number]> = [];
  for (let i = 0; i < 16; i++) for (const b of [1, 2, 4, 8]) if (!(i & b)) out.push([i, i | b]);
  return out;
})();

export function createTesseractHypercubeRig(): ArrivalCosmicRig {
  const { root, mesh, inst, shader, motes, rig } = workshop();
  mesh(new THREE.CircleGeometry(4.65, 112), shader(`void main(){
    float r=length(P.xy); vec2 f=cloud(P.xy*1.6+vec2(0.,t*.09));
    float core=exp(-r*1.55)*(.28+.24*pulse+.42*flash)+.14*bell((r-2.25)*1.1)*(.7+.5*f.x);
    vec3 c=mix(ember(),cyan(),smoothstep(.4,2.8,r))*core+pearl()*(.22*exp(-r*3.6)*(1.+pulse+flash)+wave(r));
    gl_FragColor=light(c,0.)*(1.-smoothstep(3.55,4.6,r));}`, { transparent: true }), 1).position.z = -1.75;
  // 32 beveled glowing metallic 4D struts + 16 faceted diamond node joints
  const strutGeo = lathe([[.58, -.5], [1.18, -.46], [1.18, -.39], [.84, -.35], [.72, -.05],
    [.88, 0], [.72, .05], [.84, .35], [1.18, .39], [1.18, .46], [.58, .5]], 12);
  const { im: struts, meta: strutMeta } = inst(strutGeo, shader(`void main(){
    vec3 n=normalize(N), eye=normalize(V);
    float wLoc=clamp(M.x+P.y*M.y,-1.2,1.2), inner=smoothstep(.42,-.78,wLoc);
    float rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.6), collar=smoothstep(.34,.45,abs(P.y));
    float seam=stroke(sin(atan(P.z,P.x)*6.),.16)*(1.-collar), inv=bell((wLoc+1.15-age*1.9)*4.2)*exp(-.58*age)*flareEnv();
    vec3 outerC=brushed(n,eye,gilt(),0.);
    vec3 innerC=mix(cyan(),pearl(),.64+.24*pulse)*(.92+.55*max(0.,n.y+.4)+.52*rim)*(.68+.58*pulse+.92*flash);
    gl_FragColor=light(mix(mix(outerC,innerC,inner),outerC,collar*.52)+mix(ember(),pearl(),inner)*(seam*(.24+.56*pulse+.7*inv)+.92*inv),1.);}`,
    { meta: true }), 32, 3);
  const nodeGeo = lathe([[0, -.16], [.085, -.095], [.125, -.025], [.125, .025], [.085, .095], [0, .16]], 8);
  const { im: nodes, meta: nodeMeta } = inst(nodeGeo, shader(`void main(){
    vec3 fn=normalize(cross(dFdx(V),dFdy(V))), n=normalize(mix(normalize(N),fn,.72)), eye=normalize(V);
    float rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.4), inner=smoothstep(.45,-.72,M.x);
    float facet=bell(6.5*(reflect(-eye,n).y+.42*reflect(-eye,n).x-.28)), inv=bell((M.x+1.15-age*1.9)*3.8)*exp(-.55*age)*flareEnv();
    vec3 base=mix(gilt()*(.34+.62*max(0.,n.y+.35)),mix(cyan(),pearl(),.72)*(1.05+.5*pulse),inner);
    gl_FragColor=light(base+pearl()*(.82*facet+.48*rim+.95*inv+inner*(.32+.44*pulse)),1.);}`, { meta: true }), 16, 3);
  // 64 subtle curved vertical golden/cyan gravity-string filaments (view-facing ribbons)
  const { im: strings, meta: strMeta } = inst(new THREE.PlaneGeometry(.066, 7.6, 1, 28), shader(`void main(){
    float x=abs(U.x-.5)*2., y=U.y*2.-1., core=exp(-x*13.5)+.24*exp(-x*3.4);
    float bead=exp(-sq(sin(U.y*9.42-t*(.75+.45*M.z)+M.x*3.))*14.), harm=.55+.45*sin(U.y*12.56-t*2.4+M.x*4.);
    float fw=bell((M.y-1.6-age*2.2)*2.6)*exp(-.62*age)*flareEnv(), fade=exp(-y*y*3.15)*(1.-smoothstep(.72,1.,abs(y)));
    vec3 tint=mix(gilt(),cyan(),.28+.44*M.w+.25*cold);
    gl_FragColor=light((tint*(.52+.42*harm+.55*pulse)+pearl()*(.46*bead+.95*fw))*core*(1.+.35*pulse+.85*flash)*fade,0.);}`, {
    transparent: true, meta: true, doubleSide: true,
    vertex: `attribute vec4 aMeta; uniform float t,pulse,flash; varying vec3 P,N,V,W; varying vec2 U; varying vec4 M;
      void main(){
        P=position; U=uv; M=aMeta; float a=aMeta.x+t*(.028+.016*aMeta.w), y=position.y;
        float r=aMeta.y-.38*exp(-y*y*.3)+sin(y*1.45-t*2.6+aMeta.z*6.283)*(.012+.062*pulse+.092*flash)*exp(-y*y*.22);
        vec3 base=vec3(r*cos(a),y,r*sin(a)); W=base; N=normalMatrix*vec3(cos(a),0.,sin(a));
        vec4 vp=modelViewMatrix*vec4(base,1.); vp.x+=position.x; V=-vp.xyz; gl_Position=projectionMatrix*vp;}`,
  }), 64, 2);
  for (let i = 0, idM = new M4(); i < 64; i++) {
    const layer = i & 1;
    strMeta.setXYZW(i, (i / 64) * TAU + layer * .045, layer ? 3.24 : 2.66, (i * 0.618034) % 1, layer);
    strings.setMatrixAt(i, idM);
  }
  strings.instanceMatrix.needsUpdate = true;
  // Outer precision-beveled obsidian-and-brass gimbal ring + vernier calibration dial
  const gimbal = new THREE.Group(); root.add(gimbal);
  const obsMat = shader(`void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float a=atan(-P.z,P.x), rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),3.);
    float tick=stroke(sin(a*96.),.13)+.8*stroke(sin(a*12.),.025), inv=bell((length(P.xz)-2.1-age*2.2)*2.8)*exp(-.6*age)*flareEnv();
    vec3 c=vec3(.022,.025,.036)+vec3(.13,.15,.2)*(.28+.68*max(0.,dot(n,normalize(vec3(-.5,.75,.45)))))*(.65+.5*noiseAt(vec2(a*58.,P.y*64.)).x);
    gl_FragColor=light(c+pearl()*(.34*bell(9.*(ref.y+.44*ref.x-.2))+.25*rim+.78*inv)+gilt()*(tick*stroke(abs(P.y),.042)*(.42+.5*pulse+.9*flash)+.46*rim),1.);}`);
  const brassMat = shader(`void main(){float inv=bell((length(W)-2.1-age*2.2)*2.8)*exp(-.6*age)*flareEnv();gl_FragColor=light(brushed(normalize(N),normalize(V),gilt(),0.)+pearl()*.82*inv,1.);}`);
  const R = 3.64, hw = .145, claspGeo = new THREE.BoxGeometry(.22, .34, .32);
  mesh(lathe(BEVEL_BAND.map(([x, y]) => [R + hw * x, hw * .92 * y]), 160), obsMat, 2, gimbal).rotation.x = PI / 2;
  for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(R + s * hw, .031, 10, 160), brassMat, 2, gimbal);
  for (let i = 0; i < 4; i++) {
    const a = i * PI / 2, clasp = mesh(claspGeo, brassMat, 2, gimbal);
    clasp.position.set(R * cos(a), R * sin(a), 0); clasp.rotation.z = a;
  }
  const dial = mesh(new THREE.RingGeometry(3.04, 3.44, 192), shader(`void main(){
    float r=length(P.xy), a=atan(P.y,P.x), d=r-3.22, gleam=.65+.35*sin(4.*a+t*.22);
    float fine=stroke(sin(72.*a),.12)*stroke(d-.052,.028), major=stroke(sin(12.*a),.02)*stroke(d-.085,.075);
    gl_FragColor=light((gilt()*(stroke(d,.007)+.4*stroke(d+.05,.004)+.7*fine)+pearl()*major)*gleam*(1.+.45*pulse+1.1*flash),0.);}`,
    { transparent: true, doubleSide: true }), 4);
  motes(1400, `float h=fract(k+t*(.062+.036*s)), r=2.35+1.35*s+.24*sin(a*5.+h*6.); vec3 p=vec3(r*cos(a+t*.05),-3.4+6.8*h,r*sin(a+t*.05));`,
    `glow=mix(warm,vec3(.32,.92,1.),step(.62,fract(s*17.)))*sin(h*3.14159)*(.55+.65*s+pulse+flash);`);

  const pts3 = Array.from({ length: 16 }, () => new V3()), wVals = new Float32Array(16);
  const up = new V3(0, 1, 0), dir = new V3(), mid = new V3(), quat = new Q4(), sc = new V3(), mat4 = new M4();
  return rig(t => {
    const aXW = .64 + t * .23, aYW = .46 + t * .17, aZW = .34 + t * .13, aXZ = .36 + t * .07, aXY = .21 + .05 * sin(t * .24);
    const cXW = cos(aXW), sXW = sin(aXW), cYW = cos(aYW), sYW = sin(aYW), cZW = cos(aZW), sZW = sin(aZW);
    const cXZ = cos(aXZ), sXZ = sin(aXZ), cXY = cos(aXY), sXY = sin(aXY);
    for (let i = 0; i < 16; i++) {
      let [x, y, z, w] = HYPER_VERTS[i];
      let q = x * cXW - w * sXW; w = x * sXW + w * cXW; x = q;
      q = y * cYW - w * sYW; w = y * sYW + w * cYW; y = q;
      q = z * cZW - w * sZW; w = z * sZW + w * cZW; z = q;
      q = x * cXZ - z * sXZ; z = x * sXZ + z * cXZ; x = q;
      q = x * cXY - y * sXY; y = x * sXY + y * cXY; x = q;
      const proj = 2.72 / (3.15 - w), ns = .72 + .46 * proj;
      pts3[i].set(x * proj, y * proj, z * proj); wVals[i] = w / 1.7;
      quat.setFromUnitVectors(up, dir.copy(pts3[i]).normalize());
      nodes.setMatrixAt(i, mat4.compose(pts3[i], quat, sc.set(ns, ns * 1.18, ns)));
      nodeMeta.setXYZW(i, wVals[i], i / 16, pts3[i].length(), proj);
    }
    nodes.instanceMatrix.needsUpdate = nodeMeta.needsUpdate = true;
    for (let e = 0; e < 32; e++) {
      const [ia, ib] = HYPER_EDGES[e], a = pts3[ia], b = pts3[ib];
      mid.addVectors(a, b).multiplyScalar(.5);
      const len = Math.max(dir.subVectors(b, a).length(), 1e-4);
      quat.setFromUnitVectors(up, dir.divideScalar(len));
      const wMid = (wVals[ia] + wVals[ib]) * .5, rad = .042 + .022 * THREE.MathUtils.clamp(wMid, -1, 1);
      struts.setMatrixAt(e, mat4.compose(mid, quat, sc.set(rad, len, rad)));
      strutMeta.setXYZW(e, wMid, wVals[ib] - wVals[ia], e / 32, mid.length());
    }
    struts.instanceMatrix.needsUpdate = strutMeta.needsUpdate = true;
    gimbal.rotation.set(.32 + .09 * sin(t * .14), -.26 + .11 * cos(t * .11), .055 * t);
    dial.rotation.set(-.58, .34 + .08 * sin(t * .16), -.08 * t);
  });
}

// Merge multi-tier stepped bismuth hopper blocks into one indexed BufferGeometry.
function buildBismuthClusterGeo(): THREE.BufferGeometry {
  const parts: Array<{ geo: THREE.BufferGeometry; m: THREE.Matrix4 }> = [];
  const addHopper = (baseM: THREE.Matrix4, tiers: number, maxR: number, thick: number, depth: number) => {
    const loc = new M4();
    for (let i = 0; i < tiers; i++) {
      const r = maxR - i * maxR * .165, w = thick * (1 - i * .07), dz = depth * (1 - i * .16);
      const ox = i * .014, oy = -i * .011, oz = dz * .5 - i * .012;
      for (const [bw, bh, px, py] of [
        [2 * r, w, ox, oy + r - w * .5], [2 * r, w, ox, oy - r + w * .5],
        [w, 2 * r - 2 * w, ox + r - w * .5, oy], [w, 2 * r - 2 * w, ox - r + w * .5, oy],
      ]) parts.push({ geo: new THREE.BoxGeometry(bw, bh, dz), m: baseM.clone().multiply(loc.makeTranslation(px, py, oz)) });
    }
    parts.push({ geo: new THREE.BoxGeometry(maxR * 1.92, maxR * 1.92, depth * .34), m: baseM.clone().multiply(loc.makeTranslation(0, 0, -depth * .16)) });
  };
  addHopper(new M4(), 5, .41, .062, .38);
  addHopper(new M4().compose(new V3(.25, .19, -.06), new Q4().setFromEuler(new THREE.Euler(.26, .66, -.34)), new V3(.64, .64, .64)), 3, .38, .065, .36);
  addHopper(new M4().compose(new V3(-.24, -.18, -.05), new Q4().setFromEuler(new THREE.Euler(-.32, -.62, .41)), new V3(.48, .48, .48)), 2, .36, .068, .34);
  let vTotal = 0, iTotal = 0;
  for (const { geo } of parts) { vTotal += geo.attributes.position.count; iTotal += geo.index!.count; }
  const pos = new Float32Array(vTotal * 3), nrm = new Float32Array(vTotal * 3), uv = new Float32Array(vTotal * 2), idx = new Uint16Array(iTotal);
  const v = new V3(), nMat = new THREE.Matrix3();
  for (let vOff = 0, iOff = 0, k = 0; k < parts.length; k++) {
    const { geo, m } = parts[k], p = geo.attributes.position, n = geo.attributes.normal, u = geo.attributes.uv, ix = geo.index!;
    nMat.getNormalMatrix(m);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m); pos.set([v.x, v.y, v.z], (vOff + i) * 3);
      v.fromBufferAttribute(n, i).applyMatrix3(nMat).normalize(); nrm.set([v.x, v.y, v.z], (vOff + i) * 3);
      uv.set([u.getX(i), u.getY(i)], (vOff + i) * 2);
    }
    for (let i = 0; i < ix.count; i++) idx[iOff++] = ix.getX(i) + vOff;
    vOff += p.count; geo.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

export function createBismuthCrownRig(): ArrivalCosmicRig {
  const { root, mesh, inst, shader, motes, rig } = workshop();
  // Central jet-black occulting eclipse-pulsar core, pulsar corona, and prismatic shockwave
  mesh(new THREE.SphereGeometry(1.02, 48, 36), shader(`void main(){
    float rim=pow(1.-clamp(dot(normalize(N),normalize(V)),0.,1.),5.5);
    gl_FragColor=light(vec3(.004,.005,.011)+mix(gilt(),pearl(),.55)*rim*(.65+.55*pulse+.95*flash),1.);}`), 3);
  mesh(new THREE.CircleGeometry(2.85, 112), shader(`void main(){
    float r=length(P.xy), d=r-1.02, a=atan(P.y,P.x), disc=1.-smoothstep(-.01,.015,d);
    vec2 f=cloud(P.xy/max(r,.001)*14.+vec2(t*.07,-t*.05)+P.xy*.85);
    float corona=exp(-max(0.,d)*(2.45+1.35*f.y))*sq(.72+.58*f.x), ring=stroke(d,.016)*1.85+.78*exp(-abs(d)*30.);
    float jet=exp(-abs(sin(a-.48))*24.)*exp(-max(0.,d)*1.55)*smoothstep(.94,1.08,r), gain=1.+.58*pulse+1.15*flash;
    vec3 wC=mix(vec3(1.,.56,.18),vec3(.78,.28,.86),.35+.35*sin(a*2.+t*.3));
    vec3 cC=mix(vec3(.2,.72,1.),vec3(.62,.48,1.),.4+.3*cos(a*2.-t*.3));
    gl_FragColor=light((mix(wC,cC,cold)*(corona*.88+.72*jet)+pearl()*(ring+.45*jet))*gain*(1.-disc*.82),disc)*(1.-smoothstep(2.15,2.82,r));}`,
    { transparent: true }), 2).position.z = -.08;
  mesh(new THREE.CircleGeometry(4.7, 128), shader(`void main(){
    float r=length(P.xy), a=atan(P.y,P.x); vec3 prism=.5+.5*cos(vec3(0.,2.1,4.2)+r*4.5-a*2.-t*1.2);
    gl_FragColor=light(mix(prism,vec3(.38,.86,1.),cold*.58)*wave(r)*1.15,0.)*(1.-smoothstep(3.75,4.65,r));}`,
    { transparent: true }), 6).position.z = 1.65;
  // Two counter-precessing engraved brushed-gold astrolabe crown rings + 48 star-prism beads
  const crownMat = shader(`void main(){
    float a=atan(-P.z,P.x), sweep=bell(angDist(a,age*2.95-1.2)*2.6)*exp(-.62*age)*flareEnv();
    float tick=stroke(sin(a*96.),.13)+.9*stroke(sin(a*12.),.022);
    vec3 c=brushed(normalize(N),normalize(V),gilt(),.14*noiseAt(vec2(a*84.,P.y*52.)).x);
    gl_FragColor=light(c+mix(pearl(),.5+.5*cos(vec3(0.,2.1,4.2)+a*3.+age*4.),.55)*(tick*stroke(abs(P.y),.038)*(.35+.55*pulse)+.95*sweep),1.);}`);
  const bezelMat = shader(`void main(){float sw=bell(angDist(atan(P.y,P.x),age*2.95-1.2)*2.6)*exp(-.62*age)*flareEnv();gl_FragColor=light(brushed(normalize(N),normalize(V),gilt(),0.)+pearl()*.9*sw,1.);}`);
  const beadProto = lathe([[0, -.1], [.054, -.028], [.06, 0], [.054, .028], [0, .1]], 6);
  const beadMat = shader(`void main(){
    vec3 fn=normalize(cross(dFdx(V),dFdy(V))), n=normalize(mix(normalize(N),fn,.82)), eye=normalize(V), ref=reflect(-eye,n);
    float rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.2), sweep=bell(angDist(M.x,age*2.95-1.2)*2.2)*exp(-.58*age)*flareEnv();
    float facet=bell(7.5*(ref.y+.42*ref.x-.22)), key=.28+.72*max(0.,dot(n,normalize(vec3(-.45,.78,.48))));
    vec3 tint=mix(mix(gilt(),.5+.5*cos(vec3(0.,2.1,4.2)+M.x*2.+M.y*1.6+t*.8),.42),mix(vec3(.45,.85,1.),vec3(.78,.68,1.),.38+.3*sin(M.x*3.)),cold);
    gl_FragColor=light(tint*(.34+.56*key+.32*M.z+.44*rim)*(1.+.45*pulse)+pearl()*(.62*facet+.22*pulse+.95*sweep),1.);}`, { meta: true });
  const up = new V3(0, 1, 0), tmpM = new M4(), tmpQ = new Q4(), tmpS = new V3(), posV = new V3();
  const crowns = [1.68, 2.16].map((radius, ci) => {
    const grp = new THREE.Group(), hw = ci === 0 ? .068 : .082; root.add(grp);
    mesh(lathe(BEVEL_BAND.map(([x, y]) => [radius + hw * x, hw * .88 * y]), 144), crownMat, 4, grp).rotation.x = PI / 2;
    for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(radius + s * hw, .019, 8, 144), bezelMat, 4, grp);
    const { im: beads, meta: bMeta } = inst(beadProto.clone(), beadMat, 24, 5, grp);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU, major = i % 4 === 0 ? 1 : 0, rad = radius + hw + (major ? .048 : .032), sc = major ? .88 : .54;
      posV.set(rad * cos(a), rad * sin(a), 0); tmpQ.setFromUnitVectors(up, posV.clone().normalize());
      beads.setMatrixAt(i, tmpM.compose(posV, tmpQ, tmpS.set(sc, sc * (major ? 1.24 : .96), sc)));
      bMeta.setXYZW(i, a, ci, major, (i * 0.618034) % 1);
    }
    beads.instanceMatrix.needsUpdate = true; return grp;
  });
  beadProto.dispose();
  // 16 sculpted stepped bismuth hopper-crystal clusters instanced around a tilted celestial torus
  const torusGroup = new THREE.Group(); root.add(torusGroup);
  const { im: bismuth, meta: bisMeta } = inst(buildBismuthClusterGeo(), shader(`void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float mu=clamp(abs(dot(eye,n)),0.,1.), fres=pow(1.-mu,3.2);
    float sweep=bell(angDist(M.x,age*2.95-1.2)*2.1)*exp(-.56*age)*flareEnv();
    float dNm=315.+138.*sin((dot(P,vec3(.42,.74,-.35))+floor(P.z*9.+.5)*.13)*2.7+M.z*6.283)+28.*cos(P.x*6.-P.y*5.)+190.*sweep;
    vec3 irid=.5+.5*cos(6.2831853*(2.*dNm*sqrt(2.25*2.25-1.+mu*mu))/vec3(650.,535.,452.)+3.14159); irid*=irid;
    vec3 warmI=vec3(irid.r*1.12+.28*irid.g,irid.g*.76+.16*irid.b+.14*irid.r,irid.b*.94+.24*irid.r);
    vec3 coolI=mix(vec3(.09,.44,.94),vec3(.58,.92,1.),irid.b*.6+.4*irid.g)+vec3(.24,.12,.38)*irid.r*(.5+.5*fres);
    vec3 specC=mix(warmI,coolI,cold);
    float key=max(0.,dot(n,normalize(vec3(-.5,.68,.54)))), well=smoothstep(-.22,.16,P.z);
    float sky=exp(-abs(ref.y+.28*sin(ref.x*4.)-.18)*6.8), sp=exp(-abs(ref.x+.32*ref.z-.28)*28.);
    float lip=min(min(U.x,U.y),min(1.-U.x,1.-U.y)), edge=1.-smoothstep(0.,.02+1.05*fwidth(lip),lip);
    vec3 c=vec3(.014,.016,.024)+specC*(.06+.38*key*key+.68*sky+.88*sp+fres*(.38+.58*pulse+.82*sweep))*(.45+.55*well);
    gl_FragColor=light(c+mix(specC,pearl(),.45)*edge*(.36+.5*pulse+.76*sweep)+pearl()*(.28*sp+.2*fres*(1.+pulse)+.36*sweep),1.);}`,
    { meta: true }), 16, 4, torusGroup);
  const eul = new THREE.Euler();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU, rMaj = 3.06 + .1 * sin(a * 3), zw = .28 * sin(a * 2 + .4), sc = .88 + .17 * cos(i * 2.1);
    posV.set(rMaj * cos(a), rMaj * sin(a), zw);
    tmpQ.setFromEuler(eul.set(.38 * sin(a * 2 + .5), .42 * cos(a * 3) + .24, a + PI * .5 + .22 * sin(i * 1.9)));
    bismuth.setMatrixAt(i, tmpM.compose(posV, tmpQ, tmpS.set(sc, sc, sc)));
    bisMeta.setXYZW(i, a, i / 16, (i * 0.618034) % 1, zw);
  }
  bismuth.instanceMatrix.needsUpdate = true;
  motes(1300, `float ang=a+t*(.06+.035*s), r=1.55+2.55*s+.22*sin(ang*4.+k*6.); vec3 p=vec3(r*cos(ang),r*sin(ang)*.86+.28*cos(ang*2.+k*6.),(k-.5)*1.8+.32*sin(ang*3.));`,
    `vec3 ir=.5+.5*cos(vec3(0.,2.1,4.2)+a*3.+t*.4); glow=mix(mix(warm,ir,.52),vec3(.45,.9,1.),cold*.55)*(.58+.52*sin(37.*s)+pulse+flash);`);
  return rig(t => {
    torusGroup.rotation.set(.54 + .06 * sin(t * .16), -.28 + .08 * cos(t * .12), t * .065);
    crowns[0].rotation.set(.68 + .18 * sin(t * .19), -.52 + t * .14, t * .21);
    crowns[1].rotation.set(-.74 + .16 * cos(t * .15), .62 - t * .11, -t * .16);
  });
}

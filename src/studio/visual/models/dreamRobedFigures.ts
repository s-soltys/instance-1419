import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { DreamLayoutMode } from './dreamWalkModels';

export interface RobedFigurePlacement {
  x: number;
  y: number;
  z: number;
  yaw: number;
  height: number;
  /** Subtle horizontal sway phase offset. */
  phase: number;
  /** 0 = dark velvet sentinel, 1 = luminous veil apparition. */
  ethereal: number;
  /** Include a delicate brass/light crescent halo behind the cowl. */
  halo?: boolean;
  /** Gently incline cowl toward the camera when at mid-range. */
  attentive?: boolean;
  /** Dissolve with the Steamed Mirror when the player prunes. */
  mirrorBound?: boolean;
}

export interface RobedSilhouetteRig {
  root: THREE.Group;
  setVisible(visible: boolean): void;
  isVisible(): boolean;
  setWarmth(warmth01: number): void;
  setPruneProgress(loss01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

const { sin, cos, PI } = Math;
const smooth = THREE.MathUtils.smoothstep;

/** UV carries the garment part and normalized height. Cloth coordinates follow
 * the pleats and measure distance from the actual sloping selvedge. */
export function buildRobedSilhouetteGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  function sew(layer: 'robe' | 'shawl' | 'collar' | 'hood', profile: [number, number][]) {
    const segments = layer === 'robe' ? 64 : 48;
    const geo = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments);
    const { position, uv, normal } = geo.attributes;
    const cloth = new THREE.BufferAttribute(new Float32Array(position.count * 2), 2);
    geo.setAttribute('cloth', cloth);
    const rows = profile.length;
    for (let i = 0; i < position.count; i++) {
      const row = i % rows, [radius, y] = profile[row];
      const u = uv.getX(i), a = u * 2 * PI, x = sin(a), z = cos(a);
      if (layer === 'hood') {
        // Turn the lathe forward. The crown projects beyond the opening, then
        // folds back inside to a closed, lightless hollow. No head underneath.
        const crown = -z, lip = smooth(y, .025, .192);
        const r = radius * (1 + .027 * sin(5*a + .4) + .014 * sin(8*a));
        const height = 1.972 + crown*r*1.37 + .015*lip;
        position.setXYZ(i, x*r*(.94 - .11*crown), height, y + .048*lip*crown);
        uv.setXY(i, row < 6 ? .42 : row === 6 ? .58 : row === 7 ? .68 : .90, height / 2.2);
        cloth.setXY(i, u, 1);
        continue;
      }

      const robe = layer === 'robe', collar = layer === 'collar';
      const trail = Math.max(0, 1 - y / 1.61);
      const twist = a + .09*sin(y*2.7 + a*2) + .11*trail;
      const flutes = .086*sin(9*twist + .55) + .041*sin(13*a - y*1.8) + .034*cos(5*a + y);
      const r = radius * (1 + flutes * (robe ? .83 + .44*trail : collar ? .56 : .69));
      const drop = collar ? .07*z - .097*x + .041*cos(2*a - .39)
        : .15*x + .066*cos(2*a + .5) + .049*z;
      const gather = collar && radius > 0 ? smooth(y, 1.66, 1.81) : 0;
      const height = robe ? y : y - drop * (1 - smooth(y, profile[0][1], 1.79))
        - gather*(.068*z + .026*sin(2*a));
      const sweep = .33*trail**3 * Math.max(0, -z)**2;
      position.setXYZ(i, x*r - .18*sweep, height, z*r*(.74 + .18*trail + .32*gather) - sweep);
      uv.setXY(i, robe ? .15 : .55, height / 2.2);
      cloth.setXY(i, u, robe ? 1 : y - profile[0][1]);
    }
    geo.computeVertexNormals();
    // Blend the duplicated meridian so it cannot catch a vertical line of light.
    const n = new THREE.Vector3(), other = new THREE.Vector3();
    for (let i = 0; i < rows; i++) {
      const j = i + segments*rows;
      n.fromBufferAttribute(normal, i).add(other.fromBufferAttribute(normal, j)).normalize();
      normal.setXYZ(i, n.x, n.y, n.z);
      normal.setXYZ(j, n.x, n.y, n.z);
    }
    parts.push(geo);
  }

  sew('robe', [
    [.383,0],[.369,.08],[.341,.19],[.31,.32],[.269,.52],[.234,.75],[.205,.98],
    [.19,1.14],[.199,1.26],[.235,1.44],[.248,1.56],[.218,1.65],[.105,1.79],
  ]);
  sew('shawl', [
    [.292,1.23],[.297,1.252],[.297,1.31],[.287,1.47],[.269,1.586],[.24,1.64],
    [.166,1.713],[.095,1.8],
  ]);
  sew('collar', [
    [.315,1.473],[.317,1.49],[.295,1.593],[.27,1.645],[.215,1.686],
    [.172,1.714],[.163,1.74],[.18,1.79],[.176,1.804],[.144,1.825],[.115,1.84],[0,1.852],
  ]);
  sew('hood', [
    [0,-.196],[.091,-.162],[.144,-.093],[.166,-.012],[.165,.079],[.153,.157],
    [.144,.202],[.123,.192],[.112,.156],[.094,.084],[.074,.042],[0,.029],
  ]);
  const merged = mergeGeometries(parts);
  parts.forEach(part => part.dispose());
  if (!merged) throw new Error('Failed to merge robed silhouette geometry');
  return merged;
}

// The veil and hood share the same pivot, breath and levitation.
const ROBE_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCamPos;
  attribute vec4 aInfo; // phase, ethereal, mirror binding, cowl turn
  attribute vec2 cloth;
  varying vec2 vMeta, vCloth;
  varying vec3 vNormalW, vViewDir, vState;

  void main() {
    float phase = aInfo.x;
    vec3 p = position, n = normal;
    vMeta = uv;
    #ifdef HALO
      float angle = -.61 + uv.x * 4.54 + .045*sin(uTime*.35 + phase);
      vec2 arc = vec2(cos(angle), sin(angle));
      p = vec3(arc*(.318 + (uv.y-.5)*.084) + vec2(0.,2.005), -.202);
      float head = 1.;
      float h = 1.;
    #else
      vCloth = cloth;
      float h = clamp(uv.y, 0., 1.);
      float head = smoothstep(.76, .86, h);
      float trail = pow(1.0 - h, 2.0);
      float wave = phase + 5.1*p.y - 1.26*uTime + 3.4*p.z;
      float breeze = .063*sin(wave) + .021*sin(1.78*wave + 6.*p.x);
      p.xz += trail*vec2(breeze, .048*cos(phase*1.3 + p.y*3.6 - uTime*.91));
      n.y -= n.x*trail*(.32*cos(wave) + .19*cos(1.78*wave + 6.*p.x));
    #endif
    float turn = aInfo.w*head;
    mat2 pivot = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));
    p.xz = pivot*p.xz;
    n.xz = pivot*n.xz;
    p.y += .015*sin(uTime*.85 + phase)*smoothstep(.18,.79,h);
    mat4 pose = modelMatrix * instanceMatrix;
    vec4 world = pose * vec4(p,1.);
    world.y += sin(uTime*.68 + phase)*(.04 + .14*aInfo.y);
    vNormalW = mat3(pose)*n;
    vViewDir = cameraPosition - world.xyz;
    float dist = length(uCamPos.xz - pose[3].xz);
    float shy = mix(.28, 1., smoothstep(1.35,3.6,dist));
    vState = vec3(shy*(1.-smoothstep(42.,74.,dist)), aInfo.yz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const LIGHT = /* glsl */ `
  uniform float uTime, uWarmth, uPruneLoss;
  varying vec2 vMeta;
  varying vec3 vState;

  float grain(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float remaining(float h) {
    float loss = uPruneLoss*vState.z;
    float edge = loss*1.4 - .2;
    float ash = grain(floor(gl_FragCoord.xy)) - .5;
    return smoothstep(edge-.10,edge+.10,h+.115*ash)*(1.-.45*loss);
  }
`;

const ROBE_FRAG = /* glsl */ `${LIGHT}
  varying vec3 vNormalW, vViewDir;
  varying vec2 vCloth;
  void main() {
    float h = vMeta.y, ghost = vState.y;
    float mist = smoothstep(0.0, 0.25, h);
    float heat = smoothstep(.28,.90,uWarmth);
    vec3 metal = mix(vec3(.32,.68,1.),vec3(1.,.51,.155),heat);
    vec3 pearl = mix(vec3(.72,.93,1.),vec3(1.,.84,.56),heat);
    vec3 N = normalize(vNormalW), V = normalize(vViewDir);
    float ndv = clamp(dot(N,V),-1.,1.);
    float fresnel = pow(1.0 - abs(ndv), 3.0);
    float key = .5 + .5*dot(N,normalize(vec3(-.69,.62,-.47)));
    float light = key*key;
    // Warp and weft stay attached to the cloth. Filter the threads out in the distance.
    vec2 weave = vec2(vCloth.x*310.,h*484.);
    vec2 filterWidth = fwidth(weave);
    vec2 thread = cos(weave*6.283185)*(1.-smoothstep(vec2(.25),vec2(.72),filterWidth));
    float nap = 1. + .064*thread.x + .037*thread.y;
    nap += .16*(grain(floor(weave))-.5)*(1.-smoothstep(.8,2.,filterWidth.y));
    vec3 dye = mix(vec3(.012,.026,.067),vec3(.048,.014,.043),heat);
    // Soft lateral fill catches the silk on the raised pleats, even in backlight.
    float fold = dot(N,normalize(vec3(.86,.23,.46)));
    float silk = pow(max(0.,fold),5.) + .42*pow(max(0.,-fold),4.);
    vec3 col = dye*nap*(.23 + 1.98*light + 1.48*silk);
    col += pearl*silk*nap*.046;
    col += mix(vec3(.12,.25,.49),vec3(.32,.16,.28),heat)*ghost*(.05+.28*light);
    col += metal*(.13*light*light + fresnel*(.14+.92*light));
    col += pearl*(.34*fresnel*fresnel + .034*light*nap);

    float edge = vCloth.y;
    float aa = clamp(fwidth(edge),.001,.035);
    float braid = 1.-smoothstep(.003,.003+aa,abs(edge-.012));
    float stitch = 1.-smoothstep(.001,.001+aa,abs(edge-.028));
    float glint = .5+.5*cos(vCloth.x*452.389);
    col += (metal + .48*pearl)*(.34+.66*key)*(.66*braid+.25*stitch*glint)*min(1.,.005/aa);
    float lip = smoothstep(.55,.61,vMeta.x)*(1.-smoothstep(.62,.69,vMeta.x));
    col += metal*lip*(.042+.17*light);
    float hollow = smoothstep(.68,.81,vMeta.x);
    col = mix(col,vec3(.0006,.0007,.0016),hollow);
    col += metal*(1.-mist)*(.12+.055*sin(uTime*1.19+h*24.));
    float opacity = mix(.998,.73,ghost) + .14*fresnel;
    // Keep hot reflections outside the hollow until the walker is very close.
    float veil = mix(vState.x, smoothstep(0.,.78,vState.x), hollow);
    float alpha = mix(min(opacity,.998),1.,hollow)*mist*veil*remaining(h);
    if (alpha < .005) discard;
    gl_FragColor = vec4(col,alpha);
  }
`;

const HALO_FRAG = /* glsl */ `${LIGHT}
  void main() {
    float heat = smoothstep(.28,.90,uWarmth);
    vec3 gold = mix(vec3(.35,.72,1.),vec3(1.,.52,.14),heat);
    vec3 pearl = mix(vec3(.74,.97,1.),vec3(1.,.87,.57),heat);
    float taper = sin(vMeta.x*3.141592);
    float arc = vMeta.y-.5;
    float aa = max(.01,fwidth(arc));
    float line = 1.-smoothstep(.045*taper,.045*taper+aa,abs(arc));
    float echo = exp(-abs(arc+.245)*39.);
    float glow = exp(-abs(arc)*8.);
    float flux = (.86+.14*sin(uTime*1.4+vMeta.x*9.))*taper*vState.x*remaining(1.);
    gl_FragColor = vec4(pearl*line*min(1.35,.17/aa) + gold*(.32*echo+.48*glow),flux);
  }
`;

const EMBER_VERT = /* glsl */ `
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uPruneLoss;
  uniform vec3 uCamPos;
  varying float vAlpha;
  void main() {
    float age = fract(aSeed.x*.38197 + uTime*(.083+.013*sin(aSeed.x)));
    float orbit = aSeed.x*2.4 + uTime*.31;
    vec3 p = position;
    p.xz += vec2(sin(orbit),cos(orbit))*aSeed.w*aSeed.y;
    p.y += (.04 + age*(.42+.23*cos(aSeed.x)))*aSeed.y;
    vec4 mv = modelViewMatrix*vec4(p,1.);
    float d = length(uCamPos.xz - position.xz);
    vAlpha = sin(age*3.14159)*(.78+.18*sin(uTime*3.1+aSeed.x));
    vAlpha *= 1.-aSeed.z*smoothstep(0.,.75,uPruneLoss);
    vAlpha *= mix(.28,1.,smoothstep(1.35,3.6,d))*(1.-smoothstep(42.,74.,d));
    gl_PointSize = clamp(17.*aSeed.y/max(1.,-mv.z),2.,11.);
    gl_Position = projectionMatrix*mv;
  }
`;

const EMBER_FRAG = /* glsl */ `
  uniform float uWarmth;
  varying float vAlpha;
  void main() {
    vec2 q = gl_PointCoord-.5;
    vec3 fire = mix(vec3(.48,.82,1.),vec3(1.,.39,.075),smoothstep(.28,.90,uWarmth));
    float wick = exp(-dot(q*q,vec2(98.,46.)));
    gl_FragColor = vec4(fire*exp(-dot(q,q)*19.) + vec3(1.,.91,.73)*wick,vAlpha);
  }
`;

/** One indexed garment batch, one optional veil batch and one flock of sparks. */
export function createRobedSilhouetteGroup(placements: readonly RobedFigurePlacement[]): RobedSilhouetteRig {
  const root = new THREE.Group();
  const uTime = { value: 0 }, uWarmth = { value: .9 }, uPruneLoss = { value: 0 };
  const uCamPos = { value: new THREE.Vector3(0,1.7,12) };
  const uniforms = { uTime, uWarmth, uPruneLoss, uCamPos };
  const elderCount = placements.filter(p => p.halo).length;
  function batch(count: number, halo: boolean) {
    const geo = halo ? new THREE.PlaneGeometry(1,1,64,1) : buildRobedSilhouetteGeometry();
    const info = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
    info.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aInfo', info);
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader: ROBE_VERT, fragmentShader: halo ? HALO_FRAG : ROBE_FRAG,
      defines: halo ? { HALO: 1 } : {},
      transparent: true, depthWrite: !halo, side: halo ? THREE.DoubleSide : THREE.FrontSide,
      blending: halo ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    material.forceSinglePass = true;
    const mesh = new THREE.InstancedMesh(geo, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.renderOrder = halo ? 4 : 3;
    if (count) root.add(mesh);
    return { mesh, info };
  }
  const bodies = batch(placements.length, false);
  const veils = elderCount ? batch(elderCount, true) : null;

  const pos: number[] = [], seed: number[] = [];
  for (const pl of placements) {
    for (let k = 0; k < (pl.halo ? 11 : 6); k++) {
      pos.push(pl.x,pl.y,pl.z);
      seed.push(pl.phase+k,pl.height,pl.mirrorBound ? 1 : 0,.185+.038*(k%4));
    }
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  emberGeo.setAttribute('aSeed',new THREE.Float32BufferAttribute(seed,4));
  const emberMat = new THREE.ShaderMaterial({
    uniforms, vertexShader: EMBER_VERT, fragmentShader: EMBER_FRAG,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const embers = new THREE.Points(emberGeo,emberMat);
  embers.frustumCulled = false;
  embers.renderOrder = 4;
  if (pos.length) root.add(embers);

  const pose = new THREE.Object3D();
  const turns = new Float32Array(placements.length);
  function sync(t: number, animate: boolean) {
    let elder = 0;
    for (let i = 0; i < placements.length; i++) {
      const pl = placements[i];
      if (pl.attentive && animate) {
        const dx = uCamPos.value.x - pl.x, dz = uCamPos.value.z - pl.z;
        const dist = Math.hypot(dx,dz);
        const delta = Math.atan2(dx,dz) - pl.yaw;
        const reach = smooth(dist,2.2,4)*(1-smooth(dist,18,24));
        const desired = THREE.MathUtils.clamp(Math.atan2(sin(delta),cos(delta)),-.58,.58);
        turns[i] += (reach*desired - turns[i])*.04;
      }
      pose.position.set(pl.x,pl.y,pl.z);
      pose.rotation.set(0,pl.yaw + .38*turns[i],animate ? sin(t*.55 + pl.phase)*.022 : 0);
      pose.scale.setScalar(pl.height / 2.2);
      pose.updateMatrix();
      bodies.mesh.setMatrixAt(i,pose.matrix);
      bodies.info.setXYZW(i,pl.phase,pl.ethereal,pl.mirrorBound ? 1 : 0,.62*turns[i]);
      if (pl.halo && veils) {
        veils.mesh.setMatrixAt(elder,pose.matrix);
        veils.info.copyAt(elder, bodies.info, i);
        elder++;
      }
    }
    bodies.mesh.instanceMatrix.needsUpdate = bodies.info.needsUpdate = true;
    if (veils) veils.mesh.instanceMatrix.needsUpdate = veils.info.needsUpdate = true;
  }
  sync(0,false);

  return {
    root,
    setVisible(visible: boolean) { root.visible = visible; },
    isVisible: () => root.visible,
    setWarmth(w: number) { uWarmth.value = THREE.MathUtils.clamp(w,0,1); },
    setPruneProgress(loss01: number) { uPruneLoss.value = THREE.MathUtils.clamp(loss01,0,1); },
    update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean) {
      if (!root.visible) return;
      uCamPos.value.copy(cameraPos);
      if (reducedMotion) return;
      uTime.value = t;
      sync(t,true);
    },
    dispose() {
      for (const batch of [bodies,veils]) {
        if (!batch) continue;
        batch.mesh.dispose();
        batch.mesh.geometry.dispose();
        batch.mesh.material.dispose();
      }
      emberGeo.dispose();
      emberMat.dispose();
      root.clear();
    },
  };
}

/**
 * Curated, clearance-safe ambient robed silhouette placements woven naturally into
 * every 3D dream layout (beside the kitchen table, beside the steamed mirror, near the threshold,
 * and distant Friedrich/Villeneuve-scale vigil figures flanking the outer architecture).
 */
export function buildAmbientSceneRobedFigures(layout: DreamLayoutMode, isSilhouetteBiome: boolean): RobedSilhouetteRig {
  const list: RobedFigurePlacement[] = [];
  if (layout === 'open_hub') {
    // Solitary companion beside Kitchen shrine (West arm, off-axis, attentive)
    list.push({ x: -16.8, y: 0.14, z: -2.4, yaw: 1.05, height: 1.92, phase: 0.4, ethereal: 0.25, attentive: true });
    // Pale figure lingering beside Steamed Mirror (East arm — dissolves when Mirror is pruned!)
    list.push({ x: 17.4, y: 0.14, z: -2.6, yaw: -1.12, height: 1.96, phase: 1.9, ethereal: 0.52, attentive: true, mirrorBound: true });
    // Quiet watcher beside the Bedside lamp (South arm)
    list.push({ x: 2.8, y: 0.14, z: 16.4, yaw: -2.4, height: 1.90, phase: 3.1, ethereal: 0.35, attentive: true });
    // Sentinel flanking the Infinity Threshold (North arm)
    list.push({ x: -2.9, y: 0.14, z: -17.2, yaw: 0.38, height: 2.18, phase: 4.5, ethereal: 0.42, halo: true, attentive: true });
    if (!isSilhouetteBiome) {
      // Four distant monumental vigil silhouettes on the diagonals for immense human scale
      list.push(
        { x: -13.5, y: 0.08, z: -13.5, yaw: 0.78, height: 2.55, phase: 1.1, ethereal: 0.62, halo: true },
        { x: 13.5, y: 0.08, z: -13.5, yaw: -0.78, height: 2.55, phase: 2.7, ethereal: 0.62, halo: true },
        { x: -15.5, y: 0.08, z: 14.5, yaw: 2.35, height: 2.35, phase: 4.2, ethereal: 0.68 },
        { x: 15.5, y: 0.08, z: 14.5, yaw: -2.35, height: 2.35, phase: 5.4, ethereal: 0.68 }
      );
    }
  } else if (layout === 'pilgrimage_kitchen') {
    // Figure waiting quietly beside the warm kitchen table
    list.push(
      { x: -2.45, y: 0.14, z: 4.6, yaw: 0.85, height: 1.94, phase: 0.6, ethereal: 0.22, attentive: true },
      { x: 5.8, y: 0.08, z: 16.0, yaw: -1.15, height: 2.35, phase: 2.3, ethereal: 0.58, halo: true },
      { x: -6.4, y: 0.08, z: 24.5, yaw: 1.1, height: 2.48, phase: 3.9, ethereal: 0.66 },
      { x: 5.4, y: 0.08, z: -4.8, yaw: -0.55, height: 2.65, phase: 5.1, ethereal: 0.55, halo: true }
    );
  } else if (layout === 'pilgrimage_mirror') {
    // Figure gazing toward the steamed mirror (dissolves when Mirror is pruned)
    list.push(
      { x: -2.55, y: 0.14, z: 4.4, yaw: 0.92, height: 1.98, phase: 1.3, ethereal: 0.48, attentive: true, mirrorBound: true },
      { x: 5.9, y: 0.08, z: 14.8, yaw: -1.2, height: 2.42, phase: 2.8, ethereal: 0.62, halo: true },
      { x: -6.2, y: 0.08, z: 22.4, yaw: 1.25, height: 2.52, phase: 4.4, ethereal: 0.72 },
      { x: 0.0, y: 0.06, z: -9.5, yaw: 0.0, height: 2.95, phase: 0.2, ethereal: 0.52, halo: true }
    );
  } else {
    // pilgrimage_threshold — silent figures watching along the path to the white door
    list.push(
      { x: -2.75, y: 0.14, z: 4.2, yaw: 0.72, height: 2.08, phase: 0.9, ethereal: 0.38, halo: true, attentive: true },
      { x: 2.85, y: 0.14, z: 4.8, yaw: -0.78, height: 2.04, phase: 2.4, ethereal: 0.45, attentive: true },
      { x: -6.1, y: 0.08, z: 15.5, yaw: 1.15, height: 2.45, phase: 3.7, ethereal: 0.64 },
      { x: 6.1, y: 0.08, z: 15.5, yaw: -1.15, height: 2.45, phase: 5.0, ethereal: 0.64 }
    );
  }
  return createRobedSilhouetteGroup(list);
}

/**
 * Builds the 2 toggleable 3D Phenomenon modes for DreamAtmosphereFx:
 * - `robed_vigil_choir`: 14 tall hooded vigil silhouettes in a solemn surrounding sanctuary ring
 * - `robed_drifting_echoes`: 18 translucent floating robed silhouettes drifting gently at tiered heights (1,417 echoes)
 */
export function buildRobedAtmospherePhenomenon(kind: 'robed_vigil_choir' | 'robed_drifting_echoes'): RobedSilhouetteRig {
  const list: RobedFigurePlacement[] = [];
  if (kind === 'robed_vigil_choir') {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * PI * 2 + 0.22;
      const rad = 11.2 + (i % 2) * 3.8;
      list.push({
        x: cos(ang) * rad,
        y: 0.08 + (i % 3) * 0.06,
        z: sin(ang) * rad,
        yaw: Math.atan2(-cos(ang), -sin(ang)),
        height: 2.25 + (i % 3) * 0.42,
        phase: i * 0.67,
        ethereal: 0.34 + (i % 2) * 0.22,
        halo: i % 2 === 0,
        attentive: true,
      });
    }
  } else {
    const n = 18;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * PI * 2;
      const rad = 8.5 + (i % 4) * 4.4;
      list.push({
        x: cos(ang) * rad,
        y: 0.6 + (i % 5) * 1.45,
        z: sin(ang) * rad,
        yaw: Math.atan2(-cos(ang), -sin(ang)),
        height: 2.1 + (i % 4) * 0.45,
        phase: i * 0.91,
        ethereal: 0.78,
        halo: i % 3 === 0,
        attentive: false,
      });
    }
  }
  return createRobedSilhouetteGroup(list);
}

export { buildRobedAtmospherePhenomenon as buildRobedAtmosphereFigures };

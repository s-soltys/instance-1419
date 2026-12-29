import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type HyperAtmosphereFxId = 'calligraphic_ink_rings' | 'chrono_sand_vortex';

export interface HyperAtmosphereRig {
  root: THREE.Group;
  setMode(mode: HyperAtmosphereFxId | null): void;
  setWarmth(warmth01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

type Uniforms = { uTime: { value: number }; uWarmth: { value: number } };

function material(uniforms: Uniforms, varyings: string, vertex: string, fragment: string, vertexPrelude = '') {
  const header = `uniform float uTime, uWarmth;
    varying vec2 vUv;
    varying float vId;
    ${varyings}
  `;
  return new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
    vertexShader: `${header} ${vertexPrelude}
      void main(){
        vUv = uv;
        vId = float(gl_InstanceID);
        ${vertex}
      }`,
    fragmentShader: `${header}
      float hash(vec2 p){
        vec3 q = fract(p.xyx * vec3(.1031,.11369,.13787));
        q += dot(q, q.yzx + 19.19);
        return fract((q.x + q.y) * q.z);
      }
      void main(){
        float heat = smoothstep(.28,.90,uWarmth);
        vec3 metal = mix(vec3(.58,.86,1.22),vec3(1.42,.61,.105),heat);
        vec3 gem = mix(vec3(.07,.31,1.3),vec3(.018,.94,.46),heat);
        vec3 pearl = mix(vec3(.82,1.36,1.6),vec3(1.65,1.21,.64),heat);
        ${fragment}
        #include <colorspace_fragment>
      }`,
  });
}

function instances(root: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.ShaderMaterial, count: number) {
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false; // Vertex motion extends beyond the source geometry.
  root.add(mesh);
  return mesh;
}

function inkRings(root: THREE.Group, uniforms: Uniforms) {
  const ink = material(uniforms, '', /* glsl */ `
    vec3 p = position;
    p.z += .06 * p.x * sin(.21*uTime + vId*3.4);
    vec4 center = instanceMatrix * vec4(p,1.);
    center.y += .26*sin(vId*2.7 + .31*uTime);
    gl_Position = projectionMatrix * modelViewMatrix * center;
  `, /* glsl */ `
    vec2 p = vUv*2.-1.;
    float r = length(p);
    float t = uTime*.19;
    float a = atan(p.y,p.x) + 2.4*vId + .13*sin(t+vId);
    float b = a + .061*sin(4.*a+t) + .038*cos(7.*a-t);
    // Variable brush pressure and capillary breaks. Integer frequencies close the seam.
    float pulse = .48 + .26*sin(3.*b+t) + .21*cos(5.*b+vId) + .18*sin(9.*b-t);
    float width = .007 + .125*smoothstep(.11,.96,pulse);
    float flume = sin(13.*b+t+sin(7.*a-t)) + .52*cos(21.*a-2.*t);
    float tooth = .003*sin(47.*a+flume) + .002*cos(78.*b-t);
    float d = r - .65 + .039*cos(3.*b+vId) + .021*sin(6.*b-t) + .009*flume + tooth;
    float aa = max(.0015, fwidth(r)*.74);
    float edge = d + width*.81;
    float twist = 153.*d+5.*flume+sin(19.*b)+2.4*sin(44.*d-8.*b+t);
    float bristle = .5+.5*sin(twist+sin(2.4*twist-9.*a));
    float pressure = smoothstep(-.05,.26,pulse);
    float stroke = (1.-smoothstep(width-aa,width+aa+.011,abs(d))) * (.59+.41*pressure);
    float rim = exp(-abs(edge)/(.003+aa))*(.15+.85*pressure);
    // Ink floats off in a second, torn whorl with long fine tails.
    float plume = d - .112*sin(4.*b+vId+t) - .052*flume;
    float smoke = exp(-abs(plume)*12.) * (.36+.64*bristle);
    float curl = exp(-abs(plume-.033*cos(8.*b+t))*79.);
    float hair = exp(-abs(d+.123+.062*sin(3.*b-t)+.014*flume)/(.003+aa));
    float mist = exp(-abs(d)*9.) * (.14+.34*bristle);
    // Stagger the bead locations inside polar cells and drift the entire field.
    vec2 grid = vec2((a+.18*t)*11.459156, r*11.+.45*sin(t+5.*b));
    vec2 id = floor(grid);
    id.x = mod(id.x,72.);
    float seed = hash(id+vId);
    vec2 bead = fract(grid)-.5 + .55*(vec2(seed,hash(id+7.))-.5);
    float drop = (1.-smoothstep(.028,.075+aa*6.,length(bead))) * step(.74,seed);
    float pooling = smoothstep(.08,.64,pulse);
    float grain = .5+.5*sin(137.*r+31.*b+3.*flume+sin(28.*b-t));
    float dye = stroke*(.71+.27*grain) + smoke*.62 + curl*.58 + mist + drop;
    float light = rim + .42*hair*(1.-pooling) + .28*curl + .54*drop*seed;
    vec3 soot = mix(vec3(.002,.006,.014),vec3(.009,.003,.006),heat);
    vec3 shade = soot + metal*(.026*bristle + .11*smoke)*(1.-stroke*.88);
    vec3 col = mix(shade,pearl,clamp(light,0.,1.)) + metal*(.26*rim+.055*mist*(1.-stroke));
    float mask = smoothstep(.30,.43,r)*(1.-smoothstep(.86,.99,r));
    gl_FragColor = vec4(col, min(.96,dye+light)*mask);
  `);
  // Even the outermost wisps stay outside |x| < 4.2 at maximum sway.
  const sites = [
    [-13, 8, -24, 7.6], [14, 7, -21, 6.7], [-11, 6, -12, 5.5], [12, 8, -10, 6.4],
    [-10, 5.9, 3, 5.1], [10, 5.7, 4, 5.2], [-14, 7.6, 16, 7.1], [14, 7.5, 17, 7.1],
    [-14, 8, 32, 7.5], [12, 6, 34, 5.8],
  ];
  const rings = instances(root, new THREE.RingGeometry(.29, 1, 96), ink, sites.length);
  const pose = new THREE.Object3D();
  sites.forEach(([x, y, z, radius], i) => {
    pose.position.set(x, y, z);
    pose.rotation.y = Math.atan2(-x, z > 26 ? -10 : 14);
    pose.scale.setScalar(radius);
    pose.updateMatrix();
    rings.setMatrixAt(i, pose.matrix);
  });
}

// Ribbon vertices and individual grains share this helical surface in both camera passes.
const river = /* glsl */ `
  vec3 channel(float index, float h, float crossFlow){
    float side = mod(index,2.)*2.-1.;
    float row = floor(index*.5);
    float phase = 2.4*index - .22*uTime;
    float angle = 8.6*h + phase + .34*sin(11.*h+phase);
    float width = .44+1.6*h+.32*sin(8.*h+phase);
    float radius = 1.7 + 3.8*h + width*crossFlow;
    float x = side*(13. + 2.*sin(index*4.) + radius*cos(angle));
    float y = .05 + h*(21.+4.*cos(index*5.));
    float z = -24. + 17.*row + 2.*side + radius*sin(angle);
    return vec3(x,y,z);
  }
`;

function sandRivers(root: THREE.Group, uniforms: Uniforms) {
  const silk = material(uniforms, '', /* glsl */ `
    vec3 p = channel(vId,uv.y,uv.x*2.-1.);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  `, /* glsl */ `
    float h = vUv.y, x = vUv.x*2.-1.;
    float flow = h*33.-uTime*2.2+vId;
    float w = x+.1*sin(1.4*flow+4.*x)+.08*cos(12.*x-flow);
    float vein = exp(-abs(w)*9.) + .42*exp(-abs(w-.39)*22.);
    float lines = pow(.5+.5*cos(w*32.+flow*.3),4.);
    float thread = exp(-abs(w+.48)*19.);
    float grain = hash(floor(vec2(vUv.x*58.,flow*19.)));
    float fade = smoothstep(.0,.08,h)*(1.-smoothstep(.64,1.,h))*(1.-smoothstep(.50,1.,abs(x)));
    vec3 sand = mix(metal,gem,smoothstep(.22,.62,-x));
    vec3 col = sand*(.16+.62*lines+.55*vein) + gem*(1.7*thread+.27*smoothstep(.0,.7,-x));
    col += pearl*(vein*.45+step(.94,grain)*.76);
    gl_FragColor = vec4(col, fade*(.28+.47*grain));
  `, river);
  silk.blending = THREE.AdditiveBlending;
  instances(root, new THREE.PlaneGeometry(1, 1, 6, 100), silk, 8);

  const sparks = material(uniforms, 'varying float vGlow, vHue;', /* glsl */ `
    float index = floor(vId/80.);
    float seed = fract(vId*.56984);
    float phase = vId*28.31;
    float h = fract(vId*.618034 + uTime*(.047+.043*seed));
    float lane = 2.*fract(vId*.75488)-1.;
    vec3 p = channel(index,h,lane+.37*sin(phase+h*17.));
    p.y += .24*sin(phase+uTime);
    vec4 view = modelViewMatrix*vec4(p,1.);
    float blink = .5+.5*sin(phase+uTime*(1.9+seed));
    vGlow = (.42+.96*blink)*smoothstep(.0,.09,h)*(1.-smoothstep(.74,1.,h));
    vHue = lane;
    view.xy += position.xy*(.14+.26*seed);
    gl_Position = projectionMatrix*view;
  `, /* glsl */ `
    vec2 p = vUv*2.-1.;
    float d = dot(p,p);
    float glow = exp(-34.*d) + .18*exp(-4.6*d);
    vec3 col = vHue < -.37 ? gem*1.6 : mix(metal,pearl,.64);
    gl_FragColor = vec4(col,clamp(glow*vGlow,0.,1.));
  `, river);
  sparks.blending = THREE.AdditiveBlending;
  instances(root, new THREE.PlaneGeometry(), sparks, 640);
}

// A broken hour scale, two beaded rims, a pin and a faceted glass gnomon.
function dialGeometry() {
  const arc = Math.PI * 1.24;
  const band = new THREE.Shape();
  band.absarc(0, 0, 1, 0, arc, false);
  band.absarc(0, 0, .79, arc, 0, true);
  band.closePath();
  const parts: THREE.BufferGeometry[] = [
    new THREE.ExtrudeGeometry(band, {
      depth: .06, bevelSize: .018, bevelThickness: .018, bevelSegments: 1, curveSegments: 24,
    }).translate(0, 0, -.03),
    new THREE.TorusGeometry(.786, .038, 6, 40, arc).toNonIndexed(),
    new THREE.TorusGeometry(1, .029, 6, 40, arc).toNonIndexed(),
    new THREE.CylinderGeometry(.085, .085, .27, 10).rotateX(Math.PI / 2).toNonIndexed(),
    new THREE.BoxGeometry(1.71, .05, .06).translate(.135, 0, 0).toNonIndexed(),
  ];
  for (let i = 0; i <= 16; i++) {
    const length = i % 4 === 0 ? .4 : .19;
    parts.push(new THREE.BoxGeometry(length, .033, .132)
      .translate(.96 - length / 2, 0, 0).rotateZ(i * arc / 16).toNonIndexed());
  }
  const needle = new THREE.OctahedronGeometry(1).scale(.21, 1.18, .24).translate(0, -.25, 0);
  parts.push(needle);
  for (const part of parts) {
    const glass = new Float32Array(part.getAttribute('position').count);
    if (part === needle) glass.fill(1);
    part.setAttribute('glass', new THREE.BufferAttribute(glass, 1));
  }
  const geometry = mergeGeometries(parts);
  parts.forEach(part => part.dispose());
  return geometry;
}

function sundials(root: THREE.Group, uniforms: Uniforms) {
  const dial = material(uniforms, /* glsl */ `
    varying vec3 vNormal, vWorld, vLocal;
    varying float vGlass;
  `, /* glsl */ `
    mat4 world = modelMatrix * instanceMatrix;
    vec4 p = world*vec4(position,1.);
    vWorld = p.xyz;
    vLocal = position;
    vNormal = normalize(mat3(world)*normal);
    vGlass = glass;
    gl_Position = projectionMatrix * viewMatrix * p;
  `, /* glsl */ `
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(cameraPosition-vWorld);
    vec3 ray = reflect(-eye,n);
    float rim = pow(1.-clamp(dot(n,eye),0.,1.),3.);
    float sun = pow(max(0.,dot(ray,normalize(vec3(.4,.8,.29)))),19.);
    float gleam = exp(-abs(ray.y-.16)*11.);
    float stain = hash(floor(vLocal.xy*27.+vId));
    vec3 brass = mix(metal,gem,.6*smoothstep(.71,.95,stain));
    vec3 col = brass*(.23+.46*max(ray.y,0.)+.63*gleam) + pearl*(2.*sun+.54*rim);
    if(vGlass>.5){
      // Refract the procedural horizon independently for the real and mirrored eye.
      vec3 bent = refract(-eye,n,.67);
      float band = exp(-abs(bent.y+.14)*8.);
      col = gem*(.52+.6*bent.x)+pearl*(band+.82*rim+.36*gleam+sun);
    }
    gl_FragColor = vec4(col,1.);
  `, 'attribute float glass;');
  dial.transparent = false;
  dial.depthWrite = true;
  dial.side = THREE.FrontSide;
  const shards = instances(root, dialGeometry(), dial, 36);
  shards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const pose = new THREE.Object3D();
  return (t: number) => {
    for (let i = 0; i < shards.count; i++) {
      const row = Math.floor(i / 9);
      const phase = i * 2.39996;
      const side = i % 2 ? 1 : -1;
      const y = 10.1 + 4.3 * Math.sin(phase) + .62 * Math.sin(t * .31 + i);
      pose.position.set(side * (13 + 5.4 * Math.cos(phase + .08 * t)), y, -26 + row * 17 + 5 * Math.sin(i * 5));
      pose.rotation.set(phase + .15 * t, 1.7 * i + .21 * t, i - .19 * t);
      pose.scale.setScalar(.68 + .42 * Math.cos(4 * i));
      pose.updateMatrix();
      shards.setMatrixAt(i, pose.matrix);
    }
    shards.instanceMatrix.needsUpdate = true;
  };
}

export function createHyperAtmosphereRig(): HyperAtmosphereRig {
  const root = new THREE.Group();
  const uniforms = { uTime: { value: 0 }, uWarmth: { value: .9 } };
  let mode: HyperAtmosphereFxId | null = null;
  let animate: ((t: number) => void) | undefined;

  function dispose() {
    // Every batch owns one geometry, one material and its own instance buffer.
    for (const mesh of root.children) {
      if (mesh instanceof THREE.InstancedMesh) {
        mesh.dispose();
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
    }
    root.clear();
    animate = undefined;
    mode = null;
  }

  return {
    root,
    setMode(next) {
      if (mode === next) return;
      dispose();
      mode = next;
      if (mode === 'calligraphic_ink_rings') inkRings(root, uniforms);
      if (mode === 'chrono_sand_vortex') {
        sandRivers(root, uniforms);
        animate = sundials(root, uniforms);
        animate(uniforms.uTime.value);
      }
    },
    setWarmth(warmth01) {
      uniforms.uWarmth.value = THREE.MathUtils.clamp(warmth01, 0, 1);
    },
    update(t, _cameraPos, reducedMotion) {
      if (!mode || reducedMotion) return;
      uniforms.uTime.value = t;
      animate?.(t);
    },
    dispose,
  };
}

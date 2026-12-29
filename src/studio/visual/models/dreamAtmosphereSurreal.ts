import * as THREE from 'three';
import type { DreamAtmosphereFxRig as AtmosphereController } from './dreamAtmosphereFx';

export type SurrealAtmosphereFxId = 'celestial_glass_monoliths' | 'solar_crown_seraph_rings';

// Mode selection belongs to the enclosing controller.
type DreamAtmosphereFxRig = Pick<AtmosphereController, 'root' | 'setWarmth' | 'update' | 'dispose'>;
type Uniforms = { uTime: { value: number }; uWarmth: { value: number } };

function batch(root: THREE.Group, uniforms: Uniforms, geometry: THREE.BufferGeometry,
  count: number, vertex: string, fragment: string, glow = false) {
  const header = /* glsl */ `
    uniform float uTime, uWarmth;
    varying float vId;
    varying vec2 vUv;
    varying vec3 vLocal, vNormal, vWorld;
  `;
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: glow, depthWrite: !glow, forceSinglePass: true,
    blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending,
    side: glow ? THREE.DoubleSide : THREE.FrontSide,
    vertexShader: `${header}
      void main(){
        vId = float(gl_InstanceID);
        vUv = uv;
        vLocal = position;
        vec3 p = position;
        mat4 world = modelMatrix * instanceMatrix;
        vec3 offset = vec3(0.);
        ${vertex}
        vWorld = (world * vec4(p,1.)).xyz;
        vNormal = mat3(world)*normal;
        gl_Position = projectionMatrix * (viewMatrix * vec4(vWorld,1.) + vec4(offset,0.));
      }`,
    fragmentShader: `${header}
      float stroke(float d,float w){
        float aa = max(fwidth(d),.0001);
        return (1.-smoothstep(w-aa*.5,w+aa*.5,abs(d))) * min(1.,2.*w/aa);
      }
      void main(){
        float heat = smoothstep(.28,.90,uWarmth);
        vec3 metal = mix(vec3(.18,.63,1.34),vec3(1.38,.64,.14),heat);
        vec3 pearl = mix(vec3(.75,1.18,1.75),vec3(1.66,1.32,.82),heat);
        vec3 jewel = mix(vec3(.32,.08,1.26),vec3(.09,.91,.94),heat);
        // Reflector supplies its own eye below the plane. Keep lighting in world space.
        vec3 eye = normalize(cameraPosition-vWorld);
        vec3 n = normalize(vNormal);
        vec3 ray = reflect(-eye,n);
        ${fragment}
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  root.add(mesh);
  return mesh;
}

// Eight faces with cut corners, two off-axis tips and sloping shoulders.
// Each facet has an independent UV interval for the polished edges.
function shardGeometry() {
  const contour = [[1,.36],[.88,.5],[-.88,.5],[-1,.36],[-1,-.36],[-.88,-.5],[.88,-.5],[1,-.36]];
  const positions: number[] = [], uvs: number[] = [];
  function point(i: number, level: number, facet: number) {
    const [x,z] = contour[i % 8];
    if (level === 0) positions.push(-.52,-3.6,.02);
    if (level === 1) positions.push(.89*x,-2.36-.44*x+.16*z,.9*z);
    if (level === 2) positions.push(x,2.52+.52*x-.25*z,z);
    if (level === 3) positions.push(.47,3.98,-.19);
    uvs.push(facet + (i-facet)*.5,level);
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 3; j++) {
      if (j > 0) {
        point(i,j,i); point(i,j+1,i); point(i+1,j,i);
      }
      if (j < 2) {
        point(i+1,j,i); point(i,j+1,i); point(i+1,j+1,i);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geo.computeVertexNormals();
  return geo;
}

function monoliths(root: THREE.Group, uniforms: Uniforms) {
  const bodies = batch(root, uniforms, shardGeometry(), 28, '', /* glsl */ `
    float h = vLocal.y;
    float ndv = clamp(dot(n,eye),-1.,1.);
    float rim = pow(1.-abs(ndv),2.8);
    float bevel = 1.-mod(floor(vUv.x),2.);
    float tip = step(.5,abs(vUv.y-1.5));
    float edge = min(abs(vUv.y-1.),abs(vUv.y-2.));
    float spectrum = 5.*ndv + .83*h + .72*vId + 1.4*ray.y;
    vec3 film = .5+.5*cos(spectrum+vec3(0.,2.1,4.2));
    vec3 opal = mix(metal,jewel,smoothstep(.55,1.,film.b)*.87);
    opal += film*film*mix(vec3(.09,.27,.39),vec3(.55,.21,.23),heat);
    float glint = exp(-12.*abs(ray.y-.36));
    vec3 glass = mix(vec3(.005,.029,.066),vec3(.005,.003,.009),heat);
    vec3 col = glass*(.48+.85*abs(ray.x)+.63*tip);
    col += opal*(.018*glint+.003*film.r+rim*.39);
    col += (opal*(.12+.37*film.g)+pearl*.21*glint)*(bevel+tip*.35);
    col += opal*(stroke(edge,.009)+.22*stroke(edge-.037,.004));
    // Double-ruled edge, inlaid compass needle and suspended slivers of opal.
    float x = abs(2.*fract(vUv.x)-.5);
    float d = abs(h);
    float face = (1.-tip)*(1.-bevel);
    float needle = x+.046*d;
    float glintLine = stroke(x-.488,.012)+.23*stroke(x-.447,.005);
    float inset = stroke(needle-.093,.005)+.35*stroke(needle-.129,.003);
    float fleck = exp(-48.*x-11.*abs(d-.74));
    col += face*(opal*(glintLine+.41*inset)+pearl*fleck*1.6);
    col += opal*bevel*(.23*stroke(x-.41,.06)+.32*exp(-x*16.));
    col += jewel*.083*exp(-21.*abs(x-.25+.053*h))*face;
    float wave = .5+.5*cos(3.7*vLocal.x+2.6*vLocal.z+1.1*uTime+vId);
    float brass = stroke(d-.15,.025)+stroke(d-.225,.009)+stroke(h,.054);
    float scale = abs(fract(8.*(vLocal.x+vLocal.z))-.5);
    float etch = (1.-smoothstep(.09,.13,d))*step(.32,scale);
    col += metal*(brass*.72+etch*.38+.12*exp(-6.*d));
    col += pearl*(.19+.88*wave)*stroke(h,.023);
    gl_FragColor = vec4(col,1.);
  `);
  const halos = batch(root, uniforms, new THREE.RingGeometry(1.15,2.03,112), 28, /* glsl */ `
    p = vec3(position.x,position.y*(.15+.12*sin(vId+.24*uTime)),position.y);
  `, /* glsl */ `
    float r = length(vLocal.xy);
    float a = atan(vLocal.y,vLocal.x)+vId+.22*uTime;
    float flare = pow(.5+.5*cos(3.*a),12.);
    float band = stroke(r-1.56,.021)+.4*stroke(r-1.82,.012);
    float haze = exp(-13.*abs(r-1.56))*(.2+.65*flare);
    vec3 col = mix(metal,pearl,flare);
    gl_FragColor = vec4(col, (band+haze)*(.62+.37*sin(2.*a)));
  `, true);

  const pose = new THREE.Object3D();
  const radii = [22.3,16,21,12.2,19,14,22.3];
  return (t: number) => {
    for (let i = 0; i < 28; i++) {
      // Seven staggered sites per quadrant, leaving the four shrine axes open.
      const k = i % 7, phase = i * 2.39996;
      const radius = radii[k] + 1.15*Math.sin(phase);
      const a = Math.floor(i/7)*Math.PI/2 + .264 + .173*k + .035*Math.cos(phase);
      const size = .84 + .28*Math.sin(phase+1.1);
      // Reserve room for both tips and the full excursion of the bob.
      const low = 2.6 + 3.65*size + .58, high = 13.5 - 4.03*size - .58;
      const y = THREE.MathUtils.lerp(low, high, .5+.5*Math.cos(phase*.82)) + .58*Math.sin(.31*t+phase);
      pose.position.set(Math.sin(a)*radius, y, -Math.cos(a)*radius);
      pose.rotation.set(.07*Math.sin(phase+t*.2),phase+(i%2 ? -.093 : .079)*t,.09*Math.cos(phase+t*.16));
      pose.scale.setScalar(size);
      pose.updateMatrix();
      bodies.setMatrixAt(i,pose.matrix);
      halos.setMatrixAt(i,pose.matrix);
    }
    bodies.instanceMatrix.needsUpdate = halos.instanceMatrix.needsUpdate = true;
  };
}

// A chased outer wall, chamfered shoulders and a broad face visible from below.
function crown(root: THREE.Group, uniforms: Uniforms) {
  const innerRadius = 9.6, spacing = 1.4;
  const section = [[.2,-.11],[.2,.11],[.155,.16],[-.155,.16],[-.2,.11],
    [-.2,-.11],[-.155,-.16],[.155,-.16],[.2,-.11]];
  const profile = section.map(([r,y]) => new THREE.Vector2(1+r,y));
  const hoops = batch(root, uniforms, new THREE.LatheGeometry(profile, 240), 9, /* glsl */ `
    float radius = ${innerRadius}+${spacing}*vId;
    float width = mod(vId,3.) == 0. ? 1.48 : .68;
    p.xz = normalize(p.xz)*(radius+(length(p.xz)-1.)*width);
    p.y *= width;
  `, /* glsl */ `
    float turn = vUv.x;
    float band = vUv.y*8.;
    float across = fract(band);
    float chamfer = mod(floor(band),2.);
    float edge = min(across,1.-across);
    float deg = turn*360.;
    float minor = abs(fract(deg+.5)-.5);
    float major = abs(fract(deg*.1+.5)-.5);
    float ticks = (1.-smoothstep(.085,.19,minor))*(1.-smoothstep(.5,1.3,fwidth(deg)))*(1.-smoothstep(.27,.34,across));
    ticks += (1.-smoothstep(.023,.037,major))*(1.-smoothstep(.71,.81,across));
    float grain = .5+.5*sin(112.*vLocal.y+139.*length(vLocal.xz)+.7*sin(turn*125.664));
    float sun = pow(max(0.,dot(ray,normalize(vec3(.4,.6,.35)))),13.);
    float shine = exp(-8.*abs(ray.y-.28))+.5*exp(-9.*abs(ray.y+.58));
    float wave = pow(.5+.5*cos(turn*37.699+vId+.42*uTime),5.);
    vec3 brass = mix(metal,pearl,.18+.18*grain);
    vec3 col = brass*(.09+.18*grain+.36*shine+chamfer*(.24+.4*wave));
    col *= 1.-.84*min(1.,ticks)*(1.-chamfer);
    col += pearl*(sun+.45*stroke(edge-.065,.031)+.36*wave*chamfer);
    col += metal*(.24+.7*wave)*stroke(across-.81,.038)*(1.-chamfer);
    gl_FragColor = vec4(col,1.);
  `);
  const gems = batch(root, uniforms, new THREE.OctahedronGeometry(1), 108, /* glsl */ `
    p.y *= 1.68;
  `, /* glsl */ `
    float shine = .5+.5*sin(6.*ray.x+3.*ray.z+vId);
    float flicker = .5+.5*sin(1.13*uTime+vId*5.61);
    vec3 opal = mix(jewel,metal,shine);
    gl_FragColor = vec4(opal*(.29+.48*flicker)+pearl*(.089+.67*shine*shine),1.);
  `);
  const stars = batch(root, uniforms, new THREE.PlaneGeometry(1,1), 108, /* glsl */ `
    p = vec3(0.);
    offset.xy = position.xy * length(instanceMatrix[0].xyz)*15.;
  `, /* glsl */ `
    vec2 p = abs(vUv*2.-1.);
    float d = length(p);
    float pulse = .5+.5*sin(1.13*uTime+vId*5.61);
    float spark = exp(-58.*min(p.x,p.y))*pow(max(0.,1.-d),3.);
    float halo = .6*exp(-5.*d)+exp(-22.*d);
    gl_FragColor = vec4(mix(metal,pearl,.66),(.39+.61*pulse)*(1.7*spark+halo));
  `, true);

  const spokes = batch(root, uniforms, new THREE.PlaneGeometry(), 180, /* glsl */ `
    p.x *= .29;
    p.z = (uv.y-.5)*(mod(vId,5.) == 0. ? 13.6 : 6.+4.*sin(25.71*vId));
    p.y = 0.;
  `, /* glsl */ `
    float d = abs(vUv.x-.5);
    float rayLight = .78*stroke(vUv.x-.5,.046)+.16*exp(-8.*d);
    float pulse = .5+.5*cos(vId*.314159-.68*uTime);
    float fade = sin(3.141593*vUv.y);
    gl_FragColor = vec4(mix(metal,pearl,pulse),rayLight*fade*fade*(.22+.56*pulse));
  `, true);

  const frame = new THREE.Object3D(), node = new THREE.Matrix4();
  const gemScale = new THREE.Vector3();
  return (t: number) => {
    for (let i = 0; i < 9; i++) {
      const radius = innerRadius + spacing*i, direction = i%2 ? -1 : 1;
      const spin = direction*t*(.041+.002*i) + i*.27;
      const incline = Math.asin((4.47+.31*Math.sin(i+.11*t))/radius);
      frame.position.y = 13;
      frame.rotation.set(incline, i*2.4 - spin*.62, 0, 'YXZ');
      frame.rotateY(spin);
      frame.updateMatrix();
      hoops.setMatrixAt(i,frame.matrix);
      for (let j = 0; j < 12; j++) {
        const a = j*Math.PI/6, size = j%3 ? .255 : .395;
        node.makeRotationY(a+.27*t);
        node.scale(gemScale.setScalar(size));
        node.setPosition(radius*Math.sin(a),0,radius*Math.cos(a));
        node.premultiply(frame.matrix);
        gems.setMatrixAt(12*i+j,node);
        stars.setMatrixAt(12*i+j,node);
      }
    }
    for (let i = 0; i < spokes.count; i++) {
      const a = i*Math.PI/90+.017*t;
      node.makeRotationY(a).setPosition(14.75*Math.sin(a),13,14.75*Math.cos(a));
      spokes.setMatrixAt(i,node);
    }
    for (const mesh of [hoops,gems,stars,spokes]) mesh.instanceMatrix.needsUpdate = true;
  };
}

export function createSurrealAtmosphereFx(id: SurrealAtmosphereFxId): DreamAtmosphereFxRig {
  const root = new THREE.Group();
  const uniforms = { uTime: { value: 0 }, uWarmth: { value: .9 } };
  const animate = id === 'celestial_glass_monoliths' ? monoliths(root, uniforms) : crown(root, uniforms);
  animate(0);
  return {
    root,
    setWarmth(warmth01) {
      uniforms.uWarmth.value = THREE.MathUtils.clamp(warmth01, 0, 1);
    },
    update(t, _cameraPos, reducedMotion) {
      if (reducedMotion || !root.children.length) return;
      uniforms.uTime.value = t;
      animate(t);
    },
    dispose() {
      for (const mesh of root.children) {
        if (mesh instanceof THREE.InstancedMesh) {
          mesh.dispose();
          mesh.geometry.dispose();
          mesh.material.dispose();
        }
      }
      root.clear();
    },
  };
}

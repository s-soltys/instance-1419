import * as THREE from 'three';
import { createHyperAtmosphereRig, type HyperAtmosphereFxId } from './dreamAtmosphereHyper';

export type DreamAtmosphereFxId =
  | 'none'
  | 'prism_butterflies'
  | HyperAtmosphereFxId;

export interface DreamAtmosphereFxRig {
  root: THREE.Group;
  setMode(mode: DreamAtmosphereFxId): void;
  getMode(): DreamAtmosphereFxId;
  setWarmth(warmth01: number): void;
  update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void;
  dispose(): void;
}

function seededRand(seed0 = 14191) {
  let s = seed0 >>> 0;
  return () => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296);
}

/**
 * Optional surreal 3D atmospheric phenomenon layer mounted inside DreamWalkEngine.
 * Renders cleanly into both the primary camera AND the real-time planar water Reflector,
 * supports live Warmth H% color grading, and disposes 100% of GPU resources.
 */
export function createDreamAtmosphereFx(): DreamAtmosphereFxRig {
  const root = new THREE.Group();
  let mode: DreamAtmosphereFxId = 'none';
  const g = new THREE.Group();
  const uTime = { value: 0 };
  const uWarmth = { value: 0.9 };
  const hyperRig = createHyperAtmosphereRig();
  let updater: ((t: number, cam: THREE.Vector3) => void) | null = null;

  function disposeActive(): void {
    hyperRig.setMode(null);
    root.remove(hyperRig.root);
    const resources = new Set<THREE.BufferGeometry | THREE.Material>();
    g.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        resources.add(obj.geometry);
        if (Array.isArray(obj.material)) obj.material.forEach((m) => resources.add(m));
        else resources.add(obj.material);
      }
      if (obj instanceof THREE.InstancedMesh) obj.dispose();
    });
    resources.forEach((r) => r.dispose());
    root.remove(g);
    g.clear();
    g.rotation.set(0, 0, 0);
    g.scale.setScalar(1);
    g.position.set(0, 0, 0);
    updater = null;
  }

  function glow(varyings: string, vertex: string, fragment: string, attributes = '') {
    const header = 'uniform float uTime, uWarmth; varying vec2 vUv; ' + varyings;
    return new THREE.ShaderMaterial({
      uniforms: { uTime, uWarmth }, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.AdditiveBlending,
      vertexShader: `${header} ${attributes} void main(){ vUv = uv; ${vertex} }`,
      fragmentShader: `${header} void main(){ ${fragment} }`,
    });
  }

  function instances(geo: THREE.BufferGeometry, mat: THREE.Material, count: number) {
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    g.add(mesh);
    return mesh;
  }

  function animate(mesh: THREE.InstancedMesh, place: (pose: THREE.Object3D, i: number, t: number) => void) {
    const pose = new THREE.Object3D();
    updater = t => {
      for (let i = 0; i < mesh.count; i++) {
        place(pose, i, t);
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }

  function buildStarMoths(): void {
    const outline = [
      [0.04,0.26], [0.38,0.58], [0.73,0.74], [1,0.76], [0.96,0.53], [1.01,0.39],
      [0.92,0.28], [0.94,0.16], [0.79,0.09], [0.55,0.02], [0.78,-0.09],
      [0.82,-0.24], [0.73,-0.32], [0.69,-0.46], [0.64,-0.98], [0.43,-0.49],
      [0.29,-0.52], [0.16,-0.4], [0.04,-0.27],
    ];
    const vertices: number[] = [], coords: number[] = [], indices: number[] = [];
    function strip(x: number, y: number, u: number, v: number, stride: number) {
      const i = vertices.length / 3;
      vertices.push(x, y, 0);
      coords.push(u, v);
      if (stride) indices.push(i-stride-1, i-stride, i, i, i-1, i-stride-1);
    }
    for (const sign of [-1, 1]) {
      const spans = [0, 0.35, 0.72, 1, 1.36];
      outline.forEach(([x, y], j) => spans.forEach((v, k) =>
        strip(sign*x*v, y*v, j, v, j && k ? spans.length : 0)));
      [[0,-0.45],[0.036,-0.09],[0.058,0.12],[0.032,0.24],[0,0.28]].forEach(([w,y], j) => {
        strip(0, y, -1, 0, 0);
        strip(sign*w, y, -1, 1, j ? 2 : 0);
      });
      [[0,0.2],[0.06,0.39],[0.18,0.51]].forEach(([x,y], j) => {
        strip(sign*x, y, -1, 0, 0);
        strip(sign*(x+0.013), y, -1, 1, j ? 2 : 0);
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setIndex(indices);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(coords, 2));
    const mat = glow('varying vec3 vView; varying float phase, fade;', /* glsl */ `
      phase = float(gl_InstanceID)*2.39996;
      float beat = phase + uTime*(10.2+3.1*sin(3.2*phase)) - 0.48*abs(position.x);
      float flap = 0.34 + 0.79*sin(beat) + 0.16*sin(2.0*beat+0.6);
      vec3 p = vec3(position.x*cos(flap),position.y,abs(position.x)*sin(flap));
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      fade = smoothstep(1.7,3.0,length((modelViewMatrix * instanceMatrix[3]).xyz));
      gl_Position = projectionMatrix * view;
    `, /* glsl */ `
      float warm = smoothstep(0.28,0.9,uWarmth), u = vUv.x, r = vUv.y;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float angle = abs(dot(n,normalize(vView)));
      float film = 0.5+0.5*cos(8.0*angle+5.0*r+phase+0.36*u);
      vec3 blue = mix(vec3(0.09,0.28,1.35),vec3(0.64,0.15,1.38),warm);
      vec3 silk = mix(blue,vec3(0.08,1.32,1.45),film);
      vec3 gold = mix(vec3(0.88,1.39,1.86),vec3(1.96,0.98,0.21),warm);
      float edge = exp(-24.0*abs(r-1.0));
      float rib = u+0.37*sin(4.0*r+0.55*u);
      float vein = exp(-14.0*abs(fract(rib+0.5)-0.5));
      float eye = length(vec2((u-12.5)*0.12,r-0.64));
      float crescent = exp(-66.0*abs(eye-0.135));
      vec2 grain = vec2(u*3.0,r*21.0);
      float seed = fract(sin(dot(floor(grain),vec2(31.7,57.1)))*157.3);
      float spark = pow(0.5+0.5*cos(phase+seed*62.8+uTime*3.7),12.0);
      float dust = spark*exp(-21.0*pow(length(fract(grain)-0.5),2.0));
      vec3 light = silk*(0.39+0.35*film) + gold*(0.44*vein+0.85*crescent);
      if (r > 1.0) light = silk*0.16*exp(-9.0*(r-1.0));
      light += gold*(0.64*edge + 1.6*dust*(1.0-smoothstep(1.0,1.36,r)));
      if (u < 0.0) light = gold*(1.6-r);
      gl_FragColor = vec4(light,fade*(0.61+0.29*warm));
    `);
    const rand = seededRand(3172);
    const swarm = Array.from({ length: 72 }, (_, i) => ({
      a: i*2.39996, radius: 5.65+21.2*rand(), speed: (rand()<0.5 ? -1 : 1)*(0.55+0.84*rand()),
      y: 2.3+8*rand()**1.6, phase: rand()*6.283, size: 0.34+0.43*rand(),
    }));
    animate(instances(geo, mat, swarm.length), (pose, i, t) => {
      const m = swarm[i], drift = m.phase+t*0.67;
      const a = m.a+(t*m.speed+0.48*Math.sin(drift))/m.radius, r = m.radius+1.15*Math.cos(drift);
      pose.position.set(Math.sin(a)*r, m.y+0.53*Math.sin(1.6*drift)+0.17*Math.sin(3.8*drift), Math.cos(a)*r);
      pose.rotation.set(-0.49+0.36*Math.cos(drift), a+0.53*Math.sin(drift), -m.speed*0.78, 'YXZ');
      pose.scale.setScalar(m.size);
    });
  }

  return {
    root,
    setMode(next: DreamAtmosphereFxId): void {
      if (next === mode) return;
      disposeActive();
      mode = next;
      if (next === 'none') return;
      if (next === 'chrono_sand_vortex') {
        hyperRig.setWarmth(uWarmth.value);
        hyperRig.setMode(next);
        root.add(hyperRig.root);
        return;
      }
      if (next === 'prism_butterflies') {
        root.add(g);
        buildStarMoths();
      }
    },
    getMode(): DreamAtmosphereFxId {
      return mode;
    },
    setWarmth(warmth01: number): void {
      const clamped = THREE.MathUtils.clamp(warmth01, 0, 1);
      uWarmth.value = clamped;
      hyperRig.setWarmth(clamped);
    },
    update(t: number, cameraPos: THREE.Vector3, reducedMotion: boolean): void {
      if (mode === 'none') return;
      if (mode === 'chrono_sand_vortex') {
        hyperRig.update(t, cameraPos, reducedMotion);
        return;
      }
      if (reducedMotion) return;
      uTime.value = t;
      updater?.(t, cameraPos);
    },
    dispose(): void {
      disposeActive();
      hyperRig.dispose();
      mode = 'none';
    },
  };
}

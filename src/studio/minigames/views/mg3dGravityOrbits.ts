import * as THREE from 'three';
import { createSurveyRig, type SurveyKit } from './mg3dDeepSkyOptics';
import { diagramOptics } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { attach, ring } = diagramOptics;
const { PI, sin } = Math, tau = PI * 2;
type Parent = THREE.Object3D;
const group = (p: Parent, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);
type Drive = (t: number, a: number, b: number, lock: number) => void;

// Use the survey instrument's coating, calibrated rims, stopped clock and resource lifetime.
function optics(k: SurveyKit) {
  const { mesh, shader, halo } = k;
  let sphere: THREE.SphereGeometry;
  function ball(p: Parent, r: number, m: THREE.Material) {
    const obj = mesh(p, sphere ??= new THREE.SphereGeometry(1, 64, 40), m); obj.scale.setScalar(r); return obj;
  }
  function star(p: Parent, r: number, blue = false) {
    const sun = group(p), hue = blue ? 'vec3(.39,.73,1.)' : 'h';
    ball(sun, r, shader(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${hue}*vec3(.54,.24,.14),${hue},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${hue},1.);`, true));
    mesh(sun, new THREE.PlaneGeometry(2, 2), shader(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${hue},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`, false, '', true))
      .scale.setScalar(r * 2.5);
    halo(sun, 1.15 + r * 7.6, hue, '1.46');
    return sun;
  }
  // One strip with a soft shoulder and a fine luminous centre. Reuse its buffers when a route changes.
  function ribbon(p: Parent, width: number, steps = 160) {
    const strip = mesh(p, new THREE.PlaneGeometry(1, 1, steps, 1), shader(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));
    strip.frustumCulled = false;
    const pos = strip.geometry.attributes.position;
    return (path: (s: number) => THREE.Vector3) => {
      for (let i = 0; i <= steps; i++) {
        const { x, y, z } = path(i / steps);
        pos.setXYZ(i, x, y + width, z); pos.setXYZ(i + steps + 1, x, y - width, z);
      }
      pos.needsUpdate = true;
    };
  }
  return { ...k, ball, star, ribbon };
}
type Kit = ReturnType<typeof optics>;

function well(k: Kit) {
  const bed = group(k.root, 0, .53);
  bed.rotation.set(-.98, 0, .14, 'ZXY');
  const potential = (x: number, y: number) =>
    -1.02 / Math.hypot(x + .89, y, .43) - .81 / Math.hypot(x - 1.17, y, .38);
  const surface = new THREE.PlaneGeometry(9, 6.7, 192, 112), pos = surface.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, potential(pos.getX(i), pos.getY(i)));
  surface.computeVertexNormals();
  k.mesh(bed, surface, k.shader(`vec2 q=st*vec2(42.,32.);
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`));
  return { bed, potential };
}

function sling(k: Kit): Drive {
  const { bed, potential } = well(k);
  k.star(bed, .32).position.set(-.89, 0, -2.42); k.star(bed, .23, true).position.set(1.17, 0, -2.3);
  const probe = k.star(bed, .091), draw = k.ribbon(bed, .25), gate = group(bed);
  const trail = group(bed), forward = new THREE.Vector3(1, 0, 0);
  k.dust(trail, 485, 92, () => [k.rand(), k.rand() - .5, k.rand() - .5],
    'mix(accent(),vec3(1.),.53)*(1.-abs(local.x))', `
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`);
  k.mesh(probe, new THREE.ConeGeometry(.134, .44, 8).rotateZ(-PI / 2), k.brass);
  k.halo(probe, 2.87, 'h', '1.8');
  gate.rotation.set(.36, -.72, 0); k.dial(gate, .5, 0, 50);
  ring(gate, .31, .024, k.shader('gl_FragColor=vec4(mix(h,m,lock),1.);'));
  k.mesh(gate, new THREE.CircleGeometry(.39, 64), k.glass);
  const point = new THREE.Vector3();
  return (t, a, b, lock) => {
    const path = (s: number) => {
      const x = 7.6 * (s - .5), y = -1.54 + 2.95 * s + 3.5 * a * s + 1.34 * sin(tau * s);
      return point.set(x, y, potential(x, y) + .16 + .17 * sin(PI * s) + b * s * 2.48);
    };
    // The probe accelerates through periapsis and leaves a tangent-aligned wake.
    const phase = (.42 + t * (.16 + .14 * b)) % 1, s = phase - .043 * sin(tau * phase);
    draw(path); probe.position.copy(path(s)); trail.position.copy(probe.position);
    const tangent = path(s + .001).sub(probe.position).normalize();
    trail.quaternion.setFromUnitVectors(forward, tangent);
    probe.quaternion.copy(trail.quaternion);
    trail.scale.setScalar(.32 + 1.37 * Math.exp(-64 * (s - .5) ** 2));
    gate.position.set(3.8, 1.41, potential(3.8, 1.41) + .16); gate.rotation.z = t * .54;
    gate.scale.setScalar(1 + lock * .14);
  };
}

function ridges(k: Kit): Drive {
  const stack = group(k.root, 0, -.36); stack.scale.setScalar(.88); stack.rotation.set(.47, -.16, -.045);
  const base = k.plate(stack, 7.53, 5.23, 0);
  base.rotation.x = -PI / 2; base.position.y = -1.31;
  for (const sign of [-1, 1]) {
    const rail = k.dial(stack, .32, 0, 40); rail.position.set(sign * 3.58, -.37, 2.44);
    k.halo(rail, 1.42);
  }
  const profile = k.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`, true,
  `float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`);
  const slices = attach(stack, new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1, 320, 1), profile, 48));
  slices.frustumCulled = false;
  // Three owns a separate instance buffer beyond the geometry buffers.
  slices.geometry.addEventListener('dispose', () => slices.dispose());
  return (t, a, b) => { stack.rotation.y = -.16 + .23 * b; stack.rotation.z = .061 * a + .031 * sin(t * .31); };
}

type Design = [string, string, number, number, (k: Kit) => Drive];
export function createGravityOrbits3DConcept(minigameId: string, slot: Minigame3DVariantSlot): Minigame3DConceptRig | null {
  const design: Design | undefined = minigameId === 'gravity_slingshot' && slot === 'b'
    ? ['Launch angle', 'Thrust', .61, .44, sling]
    : minigameId === 'pulsar_echo' && slot === 'c' ? ['Phase', 'Period', .66, .34, ridges] : undefined;
  if (!design) return null;
  const [label, labelB, a, b, build] = design;
  const rig = createSurveyRig([label, labelB, a, b, k => build(optics(k))], 0);
  return rig && { ...rig, cameraPos: [0, 0, 10], fov: 37 };
}

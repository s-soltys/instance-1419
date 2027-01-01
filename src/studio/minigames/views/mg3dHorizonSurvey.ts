import * as THREE from 'three';
import { diagramOptics } from '../../visual/models/overseerExtraShots';
import { createSurveyRig, type SurveyKit as Kit, type SurveySpec } from './mg3dDeepSkyOptics';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { attach } = diagramOptics;
const { PI, sin, cos } = Math, TAU = PI * 2;
type Drive = (t: number, a: number, b: number, lock: number) => void;
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);

/** Parked Vault 3D concept for BND-19 (slot C). All other Horizon & Survey 3D concepts pruned. */
function pillarTomograph(k: Kit): Drive {
  const host = grp(k.root); host.rotation.set(.19, 0, -.17); host.scale.setScalar(.91);
  const dust = grp(host);
  const stone = k.shader(`
    vec3 p=local*vec3(2.6,1.3,2.6);
    float w=cloud(p*2.3+cloud(p)*2.1),f=noise3(p*15.+w*3.);
    float edge=line(w-.58,17.),hit=line(local.y-a*3.2,17.);
    vec3 tone=mix(vec3(.12,.28,.59),h,smoothstep(.26,.69,w+.16*f));
    vec3 cut=mix(h,m,smoothstep(-.44,.34,b));
    float density=(.057+.17*rim+.094*edge)*(.28+w);
    gl_FragColor=vec4(tone*density+cut*hit*(.12+w*.45),1.);`, false, `
      float y=p.y,w=cloud(p*vec3(2.6,1.5,2.6)),f=noise3(p*8.);
      p.xz*=.38+.96*w+.26*f;
      p.x+=.22*sin(y*2.3)+.09*cos(6.*y); p.z+=.14*cos(3.*y);
      p.y+=.36*w-.18;`);
  const shell = new THREE.CylinderGeometry(.53, 1.1, 4.17, 128, 100, false);
  for (let i = 0; i < 3; i++) {
    const layer = k.mesh(dust, shell, stone); layer.rotation.y = i * 1.93;
    layer.scale.set(1 - i * .15, 1, 1 - i * .15);
  }
  k.dust(dust, 4000, 61, () => {
    const y = k.rand() * 4.25 - 2.125, r = (1 - y * .23) * (.55 + .55 * k.rand()), th = k.rand() * TAU;
    return [.22 * sin(y * 2.3) + r * cos(th), y, r * sin(th)];
  }, 'mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))');
  for (const side of [-1, 1]) {
    const end = k.dial(host, 1.62 - side * .33, 0, 150);
    end.position.y = side * 2.21; end.rotation.x = -PI / 2;
  }
  const scan = grp(host); scan.rotation.x = -PI / 2;
  k.dial(scan, 1.91, 0, 180);
  k.mesh(scan, new THREE.CircleGeometry(1.74, 128), k.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`));
  k.halo(host, 2.45, 'm', '1.13+lock').position.set(-.32, 0, .72);
  return (t, a) => { dust.rotation.y = t * .12; scan.position.y = a * 3.2; };
}

const SPECS = new Map<string, Partial<Record<Minigame3DVariantSlot, SurveySpec>>>([
  ['multiband_loupe', { c: ['Tomogram Height', 'Spectral Band', 0.54, 0.62, pillarTomograph] }],
]);

export function createHorizonSurvey3DConcept(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig | null {
  return createSurveyRig(SPECS.get(minigameId)?.[slot], .3);
}

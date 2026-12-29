import * as THREE from 'three';
import { diagramOptics } from '../../visual/models/overseerExtraShots';
import { createSurveyRig, type SurveyKit as Kit, type SurveySpec } from './mg3dDeepSkyOptics';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { attach, ring } = diagramOptics;
const { PI, sin, cos } = Math, TAU = PI * 2;
type Drive = (t: number, a: number, b: number, lock: number) => void;
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => attach(p, new THREE.Group(), x, y, z);
const blue = 'vec3(.21,.72,1.)', red = 'vec3(1.,.073,.17)';

function supergiant(k: Kit, p: THREE.Group, radius: number) {
  const star = grp(p);
  k.mesh(star, new THREE.SphereGeometry(radius, 72, 48), k.shader(`
    vec3 q=unit(local)*5.7+time*.12;
    float cell=noise3(q+noise3(q*1.6)),boil=cloud(q*4.6+cell*3.);
    float flux=.56*cell+.79*boil+.2*noise3(q*18.);
    vec3 fire=mix(h*vec3(.66,.27,.15),h,smoothstep(.35,.91,flux));
    fire+=vec3(1.,.92,.8)*smoothstep(.72,1.19,flux);
    gl_FragColor=vec4(fire*(.43+.75*sqrt(face))+.47*pow(rim,2.4)*h,1.);`, true));
  k.halo(star, radius * 6.8, 'h', '1.65');
  return star;
}

function cepheidCorridor(k: Kit): Drive {
  const host = grp(k.root, 0, -.17); host.rotation.set(-.12, 1.14, .12, 'ZXY');
  const star = supergiant(k, host, 1.17); star.position.z = -3.1;
  k.dial(host, 1.69, -3.1, 130);
  const wave = k.shader(`float d=length(local.xy)-1.;
    gl_FragColor=vec4(mix(h,m,lock*.58),.41*line(d,13.)+1.6*line(d,106.));`);
  const pulses = Array.from({ length: 6 }, (_, i) => {
    const z = i * 1.01 - 2.12;
    const gauge = k.dial(host, 1.48 + i * .082, z, 120);
    const pulse = k.mesh(gauge, new THREE.RingGeometry(.65, 1.31, 128), wave);
    pulse.position.z = .08;
    return pulse;
  });
  k.dust(host, 2100, 57, () => {
    const z = k.rand() * 6.2 - 3.1, angle = k.rand() * TAU, r = .61 + k.rand() * .67;
    return [r * cos(angle), r * sin(angle), z];
  }, 'accent()*(.19+.78*sq(cos(.5*(time*(2.6+a*3.)-(local.z+3.1)*(1.26+b)))))');
  return (t, a, b) => {
    const phase = t * (2.6 + a * 3.);
    star.scale.setScalar(1 + .124 * cos(phase));
    pulses.forEach((pulse, i) => {
      const beat = .5 + .5 * cos(phase - (i + 1) * (1.26 + b));
      pulse.scale.setScalar(.68 + i * .061 + .51 * beat);
    });
  };
}

function distanceStaircase(k: Kit): Drive {
  const host = grp(k.root, 0, .078);
  const rung = (i: number) => Math.log2(1 + i * .36) * 3.54 - 2.41;
  const x = (s: number) => 1.24 * s, y = (s: number) => .58 * s, z = (s: number) => -.49 * s;
  for (const sign of [-1, 1]) {
    const point = (s: number) => new THREE.Vector3(x(s), y(s) + sign * .56, z(s) - .12);
    const path = new THREE.LineCurve3(point(rung(0)), point(rung(5)));
    k.mesh(host, new THREE.TubeGeometry(path, 1, .028, 10), k.brass);
  }
  const candles = Array.from({ length: 6 }, (_, i) => {
    const s = rung(i), size = 1.04 - i * .081;
    const glass = k.plate(host, 1.68 * size, 1.94 * size, z(s), `
      float r=length(q*vec2(.88,1.)),pulse=fract(time*.46);
      col+=h*(.68*line(r-pulse,26.)*(1.-pulse)+.16*line(r-.57,74.));`);
    glass.position.set(x(s), y(s), z(s)); glass.rotation.y = -.37;
    const sun = supergiant(k, glass, size * .19);
    k.halo(glass, size * 2.7, 'h', '1.2');
    k.dial(glass, size * .57, 0, 70);
    return sun;
  });
  const cursor = k.dial(host, .89, .1, 100); cursor.rotation.y = -.37;
  return (t, a, b) => {
    const s = rung(3 + a * 4.2);
    cursor.position.set(x(s), y(s), z(s) + .13);
    cursor.scale.setScalar(1 + b * .62);
    candles.forEach((sun, i) => sun.scale.setScalar(1 + .15 * sin(t * 2.6 + i * .94)));
  };
}

// A flash delayed by D intersects a dust sheet at rho² = D² + 2Dz.
// Use the tilted point's actual z in both the sheet and paraboloid passes.
function echoChamber(k: Kit): Drive {
  const host = grp(k.root); host.rotation.set(.16, .91, .17, 'ZXY');
  const core = grp(host, 0, 0, -1.34);
  const flash = k.halo(core, 4.7, 'mix(h,vec3(1.),.36)', '1.91');
  const delay = 'clamp(1.02+a*1.3+.38*sin(time*1.16),.15,1.9)';
  const surface = k.mesh(core, new THREE.PlaneGeometry(1, 1, 152, 52), k.shader(`
    gl_FragColor=vec4(h,(.042+.14*ruling(st.x*40.)+.11*ruling(st.y*14.))*(1.-st.y));`, false, `
      float D=${delay},theta=st.x*6.2831853,r=st.y*sqrt(D*D+6.6*D);
      p=vec3(r*cos(theta),r*sin(theta),(r*r-D*D)/(2.*D));`));
  surface.frustumCulled = false;
  [-.35, .49, 1.54, 2.55].forEach((z, i) => {
    const depth = z.toFixed(2);
    const dust = k.mesh(core, new THREE.PlaneGeometry(5.5, 5.5, 40, 40), k.shader(`
      float D=${delay},r=length(local.xy),d=length(local)-local.z-D;
      float w=cloud(local*2.6+2.3),grain=noise3(local*32.);
      float env=1.-smoothstep(2.27,2.75,r);
      vec3 tint=mix(h,${blue},smoothstep(0.,2.8,local.z)*.81);
      float echo=.68*line(d,8.)+1.64*line(d,67.);
      gl_FragColor=vec4(tint,env*(.094*w+.21*smoothstep(.42,.8,w)+echo*(.26+w*grain*2.)));`,
      false, `p.z=${depth}+p.y*b*${(i * .27 - .38).toFixed(2)};`));
    dust.frustumCulled = false;
  });
  k.dial(core, 2.41, -.56, 200);
  return (t, _a, _b, lock) => { flash.scale.setScalar(3.2 + lock * 1.5 + .18 * sin(t * 2.32)); };
}

function remnantShell(k: Kit): Drive {
  const host = grp(k.root); host.rotation.z = .29;
  const blast = grp(host), shell = new THREE.SphereGeometry(1, 144, 104);
  const web = k.shader(`
    vec3 p=local*2.17;
    float w=cloud(p),f=cloud(p*2.43+w*2.4),lane=abs(w+.21*f-.594);
    float filament=exp(-lane*94.)+.31*line(lane-.044,126.);
    float knots=smoothstep(.37,.73,f),heat=.12+filament*(.49+1.39*knots);
    vec3 col=mix(vec3(1.,.18,.066),h,.37+f*.59);
    gl_FragColor=vec4(col,heat*(.19+rim*.88)*(.36+.77*knots));`, false, `
      float warp=cloud(p*3.+1.42); p*=1.53+warp*1.1;
      p.x*=1.24; p.y*=.87;`);
  for (let i = 0; i < 3; i++) {
    const layer = k.mesh(blast, shell, web);
    layer.rotation.y = i * 2.13; layer.scale.setScalar(1 - i * .125);
  }
  k.dust(blast, 5500, 66, () => {
    const phi = TAU * k.rand(), y = 2 * k.rand() - 1, r = Math.sqrt(1 - y * y), s = 1.48 + k.rand() * .76;
    return [r * s * cos(phi) * 1.24, y * s * .87, r * s * sin(phi)];
  }, 'mix(accent(),vec3(1.,.28,.19),.54)*.6');
  k.mesh(host, shell, k.shader(`float w=cloud(local*3.+time*.07);
    gl_FragColor=vec4(${blue},face*face*(.09+.81*w*w));`)).scale.set(2.03, 1.49, 1.65);
  const core = grp(host); core.rotation.set(.46, 0, .39);
  for (let i = 1; i <= 5; i++) {
    const torus = ring(core, .17 + i * .092, .016, k.shader(`gl_FragColor=vec4(${blue},.21+.42*rim);`));
    torus.rotation.x = PI / 2;
  }
  k.mesh(core, new THREE.PlaneGeometry(.72, 3.8), k.shader(`
    float w=abs(st.x-.5)/(.19+abs(st.y-.5));
    gl_FragColor=vec4(${blue},(.83*line(w,19.)+.34*line(w,5.))*sin(st.y*3.141593));`));
  const pulsar = k.halo(core, 2.8, blue, '2.1');
  return (t, a, b, lock) => {
    blast.rotation.y = b * 2.3 + t * .074; blast.scale.setScalar(1 + a * .46);
    pulsar.scale.setScalar(2.1 + lock + .22 * sin(t * 5.6));
  };
}

const survey = `float field=spiral(q*vec2(1.71,2.1))+.81*spiral((q+vec2(.54,-.48))*vec2(3.2,4.1))
  +.75*spiral((q-vec2(.48,-.51))*vec2(3.,4.7))+.67*spiral((q+vec2(.56,.54))*4.)
  +.81*spiral((q-vec2(.56,.48))*4.);
  float speck=hash3(vec3(floor(q*134.),1.));
  field+=.055*cloud(vec3(q*6.,1.))+.57*smoothstep(.991,1.,speck);`;

function enclosureSphere(k: Kit): Drive {
  const globe = grp(k.root);
  const latitude = k.dial(globe, 2.53, 0, 220);
  latitude.rotation.x = -PI / 2; latitude.position.y = -1.32;
  k.mesh(globe, new THREE.SphereGeometry(2.46, 112, 72), k.shader(`
    float mer=ruling(st.x*36.),par=ruling(st.y*18.);
    vec3 col=mix(vec3(.29,.64,1.),h,.32);
    gl_FragColor=vec4(col,.021+.19*(mer+par)+.47*pow(rim,2.7));`));
  const patch = new THREE.SphereGeometry(2.49, 48, 36, PI / 2 - .53, 1.06, PI / 2 - .42, .84);
  const fields = [-1, 1].map(side => {
    const tile = k.mesh(globe, patch, k.shader(`
      vec2 q=2.*st-1.; ${survey}
      float edge=1.-max(abs(q.x),abs(q.y));
      vec3 tint=mix(${side === 1 ? blue : 'vec3(1.,.51,.13)'},vec3(1.),lock);
      gl_FragColor=vec4(tint*(.94*field+.68*line(edge,76.)+.24*line(edge-.036,130.)+.052),1.);`));
    return { side, tile };
  });
  return (t, a, b) => {
    globe.rotation.set(.16 + .058 * sin(t * .4), .087 * sin(t * .3), -.19);
    fields.forEach(({ tile, side }) => {
      tile.rotation.set(side * b * .73, side * PI * a, side * b * .94, 'YXZ');
    });
  };
}

// A shared two-point optical path. Keep both caps attached to their moving
// targets even under oblique viewing and arbitrary tile/probe rotations.
function laser(k: Kit, host: THREE.Group, color = 'mix(h,m,lock)', width = .01) {
  const ray = grp(host), axis = new THREE.Vector3(0, 1, 0), delta = axis.clone();
  for (const core of [true, false]) {
    const r = core ? width : width * 6;
    k.mesh(ray, new THREE.CylinderGeometry(r, r, 1, 8, 1, true).translate(0, .5, 0), k.shader(`
      float pulse=line(fract(st.y-time*.43)-.5,23.);
      gl_FragColor=vec4(${color},${core ? '.49+.5*pulse' : '(.047+.074*pulse)*face'});`));
  }
  return (from: THREE.Vector3, to: THREE.Vector3) => {
    delta.subVectors(to, from); ray.position.copy(from);
    ray.scale.y = delta.length(); ray.quaternion.setFromUnitVectors(axis, delta.normalize());
  };
}

function dualTileComparator(k: Kit): Drive {
  const host = grp(k.root, 0, .14); host.scale.setScalar(.91);
  const sites = [[0, 0], [-.54, .48], [.48, -.51], [-.56, -.54], [.56, .48]];
  const plates = [-1, 1].map(side => {
    const tint = side === 1 ? blue : 'vec3(1.,.54,.2)';
    const tile = k.plate(host, 4.1, 3.54, side * 2.39, `${survey} col+=${tint}*field;`);
    sites.forEach(([x, y]) => k.halo(tile, 1.09, tint, '1.47').position.set(x * 2.05, y * 1.77, 0));
    return tile;
  });
  const links = sites.map(([x, y]) => {
    const source = new THREE.Vector3(x * 2.05, y * 1.77, 0), start = source.clone(), end = start.clone();
    const aim = laser(k, host);
    return () => aim(start.copy(source).applyMatrix4(plates[0].matrix), end.copy(source).applyMatrix4(plates[1].matrix));
  });
  return (t, a, b) => {
    host.rotation.set(.19, .89 + .07 * sin(t * .34), -.16);
    plates[1].position.x = a * 1.45; plates[1].rotation.z = b * 1.3;
    plates.forEach(tile => tile.updateMatrix()); links.forEach(update => update());
  };
}

function depthMicroscope(k: Kit): Drive {
  const host = grp(k.root, -.35, .09); host.scale.setScalar(.95);
  const films = [
    `float w=cloud(vec3(q*3.6,.24));
      float ridge=exp(-sq((q.y+.51*q.x+w-.52)*3.));
      col+=vec3(.39,.55,1.)*ridge*(.15+.94*w*w)+h*.32*line(w-.61,25.);`,
    `float w=cloud(vec3(q*4.2,3.5));
      col+=vec3(1.,.42,.079)*(.08+.78*w*w)*exp(-sq((q.y-.72*q.x+.8*w-.44)*3.));`,
    `float w=cloud(vec3(q*5.,1.));
      float jet=abs(q.x+.52*q.y+.061*sin(q.y*8.))/(.086+abs(q.y));
      col+=vec3(.06,1.,.58)*(.9*line(jet,18.)+.83*w*line(jet,2.)+.56*exp(-dot(q,q)*8.));`,
  ];
  const slides = films.map((film, i) => {
    const tile = k.plate(host, 3.74, 3.63, (i - 1) * 1.99, film);
    k.dust(tile, 350, 55, () => [(k.rand() - .5) * 3.66, (k.rand() - .5) * 3.58, 0]);
    if (i === 1) for (let j = 0; j < 9; j++) {
      const x = k.rand() * 2.57 - 1.28;
      k.halo(tile, 1 + k.rand() * 1.08, 'vec3(1.,.47,.1)', '1.8').position.set(x, x * .65 + k.rand() - .5, 0);
    }
    if (i === 2) k.halo(tile, 2.75, 'm', '1.65');
    return tile;
  });
  const loupe = grp(host, 0, 0, 3.54);
  k.dial(loupe, 1.14, 0, 120); k.dial(loupe, 1.06, -.22, 100);
  k.mesh(loupe, new THREE.SphereGeometry(.97, 64, 32), k.glass).scale.z = .24;
  const cone = k.mesh(loupe, new THREE.ConeGeometry(.93, 1, 64, 1, true).translate(0, .5, 0), k.shader(`
    gl_FragColor=vec4(mix(h,m,lock),.059+.16*rim*rim+.25*line(st.y-.96,22.)+.16*ruling(st.x*28.));`));
  cone.rotation.x = -PI / 2;
  return (t, a, b) => {
    host.rotation.set(.19, .99 + .04 * sin(t * .3), -.097);
    loupe.position.x = b * 2.3; cone.scale.y = 3.54 - a * 3.6;
    slides.forEach((s, i) => { s.position.x = (i - 1) * a * .77; });
  };
}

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

function parallaxOrbit(k: Kit): Drive {
  const host = grp(k.root); host.rotation.set(.21, -.37, .043);
  const track = grp(host, 0, -1.23, 0); track.rotation.x = -PI / 2;
  k.dial(track, 2.77, 0, 240);
  ring(track, 2.51, .017, k.shader(`gl_FragColor=vec4(m,.83);`));
  const probe = grp(host);
  k.halo(probe, 2.1, 'm', '1.75');
  k.dial(probe, .23, 0, 40);
  const stars = [[-1.42, .85, 1.3], [1.36, .74, .38], [-.48, .08, -.63], [1.76, -.22, -1.7], [-1.88, .27, -2.16]];
  const beams = stars.map(([x, y, z], i) => {
    const star = k.halo(host, 1.61 - i * .12, i % 2 ? blue : 'h', '1.54');
    star.position.set(x, y, z);
    const aim = laser(k, host, i % 2 ? blue : 'h');
    return () => aim(probe.position, star.position);
  });
  const stratum = k.shader(`float r=length(local.xy);
    gl_FragColor=vec4(mix(h,${blue},.59),.74*line(r-1.,171.)+.14*line(r-1.,30.));`);
  [-2.16, -.63, 1.3].forEach((z, i) => {
    const plane = grp(host, 0, .24, z);
    const guide = k.mesh(plane, new THREE.RingGeometry(.9, 1.1, 144), stratum);
    guide.scale.set(2.84 - i * .28, 1.92 - i * .21, 1);
    k.dust(plane, 370, 54, () => [(k.rand() - .5) * 4.34, (k.rand() - .5) * 2.59, 0]);
  });
  const rogue = k.halo(host, 2.52, red, '1.7');
  return (t, a, b) => {
    const phi = a * TAU + t * .58, s = THREE.MathUtils.euclideanModulo(t * .12 + b + .38, 1);
    probe.position.set(2.51 * cos(phi), -1.23, 2.51 * sin(phi));
    beams.forEach(update => update());
    rogue.position.set(-2.31 + s * 4.62, -.54 + s * 1.83, .48);
    host.rotation.y = -.37 + .22 * sin(phi);
  };
}

function parallaxTunnel(k: Kit): Drive {
  const host = grp(k.root);
  for (let i = 0; i < 6; i++) k.dial(host, 1.43 + i * .139, -3.18 + i * 1.02, 120 + i * 20);
  const loops = [[-.88, .64, 1.14, .63], [.89, .52, .32, .49], [-.74, -.62, -.79, .38], [.73, -.69, -1.78, .31]];
  const tracks = loops.map(([x, y, z, amplitude], i) => {
    const site = grp(host, x, y, z), tint = i % 2 ? blue : 'h';
    const track = (phase: number, v: THREE.Vector3) =>
      v.set(cos(phase) * amplitude, sin(phase * 2) * amplitude * .59, 0);
    const path = new THREE.CatmullRomCurve3(Array.from({ length: 96 }, (_, j) => track(j * TAU / 96, new THREE.Vector3())), true);
    for (const core of [true, false]) {
      k.mesh(site, new THREE.TubeGeometry(path, 128, core ? .012 : .049, 6, true), k.shader(`
        gl_FragColor=vec4(${tint},${core ? '.65' : '.09*face'});`));
    }
    const node = k.halo(site, 1.85 - i * .18, tint, '1.86');
    return (phase: number) => track(phase, node.position);
  });
  const start = new THREE.Vector3(-1.59, -1.13, .91), end = new THREE.Vector3(1.69, 1.21, -1.43);
  laser(k, host, red, .014)(start, end);
  const rogue = k.halo(host, 1.95, red, '1.8');
  return (t, a, b) => {
    host.rotation.set(.081, .24 + b * .64, .052);
    tracks.forEach(move => move(t * 1.16 + a * TAU));
    rogue.position.lerpVectors(start, end, THREE.MathUtils.euclideanModulo(t * .16 + b + .17, 1));
  };
}

const SPECS = new Map<string, [SurveySpec, SurveySpec]>([
  ['cepheid_ladder', [['Pulse Period', 'Dust Extinction', 0.56, 0.48, cepheidCorridor], ['Distance Rung', 'Leavitt Scale', 0.62, 0.44, distanceStaircase]]],
  ['supernova_echoes', [['Time Rewind', 'Dust Tilt', 0.72, 0.50, echoChamber], ['Collapse Time', 'Filament Yaw', 0.68, 0.46, remnantShell]]],
  ['horizon_seam_stitcher', [['Seam Shift', 'Parity Angle', 0.50, 0.50, enclosureSphere], ['Tile Align', 'Parity Rotation', 0.58, 0.44, dualTileComparator]]],
  ['multiband_loupe', [['Focal Depth', 'Lateral Scan', 0.52, 0.50, depthMicroscope], ['Tomogram Height', 'Spectral Band', 0.54, 0.62, pillarTomograph]]],
  ['parallax_depth', [['Orbital Phase', 'Rogue Track', 0.60, 0.48, parallaxOrbit], ['Baseline Sweep', 'Depth Lock', 0.46, 0.56, parallaxTunnel]]],
]);

export function createHorizonSurvey3DConcept(
  minigameId: string,
  slot: Minigame3DVariantSlot
): Minigame3DConceptRig | null {
  return createSurveyRig(SPECS.get(minigameId)?.[slot === 'b' ? 0 : 1], .3);
}

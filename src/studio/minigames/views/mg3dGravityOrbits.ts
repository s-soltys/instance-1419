import * as THREE from 'three';
import { createSurveyRig, type SurveyKit } from './mg3dDeepSkyOptics';
import { diagramOptics } from '../../visual/models/overseerExtraShots';
import type { Minigame3DConceptRig, Minigame3DVariantSlot } from './mg3dTypes';

const { attach, casting, ring } = diagramOptics;
const { PI, sin, cos } = Math, tau = PI * 2;
const many = <T>(n: number, fn: (i: number) => T) => Array.from({ length: n }, (_, i) => fn(i));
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

// Sample the potential in polar coordinates for the cluster and Cartesian coordinates for the pair.
function well(k: Kit, twin: boolean) {
  const bed = group(k.root, 0, twin ? .53 : .42);
  bed.rotation.set(-.98, 0, twin ? .14 : 0, 'ZXY');
  const potential = (x: number, y: number) => twin
    ? -1.02 / Math.hypot(x + .89, y, .43) - .81 / Math.hypot(x - 1.17, y, .38)
    : -1.32 / Math.hypot(x, y, .48);
  const surface = new THREE.PlaneGeometry(1, 1, 192, 112), pos = surface.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const s = pos.getX(i), f = pos.getY(i), r = .1 + 4.1 * (f + .5);
    const x = twin ? s * 9 : r * cos(s * tau), y = twin ? f * 6.7 : r * sin(s * tau);
    pos.setXYZ(i, x, y, potential(x, y));
  }
  surface.computeVertexNormals();
  k.mesh(bed, surface, k.shader(`vec2 q=st*vec2(${twin ? '42.,32.' : '72.,24.'});
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`));
  return { bed, potential };
}

function funnel(k: Kit): Drive {
  const { bed } = well(k, false);
  k.dial(bed, 4.12, -.35, 320);
  k.mesh(bed, new THREE.SphereGeometry(1, 96, 48), k.glass).scale.set(1.73, 1.73, .42);
  k.star(bed, .31).position.z = -2.35;
  k.dust(bed, 2700, 76, () => {
    const r = k.rand() ** 2, t = k.rand() * tau;
    return [r * cos(t), r * sin(t), -2.35 + k.rand() * r];
  });
  const arcs = many(3, () => k.mesh(bed, new THREE.PlaneGeometry(1, 1, 256, 1), k.shader(`
      float d=abs(st.y-.5), caustic=.5+.5*sin(st.x*25.13274+time*.31);
      float focus=exp(-abs(b)*10.), ray=ruling(st.x*140.);
      float l=exp(-d*(7.+focus*58.))*(.48+focus*1.6)+.26*exp(-d*6.);
      gl_FragColor=vec4(h+.31,(l+.17*ray)*mix(.21+.79*smoothstep(.22,.6,caustic),1.,lock));`, false,
    `float t=st.x*6.2831853,r=1.38+p.y*.46+a*.39*cos(3.*t)+b*.47*sin(t*2.);
      p=vec3(r*cos(t),r*sin(t),b*.6*cos(t*3.));`)));
  return (t, a, b, lock) => arcs.forEach((arc, i) => {
    arc.rotation.z = t * .053 + (i - 1) * a * 4;
    arc.scale.setScalar(1.36 + (i - 1) * (.57 * (1 - lock) + .32 * b));
    arc.position.z = (i - 1) * (.47 * (1 - lock) + b);
  });
}

function barrels(k: Kit): Drive {
  const axis = group(k.root); axis.rotation.set(.24, .99, -.17, 'ZXY');
  k.star(axis, .13).position.z = -3.1;
  const lenses = many(3, i => {
    const r = 1.16 + i * .29, cell = group(axis);
    casting(cell, k.obsidian, 16, r, r + .22, .32, .014, .022, 0, false);
    casting(cell, k.brass, 8, r + .02, r + .15, .36, .088, .013, 0, false);
    for (const z of [-.21, .21]) ring(cell, r, .034, k.brass).position.z = z;
    k.dial(cell, r + .21, .21); k.star(cell, .046).position.set(0, r + .2, .22);
    // A convex crown and negative flint element share the objective's curved interface.
    const profile = many(50, j => {
      const x = Math.min(j, 49 - j) / 24, sag = i === 1 ? x * x : 1 - x * x;
      return new THREE.Vector2(x * r, (j < 25 ? 1 : -1) * (.034 + .29 * sag));
    });
    k.mesh(cell, new THREE.LatheGeometry(profile, 96).rotateX(PI / 2), k.glass);
    if (i === 2) {
      const flint = profile.map(({ x, y }, j) => new THREE.Vector2(x, j < 25 ? .45 - .07 * (x / r) ** 2 : -y + .012));
      k.mesh(cell, new THREE.LatheGeometry(flint, 96).rotateX(PI / 2), k.glass);
      ring(cell, r, .024, k.brass).position.z = .38;
    }
    return cell;
  });
  const target = k.dial(axis, .84, 3.25, 100);
  k.mesh(target, new THREE.CircleGeometry(.77, 90), k.shader(`
    float r=length(local.xy),d=r-abs(b*1.8);
    gl_FragColor=vec4(h+.19,.13*ruling(8.*r)+line(d,54.)+.43*line(d,9.));`));
  k.halo(target, 2.71, 'h', '.1+1.6*lock');
  // One ruled cone carries the ray bundle through all five optical planes.
  // The target spot contracts to a point as the signed defocus goes to zero.
  k.mesh(axis, new THREE.PlaneGeometry(1, 1, 96, 4), k.shader(`
    float ray=ruling(st.x*18.), shoulder=line(fract(st.x*18.+.5)-.5,13.);
    gl_FragColor=vec4(h+.21,.035+.086*ruling(st.x*72.)+.93*ray+.39*shoulder);`, false,
  `float i=st.y*4., phi=st.x*6.2831853+st.y*a*3., rack=1.84+b*1.25;
    float r=i<.5?0.:i<1.5?.86:i<2.5?1.17:i<3.5?.73:b*1.8;
    p=vec3(r*cos(phi),r*sin(phi),i<.5?-3.1:i>3.5?3.25:(i-2.)*rack);`));
  return (t, a, b) => {
    const rack = 1.84 + b * 1.25;
    lenses.forEach((cell, i) => { cell.position.z = (i - 1) * rack; cell.rotation.z = a * (i - 1) * 5 + t * .05; });
  };
}

function spiral(k: Kit, p: Parent, radius: number) {
  k.dust(p, 16500, 63, i => {
    const f = k.rand(), r = radius * f, spread = (k.rand() + k.rand() - 1);
    const angle = PI * (i % 2) + 6.7 * Math.log(1 + f * 2.4) + spread * (i % 5 ? .68 : 4);
    return [r * cos(angle), r * sin(angle), (k.rand() - .5) * (.09 + .24 * (1 - f) ** 4)];
  });
  // Match the unresolved arm light to the pitch of the individual stars.
  k.mesh(p, new THREE.PlaneGeometry(2, 2), k.shader(`float r=length(local.xy);
    vec2 q=local.xy/max(.0001,r); float angle=6.7*log(1.+r*2.4);
    float lane=dot(q,vec2(-sin(angle),cos(angle)));
    float gas=noise3(vec3(local.xy*15.,time*.04));
    gl_FragColor=vec4(mix(h,vec3(.44,.55,1.),r),
      (1.-smoothstep(.72,1.,r))*(.36*exp(-19.*lane*lane)*gas+.27*exp(-5.*r)));`)).scale.setScalar(radius);
  k.star(p, radius * .087);
}

function sling(k: Kit, galaxy: boolean): Drive {
  const { bed, potential } = galaxy ? { bed: group(k.root), potential: () => 0 } : well(k, true);
  if (galaxy) {
    bed.rotation.set(-1.06, 0, .19, 'ZXY'); spiral(k, bed, 4.05);
    for (const x of [-2.32, 1.94]) {
      const cloud = group(bed, x, -.46, .22);
      k.dust(cloud, 880, 97, () => many(3, () => .48 * (k.rand() + k.rand() - 1)));
      k.ball(cloud, .51, k.glass);
    }
  } else {
    k.star(bed, .32).position.set(-.89, 0, -2.42); k.star(bed, .23, true).position.set(1.17, 0, -2.3);
  }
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
      const x = 7.6 * (s - .5), y = -1.54 + 2.95 * s + 3.5 * a * s + (galaxy ? 0 : 1.34 * sin(tau * s));
      return point.set(x, y, potential(x, y) + .16 + (galaxy ? 1.97 : .17) * sin(PI * s) + b * s * 2.48);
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

function transit(k: Kit, orrery: boolean): Drive {
  const centre = group(k.root, 0, orrery ? 0 : .46), host = k.star(centre, orrery ? .79 : 1.77);
  const planets = many(2, i => {
    const radius = 2.43 + .82 * i, track = group(centre), world = group(track);
    k.ball(world, 1, k.shader(`float band=noise3(local*vec3(4.,4.,19.)+time*.09);
      gl_FragColor=vec4(vec3(.008,.015,.035)+h*(.057*band+.63*pow(rim,4.)),1.);`, true));
    if (!i) k.mesh(world, new THREE.RingGeometry(1.21, 2.13, 144), k.shader(`
      float r=length(local.xy);
      float dust=.41+.28*sin(r*43.)+.14*sin(r*91.);
      if (abs(r-1.74)<.047) discard;
      gl_FragColor=vec4(mix(h,vec3(1.),.29)*dust,1.);`))
      .rotation.x = .55;
    if (orrery) {
      ring(track, radius, .033, k.brass); ring(track, radius - .11, .069, k.glass);
      k.dial(track, radius + .14);
      for (const sign of [-1, 1]) k.star(track, .051).position.x = sign * radius;
    } else ring(track, radius, .009, k.glass);
    return { radius, world, track, tilt: .17 - .32 * i, size: i ? .68 : 1,
      offset: (i ? -1 : 1) * (orrery ? Math.asin(.54 / radius) : .32), period: (radius / 2.43) ** 1.5 };
  });
  if (orrery) {
    centre.scale.setScalar(.85);
    const cradle = group(centre); cradle.rotation.set(-.83, .31, -.52);
    casting(cradle, k.brass, 12, 3.55, 3.64, .082, .049, .016, 0, false); k.dial(cradle, 3.52);
    for (const x of [-.54, .54]) k.star(centre, .043, true).position.set(x, 0, .85);
  }
  if (!orrery) {
    const plot = k.plate(k.root, 7.76, 1.37, .21, `
      col+=h*(.3*line(q.x,95.)+.24*line(q.y-.51,42.));`);
    plot.position.y = -2.18;
  }
  const draw = orrery ? null : k.ribbon(k.root, .124, 384), point = new THREE.Vector3();
  return (t, a, b) => {
    host.rotation.y = t * .084;
    const speed = .45 / (1 + .85 * a), phase = t * speed + a * 3.5, ratio = .225 + b * .235;
    planets.forEach(({ radius, world, track, tilt, period, offset, size }, i) => {
      track.rotation.set(PI / 2 + (orrery ? 1.93 * b : tilt), 0, i ? -.16 : .08, 'ZXY');
      const f = phase / period + offset;
      world.position.set(radius * sin(f), radius * cos(f), 0); world.scale.setScalar(ratio * size);
    });
    // Integrate projected area with a soft ingress and limb darkening. The centre sample is now.
    draw?.(s => {
      let loss = 0;
      for (const { radius, tilt, period, offset, size } of planets) {
        const f = (phase + (s - .5) * 40 * speed) / period + offset;
        if (cos(f) <= 0) continue;
        const d = radius * Math.hypot(sin(f), cos(f) * sin(tilt)), r = ratio * size;
        const area = 1 - THREE.MathUtils.smoothstep(d, 1.77 - r, 1.77 + r);
        // The annulus contributes a smaller projected area at grazing inclinations.
        const rings = size === 1 ? .35 * (1 - THREE.MathUtils.smoothstep(d, 1.77 - 2 * r, 1.77 + 2 * r)) : 0;
        loss += (area + rings) * r * r * (.48 + .52 * Math.sqrt(Math.max(0, 1 - (d / 1.77) ** 2)));
      }
      return point.set(7.5 * (s - .5), -1.83 - .89 * (1 - Math.exp(-8 * loss)), .25);
    });
  };
}

function roche(k: Kit): Drive {
  const orbit = group(k.root, 0, .32); orbit.rotation.x = -.72; k.dial(orbit, 3.29);
  const pair = group(orbit), primary = k.star(pair, .78), dwarf = k.star(pair, .36, true);
  const marker = group(k.root, 0, .32, .45);
  ring(pair, .11, .018, k.brass);
  ring(marker, .18, .023, k.brass);
  for (const z of [0, PI / 2]) k.mesh(marker, new THREE.CylinderGeometry(.013, .013, .68), k.brass).rotation.z = z;
  const veil = k.mesh(pair, new THREE.PlaneGeometry(1, 1, 160, 80), k.shader(`
    vec3 normalView=unit(cross(dFdx(V),dFdy(V)));
    float edge=1.-min(1.,abs(dot(normalView,unit(V))));
    float filament=pow(.5+.5*cos(st.y*94.24778+st.x*16.-time*2.),6.);
    gl_FragColor=vec4(mix(h,vec3(.32,.68,1.),st.x),.048+.74*edge*edge+.23*filament);`, false,
  `float x=p.x*2.,r=sqrt(max(0.,1.-x*x))*(.12+1.62*abs(x))*(1.-x*.32);
    p=vec3(x*2.,r*cos(st.y*6.2831853),r*sin(st.y*6.2831853));`));
  const stream = k.mesh(pair, new THREE.PlaneGeometry(1, 1, 144, 40), k.shader(`
    float x=st.x,u=st.y*6.2831853, wind=5.*u-29.*x+time*4.;
    float knot=pow(.5+.5*cos(wind+sin(11.*x-time)),6.);
    float core=line(x-.51,5.);
    gl_FragColor=vec4(mix(h,vec3(.34,.67,1.),smoothstep(.34,.91,x))+.21,.13+.47*knot+.19*core);`, false,
  `float x=st.x,u=st.y*6.2831853, r=.069+.13*sq(2.*x-1.);
    p=vec3(x,r*cos(u)+.25*sin(6.2831853*x)*x,r*sin(u)+.09);`));
  k.dust(stream, 1300, 53, () => [k.rand(), k.rand() - .5, k.rand() - .5], 'mix(accent(),vec3(.46,.79,1.),local.x)', `
    float x=fract(position.x+time*.38), angle=x*17.+time;
    p=vec3(x,.26*sin(6.2831853*x)*x+.12*cos(angle),.12*sin(angle)+.09);
    p.yz+=.18*position.yz;`);
  const disk = group(pair); disk.rotation.x = .27;
  k.dust(disk, 2600, 57, () => {
    const t = k.rand() * tau, r = .41 + k.rand() * .39; return [r * cos(t), r * sin(t), k.rand() * .08];
  });
  return (t, a, b) => {
    const distance = 2.77 + a * 1.36, mass = .61 + b * .81;
    const left = -distance * mass / (1 + mass), right = distance + left;
    pair.position.set(a * .84, b * 1.13, 0); pair.rotation.z = t * .38 + .24;
    stream.position.x = left; stream.scale.x = distance;
    primary.position.x = left; dwarf.position.x = disk.position.x = right; disk.rotation.z = t * 1.34;
    dwarf.scale.setScalar(Math.cbrt(mass / .61)); veil.scale.x = distance / 2.52; veil.position.x = left + .58 * distance;
  };
}

function balance(k: Kit): Drive {
  const compass = group(k.root, 0, -1.41); compass.rotation.x = -1.39;
  k.dial(compass, 3.13, .1, 360); casting(compass, k.obsidian, 12, 2.81, 3.23, .14, .02, .014, 0, false);
  for (const r of [2.78, 3.23]) ring(compass, r, .038, k.brass);
  const beam = group(k.root, 0, 1.27), pin = group(k.root, 0, 1.27, .18); k.dial(pin, .54, 0, 60);
  k.ball(pin, .18, k.brass); k.mesh(k.root, new THREE.CylinderGeometry(.044, .24, 2.81), k.brass).position.y = -.1;
  for (const y of [-.081, .081]) {
    const rail = k.mesh(beam, new THREE.CylinderGeometry(.032, .032, 6.32), k.brass); rail.rotation.z = PI / 2; rail.position.y = y;
  }
  const weights = [-1, 1].map(side => {
    const joint = group(beam), pan = group(joint, 0, -1.58); k.ball(joint, .127, k.brass);
    k.mesh(joint, new THREE.CylinderGeometry(.014, .014, 1.58), k.brass).position.y = -.79;
    k.dial(pan, .86, 0, 90); k.star(pan, .49, side > 0); ring(pan, .73, .028, k.brass); k.ball(pan, .72, k.glass);
    ring(pan, .74, .017, k.brass).rotation.y = .97;
    return { joint, pan, side };
  });
  return (t, a, b, lock) => {
    // Opposing torques use arm length and the volume of each suspended weight.
    const torque = (2.22 - 1.17 * a) * (1 + .53 * b) - (2.22 + 1.17 * a) * (1 - .53 * b);
    const tilt = -.16 * torque + .036 * (1 - lock) * sin(t * 2);
    beam.rotation.z = tilt;
    for (const { joint, pan, side } of weights) {
      joint.position.x = side * 2.22 - 1.17 * a; joint.rotation.z = -tilt;
      pan.scale.setScalar(Math.cbrt(1 + .53 * side * b)); pan.rotation.y = .37 * sin(t * .41);
    }
  };
}

function echo(k: Kit, p: Parent, i: number, phase: string) {
  k.mesh(p, new THREE.PlaneGeometry(2, 2), k.shader(`
    float r=length(local.xy),beat=fract(${phase}),d=fract(3.*r-beat+.5)-.5;
    float fade=1.-smoothstep(.21,1.,r);
    gl_FragColor=vec4(mix(h,vec3(.45,.72,1.),${i % 2}.0),fade*(.91*line(d,14.)+.17*line(d,3.)));`));
}

function cross(k: Kit): Drive {
  const lens = group(k.root); lens.rotation.set(-1.04, -.11, -.36, 'ZXY'); spiral(k, lens, 1.74);
  const source = new THREE.Vector3(-3.41, -.36, -3.2);
  k.star(k.root, .16, true).position.copy(source);
  const paths = many(4, i => {
    const phi = i * PI / 2 + .46, dx = cos(phi), dy = sin(phi);
    const end = new THREE.Vector3(1.33 + 1.84 * dx, 1.8 * dy, 2.04);
    const arc = new THREE.CubicBezierCurve3(source, new THREE.Vector3(-2, dy * (2 + i * .46), -2),
      new THREE.Vector3(dx * 2.68, dy * 2.84, .71), end);
    const delay = arc.getLength() / 10, skew = delay * sin(2 * i);
    const image = k.star(k.root, .103); image.position.copy(end); k.dial(image, .24, 0, 30);
    const phase = `.38*time+.53+${(i * .54).toFixed(3)}*a+(${skew.toFixed(5)})*b`;
    echo(k, group(k.root, end.x, end.y, end.z), i, phase);
    k.mesh(k.root, new THREE.TubeGeometry(arc, 128, .074, 12), k.shader(`
      float d=abs(st.x-fract(${phase}));
      gl_FragColor=vec4(h+.19,.072+.52*pow(face,12.)+.83*exp(-31.*d));`));
    k.mesh(k.root, new THREE.TubeGeometry(arc, 128, .014, 6), k.shader(`gl_FragColor=vec4(h+.25,.82);`));
    return { arc, image, bead: k.star(k.root, .057), skew };
  });
  return (t, a, b, lock) => {
    lens.rotation.z = -.36 + .051 * t;
    paths.forEach(({ arc, bead, image, skew }, i) => {
      const phase = (.38 * t + .53 + a * i * .54 + b * skew + 2) % 1;
      arc.getPointAt(phase, bead.position);
      image.scale.setScalar(.81 + (.64 + lock) * phase ** 10);
    });
  };
}

function astroid(k: Kit): Drive {
  const axis = group(k.root); axis.rotation.x = -.44; k.ball(axis, .73, k.obsidian);
  const shell = k.mesh(axis, new THREE.PlaneGeometry(1, 1, 320, 64), k.shader(`
    float fold=pow(.5+.5*cos(st.y*119.38+time),8.);
    float edge=exp(-abs(st.y-.5)*67.);
    gl_FragColor=vec4(mix(h,vec3(.38,.57,1.),st.y),.046+.19*fold+edge+.19*pow(abs(cos(st.x*12.566)),28.));`, false,
  `float t=st.x*6.2831853,d=p.y*3.141593,r=2.69*cos(d);
    vec2 q=vec2(cos(t),sin(t)); p=vec3(q*q*q*r,sin(d)*1.44);`));
  const images = many(4, i => {
    const image = group(axis);
    echo(k, image, i, `(time*3.1+${i}.0*b*3.6)/6.2831853`);
    return { image, light: k.star(image, .133) };
  });
  k.dial(axis, 3.04, 0, 300);
  k.mesh(axis, new THREE.SphereGeometry(.92, 80, 48), k.glass);
  k.halo(axis, 4.51, 'h', '.86+lock');
  return (t, a, b) => {
    shell.rotation.z = t * .16 + .34;
    images.forEach(({ image, light }, i) => {
      const f = shell.rotation.z + i * PI / 2 + a * 1.58, phase = t * 3.1 + i * b * 3.6;
      image.position.set(2.69 * cos(f), 2.69 * sin(f), .49 * sin(b * 4 + i * PI));
      light.scale.setScalar(.69 + 1.16 * (.5 + .5 * cos(phase)) ** 4);
    });
  };
}

function pulsar(k: Kit): Drive {
  const field = group(k.root), magnetic = group(field), halo = group(k.root);
  field.rotation.z = -.38; magnetic.rotation.z = .47; halo.rotation.set(-1.15, 0, .34, 'ZXY');
  k.star(field, .48, true); k.dial(halo, 2.96, 0, 240); ring(halo, 2.69, .031, k.brass);
  for (const sign of [-1, 1]) {
    const cap = group(magnetic, 0, sign * .47);
    k.halo(cap, 2.13, 'mix(h,vec3(1.),.61)', '1.29');
    ring(cap, .147, .018, k.glass).rotation.x = PI / 2;
  }
  const pickup = k.star(halo, .096), reference = k.star(halo, .052, true);
  k.mesh(halo, new THREE.RingGeometry(.62, 2.67, 144), k.shader(`
    float r=length(local.xy),q=atan(local.y,local.x);
    float wave=fract(r*2.-time*(.8+.51*b)-a-.74*b);
    gl_FragColor=vec4(h,(.23+.46*sq(cos(q-time*2.12)))*line(wave-.5,14.)+.09*ruling(q*18.));`));
  const lines = k.shader(`gl_FragColor=vec4(mix(h,vec3(.24,.56,1.),.42),.11+.42*face*face);`);
  for (const r of [1.32, 2.11]) {
    const loop = new THREE.CatmullRomCurve3(many(65, i => {
      const q = .32 + (PI - .64) * i / 64;
      return new THREE.Vector3(r * sin(q) ** 3, r * sin(q) ** 2 * cos(q), 0);
    }));
    const g = new THREE.TubeGeometry(loop, 80, .009, 5);
    many(12, i => k.mesh(magnetic, g, lines).rotation.y = tau * i / 12);
  }
  for (const side of [-1, 1]) {
    const jet = group(magnetic); jet.rotation.z = side > 0 ? 0 : PI;
    for (const r of [.085, .34, .82]) {
      const cone = k.mesh(jet, new THREE.CylinderGeometry(r, .042, 3.12, 72, 1, true), k.shader(`
        float wave=.5+.5*sin(st.y*49.-time*(7.+b*6.));
        float strands=ruling(43.*st.x+st.y*1.6-time*.29);
        float shock=pow(wave,9.);
        gl_FragColor=vec4(mix(vec3(.23,.58,1.),h,st.y),(.14+.44*rim*rim+.28*strands+.46*shock)*(1.-st.y*st.y));`));
      cone.position.y = 1.56;
    }
  }
  return (t, a, b, lock) => {
    field.rotation.y = t * 2.12 + .36;
    magnetic.rotation.z = .47 + a * .64;
    const phase = field.rotation.y + a * tau + b * (1.35 * t + 1.2);
    pickup.position.set(2.72 * cos(phase), 2.72 * sin(phase), 0);
    reference.position.set(2.91 * cos(field.rotation.y), 2.91 * sin(field.rotation.y), 0);
    pickup.scale.setScalar(1 + .68 * lock);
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
const designs = new Map<string, [Design, Design]>([
  ['lens_focus', [['Caustic angle', 'Focal plane', .68, .39, funnel], ['Ring phase', 'Focus distance', .37, .72, barrels]]],
  ['gravity_slingshot', [['Launch angle', 'Thrust', .61, .44, k => sling(k, false)], ['Azimuth', 'Speed', .42, .69, k => sling(k, true)]]],
  ['exoplanet_transit', [['Period', 'Radius ratio', .69, .55, k => transit(k, false)], ['Phase', 'Inclination', .32, .74, k => transit(k, true)]]],
  ['binary_mass_scale', [['Orbit radius', 'Mass ratio', .56, .36, roche], ['Lever arm', 'Counterweight', .64, .48, balance]]],
  ['einstein_cross', [['Time delay', 'Cadence', .43, .73, cross], ['Caustic phase', 'Flash delay', .71, .44, astroid]]],
  ['pulsar_echo', [['Detector phase', 'Beat rate', .39, .62, pulsar], ['Phase', 'Period', .66, .34, ridges]]],
]);

export function createGravityOrbits3DConcept(minigameId: string, slot: Minigame3DVariantSlot): Minigame3DConceptRig | null {
  const design = designs.get(minigameId)?.[slot === 'b' ? 0 : 1];
  if (!design) return null;
  const [label, labelB, a, b, build] = design;
  const rig = createSurveyRig([label, labelB, a, b, k => build(optics(k))], 0);
  return rig && { ...rig, cameraPos: [0, 0, 10], fov: 37 };
}

import * as THREE from 'three';

export interface ArrivalCosmicRig {
  root: THREE.Group;
  update(t: number, voicePulse: number, zeissTint: number, reducedMotion: boolean): void;
  triggerFlare?: () => void;
  dispose(): void;
}

const { sin, cos, PI } = Math;
const tau = 2 * PI;
const surface = `
  varying vec3 P,N,V;
  void main(){
    P=position;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`;

const optics = `
  uniform sampler2D grain;
  uniform float time, cold, pulse, flash, age;
  varying vec3 P,N,V;
  float sq(float x){return x*x;}
  float bell(float x){return exp(-x*x);}
  vec3 gold(){return mix(vec3(1.,.57,.19),vec3(.14,.66,1.),cold);}
  vec3 ivory(){return mix(vec3(1.,.91,.73),vec3(.74,.97,1.),cold);}
  vec2 field(vec2 p){return texture2D(grain,p/256.).rg-.5;}
  vec2 mist(vec2 p){
    mat2 m=mat2(1.71,1.26,-1.26,1.71);
    vec2 f=.58*field(p);
    p=m*p; f+=.31*field(p+f);
    p=m*p; f+=.18*field(p-f);
    return f+.09*field(m*p);
  }
  // Premultiplied source-over keeps the same coverage over either sky canvas.
  vec4 light(vec3 c,float density){
    c=clamp(c,0.,1.);
    return vec4(c,clamp(max(density,max(c.r,max(c.g,c.b))),0.,1.));
  }
  float line(float d,float w){
    float px=max(.0001,.62*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }`;

function instrument() {
  const root = new THREE.Group();
  let seed = 1419;
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const grain = new THREE.DataTexture(Uint8Array.from({ length: 256 * 256 * 2 }, () => random() * 256),
    256, 256, THREE.RGFormat);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.magFilter = THREE.LinearFilter;
  grain.minFilter = THREE.LinearMipMapLinearFilter;
  grain.generateMipmaps = grain.needsUpdate = true;
  const uniforms = {
    grain: { value: grain }, time: { value: 0 }, cold: { value: 0 },
    pulse: { value: 0 }, flash: { value: 0 }, age: { value: 5 },
  };
  const resources = new Set<THREE.BufferGeometry | THREE.Material | THREE.Texture>([grain]);
  function shader(fragment: string, transparent = false, vertexShader = surface) {
    const m = new THREE.ShaderMaterial({
      uniforms, vertexShader, fragmentShader: optics + fragment,
      transparent, premultipliedAlpha: true, depthWrite: !transparent,
    });
    resources.add(m);
    return m;
  }
  function mesh(parent: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material, order = 0) {
    resources.add(geometry);
    const obj = new THREE.Mesh(geometry, material);
    obj.renderOrder = order;
    parent.add(obj);
    return obj;
  }
  function rig(animate: (time: number) => void): ArrivalCosmicRig {
    let last: number | undefined, start = -Infinity, pending = false;
    return {
      root,
      triggerFlare() { pending = true; },
      update(t, voicePulse, zeissTint, reducedMotion) {
        if (reducedMotion || (last !== undefined && last > t)) start = -Infinity;
        if (pending && !reducedMotion) start = t;
        pending = false;
        const age = Math.min(5, t - start);
        const dt = last === undefined || last > t ? 1 : t - last;
        last = reducedMotion ? undefined : t;
        uniforms.time.value = reducedMotion ? 0 : t;
        uniforms.cold.value = THREE.MathUtils.clamp(zeissTint, 0, 1);
        uniforms.pulse.value = reducedMotion ? 0 : THREE.MathUtils.damp(
          uniforms.pulse.value, THREE.MathUtils.clamp(voicePulse, 0, 1), 10, dt);
        uniforms.age.value = age;
        uniforms.flash.value = (.24 + .76 * THREE.MathUtils.smoothstep(age, 0, .2)) * Math.exp(-1.35 * age)
          * (1 - THREE.MathUtils.smoothstep(age, 3, 5));
        animate(uniforms.time.value);
      },
      dispose() {
        resources.forEach(r => r.dispose());
        resources.clear();
        root.removeFromParent().clear();
      },
    };
  }
  return { root, mesh, shader, rig, resources, random };
}

// A bowed, tapered blade. Round the cross-section before bending the long axis.
function basalt() {
  const geometry = new THREE.BoxGeometry(2, 2, 2, 48, 96, 24);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3(), foot = new THREE.Vector3();
  const box = new THREE.Vector3(.98, 3.28, .39);
  const inner = box.clone().subScalar(.145), low = inner.clone().negate();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).multiply(box);
    foot.copy(v).clamp(low, inner);
    v.sub(foot).setLength(.145).add(foot);
    const { x, y, z } = v, h = y / box.y;
    p.setXYZ(i, x * (1 - .16 * h * h + .072 * h) + .21 * h * h,
      y + x * (.21 + .12 * h), z + .34 * h * h - .11 * x * x);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const obsidian = `
  void main(){
    vec3 n=normalize(N), eye=normalize(V);
    float rim=1.-clamp(dot(n,eye),0.,1.);
    vec2 uv=vec2(P.x+.61*P.z-.019*P.y*P.y,P.y);
    vec2 drift=mist(uv*vec2(4.,1.1));
    float seam=uv.x+.041*drift.x+.009*field(uv*12.).x;
    float fibre=mist(vec2(seam*53.,uv.y*3.)).x;
    float glint=field(uv*vec2(99.,29.)).y;
    float face=.76+.36*n.x+.16*n.y;
    float vein=smoothstep(.22,.38,fibre+.28*drift.y);
    float rake=bell((seam-.25+.053*P.y)*2.)+.5*bell((seam+.67)*6.);
    vec3 c=vec3(.018,.021,.028)+vec3(.16,.17,.19)*face*(.38+drift.x+fibre+.25*glint)*(.22+rake);
    vec3 edge=mix(gold(),ivory(),.23+.18*n.y);
    c+=edge*(.08+.21*vein+.055*drift.x)*sq(rim)*(.8+.24*P.y);
    c+=edge*(.21+.74*sq(rim)+.36*drift.y)*sq(sq(rim));
    c+=gold()*(.075+.13*pulse+.3*flash)*vein*(.16+rake);
    float lip=abs(P.x-.0195*P.y*P.y)/(.98-.014*P.y*P.y+.021*P.y);
    c+=edge*pow(smoothstep(.86,1.,lip),2.)*(.12+.075*glint+.024*P.y);
    c+=ivory()*.37*smoothstep(.47,.95,n.y);
    gl_FragColor=vec4(c,1.);
  }`;

const ink = `
  void main(){
    float r=length(P.xy), a=atan(P.y,P.x)+time*.047;
    vec2 dir=vec2(cos(a),sin(a));
    // Integer Fourier modes close the stroke. Sample the turbulence on a circle
    // so the angular branch cut never runs through the ink.
    float swell=.48*sin(3.*a+.4)+.32*sin(7.*a-.8)+.20*cos(13.*a+time*.26);
    float nib=.5+.5*sin(5.*a+.7*sin(9.*a)+.15*time);
    float stroke=r-2.85-.15*swell-.056*cos(4.*a-time*.38)-.08*pulse-.18*flash;
    vec2 p=dir*(7.+stroke*4.);
    vec2 warp=mist(p+vec2(.12,-.09)*time);
    vec2 curl=mist(p*2.7+3.4*warp-.16*time);
    vec2 vapour=mist(6.6*p+3.1*curl+4.*warp);
    float d=stroke+.37*warp.x+.13*curl.y+.061*vapour.x;
    float width=.065+.31*sq(nib)+.09*(1.+swell);
    float load=smoothstep(-.36,.41,.42+swell+.64*warp.y);
    float strand=abs(d+.14*sin(6.*a+3.*warp.x)+.07*curl.x);
    float wash=bell(d/(width+.09))*(.73+warp.y+.51*curl.x);
    float soot=(1.-smoothstep(.24,.91,abs(d)/width+.32*vapour.y))*load;
    float lace=bell((strand-.24*width)*36.)+.47*bell((d-width)*56.);
    float smoke=bell((d+.19*curl.x)*2.3)*sq(.67+curl.x+.62*vapour.y);
    float lit=.56+.44*cos(a*3.+1.4*warp.y-time*.18);
    float echo=bell((stroke+.26+.047*warp.y)*48.)*(.25+.75*lit);
    float u=1.+.62*pulse+1.35*flash;
    vec3 c=gold()*(.37*smoke+.32*wash+.19*bell(stroke*2.))*u;
    c+=ivory()*(.64*lace*load+.49*echo+.52*smoke*lit)*u;
    c*=1.-.91*soot;
    c+=ivory()*bell((d+.59*width)*44.)*(.31+lit)*load*u;
    float fade=smoothstep(1.42,1.89,r)*(1.-smoothstep(3.77,4.27,r));
    gl_FragColor=light(c,.87*soot+.18*wash)*fade;
  }`;

const scaleArc = `
  void main(){
    float r=length(P.xy), a=atan(P.y,P.x);
    float span=abs(sin(a+.42));
    float arm=line(r-3.77,.006)+.4*line(r-3.94,.004);
    float tick=line(sin(72.*a),.12)*line(r-3.83,.028);
    float post=line(sin(12.*a),.022)*line(r-3.85,.092);
    float gate=1.-smoothstep(.57,.61,span);
    vec3 c=gold()*(.57*arm+.56*tick)+ivory()*.85*post;
    gl_FragColor=light(c*gate,0.);
  }`;

export function createAcousticMonolithRig(): ArrivalCosmicRig {
  const { root, mesh, shader, rig, resources, random } = instrument();
  const slab = mesh(root, basalt(), shader(obsidian));
  const orbit = new THREE.Group();
  root.add(orbit);
  mesh(orbit, new THREE.RingGeometry(1.4, 4.3, 192), shader(ink, true), 2);
  const scale = mesh(root, new THREE.RingGeometry(3.65, 4.05, 256), shader(scaleArc, true), 3);
  const halo = mesh(root, new THREE.CircleGeometry(4.8, 128), shader(`
    void main(){
      float r=length(P.xy);
      vec2 haze=mist(P.xy*.83+time*.036);
      float e=bell((r-2.85)*1.1)*(.18+.21*haze.x+.09*pulse+.24*flash);
      vec3 c=mix(gold(),ivory(),.45)*e+gold()*.085*bell(P.x*.66);
      gl_FragColor=light(c,0.)*(1.-smoothstep(3.6,4.75,r));
    }`, true), 1);
  halo.position.z = -1.6;

  const drops = new THREE.BufferGeometry();
  const data = new Float32Array(1500 * 3);
  for (let i = 0; i < data.length; i += 3) {
    const spread = random() - .5;
    data.set([tau * random(), 2.85 + spread * (i % 4 ? 1.4 : 3.6), random()], i);
  }
  drops.setAttribute('position', new THREE.BufferAttribute(data, 3));
  resources.add(drops);
  const dust = new THREE.Points(drops, shader(`
    varying float seed;
    void main(){
      float d=length(gl_PointCoord-.5)*2.;
      float soot=step(.92,seed);
      vec3 c=mix(gold(),ivory(),seed)*(.45+.55*seed)*(1.+pulse+flash);
      c*=mix(bell(d*2.4),.85*bell((d-.7)*7.),soot);
      gl_FragColor=light(c,soot)*(1.-smoothstep(.65,1.,d));
    }`, true, `
    uniform float time, pulse, flash;
    varying float seed;
    void main(){
      seed=position.z;
      float a=position.x-time*(.039+.017*seed);
      float r=position.y+.13*sin(6.*a+time*.34)+.18*flash+.08*pulse;
      vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),.33*sin(a*7.+seed*62.+time*.31),1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((27.+98.*pow(seed,18.))/-v.z,1.5,10.);
    }`));
  dust.renderOrder = 4;
  dust.frustumCulled = false;
  orbit.add(dust);
  return rig(t => {
    slab.rotation.set(.105 + .034 * sin(t * .23), -.46 + .12 * sin(t * .17), -.09, 'YXZ');
    slab.position.y = .07 * sin(t * .46);
    orbit.rotation.set(-.69 + .08 * sin(t * .12), .24 * cos(t * .16), .12, 'YXZ');
    scale.rotation.set(-.22, -.15, .16 + t * .026);
  });
}

// Analytic image-plane approximation. Trace the near sheet directly and
// compress successive images of the far sheet toward the photon orbit.
const horizon = `
  float plasma(vec2 p,float speed){
    vec2 eddy=mist(p*vec2(.81,.89)+vec2(speed,.07*time));
    p.y+=.57*eddy.x;
    vec2 f=mist(p*vec2(2.4,4.7)+vec2(1.7*speed,0.)+eddy);
    float lane=p.y+.058*f.x;
    float braid=field(vec2(p.x*5.+speed*3.,lane*62.)).x;
    float hot=.61+1.38*eddy.y+1.04*f.x+.49*braid;
    float phase=7.8*lane+1.3*eddy.y;
    float detail=1.-smoothstep(.75,2.4,fwidth(phase));
    return sq(max(0.,hot))+.47*mix(.24,bell(2.2*sin(phase)),detail);
  }
  vec3 radiance(float e){
    vec3 base=mix(vec3(1.,.39,.046),vec3(.047,.32,1.),cold);
    vec3 c=base*e+gold()*(.65*e*e)+ivory()*(.23*e*e*e);
    return 1.-exp(-c);
  }
  void main(){
    vec2 p=P.xy;
    float x=p.x, y=p.y;
    float r=length(p), side=x/max(r,.001);
    float edge=r-1.63;
    float shadow=1.-smoothstep(-.012,.012,edge);
    float beam=exp(-.62*side);
    float power=1.+.27*pulse+.78*flash;
    float upper=smoothstep(-.09,.09,y);
    float lean=.13+.022*sin(time*.096);
    // The projected half-height falls continuously into the flat disk wings.
    float b=2.86-.75*sq(x+.044);
    float lift=sqrt(.5*(b+sqrt(b*b+1.12)));
    float offset=mix(.89,1.,upper)*lift*(1.-smoothstep(1.63,3.8,abs(x)));
    float spread=lean+(.026+.087*upper)*min(1.,lift);
    float height=(abs(y)-offset)/spread;
    float orbit=length(vec2(x,height));
    float path=orbit-2.16;
    float farGate=smoothstep(-1.41,.03,height)*(1.-smoothstep(3.,5.12,orbit));
    float depth=exp(-.78*max(0.,path))*smoothstep(-.45,.09,path);
    float az=atan(x,max(.01,height));
    float plume=plasma(vec2(az*4.3+1.6*orbit,orbit*1.77),time*.48);
    float back=farGate*(.30+1.12*plume)*depth*mix(.68,1.04,upper);
    // Higher-order narrow echo just outside the capture radius.
    float echo=bell((edge-.125-.035*upper)*34.);
    float lensed=back+.154*echo*(.68+plume);
    float rim=line(edge,.009)*2.65+.74*exp(-abs(edge)*42.);
    float fog=exp(-abs(edge)*3.1)*.23+.085*bell((abs(y)-offset)*1.82);
    fog+=.19*bell(y*3.)*bell((abs(x)-2.5)*.84);
    float farLight=(lensed+fog)*(1.-shadow)+rim;
    // Near-side plasma sweeps across the lower chord of the black shadow.
    float h=(-y-.105*bell(.55*x))/lean;
    float radius=length(vec2(x,h));
    float d=radius-2.13;
    float theta=atan(x,max(.02,h));
    float strand=plasma(vec2(theta*4.-radius*1.89,radius*1.47),-.76*time);
    float veil=smoothstep(-.47,.16,h)*(1.-smoothstep(3.2,5.08,radius));
    float band=smoothstep(-.16,.04,d)*exp(-.95*max(0.,d));
    float front=veil*band*(.56+1.25*strand);
    float flare=exp(-abs(y+.37)*7.-sq(x*.26))*.31*smoothstep(.04,.31,-y);
    float bridge=bell((abs(x)-2.36)*2.1)*bell(y*4.);
    front+=bridge*(.28+.28*strand);
    float doppler=exp(-.66*x/max(radius,1.));
    float energy=farLight*beam+(front+flare)*doppler;
    vec3 c=radiance(energy*power);
    c+=gold()*.081*exp(-abs(y+.33)*3.3)*bell(x*.28)*smoothstep(.08,.26,-y);
    c+=ivory()*.135*bell((y+.35)*26.)*bell(x*.28);
    // Expanding phase fronts share the capture radius as their origin.
    float wave=edge-1.46*age;
    float metric=line(wave,.007)+.63*line(wave+.24,.006)+.31*line(wave+.49,.005);
    float envelope=smoothstep(.02,.24,edge)*(1.-smoothstep(2.,3.2,edge));
    c+=ivory()*metric*envelope*(.39+.22*sin(14.*r-time*2.+side*6.));
    float fade=1.-smoothstep(4.14,5.07,r);
    gl_FragColor=light(c,shadow+.63*front+.4*back)*fade;
  }`;

const alloy = `
  void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float brush=.066*sin(P.y*246.)/(1.+60.*fwidth(P.y));
    float key=bell(3.1*(ref.x+.54*ref.y+.26));
    float strip=bell(11.*(ref.y-.28*ref.x-.36));
    float rim=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 brass=mix(vec3(.94,.61,.23),vec3(.71,.61,.43),cold);
    vec3 c=brass*(.16+.75*key+brush+.47*rim)+ivory()*(1.17*strip+.36*rim);
    gl_FragColor=vec4(c,1.);
  }`;

function beacon(parent: THREE.Group, { mesh, shader }: ReturnType<typeof instrument>) {
  const probe = new THREE.Group();
  parent.add(probe);
  const metal = shader(alloy);
  const section = [[0,.13],[.12,.14],[.145,.17],[.13,.205],[.055,.23],[.043,.31],
    [.075,.33],[.069,.36],[.024,.374],[.009,.61],[0,.625]];
  for (const sign of [-1, 1]) {
    const cap = new THREE.LatheGeometry(section.map(([r,y]) => new THREE.Vector2(r, y)), 40);
    mesh(probe, cap, metal).rotation.z = sign > 0 ? 0 : PI;
  }
  mesh(probe, new THREE.TorusGeometry(.298, .015, 8, 96), metal).rotation.y = .54;
  mesh(probe, new THREE.TorusGeometry(.244, .011, 8, 96), metal).rotation.x = 1.18;
  mesh(probe, new THREE.OctahedronGeometry(.2), shader(`
    void main(){
      vec3 n=normalize(N), eye=normalize(V);
      vec3 ray=refract(-eye,n,.67);
      float edge=1.-abs(dot(n,eye));
      float glint=bell((ray.y+.36*ray.x+.21)*12.);
      float spark=bell(length(P.xy+.21*ray.xy)*15.);
      vec3 c=mix(vec3(.08,.38,.55),ivory(),glint)*(.5+edge);
      c+=ivory()*spark*(1.6+pulse+flash);
      gl_FragColor=light(c,.47+.51*edge);
    }`, true), 3).scale.y = 1.39;
  mesh(probe, new THREE.CircleGeometry(.81, 64), shader(`
    void main(){
      float r=length(P.xy);
      float e=.45*exp(-r*6.)+.34*exp(-min(abs(P.x),abs(P.y))*71.-r*4.);
      gl_FragColor=light(ivory()*e*(1.+pulse+flash*3.),0.)*(1.-smoothstep(.5,.8,r));
    }`, true), 4).position.z = .16;
  return probe;
}

export function createGargantuaTidalRig(): ArrivalCosmicRig {
  const kit = instrument();
  const { root, mesh, shader, rig } = kit;
  const plane = new THREE.Group();
  root.add(plane);
  mesh(plane, new THREE.CircleGeometry(5.1, 192), shader(horizon, true), 1);
  const probe = beacon(plane, kit);
  return rig(t => {
    plane.rotation.z = .218 + .027 * sin(t * .14);
    const a = 1.02 - t * .087;
    probe.position.set(3.72 * cos(a), -1.35 * sin(a), 3.46 * sin(a));
    probe.rotation.set(.24, .38 * sin(.53 * t), -.54 + t * .14);
    // Let the far side pass behind the lensed disk instead of through it.
    probe.renderOrder = sin(a) < 0 ? -1 : 2;
  });
}

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createAperture, createHull, tintColor, vernierGeometry } from './overseerExtraShots';

export type CosmicBackdropMode = 'title' | 'wake' | 'radio' | 'hibernation';
export type OverseerDiagramShot = 'none' | 'clock' | 'home' | 'net' | 'pair' | 'hull' | 'aperture';

export interface CosmicNebulaBackdrop {
  mesh: THREE.Mesh;
  update(params: { t: number; cold: number; exposure?: number; warmthBoost?: number }): void;
  dispose(): void;
}
interface GroupRig { root: THREE.Group; dispose(): void }
interface View { t: number; voiceLevel: number; az: number; el: number }
interface StageView extends View { mode: CosmicBackdropMode; reducedMotion: boolean }
export type CosmicSpectralMode = 'default' | 'infrared' | 'cherenkov' | 'solarized';

export interface FirstSignalRig extends GroupRig {
  update(params: StageView & { bloomProgress: number; hiddenByMap: boolean;
    zeissTint?: number; relayMintTint?: number; transparentComposite?: boolean;
    flareProgress?: number; spectralMode?: CosmicSpectralMode;
  }): { skyExposure: number };
}
export interface BronzeProbeRig extends GroupRig {
  update(params: StageView & { yawOffset: number; pitchOffset: number; spread: number; openAmount: number }): void;
}
export interface OrreryRig extends GroupRig {
  update(params: StageView & { expand: number; hiddenByMap: boolean }): void;
}
export interface OverseerDiagramsRig extends GroupRig {
  update(params: View & { shot: OverseerDiagramShot; age: number; zeissTint?: number }): { hidesPrimarySubject: boolean };
}

const { sin, cos, PI } = Math, tau = 2 * PI, ease = THREE.MathUtils.smoothstep;
const tintAmount = (value = 0) => THREE.MathUtils.clamp(value, 0, 1);
const mint = new THREE.Color(0x6fd6b6), cyan = new THREE.Color(0x86d2f2);
const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false };
function randomSequence() {
  let seed = 1419;
  return () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
}
function attach<T extends THREE.Object3D>(parent: THREE.Object3D, child: T, x = 0, y = 0, z = 0) {
  parent.add(child); child.position.set(x, y, z);
  return child;
}
function cleanup(root: THREE.Object3D) {
  return () => {
    const resources = new Set<THREE.BufferGeometry | THREE.Material | THREE.Texture>();
    root.traverse(o => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Points || o instanceof THREE.Sprite) {
        resources.add(o.geometry).add(o.material);
        for (const v of Object.values(o.material)) if (v instanceof THREE.Texture) resources.add(v);
      }
    });
    resources.forEach(r => r.dispose());
    root.removeFromParent().clear();
  };
}
const noise = `float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`;
const surface = `varying vec3 local,N,V;
  void main(){
    local=normal; N=normalMatrix*normal;
    vec4 q=modelViewMatrix*vec4(position,1.); V=-q.xyz;
    gl_Position=projectionMatrix*q;
  }`;
const plane = `varying vec2 p;
  void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

export function createCosmicNebulaBackdrop(): CosmicNebulaBackdrop {
  const u = { time: { value: 0 }, cold: { value: 0 }, exposure: { value: 1 }, warmth: { value: 0 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,
    fragmentShader: `${noise} varying vec2 p; uniform float time,cold,exposure,warmth;
      float stars(vec2 q,float threshold){
        vec2 cell=floor(q);
        vec2 d=(fract(q)-.18-.64*vec2(hash(cell+17.),hash(cell-8.)))/max(fwidth(q),vec2(.02));
        float r=dot(d,d),s=hash(cell);
        return smoothstep(threshold,1.,s)*(exp(-1.7*r)+.073*exp(-.12*r))*(.89+.11*sin(time*.45+s*1723.));
      }
      void main(){
        vec2 q=vec2(p.x,p.y-.29*p.x)*vec2(1.7,4.2);
        float fold=cloud(q*.61+time*.003); q.y+=1.8*fold-.92;
        float dust=cloud(q+fold*2.);
        float veil=exp(-abs(q.y)*.87)*pow(dust,2.)*(.25+cloud(q*4.3));
        vec3 hue=mix(vec3(.4,.126,.041),vec3(.027,.18,.27),cold)+warmth*vec3(.17,.064,.01);
        vec3 sky=vec3(.008,.009,.017)+hue*(veil+.059*exp(-dot(p,p)));
        sky+=mix(vec3(1.,.82,.61),vec3(.63,.87,1.),cold)*(stars(p*43.,.955)+.52*stars(p*98.,.974));
        // Keep one output level of dither through the fade, including sub-byte exposures.
        float jitter=(hash(gl_FragCoord.xy)-.5)*max(1./255.,.009*exposure);
        gl_FragColor=vec4(exposure>0.?exposure*sky+jitter:vec3(0.),1.);
      }`,
  }));
  mesh.renderOrder = -10; mesh.frustumCulled = false;
  return { mesh, dispose: cleanup(mesh), update({ t, cold, exposure = 1, warmthBoost = 0 }) {
    u.time.value = t; u.cold.value = cold; u.exposure.value = Math.max(0, exposure); u.warmth.value = warmthBoost;
  } };
}

function lights() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  [1, .52, .23, .115, .055, .025, .009, 0].forEach((a, i) => glow.addColorStop(i / 7, `rgba(255,255,255,${a})`));
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(canvas), quad = new THREE.PlaneGeometry(1, 1);
  return (parent: THREE.Object3D, size: number, color = 0xffae52, opacity = 1) => {
    const sprite = attach(parent, new THREE.Sprite(new THREE.SpriteMaterial({ ...additive, color, map, opacity })));
    sprite.geometry = quad; // Keep disposal local to this rig instead of freeing Three’s shared sprite quad.
    sprite.scale.setScalar(size); return sprite;
  };
}
function carrier(parent: THREE.Group, a: THREE.Vector3, b: THREE.Vector3, bend: THREE.Vector3, tint: THREE.Color, packets = false) {
  const arc = new THREE.QuadraticBezierCurve3(a, bend, b);
  const wire = attach(parent, new THREE.Line(new THREE.BufferGeometry().setFromPoints(arc.getPoints(96)),
    new THREE.LineBasicMaterial({ ...additive, color: 0xffbc75, opacity: .46 })));
  const light = lights(), spark = light(parent, .87, 0xffdf97);
  const echoes = packets ? [-1, 1].map(side => ({ side, sprite: light(parent, .28) })) : [];
  const tip = attach(spark, new THREE.Mesh(new THREE.SphereGeometry(.038, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffec })));
  const beam = tintColor(wire.material.color, tint), glow = tintColor(spark.material.color, tint), head = tintColor(tip.material.color, tint);
  const colors = packets ? new THREE.BufferAttribute(new Float32Array(wire.geometry.attributes.position.count * 3), 3) : null;
  if (colors) {
    wire.geometry.setAttribute('color', colors.setUsage(THREE.DynamicDrawUsage));
    wire.material.vertexColors = true;
  }
  return (phase: number, power: number, amount: number) => {
    beam(amount); glow(amount); head(.72 * amount);
    const position = .5 - .5 * cos(phase);
    arc.getPoint(position, spark.position);
    wire.material.opacity = .33 + .28 * power;
    spark.scale.setScalar(.78 + .45 * power);
    if (colors) {
      // Echoes follow the same phase as the bright bead, even as it reverses.
      const pulse = (.48 + .52 * sin(phase * 3) ** 2) * (.5 + 1.5 * power);
      spark.material.opacity = .62 + .25 * pulse;
      for (const { side, sprite } of echoes) {
        const t = position + side / 3;
        sprite.material.color.copy(spark.material.color);
        sprite.material.opacity = .6 * pulse * ease(Math.min(t, 1 - t), 0, .1);
        arc.getPoint(THREE.MathUtils.clamp(t, 0, 1), sprite.position);
      }
      for (let i = 0; i < colors.count; i++) {
        const d = i / (colors.count - 1) - position;
        const packet = pulse * Math.exp(-4 * d * d) * Math.exp(6 * (cos(3 * tau * d) - 1));
        colors.setXYZ(i, .72 + 1.6 * packet, .72 + 2.4 * packet, .72 + 3 * packet);
      }
      colors.needsUpdate = true;
    }
  };
}
function energy() { return { time: { value: 0 }, power: { value: 1 }, zeiss: { value: 0 }, spectral: { value: 0 }, composite: { value: false } }; }
// ONE + ONE blending. The brightest channel gives the least coverage needed for premultiplied light.
const emission = { ...additive, premultipliedAlpha: true };
const emit = `uniform bool composite;
  vec4 lightLayer(vec3 rgb,float opacity){
    if(!composite) return vec4(min(rgb,vec3(1.))*opacity,opacity*opacity);
    vec3 c=rgb*opacity;
    return vec4(c,min(1.,max(c.r,max(c.g,c.b))));
  }`;
function dust(parent: THREE.Group, uniforms: ReturnType<typeof energy>, count: number, inner: number, width: number) {
  const rand = randomSequence(), samples = new Float32Array(count * 3);
  for (let i = 0; i < samples.length; i += 3) {
    samples[i] = inner + width * rand() ** 1.65; samples[i + 1] = tau * rand();
    samples[i + 2] = (rand() - .5) * (.055 + .85 * rand() ** 5);
  }
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(samples, 3));
  const points = attach(parent, new THREE.Points(geo, new THREE.ShaderMaterial({
    ...emission, uniforms, vertexShader: `uniform float time,power,zeiss,spectral; varying vec3 heat; void main(){
        float r=position.x,a=position.y+time*1.73*pow(r,-1.5);
        float s=fract(position.y*743.71);
        vec4 v=modelViewMatrix*vec4(r*cos(a),r*sin(a),position.z,1.);
        vec3 ember=mix(vec3(.96,.24,.046),vec3(1.,.86,.52),s*s);
        vec3 base=mix(ember,mix(vec3(.36,.58,.82),vec3(.87,.95,1.),s*s),zeiss);
        if(spectral>2.5){
          base=vec3(.68,.62,.82)+vec3(.44,.40,.44)*cos(6.28318*(r*.24+a*.16+vec3(.04,.30,.62)));
        }else if(spectral>1.5){
          base=mix(vec3(.40,.68,1.35),vec3(.92,.62,1.38),s*s);
        }else if(spectral>0.5){
          base=mix(vec3(1.22,.22,.06),vec3(1.28,.86,.26),s*s);
        }
        heat=base*power*(.36-.17*cos(a))*(.25+.75*s);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((1.35+2.42*s*s)*length(modelViewMatrix[0].xyz)*15./max(.001,-v.z),1.,7.);
      }`,
    fragmentShader: `${emit} varying vec3 heat;
      void main(){ vec2 q=gl_PointCoord*2.-1.; gl_FragColor=lightLayer(heat,max(0.,exp(-5.*dot(q,q))-.007)); }`,
  })));
  points.frustumCulled = false; // The stored positions are cylindrical orbital elements.
  return points;
}

export function createFirstSignalBlackHole(): FirstSignalRig {
  const root = new THREE.Group(), system = attach(root, new THREE.Group()), primary = attach(system, new THREE.Group());
  const u = {
    ...energy(),
    companion: { value: false },
    tilt: { value: 0 },
    relayTint: { value: 0 },
    relayColor: { value: mint.clone().convertLinearToSRGB() },
    flare: { value: 0 },
    flareFlash: { value: 0 },
  };
  const palette = `uniform float zeiss,relayTint,spectral; uniform vec3 relayColor;
    vec3 spectralShift(vec3 c, float phase) {
      if (spectral < 0.5) return c;
      float y = dot(c, vec3(0.299, 0.587, 0.114));
      if (y < 1e-4) return vec3(0.0);
      if (spectral < 1.5) return mix(c, vec3(1.48, 0.25, 0.08) * y + vec3(1.25, 0.84, 0.22) * y * y, 0.84);
      if (spectral < 2.5) return mix(c, vec3(0.38, 0.72, 1.48) * y + vec3(0.84, 0.34, 1.32) * y * y, 0.85);
      vec3 irid = vec3(0.66, 0.58, 0.78) + vec3(0.46, 0.42, 0.44) * cos(6.28318 * (phase * 0.42 + vec3(0.04, 0.30, 0.62)));
      return mix(c, irid * y * 1.38 + vec3(1.18, 1.04, 0.96) * y * y * 0.55, 0.88);
    }
    vec3 tone(vec3 warm,vec3 ice){return mix(mix(warm,ice,zeiss),relayColor,relayTint);}
    // Cubic Doppler boost with a small chromatic shift before the spectral response.
    vec3 beam(float velocity){
      float g=.96/max(.001,1.-velocity);
      return g*g*g*(vec3(1.)+velocity*vec3(-.32,.56,1.34));
    }
    float gaussian(float x){return exp(-x*x);}`;
  const core = attach(primary, new THREE.Mesh(new THREE.SphereGeometry(1.5, 160, 96), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: surface, fragmentShader: `${palette} varying vec3 N,V; uniform float power; uniform bool composite;
      void main(){
        if(composite){gl_FragColor=vec4(0.,0.,0.,1.);return;}
        vec3 n=normalize(N); float limb=1.-clamp(dot(n,normalize(V)),0.,1.);
        float arc=pow(max(0.,dot(n.xy,vec2(-.8,.6))),22.);
        vec3 rim=tone(vec3(1.,.32,.04),vec3(1.,.73,.41))*pow(limb,12.)+arc*vec3(.62,.87,1.)*pow(limb,7.);
        gl_FragColor=vec4(power*spectralShift(rim,zeiss+.35),1.);
      }`,
  })));
  // A second image of the far disk bends around the poles. The lower image is compressed and fainter.
  const halo = attach(primary, new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShaderMaterial({
    ...emission, uniforms: u, vertexShader: `varying vec2 p; varying vec3 center,offset;
      void main(){
        float radius=max(1e-6,1.5*length(modelViewMatrix[0].xyz));
        center=modelViewMatrix[3].xyz/radius;
        offset=mat3(modelViewMatrix)*position/radius;
        p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`, fragmentShader: `${noise}${palette}${emit}
      varying vec2 p; varying vec3 center,offset;
      uniform float time,power,tilt,flare,flareFlash; uniform bool companion;
      float lensedSky(vec2 dir,float r,float px){
        // Point-lens equation in Einstein radii. Tangential magnification diverges
        // at the critical curve, while the radial footprint stays finite.
        float angle=time*.014+tilt*.25, beta=r-1./r;
        vec2 source=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*dir*beta;
        vec2 grid=source*7.5, cell=floor(grid);
        vec2 delta=fract(grid)-.23-.54*vec2(hash(cell+17.),hash(cell-8.));
        float seed=hash(cell+26.), width=.048+.038*seed;
        float variance=width*width+min(.016,36.*px*px);
        // Resolve the radial width independently of the stretched tangential image.
        float radial=dot(delta,source)/max(.001,beta);
        float star=smoothstep(.72,.99,seed)*exp(-(.45*dot(delta,delta)+.55*radial*radial)/variance);
        star*=width*inversesqrt(variance)*(1.-smoothstep(.18,.23,length(delta)));
        float veil=grain(vec2(beta*57.,source.y*3.))+grain(vec2(beta*106.,source.x*6.));
        return (star+.065*smoothstep(1.05,1.88,veil))*smoothstep(1.015,1.046,r)*(1.-smoothstep(1.52,1.95,r));
      }
      void main(){
        // Ray impact parameter keeps the echo just outside the projected sphere, including off-axis views.
        float r=length(cross(center,offset))/max(1e-6,length(center+offset));
        if(isOrthographic) r=length(offset.xy);
        float px=max(.0001,fwidth(r)), planeR=length(p)/1.5;
        if(r<.997||planeR>=3.9) discard;
        vec2 dir=p/max(.001,length(p));
        float x=max(0.,r-1.), gain=companion ? .85 : 1.;
        float f=.7*grain(dir*23.+x*3.-time*.11)+.3*grain(dir*112.+x*7.-time*.23);
        vec3 pearl=mix(vec3(.94,.71,.46),vec3(.42,.64,.86),smoothstep(.0,.48,x));
        vec3 c=tone(vec3(.94,.27,.055),pearl)*(.72*f*f*exp(-x*3.1/(.4+f))+.27*exp(-x*14.));
        if(r>1.015&&r<1.95) c+=vec3(.66,.84,1.)*lensedSky(dir,r,px);
        float upper=smoothstep(-.2,.2,dir.y);
        float stretch=mix(1.19,1.43,upper)+tilt*dir.y*.34;
        float b=r*length(dir/vec2(1.69,stretch))-1.;
        float streak=grain(vec2(b*116.,dir.x*3.+time*.17))+.42*grain(vec2(b*263.,dir.x*5.-time*.23));
        float arch=exp(-abs(b)*9.)*(.13+streak*streak)+.73*exp(-abs(b+.064)*140.)*(1.+.65*flareFlash);
        c+=tone(vec3(1.,.48,.15),vec3(.60,.81,1.))*arch*(.39+.61*upper)*smoothstep(.05,.46,abs(dir.y));
        // n=1 echo. The plunge launches two wavefronts from the approaching ISCO.
        float echo=gaussian((r-1.014)/max(.005,.68*px));
        float travel=acos(clamp(-dir.x,-1.,1.))/3.141593;
        float flash=flareFlash*(.3+2.6*gaussian((flare-.755-.156*travel)/.043));
        vec3 hot=mix(vec3(1.,.49,.18),vec3(.87,.97,1.),smoothstep(-.92,1.,-dir.x));
        hot=mix(hot,vec3(.48,1.,1.12),zeiss*.32+relayTint);
        if(companion){
          hot=mix(hot,vec3(.53,1.15,1.19),.54);
          c+=hot*(.28+.28*f)*gaussian((r-1.108)/max(.007,.58*px));
        }
        c+=hot*((1.32+.54*f+2.*flash)*echo+(.48+flash)*exp(-abs(x-.014)*39.));
        c+=vec3(.87,1.14,1.37)*pow(max(0.,dot(dir,vec2(-.8,.6))),32.)*exp(-x*35.)*(1.+flash);
        c=spectralShift(c*beam(-.19*dir.x*gain),r*1.45+.32*dir.y-.18*time-.18*dir.x);
        gl_FragColor=lightLayer(c*power*(1.-smoothstep(2.6,3.9,planeR)),1.);
      }`,
  })));
  const disk = attach(primary, new THREE.Group());
  attach(disk, new THREE.Mesh(new THREE.PlaneGeometry(11, 11), new THREE.ShaderMaterial({
    ...emission, uniforms: u, side: THREE.DoubleSide, forceSinglePass: true, vertexShader: plane,
    fragmentShader: `${noise}${palette}${emit} varying vec2 p; uniform float time,power,flare,flareFlash;
      // Crossfade two bounded Keplerian advections so the spiral never winds into subpixel noise.
      vec2 plasma(vec2 d,float r,float age,float resolution){
        float a=(1.73*age+6.)*inversesqrt(r*r*r);
        vec2 flow=mat2(cos(a),-sin(a),sin(a),cos(a))*d;
        float eddy=grain(flow*4.+r*2.);
        float k=r+.135*eddy+.038*grain(flow*12.+eddy*3.+r*5.);
        float wisp=grain(vec2(k*13.,flow.x*3.+flow.y*4.));
        float strand=grain(vec2(k*46.+wisp*2.,flow.y*7.-flow.x*4.));
        float field=gaussian((strand-.56)*9.);
        return vec2((.32+eddy)*wisp,mix(.18,field,resolution)*(.44+wisp));
      }
      void main(){
        float r=length(p), px=max(.0001,fwidth(r));
        if(r<1.35||r>=5.45) discard;
        vec2 d=p/r;
        float cycle=fract(time*.1), resolution=1.-smoothstep(.012,.13,px);
        vec2 flow=mix(plasma(d,r,10.*cycle,resolution),plasma(d,r,10.*fract(cycle+.5),resolution),
                      smoothstep(.0,.5,abs(cycle-.5)));
        float band=smoothstep(1.83,2.01,r)*(1.-smoothstep(2.1,5.45,r));
        float isco=gaussian((r-2.06)/clamp(.65*px,.047,.18))*(.62+flow.x+.84*flareFlash);
        float intensity=band*(.078+.91*flow.x*flow.x+.55*flow.y)+isco;
        float heat=clamp(.17+.64*intensity-.26*d.x,0.,1.);
        vec3 warm=mix(vec3(.71,.21,.055),vec3(1.,.75,.39),heat);
        vec3 ice=mix(vec3(1.,.79,.52),vec3(.49,.69,.88),smoothstep(2.,4.5,r));
        vec3 col=mix(warm,ice,zeiss)*intensity+vec3(.32,.44,.58)*isco*heat;
        if(flare>0.&&flare<1.){
          float plunge=smoothstep(.22,.85,flare), radius=4.65-3.45*pow(flare,1.15);
          float angle=flare*(7.4+6.*flare);
          // The radial discard excludes the origin. Wrap in the dark gap ahead of the knot.
          float lag=mod(angle-atan(p.y,p.x)+1.4,6.283185)-1.4;
          float dr=r-radius;
          float knot=gaussian(dr*(4.+4.*plunge))*gaussian(lag*(6.-3.*plunge));
          float stream=gaussian((dr-.21*lag-.024*lag*lag)*(8.+6.*plunge));
          stream*=smoothstep(-.12,.24,lag)*(1.-smoothstep(.65,1.4+3.1*plunge,lag))*exp(-.51*max(0.,lag));
          float env=smoothstep(0.,.11,flare)*(1.-smoothstep(.79,.99,flare))*(1.-smoothstep(5.,5.44,r));
          col+=mix(vec3(1.4,.92,.46),vec3(.78,1.15,1.45),zeiss)*(2.2*knot+stream*(.62+flow.x))*env;
        }
        col=spectralShift(col*beam(-.3*d.x*inversesqrt(r)),r*.62+.28*d.y+time*.14-.18*d.x);
        gl_FragColor=lightLayer(col*power,1.);
      }`,
  })));
  dust(disk, u, 18000, 1.86, 3.53);
  const moon = attach(system, new THREE.Group(), 2.08, 1.19, .26);
  const sibling = { ...u, companion: { value: true }, relayTint: { value: 0 } };
  const companion = attach(moon, new THREE.Mesh(core.geometry, core.material.clone()));
  const corona = attach(moon, new THREE.Mesh(halo.geometry, halo.material.clone()));
  companion.material.uniforms = corona.material.uniforms = sibling;
  moon.scale.setScalar(.32);
  const relay = attach(system, new THREE.Group());
  const transmit = carrier(relay, new THREE.Vector3(-.14, .72, .9), new THREE.Vector3(1.68, 1.45, .5), new THREE.Vector3(.55, 1.76, 1), mint, true);
  const point = attach(root, new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.ShaderMaterial({
    ...emission, depthTest: false, uniforms: { fade: { value: 1 }, composite: u.composite }, vertexShader: plane,
    fragmentShader: `${emit} varying vec2 p; uniform float fade; void main(){
        float r=length(p);
        float glow=2.3*exp(-1400.*r*r)+.49*exp(-7.*r)+exp(-124.*abs(p.y)-3.9*abs(p.x));
        gl_FragColor=lightLayer(vec3(1.,.81,.49)*glow,fade*(1.-smoothstep(1.,1.49,r)));
      }`,
  })));
  return { root, dispose: cleanup(root), update({ t, mode, voiceLevel, az, el, bloomProgress, hiddenByMap, reducedMotion,
    zeissTint, relayMintTint, transparentComposite = false, flareProgress = 0, spectralMode = 'default' }) {
    const sleep = mode === 'hibernation', pair = mode === 'radio', bloom = ease(bloomProgress, .15, 1);
    const time = reducedMotion ? 0 : t * (sleep ? .095 : 1), roll = (pair ? -.21 : .17) + az;
    const fp = tintAmount(flareProgress);
    u.flare.value = fp;
    u.flareFlash.value = Math.exp(-Math.pow((fp - .82) / .13, 2)) * (1 - ease(fp, .91, 1)) * ease(fp, .5, .7);
    u.spectral.value = spectralMode === 'infrared' ? 1 : spectralMode === 'cherenkov' ? 2 : spectralMode === 'solarized' ? 3 : 0;
    root.visible = !hiddenByMap; system.visible = bloom > 0;
    system.scale.setScalar(Math.max(.001, bloom) * (sleep ? .62 : 1));
    primary.scale.setScalar(pair ? .76 : 1);
    primary.position.set(pair ? -.72 : 0, pair ? -.36 : 0, 0);
    sibling.relayTint.value = pair ? tintAmount(relayMintTint) : 0;
    u.zeiss.value = tintAmount(zeissTint) * (1 - sibling.relayTint.value);
    // Draw the opaque silhouettes after foreground dust and disk light on transparent canvases.
    u.composite.value = core.material.transparent = companion.material.transparent = transparentComposite;
    core.renderOrder = companion.renderOrder = transparentComposite ? 1 : 0;
    u.time.value = time; u.power.value = ease(bloomProgress, .15, .41) * (sleep ? .55 : 1 + .43 * voiceLevel);
    u.tilt.value = .143 + .034 * sin(time * .17) - .094 * Math.tanh(el * 3);
    disk.rotation.set(PI / 2 + u.tilt.value, 0, roll, 'ZXY');
    halo.rotation.z = roll; moon.visible = relay.visible = pair;
    if (pair) transmit(time * 1.8, voiceLevel, sibling.relayTint.value);
    point.visible = bloomProgress < .43;
    point.material.uniforms.fade.value = 1 - ease(bloomProgress, .16, .43);
    return { skyExposure: hiddenByMap ? 1 : ease(bloomProgress, .15, .94) };
  } };
}

function ring<M extends THREE.Material>(parent: THREE.Object3D, r: number, tube: number, material: M) {
  return attach(parent, new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 192), material));
}
function vernier(parent: THREE.Group, radius: number, count: number, size: number, z = 0) {
  const geo = vernierGeometry(radius, count, size, z);
  return attach(parent, new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ ...additive, color: 0xffcd87, opacity: .8 })));
}
function brushedMetal() {
  const canvas = document.createElement('canvas'), rand = randomSequence();
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#d1c9ba'; ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 65536; i++) {
    ctx.fillStyle = rand() < .48 ? '#32211627' : '#fff8db43';
    ctx.fillRect(rand() * 1024, rand() * 1072 - 48, .3 + rand(), rand() ** 4 * 120);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return (color: number, roughness: number, metalness = .68) => new THREE.MeshStandardMaterial({
    color, roughness, metalness, map, roughnessMap: map, bumpMap: map, bumpScale: .024,
  });
}
function casting(parent: THREE.Group, material: THREE.Material, count: number, inner: number, outer: number,
  depth: number, gap: number, bevel: number, angle = 0, shadows = true) {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const shape = new THREE.Shape(), start = angle + tau * i / count + gap / 2, sweep = tau / count - gap;
    const taper = Math.min(gap * .22, sweep * .13);
    shape.absarc(0, 0, outer, start, start + sweep, false);
    shape.absarc(0, 0, inner, start + sweep - taper, start + taper, true);
    shape.closePath();
    const raw = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2,
      curveSegments: Math.max(2, Math.ceil(sweep * 16)) }).translate(0, 0, -depth / 2);
    const part = raw.index ? raw.toNonIndexed() : raw;
    if (part !== raw) raw.dispose();
    if (!part.hasAttribute('normal')) part.computeVertexNormals();
    const p = part.getAttribute('position'), uv = new THREE.BufferAttribute(new Float32Array(p.count * 2), 2);
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), y = p.getY(k);
      uv.setXY(k, Math.hypot(x, y) * .68 + p.getZ(k) * .42, Math.atan2(y, x) * 5 / tau);
    }
    parts.push(part.setAttribute('uv', uv));
  }
  const merged = mergeGeometries(parts);
  parts.forEach(g => g.dispose());
  if (!merged) throw new Error('Incompatible probe casting geometry');
  const mesh = attach(parent, new THREE.Mesh(merged, material));
  mesh.receiveShadow = mesh.castShadow = shadows;
  return mesh;
}

export function createBronzeEclipseProbe(): BronzeProbeRig {
  const root = new THREE.Group(), outer = attach(root, new THREE.Group()), middle = attach(root, new THREE.Group());
  const inner = attach(root, new THREE.Group()), metal = brushedMetal(), glow = lights(), u = energy();
  const basalt = metal(0x342e2c, .73, .36), bronze = metal(0xb87541, .47), gold = metal(0xffcc89, .36);
  const beam = new THREE.MeshBasicMaterial({ color: 0xffca70, toneMapped: false });
  casting(outer, basalt, 3, 2.49, 3.43, .52, .13, .036);
  casting(outer, bronze, 3, 2.56, 3.34, .61, .15, .022);
  casting(outer, gold, 3, 3.06, 3.33, .67, .16, .014);
  casting(outer, basalt, 3, 2.73, 2.99, .66, .16, .009);
  casting(outer, bronze, 3, 2.63, 3.71, .35, tau / 3 - .064, .012, PI / 3);
  vernier(outer, 2.974, 540, .223, .346);
  ring(outer, 2.435, .014, beam);
  ring(outer, 3.78, .012, gold);
  for (const [frame, radius, count] of [[middle, 1.92, 6], [inner, 1.44, 9]] as const) {
    casting(frame, basalt, count, radius, radius + .29, .32, .06, .016);
    casting(frame, gold, count, radius, radius + .082, .36, .083, .009);
    casting(frame, bronze, count * 3, radius + .12, radius + .27, .347, .018, .006);
    vernier(frame, radius + .26, count * 40, .14, .185);
    ring(frame, radius - .044, .011, beam);
  }
  const lens = attach(root, new THREE.Mesh(new THREE.SphereGeometry(1.24, 96, 64), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: surface, fragmentShader: `${noise}
      varying vec3 N,V; uniform float time,power;
      void main(){
        vec3 n=normalize(N); vec2 p=n.xy+vec2(.09,0.);
        float r=length(p),d=abs(r-.55),f=cloud(p*12.-time*.23);
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        float fire=.014/(d+.009)+smoothstep(.54,.56,r)*exp(-d*6.)*f*f*2.;
        vec3 c=vec3(1.,.51,.13)*(fire*(.47+f)+pow(rim,3.)+.31*exp(-abs(r-.72)*180.));
        gl_FragColor=vec4(vec3(.012,.009,.017)+power*c,1.);
      }`,
  })));
  const glint = glow(root, 1, 0xffdc90), lamp = attach(root, new THREE.PointLight(0xffa455, 17, 5));
  const inverse = new THREE.Quaternion();
  dust(root, u, 2800, 1.32, 3.08).rotation.x = .84;
  return { root, dispose: cleanup(root), update({ t, mode, voiceLevel, az, el, yawOffset, pitchOffset, spread, openAmount, reducedMotion }) {
    const sleep = mode === 'hibernation', time = reducedMotion ? 0 : t * (sleep ? .16 : 1), radio = mode === 'radio';
    root.rotation.set(el + pitchOffset - (radio ? .34 : 0), az + yawOffset + (radio ? 1.3 : 0), radio ? .37 : -.42, 'YXZ');
    root.scale.setScalar(sleep ? .68 : 1);
    outer.rotation.z = .27 + time * .031;
    middle.rotation.set(.41 + .16 * sin(time * .21), .63, -.087 * time);
    inner.rotation.set(-.35, .28 * cos(time * .3), time * .16);
    outer.position.z = -spread; middle.position.z = spread * .61; inner.position.z = spread * 1.58;
    middle.scale.setScalar(1 + .14 * openAmount); inner.scale.setScalar(1 + .21 * openAmount);
    lens.scale.setScalar(1 + .19 * openAmount);
    u.time.value = time; u.power.value = sleep ? .53 : 1 + .59 * voiceLevel;
    lamp.intensity = 17 * u.power.value;
    glint.position.set(-.65, 0, 1.21).multiplyScalar(lens.scale.x).applyQuaternion(inverse.copy(root.quaternion).invert());
    glint.scale.set(4.4, .073, 1);
    glint.material.opacity = .76 * u.power.value;
  } };
}

function beacons(parent: THREE.Object3D, sites: THREE.Vector3[], color: number) {
  attach(parent, new THREE.Points(new THREE.BufferGeometry().setFromPoints(sites), new THREE.ShaderMaterial({
    ...additive, uniforms: { tint: { value: new THREE.Color(color) } },
    vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=170./gl_Position.w;}`,
    fragmentShader: `uniform vec3 tint; void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,exp(-125.*r*r)+.49*exp(-19.*r*r));}`,
  })));
}
const brass = () => new THREE.MeshStandardMaterial({ color: 0xe9aa5c, metalness: .64, roughness: .33 });
export function createOrreryGlobe(): OrreryRig {
  const root = new THREE.Group(), bronze = brass(), glow = lights(), u = energy();
  const globe = attach(root, new THREE.Mesh(new THREE.SphereGeometry(1.91, 128, 80), new THREE.ShaderMaterial({
    uniforms: u, vertexShader: surface, fragmentShader: `${noise}
      varying vec3 local,N,V; uniform float power;
      float rule(float x){
        float w=max(.0001,fwidth(x));
        return (1.-smoothstep(.0,.91*w,abs(fract(x+.5)-.5)))*(1.-smoothstep(.19,.62,w));
      }
      void main(){
        vec3 p=normalize(local),n=normalize(N);
        float h=.61*cloud(p.xy*3.3+p.z*2.)+.39*cloud(p.zy*5.2-p.x*2.);
        float land=smoothstep(.486,.511,h);
        float grid=max(rule(atan(p.z,p.x+1e-5)*5.729578),rule(asin(clamp(p.y,-1.,1.))*5.729578));
        float sun=.42+.58*max(0.,dot(n,normalize(vec3(-.72,.6,.51))));
        vec3 c=mix(vec3(.012,.065,.123),vec3(.047,.37,.43),land)*sun;
        c+=vec3(.19,.56,.58)*(.42*grid+.72*land*rule(h*31.)+.64*exp(-175.*abs(h-.5)));
        float rim=1.-clamp(dot(n,normalize(V)),0.,1.);
        gl_FragColor=vec4(c+vec3(.35,.8,1.)*pow(rim,3.)*power,1.);
      }`,
  })));
  const moon = attach(root, globe.clone(), 3.38, -.43, 1.2);
  moon.scale.setScalar(.41);
  ring(moon, 2.45, .046, bronze).rotation.x = 1.09;
  const sites = Array.from({ length: 47 }, (_, i) =>
    new THREE.Vector3().setFromSphericalCoords(1.944, Math.acos(1 - (2 * i + 1) / 47), i * 2.39996));
  beacons(globe, sites, 0xacfaff);
  const frames = Array.from({ length: 4 }, (_, i) => {
    const frame = attach(root, new THREE.Group()), radius = 2.23 + i * .398;
    ring(frame, radius, i % 2 ? .024 : .05, bronze);
    ring(frame, radius - .09, .009, bronze);
    vernier(frame, radius + .08, 360, .205);
    const bead = attach(frame, new THREE.Mesh(new THREE.SphereGeometry(.094, 20, 12), bronze), radius);
    glow(bead, 1.04, i % 2 ? 0xffb560 : 0x82e6ff);
    return frame;
  });
  return { root, dispose: cleanup(root), update({ t, mode, voiceLevel, az, el, expand, hiddenByMap, reducedMotion }) {
    const radio = mode === 'radio', sleep = mode === 'hibernation', time = reducedMotion ? 0 : t * (sleep ? .16 : 1);
    root.visible = !hiddenByMap;
    root.scale.setScalar(sleep ? .68 : radio ? .81 : .95);
    root.rotation.set(el + .17, az + .19, .45, 'ZXY');
    u.power.value = 1 + .6 * voiceLevel;
    globe.rotation.y = time * .082;
    globe.scale.setScalar(1 - .42 * expand);
    moon.visible = radio; moon.rotation.y = -.14 * time;
    frames.forEach((frame, i) => {
      frame.rotation.set(.44 + 1.04 * i + .21 * sin(time * .23 + i), i * .55 + time * .05, time * (i % 2 ? -.14 : .09) + i * 1.8, 'YXZ');
      frame.position.z = (i - 1.5) * expand * .78;
    });
  } };
}

const diagramOptics = { attach, additive, casting, ring, vernier, cyan };
export type DiagramOptics = typeof diagramOptics;
export function createOverseerDiagrams(): OverseerDiagramsRig {
  const root = new THREE.Group(), clock = attach(root, new THREE.Group()), home = attach(root, new THREE.Group());
  const net = attach(root, new THREE.Group()), pair = attach(root, new THREE.Group()), glow = lights(), bronze = brass();
  const hull = createHull(root, diagramOptics), aperture = createAperture(root, diagramOptics);
  const wire = new THREE.MeshBasicMaterial({ ...additive, color: 0xffba70, opacity: .63 });
  function star(parent: THREE.Object3D, r: number, x: number, color = 0xffefbb, tint = 0xff9239) {
    const body = attach(parent, new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), new THREE.MeshBasicMaterial({ color })), x);
    glow(body, r * 18, tint); return body;
  }
  const tintTicks = tintColor(vernier(clock, 4.52, 420, .427).material.color, cyan), tintWire = tintColor(wire.color, cyan);
  for (const r of [3.99, 4.065, 4.56, 4.62]) ring(clock, r, .006, wire);
  const hand = attach(clock, new THREE.Group());
  attach(hand, new THREE.Mesh(new THREE.BoxGeometry(1.05, .016, .023), wire), 4.07);
  star(hand, .065, 4.33);
  clock.traverse(o => {
    o.renderOrder = 8;
    if (o instanceof THREE.Mesh || o instanceof THREE.Line || o instanceof THREE.Sprite) o.material.depthTest = false;
  });
  const orbit = new THREE.MeshBasicMaterial({ ...additive, color: 0xffc47a, opacity: .53 });
  star(home, .262, -1.17); star(home, .204, 1.19, 0xffd690);
  const paths = [[-1.17, .58], [-1.17, .94], [-1.17, 1.28], [1.19, .72], [1.19, 1.15], [0, 2.86], [0, 3.53]];
  const tracks = paths.map(([x, r], i) => {
    const track = ring(home, r, .007, orbit);
    track.position.x = x; track.rotation.x = .78 + .13 * sin(i); track.scale.y = .87;
    return track;
  });
  const planet = star(tracks[1], .071, 0, 0x87edff, 0x38afff);
  const shell = new THREE.IcosahedronGeometry(3.88, 3);
  const netTint = new THREE.Color(1, .51, .18), tintNet = tintColor(netTint, cyan.clone().convertLinearToSRGB());
  attach(net, new THREE.LineSegments(new THREE.WireframeGeometry(shell), new THREE.ShaderMaterial({
    ...additive, uniforms: { tint: { value: netTint } }, vertexShader: `varying float depth; void main(){
        depth=.5+.5*(normalMatrix*normalize(position)).z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`, fragmentShader: `varying float depth; uniform vec3 tint;
      void main(){gl_FragColor=vec4(tint,.055+.31*depth*depth);}`,
  })));
  const nodes = new Map<string, THREE.Vector3>(), positions = shell.getAttribute('position');
  for (let i = 0; i < positions.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(positions, i);
    nodes.set(v.toArray().map(n => Math.round(n * 1000)).join(), v);
  }
  shell.dispose();
  beacons(net, [...nodes.values()], 0xffe6aa);
  const a = new THREE.Vector3(-2.39, -.9, 0), b = new THREE.Vector3(2.39, .9, 0);
  const pulse = carrier(pair, a, b, new THREE.Vector3(), cyan);
  const gimbals = [a, b].flatMap(p => {
    const probe = attach(pair, new THREE.Group(), p.x, p.y);
    star(probe, .128, 0);
    return [.32, .47, .55, .81].map(r => ring(probe, r, .029, bronze));
  });
  return { root, dispose: cleanup(root), update(view) {
    const { shot, t, age, az, el, voiceLevel } = view, tint = tintAmount(view.zeissTint);
    hull.root.visible = shot === 'hull'; aperture.root.visible = shot === 'aperture';
    if (hull.root.visible) hull.update(view, tint);
    if (aperture.root.visible) aperture.update(view, tint);
    tintTicks(tint); tintWire(tint); tintNet(tint);
    clock.visible = shot === 'clock'; pair.visible = shot === 'pair';
    net.visible = shot === 'net'; home.visible = net.visible || shot === 'home';
    hand.rotation.z = PI / 2 - age * .43;
    clock.rotation.set(.075 * sin(el), .12 * sin(az), -.018 * t);
    home.rotation.set(el + .12, az + .32 * sin(t * .21), .23);
    planet.position.set(.94 * cos(t * .63), .94 * sin(t * .63), 0);
    net.rotation.set(el + .28, az + t * .086, t * .041);
    pair.rotation.set(el + .1 * sin(t * .42), az + .28 * sin(t * .27), 0);
    gimbals.forEach((g, i) => g.rotation.set(t * (i % 2 ? -.29 : .34) + i, .3 + .28 * (i % 4), t * .16));
    pulse(age * 2.42, voiceLevel, tint);
    return { hidesPrimarySubject: home.visible || pair.visible || hull.root.visible };
  } };
}

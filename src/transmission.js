import * as T from 'three'

const tau = Math.PI * 2
const { sin, cos } = Math
const smooth = (a, b, t) => T.MathUtils.smoothstep(t, a, b)
const noise = `
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
`
function object(parent, geometry, material, x = 0, y = 0, z = 0) {
  const child = new T.Mesh(geometry, material)
  parent.add(child)
  child.position.set(x, y, z)
  return child
}

// A projected star field uses the same asymmetric frustum as the telescope.
// It stays behind the diagrams even when their camera dives forward.
function sky(parent) {
  const sky = object(
    parent,
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthWrite: false,
      depthTest: false,
      uniforms: {
        cold: { value: 0 },
        exposure: { value: 1 },
        time: { value: 0 },
      },
      vertexShader: `
      varying vec2 plane;
      void main(){
        plane=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }
    `,
      fragmentShader: `
      varying vec2 plane;
      uniform float cold,exposure,time;
      ${noise}
      void main(){
        vec2 p=plane;
        float r=length(p);
        vec2 jet=vec2(p.x,p.y-.26*p.x);
        vec2 q=jet*vec2(2.1,5.1)+time*.009;
        float haze=noise(q)*.61+noise(q*3.1)*.26+noise(q*8.)*.13;
        float light=exp(-r*r)*.34+exp(-abs(jet.y)*2.)*haze;
        vec3 col=mix(vec3(.20,.057,.019),vec3(.019,.094,.145),cold)*light;
        if(cold>.5){
          vec2 n=abs(fract(p*6.+.5)-.5);
          float grid=1.-smoothstep(.0,.011,min(n.x,n.y));
          col+=vec3(.07,.22,.33)*(grid*.28+.22)*exp(-r*.72);
        }
        vec2 tile=p*80.;
        float seed=hash(floor(tile));
        vec2 local=fract(tile)-.5;
        float stars=step(.987,seed)*exp(-dot(local,local)*65.)*(.44+.36*sin(seed*14056.+time*.62));
        col+=stars*mix(vec3(1.,.79,.52),vec3(.64,.88,1.),cold);
        col+=vec3(hash(gl_FragCoord.xy)-.5)*.032;
        gl_FragColor=vec4(vec3(.018,.012,.02)+exposure*col,1.);
      }
    `,
    }),
  )
  sky.renderOrder = -10
  sky.frustumCulled = false
  return sky.material.uniforms
}

const varyUV = `
  varying vec2 v;
  void main(){
    v=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
function halo(parent, size, color) {
  return object(
    parent,
    new T.PlaneGeometry(size, size),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { color: { value: new T.Color(color) } },
      vertexShader: varyUV,
      fragmentShader: `varying vec2 v;uniform vec3 color;
      void main(){
        float r=length(v);
        float st=exp(-abs(v.y)*190.-abs(v.x)*6.);
        gl_FragColor=vec4(color*(exp(-r*7.)+st),1.);
      }`,
    }),
  )
}

// First Signal. The limb, orbiting grains and dust plane are separate objects.
// The front half of the stream occulting the black sphere can be seen edge-on.
function signal(parent) {
  const eclipse = new T.Group()
  parent.add(eclipse)
  const uniforms = {
    time: { value: 0 },
    power: { value: 0 },
    density: { value: 0 },
  }
  const core = object(
    eclipse,
    new T.SphereGeometry(1.56, 96, 64),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec3 n;
      void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 n;uniform float power;
      void main(){
        float z=normalize(n).z;
        vec3 color=vec3(.018,.009,.014)+vec3(.84,.24,.051)*pow(max(0.,1.-z),8.)*(1.+power);
        gl_FragColor=vec4(color,1.);
      }`,
    }),
  )
  const corona = object(
    eclipse,
    new T.PlaneGeometry(13, 13),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: varyUV,
      fragmentShader: `varying vec2 v; uniform float time,power;
      ${noise}
      void main(){
        vec2 p=v/.24;
        float r=length(p),a=atan(p.y,p.x);
        vec2 ray=p/max(r,.001);
        float f=noise(ray*16.+r*2.-time*.23)*.56+noise(ray*58.+r*7.-time*.3)*.29+noise(ray*157.-time*.6)*.15;
        float edge=max(0.,r-1.);
        float d=edge/(.14+.93*f);
        float crescent=.91+.45*cos(a-2.37-time*.14);
        vec3 dust=vec3(.91,.23,.033)*exp(-d*2.7)*f*crescent;
        dust+=vec3(1.,.5,.16)*exp(-d*11.)*(.47+f);
        dust+=vec3(1.,.94,.72)*exp(-edge*78.)*1.6;
        dust+=vec3(.69,.32,.11)*exp(-abs(r-1.24)*320.)*.63;
        gl_FragColor=vec4(dust*(1.+power*.75)*(1.-smoothstep(3.,4.,r)),1.);
      }`,
    }),
  )
  const disk = new T.Group()
  eclipse.add(disk)
  object(
    disk,
    new T.PlaneGeometry(11, 11),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader: varyUV,
      fragmentShader: `varying vec2 v;uniform float density,time,power;
      ${noise}
      void main(){
        float r=length(v);
        float a=atan(v.y,v.x)+time*.05;
        float edge=smoothstep(.33,.37,r)*(1.-smoothstep(.44,.9,r));
        float strands=noise(vec2(r*190.,sin(a)*2.))+noise(vec2(r*500.,cos(a)*1.5))*.45;
        float glow=edge*pow(strands,3.)+exp(-160.*abs(r-.38))*.7;
        vec3 hue=mix(vec3(.94,.31,.06),vec3(1.,.83,.5),glow*.52);
        gl_FragColor=vec4(hue*glow*density*(1.+power*.46),1.);
      }`,
    }),
  )
  const grains = []
  for (let i = 0; i < 16500; i++) {
    const a = tau * Math.random(),
      r = 1.89 + Math.random() ** 1.7 * 3.3
    grains.push(
      r * cos(a),
      r * sin(a),
      (Math.random() - 0.5) * (0.068 + Math.random() ** 5 * 0.75),
    )
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(grains, 3))
  const grit = new T.Points(
    geo,
    new T.PointsMaterial({
      color: 0xffbb60,
      size: 0.016,
      depthWrite: false,
      blending: T.AdditiveBlending,
      transparent: true,
    }),
  )
  disk.add(grit)
  const point = halo(parent, 1.9, 0xffd0a6)
  const flash = halo(eclipse, 3.8, 0xffc690)
  const moon = object(parent, core.geometry, core.material)
  const second = object(moon, corona.geometry, corona.material)
  const spark = halo(parent, 0.82, 0xffd0a6)

  return (t, mode, age, first, secondLine, fixed, level, az, el, map) => {
    // Make the initial blackness deliberate while never delaying the next line.
    const progress = fixed
      ? 0.58
      : first
        ? 0.005 + 0.34 * smooth(1.45, 8.5, age) + 0.17 * smooth(8, 15, age)
        : secondLine
          ? 0.33 + 0.45 * smooth(0, 6.8, age)
          : 1
    const reveal = first ? smooth(0.6, 6.9, age) : 1
    const pair = mode === 'radio'
    const size = mode === 'end' ? 0.55 : pair ? 0.77 : 1
    point.visible = first && !fixed
    point.position.z = 0.29
    point.scale.setScalar(1 + level * 0.38)
    point.material.uniforms.color.value.setScalar(1 - smooth(1.45, 3.3, age))
    eclipse.visible = !map && (!first || age > 1.45 || fixed)
    eclipse.scale.setScalar(progress * size)
    eclipse.position.set(pair ? -0.62 : 0, pair ? -0.3 : 0, 0)
    uniforms.time.value = t
    uniforms.power.value = level
    uniforms.density.value = map ? 0 : reveal
    grit.material.opacity = 0.66 * reveal
    disk.rotation.set(
      1.34 + 0.076 * sin(t * 0.17) + el,
      0.08 * sin(t * 0.15) + az,
      pair ? -0.25 : 0.19,
      'ZXY',
    )
    grit.rotation.z = t * 0.071
    const a = 2.3 + sin(t * 0.19) * 0.36
    flash.position.set(cos(a) * 1.58, sin(a) * 1.58, 0.42)
    moon.visible = spark.visible = pair
    if (pair) {
      moon.scale.setScalar(0.32)
      moon.position.set(1.95, 0.99 + sin(t * 0.35) * 0.24, 0.4)
      second.position.z = 0
      spark.position.lerpVectors(
        eclipse.position,
        moon.position,
        (1 - cos(t * 2.1)) * 0.5,
      )
      spark.position.z = 1.65
    }
    return first ? 0.04 + 0.96 * reveal : 1
  }
}

// Orrery. A cartographer's globe inside articulated brass meridians. The
// luminous contours follow the rotating globe rather than the camera.
function chart(parent) {
  const mount = new T.Group()
  parent.add(mount)
  const bronze = new T.MeshStandardMaterial({
    color: 0xd9a660,
    roughness: 0.36,
    metalness: 0.61,
  })
  const ivory = new T.MeshBasicMaterial({ color: 0xc2ecff })
  const filament = new T.MeshBasicMaterial({
    color: 0x79dffb,
    transparent: true,
    opacity: 0.59,
    depthWrite: false,
  })
  const globe = object(
    mount,
    new T.SphereGeometry(1.94, 96, 64),
    new T.ShaderMaterial({
      uniforms: { power: { value: 0 } },
      vertexShader: `
      varying vec3 local,n;
      void main(){
        local=normal; n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      varying vec3 local,n; uniform float power;
      ${noise}
      float rule(float x,float width){
        return 1.-smoothstep(.0,width*fwidth(x),abs(fract(x+.5)-.5));
      }
      void main(){
        vec3 p=normalize(local);vec3 normal=normalize(n);
        vec2 uv=vec2(atan(p.z,p.x),asin(p.y));
        vec2 m=vec2(p.x+p.z*.55,p.y+p.z*.21)*3.;
        float height=.62*noise(m)+.24*noise(m*3.2)+.09*noise(m*9.3)+.05*noise(m*27.);
        float night=1.-smoothstep(.49,.54,height);
        float sun=max(.0,dot(normal,normalize(vec3(-.72,.63,.36))));
        vec3 color=mix(vec3(.067,.41,.49),vec3(.014,.059,.11),night)*(.29+sun*.86);
        color+=vec3(.11,.29,.32)*rule(height*18.,1.)*(1.-night);
        float grid=max(rule(uv.x*3.81971863,1.),rule(uv.y*3.81971863,1.));
        color+=vec3(.11,.26,.33)*grid;
        color+=vec3(.44,.82,.97)*pow(max(0.,1.-normal.z),3.7);
        float lights=step(.956,hash(floor(uv*149.)))*(1.-night);
        color+=vec3(1.,.71,.31)*lights*(.66+power);
        gl_FragColor=vec4(color,1.);
      }
    `,
    }),
  )
  const ring = (root, r, t, material) =>
    object(root, new T.TorusGeometry(r, t, 7, 192), material)
  const axle = object(
    mount,
    new T.CylinderGeometry(0.018, 0.018, 8.35, 12),
    bronze,
  )
  for (const k of [-1, 1]) {
    object(axle, new T.SphereGeometry(0.119, 24, 16), bronze, 0, k * 3.86)
    object(
      axle,
      new T.ConeGeometry(0.072, 0.55, 12),
      ivory,
      0,
      k * 4.05,
    ).rotation.z = k > 0 ? 0 : Math.PI
  }
  const lines = new T.Group()
  mount.add(lines)
  for (let i = 0; i < 6; i++)
    ring(lines, 2.09, 0.009, filament).rotation.y = (i * Math.PI) / 6
  const frames = []
  for (let i = 0; i < 4; i++) {
    const radius = 2.31 + i * 0.39
    const frame = new T.Group()
    mount.add(frame)
    frames.push(frame)
    ring(frame, radius, i % 2 === 0 ? 0.054 : 0.023, bronze)
    ring(frame, radius - 0.076, 0.01, ivory)
    ring(frame, radius + 0.078, 0.006, filament)
    const ticks = []
    for (let n = 0; n < 180; n++) {
      const a = (n * tau) / 180
      const length = n % 15 === 0 ? 0.21 : n % 5 === 0 ? 0.13 : 0.052
      for (const r of [radius + 0.052, radius + 0.052 + length])
        ticks.push(cos(a) * r, sin(a) * r, 0)
    }
    const tickGeo = new T.BufferGeometry()
    tickGeo.setAttribute('position', new T.Float32BufferAttribute(ticks, 3))
    frame.add(
      new T.LineSegments(tickGeo, new T.LineBasicMaterial({ color: 0xecc88e })),
    )
    const satellite = object(
      frame,
      new T.SphereGeometry(i % 2 ? 0.12 : 0.08, 24, 16),
      i % 2 ? bronze : ivory,
      radius,
    )
    if (i % 2 === 0) halo(satellite, 1.89, 0x71cbff)
  }
  const luminous = halo(parent, 13, 0x76cdff)
  luminous.position.z = -1.9
  const ringLight = halo(parent, 1.6, 0xe6fcff)
  const moon = object(mount, globe.geometry, globe.material)
  const moonRing = ring(moon, 2.67, 0.04, ivory)
  return (t, mode, az, el, map, level, expand) => {
    const call = mode === 'radio'
    mount.visible = !map
    luminous.visible = ringLight.visible = !map
    mount.scale.setScalar(mode === 'end' ? 0.72 : call ? 0.82 : 0.94)
    mount.rotation.set(el + 0.17, az + 0.19, 0.46 + 0.11 * sin(t * 0.17), 'ZXY')
    globe.material.uniforms.power.value = level
    globe.rotation.y = t * 0.087
    globe.scale.setScalar(1 - 0.48 * expand)
    lines.rotation.y = t * 0.045
    for (const [i, frame] of frames.entries()) {
      frame.rotation.set(
        0.33 + 1.07 * i + 0.22 * sin(t * 0.28 + i),
        0.47 * i + t * 0.053,
        t * (i % 2 ? -0.12 : 0.089) + i * 1.63,
        'YXZ',
      )
      frame.position.z = (i - 1.5) * expand * 0.66
    }
    axle.rotation.y = t * 0.08
    moon.visible = call
    moon.scale.setScalar(0.41)
    moon.position.set(3.41, 0.03, 1.78)
    moon.rotation.y = -t * 0.16
    moonRing.rotation.x = 1.12
    ringLight.position.set(-1.22, 1.71, 0.6)
    ringLight.scale.setScalar(0.85 + level * 0.38)
    return 1
  }
}

// Allocate the two art treatments only when selected, and retain them for
// instant switching. Both can coexist with the briefing's actual star charts.
export function transmissions(scene) {
  const root = new T.Group()
  scene.add(root)
  const skyUniforms = sky(root)
  const firstSignal = new T.Group(),
    orrery = new T.Group()
  root.add(firstSignal, orrery)
  let renderSignal, renderChart, previous, began
  return (look, mode, id, t, az, el, fixed, level, ship, spread) => {
    root.visible = look === 'b' || look === 'c'
    if (!root.visible) {
      previous = null
      return
    }
    const map = !ship.visible
    ship.visible = false
    const shot = look + ':' + mode + ':' + id
    if (shot !== previous) {
      previous = shot
      began = t
    }
    const age = fixed ? 8 : t - began
    firstSignal.visible = look === 'b'
    orrery.visible = look === 'c'
    skyUniforms.time.value = t
    skyUniforms.cold.value = orrery.visible ? 1 : 0
    if (firstSignal.visible) {
      renderSignal ??= signal(firstSignal)
      skyUniforms.exposure.value = renderSignal(
        t,
        mode,
        age,
        id === 'wake2_anim_transfer',
        id === 'wake2_anim_transfer_2',
        fixed,
        level,
        az,
        el,
        map,
      )
    } else {
      renderChart ??= chart(orrery)
      skyUniforms.exposure.value = renderChart(
        t,
        mode,
        az,
        el,
        map,
        level,
        spread,
      )
    }
  }
}

import * as T from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { bedside, dreamScenery } from './worlds.js'
import skyURL from '../assets/crossing.webp'

const tau = Math.PI * 2
const { sin, cos } = Math
const clamp = T.MathUtils.clamp
let seed = 1419
function random() {
  seed = (1664525 * seed + 1013904223) >>> 0
  return seed / 4294967296
}

// Reflect the actual sea-level view. Distort it in world space so the swell
// stays in place as the player turns and walks between the stones.
function sea() {
  const water = new Reflector(new T.PlaneGeometry(320, 320), {
    textureWidth: 896,
    textureHeight: 512,
    multisample: 0,
    shader: {
      uniforms: { ...Reflector.ReflectorShader.uniforms, time: { value: 0 } },
      vertexShader: `
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec3 world;
        void main(){
          world=(modelMatrix*vec4(position,1.)).xyz;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float time;
        varying vec4 projected;
        varying vec3 world;
        float hash(vec2 p){return fract(sin(dot(p,vec2(23.7,59.3)))*12754.23);}
        float noise(vec2 p){
          vec2 i=floor(p),f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
        }
        void main(){
          vec2 p=world.xz;
          float d=distance(world,cameraPosition);
          float t=time*.36;
          float a=noise(p*vec2(1.7,6.)+vec2(t,t));
          float b=noise(p*vec2(4.,17.)-vec2(t,t*.5)+a);
          float c=noise(p*vec2(15.,52.)+vec2(-t,t)+b);
          vec2 shift=vec2(b-.5,a+.52*b+.24*c-.88)*vec2(.014,.062);
          vec2 uv=projected.xy/projected.w+shift*min(1.,16./d);
          vec3 light=texture2D(tDiffuse,clamp(uv,.001,.999)).rgb;
          float gleam=smoothstep(.86,1.,c)*smoothstep(.2,.8,a);
          gl_FragColor=vec4(light*vec3(.39,.52,.62)*(.76+.4*b)+vec3(.004,.012,.018)+gleam*light*.45,1.);
        }`,
    },
  })
  water.rotation.x = -Math.PI / 2
  return water
}

function film(renderer) {
  const target = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    samples: 2,
  })
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const material = new T.ShaderMaterial({
    uniforms: {
      frame: { value: target.texture },
      time: { value: 0 },
      mood: { value: 0 },
      world: { value: 0 },
      approach: { value: 0 },
    },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      varying vec2 v;
      uniform sampler2D frame;
      uniform float time,mood,approach,world;
      void main(){
        vec2 p=v-.5;
        float r=dot(p,p);
        vec2 shift=p*r*(.007+.005*approach);
        vec3 col=vec3(texture2D(frame,v+shift).r,texture2D(frame,v).g,texture2D(frame,v-shift).b);
        vec3 halo=vec3(0.);
        for(int i=0;i<8;i++){
          float a=float(i)*2.39996+6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          vec2 off=vec2(cos(a)*.59,sin(a))*(.003+.003*float(i));
          halo+=max(vec3(0),texture2D(frame,v+off).rgb-.7);
        }
        col+=halo*.019;
        float y=dot(col,vec3(.25,.65,.1));
        if(world==1.){
          float warm=smoothstep(.03,.46,col.r-col.g);
          col=mix(col,col*vec3(.5,1.04,1.19)+vec3(.015,.16,.21)*y,.83*(1.-warm));
        }else if(world==2.){
          col=col*vec3(1.11,.75,.64)+vec3(.05,.009,.022)*y;
        }else if(mood==1.){
          float ember=smoothstep(.04,.34,col.r-6.*col.g);
          col=mix(col,vec3(.22*y,.86*y,1.11*y),.84*(1.-ember));
        }
        if(world==0. && mood==2.) col=mix(col,vec3(.96*y,1.09*y,1.15*y),.51);
        col+=vec3(.002,.006,.009)*(1.-smoothstep(.0,.13,y));
        col*=1.-smoothstep(.08,.58,r)*.81;
        col+=vec3(.6,.52,.41)*approach*approach;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+floor(time*18.)*.072));
        gl_FragColor.rgb+=(grain-.5)*.045;
      }`,
  })
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), material))
  return (world, view, t, phase, near, look) => {
    const canvas = renderer.domElement
    const scale = Math.min(1, 1800 / canvas.width)
    target.setSize(
      Math.floor(canvas.width * scale),
      Math.floor(canvas.height * scale),
    )
    material.uniforms.time.value = t
    material.uniforms.world.value = look === 'b' ? 1 : look === 'c' ? 2 : 0
    material.uniforms.mood.value = phase
    material.uniforms.approach.value = near
    renderer.setRenderTarget(target)
    renderer.render(world, view)
    renderer.setRenderTarget(null)
    renderer.render(scene, camera)
  }
}

function mesh(parent, geo, mat, x = 0, y = 0, z = 0) {
  const item = new T.Mesh(geo, mat)
  item.position.set(x, y, z)
  parent.add(item)
  return item
}
const box = (parent, mat, w, h, d, ...at) =>
  mesh(parent, new T.BoxGeometry(w, h, d), mat, ...at)
const ring = (parent, mat, r, t, ...at) =>
  mesh(parent, new T.TorusGeometry(r, t, 10, 128), mat, ...at)
const plain = (color) => new T.MeshBasicMaterial({ color })
function luminous(parent, color, size, opacity, ...at) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [x, a] of [
    [0, 1],
    [0.12, 0.6],
    [0.34, 0.18],
    [1, 0],
  ])
    grad.addColorStop(x, `rgba(255,255,255,${a})`)
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(c),
      color,
      opacity,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  s.position.set(...at)
  s.scale.setScalar(size)
  parent.add(s)
  return s
}

// Batch the many individual stone courses, brass ticks and inlaid seams.
function consolidate(parent) {
  const byMaterial = new Map()
  for (const child of [...parent.children]) {
    if (!child.isMesh) continue
    const geo = child.geometry
    child.updateMatrix()
    geo.applyMatrix4(child.matrix)
    if (!byMaterial.has(child.material)) byMaterial.set(child.material, [])
    byMaterial.get(child.material).push(geo)
    parent.remove(child)
  }
  for (const [material, geos] of byMaterial)
    mesh(parent, mergeGeometries(geos), material)
}

function shoal(world) {
  const school = new T.Group()
  world.add(school)
  const body = new T.SphereGeometry(1, 32, 18)
  const pos = body.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const curve = 0.68 + 0.32 * cos((x - 0.27) * 2.5)
    pos.setXYZ(
      i,
      x * 0.46,
      pos.getY(i) * 0.146 * curve,
      pos.getZ(i) * 0.098 * curve,
    )
  }
  body.computeVertexNormals()
  const copper = new T.MeshStandardMaterial({
    color: 0xf1550c,
    roughness: 0.42,
    metalness: 0.25,
    emissive: 0x852501,
  })
  const silk = new T.MeshStandardMaterial({
    color: 0xec691e,
    side: T.DoubleSide,
    roughness: 0.6,
    emissive: 0xbc3700,
    transparent: true,
    opacity: 0.81,
  })
  // Swept caudal fins, with their pivot on the spine.
  const tail = new T.PlaneGeometry(1, 1, 16, 16)
  const fin = tail.attributes.position
  for (let i = 0; i < fin.count; i++) {
    const u = fin.getX(i) + 0.5,
      v = fin.getY(i) * 2
    fin.setXYZ(
      i,
      -u * (0.21 + 0.23 * v * v),
      v * (0.038 + 0.168 * u) + u * u * 0.05,
      0.019 * u * sin(v * 15),
    )
  }
  tail.computeVertexNormals()
  const form = new T.Group()
  mesh(form, body, copper)
  mesh(form, tail, silk, -0.365, 0, 0)
  mesh(form, tail, silk, 0.13, 0.083, 0).scale.set(0.8, 0.33, 0.72)
  mesh(form, tail, silk, 0.08, -0.075, 0).scale.set(0.6, 0.32, 0.6)
  for (const k of [-1, 1])
    mesh(
      form,
      new T.SphereGeometry(0.018, 8, 6),
      plain(0x160a04),
      0.326,
      0.024,
      0.069 * k,
    )
  const fish = Array.from({ length: 24 }, (_, i) => {
    const f = form.clone()
    school.add(f)
    f.scale.setScalar(0.32 + random() ** 2 * 0.65)
    return {
      f,
      offset: random() * tau,
      altitude: 0.6 + random() * 5.4,
      radius: 3.3 + random() * 6,
      z: (i % 3) * 3,
    }
  })
  return (t, phase) => {
    school.visible = phase === 1
    if (!school.visible) return
    for (const { f, offset, altitude, radius, z } of fish) {
      const a = offset + (t * 0.96) / radius
      f.position.set(
        radius * sin(a),
        altitude + 0.26 * sin(2 * a + t * 0.61),
        z + radius * cos(a),
      )
      f.rotation.set(
        0,
        a + 0.16 * sin(t * 4 + offset),
        0.14 * cos(t * 0.61 + offset),
        'YXZ',
      )
      f.children[1].rotation.y = 0.24 * sin(t * 5 + offset)
    }
  }
}

let texture
export function loadSky() {
  if (!texture)
    texture = new T.TextureLoader().loadAsync(skyURL).catch((error) => {
      texture = null
      throw error
    })
  return texture
}
export function crossing(renderer, map) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(59, 1, 0.045, 290)
  const render = film(renderer)
  const water = sea()
  scene.add(water)
  scene.fog = new T.FogExp2(0xe4a16e, 0.022)
  scene.background = new T.Color(0xf1ad78)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = T.MirroredRepeatWrapping
  const skyGeo = new T.CylinderGeometry(106, 106, 166, 256, 1, true)
  const uv = skyGeo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) - 0.5) * 3 + 0.5)
  const sky = mesh(
    scene,
    skyGeo,
    new T.MeshBasicMaterial({ map, side: T.BackSide, fog: false }),
    0,
    77,
    0,
  )
  const sun = new T.DirectionalLight(0xffbf76, 3.8)
  sun.position.set(-6, 4, -9)
  scene.add(sun, new T.HemisphereLight(0xf4ddc1, 0x684338, 0.75))
  const lamp = new T.PointLight(0xffb255, 33, 12)
  lamp.position.set(0, 2.4, 0.4)
  scene.add(lamp)
  const slab = document.createElement('canvas')
  slab.width = slab.height = 512
  const g = slab.getContext('2d')
  g.fillStyle = '#827466'
  g.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 45000; i++) {
    g.fillStyle = random() < 0.42 ? '#0c090526' : '#eed6b622'
    g.fillRect(
      random() * 512,
      random() * 512,
      1 + random() * 4,
      random() ** 3 * 16 + 1,
    )
  }
  const rock = new T.CanvasTexture(slab)
  const stone = new T.MeshStandardMaterial({
    color: 0x735844,
    map: rock,
    bumpMap: rock,
    bumpScale: 0.065,
    roughness: 0.63,
  })
  const brass = new T.MeshStandardMaterial({
    color: 0xbe8043,
    metalness: 0.64,
    roughness: 0.32,
  })
  const ivory = new T.MeshStandardMaterial({ color: 0xe9c69d, roughness: 0.45 })
  const glow = plain(new T.Color(3.2, 1.48, 0.46))
  const stairs = new T.Group()
  scene.add(stairs)
  const floor = new T.Group()
  scene.add(floor)
  for (let i = -11; i < 34; i++) {
    const z = i * 0.69
    if (i >= 0 && i < 16) {
      const height = (16 - i) * 0.112
      box(stairs, stone, 2.7, 0.28, 0.678, 0, height - 0.032, z)
      box(stairs, brass, 2.7, 0.018, 0.02, 0, height + 0.105, z + 0.34)
      for (const k of [-1, 1])
        box(stairs, glow, 0.075, 0.016, 0.075, k * 1.07, height + 0.11, z)
    }
    box(
      floor,
      stone,
      2.65 + random() * 0.09,
      0.36,
      0.66,
      0,
      -0.092 + random() * 0.018,
      z,
    )
    for (const side of [-1, 1]) {
      box(floor, brass, 0.028, 0.012, 0.66, side * 1.07, 0.116, z)
      if (i % 4 === 0)
        box(floor, glow, 0.105, 0.018, 0.105, side * 1.07, 0.119, z)
    }
    if (i % 2 === 0)
      box(floor, brass, 0.045, 0.02, 0.045, 0, 0.115, z).rotation.y = 0.785
  }
  const ruins = new T.Group()
  scene.add(ruins)
  for (let i = 0; i < 84; i++) {
    const a = random() * tau,
      r = 24 + random() * 52
    const h = 3 + random() ** 2 * 35
    if (Math.abs(sin(a)) < 0.126) continue
    const wall = box(
      ruins,
      stone,
      1 + random() * 5,
      h,
      1 + random() * 4,
      r * sin(a),
      h * 0.43 - 3,
      r * cos(a),
    )
    wall.rotation.y = a
    wall.rotation.z = random() * 0.18 - 0.09
    // Keep the eclipse clear of the skyline from the approach.
    const slope = wall.position.x / (12 - wall.position.z)
    if (slope > 0.18 && slope < 0.44 && wall.position.z < 0)
      wall.position.y -= h * 0.78
  }
  for (const side of [-1, 1]) {
    for (let i = -5; i < 5; i++) {
      const h = 7 + random() * 12
      const z = 4 + i * 6
      const x = side * Math.max(8 + random() * 6, (12 - z) * 0.4 + 0.9)
      const gap = 0.9 + random() * 3
      box(ruins, stone, 1.5, h, 1.5, x, h * 0.5 + gap, z)
      box(ruins, brass, 1.51, 0.18, 1.51, x, gap + 0.2, z)
      for (let k = 0; k < 6; k++) {
        box(
          ruins,
          brass,
          0.036,
          h - 0.22,
          0.085,
          x - side * 0.76,
          gap + h * 0.5 + 0.11,
          z - 0.59 + k * 0.225,
        )
        box(ruins, stone, 1.55, 0.055, 1.55, x, gap + 0.37 + 0.1 * k, z)
      }
      box(ruins, glow, 1.29, 0.025, 1.29, x, gap - 0.01, z)
      box(ruins, brass, 1.52, 0.04, 1.52, x, gap * 0.37, z)
      box(ruins, glow, 0.045, h, 0.03, x - side * 0.55, h * 0.5 + gap, z + 0.76)
      box(ruins, stone, 1.5, gap * 0.38, 1.5, x, gap * 0.18, z)
    }
  }
  consolidate(ruins)
  const scenery = dreamScenery(scene, ruins, sky, sun, stone, brass)
  const chair = bedside(brass, stone)
  scene.add(chair)
  consolidate(floor)
  consolidate(stairs)
  const halo = new T.Group()
  scene.add(halo)
  halo.position.y = 2.42
  ring(halo, stone, 3.68, 0.22)
  ring(halo, brass, 3.41, 0.054)
  ring(halo, glow, 3.32, 0.014)
  ring(halo, brass, 4.14, 0.026)
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * tau
    const length = i % 10 === 0 ? 0.52 : i % 5 === 0 ? 0.24 : 0.08
    box(
      halo,
      i % 10 === 0 ? glow : brass,
      0.019,
      length,
      0.045,
      sin(a) * 3.94,
      cos(a) * 3.94,
      0.07,
    ).rotation.z = -a
  }
  consolidate(halo)
  const table = new T.Group()
  scene.add(table)
  table.position.set(-0.03, 0.12, 0)
  box(table, stone, 2.35, 0.14, 1.05, 0, 0.91, 0)
  for (const x of [-0.97, 0.97])
    for (const z of [-0.36, 0.36])
      box(table, brass, 0.075, 0.91, 0.075, x, 0.45, z)
  for (const k of [-1, 1]) {
    const x = k * 0.62
    mesh(table, new T.CylinderGeometry(0.13, 0.1, 0.26, 32), ivory, x, 1.11, 0)
    mesh(
      table,
      new T.CylinderGeometry(0.119, 0.119, 0.01, 32),
      stone,
      x,
      1.24,
      0,
    )
    ring(table, ivory, 0.064, 0.019, x + 0.135 * k, 1.1, 0)
    const chair = new T.Group()
    table.add(chair)
    chair.position.set(k * 1.32, 0, -0.31)
    chair.rotation.y = -k * 0.89
    box(chair, stone, 0.68, 0.09, 0.63, 0, 0.54, 0)
    for (const u of [-0.27, 0.27]) {
      box(chair, brass, 0.05, 1.58, 0.05, u, 0.79, -0.25)
      box(chair, brass, 0.05, 0.54, 0.05, u, 0.27, 0.25)
    }
    for (let j = 0; j < 4; j++)
      box(chair, stone, 0.59, 0.132, 0.075, 0, 1.45 - j * 0.18, -0.25)
    consolidate(chair)
  }
  consolidate(table)
  const mirror = new T.Group()
  scene.add(mirror)
  mirror.scale.x = 0.64
  mirror.position.y = 1.89
  ring(mirror, brass, 1.88, 0.085)
  ring(mirror, glow, 1.77, 0.018)
  const glass = mesh(
    mirror,
    new T.CircleGeometry(1.76, 90),
    new T.MeshBasicMaterial({ map, color: 0x92e9ff }),
  )
  glass.material.map = map.clone()
  glass.material.map.repeat.set(0.5, 0.7)
  glass.material.map.offset.set(0.12, 0.2)
  glass.material.map.needsUpdate = true
  const door = new T.Group()
  scene.add(door)
  box(door, stone, 3.26, 6.8, 0.48, 0, 3.4, 0)
  box(door, plain(new T.Color(5, 4.1, 2.8)), 2.68, 6.48, 0.05, 0, 3.24, 0.25)
  door.position.y = 1.71
  const aura = luminous(scene, 0xffc777, 9, 0.5, 0, 2, 0.75)
  const swim = shoal(scene)
  // Streams of falling sand pass through the gaps in the suspended piers.
  const sand = []
  for (let i = 0; i < 2300; i++) {
    const side = i % 2 === 0 ? 1 : -1
    sand.push(
      side * (5.2 + random() ** 3 * 0.62),
      random() * 11,
      (i % 3) * 7 - 5 + random() * 0.6,
    )
  }
  const grains = new T.BufferGeometry()
  grains.setAttribute('position', new T.Float32BufferAttribute(sand, 3))
  const fall = new T.Points(
    grains,
    new T.ShaderMaterial({
      uniforms: { t: { value: 0 } },
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `
      uniform float t; varying float alpha;
      void main(){
        vec3 p=position;
        p.y=mod(p.y-t*(1.7+.3*sin(p.x*125.)),11.);
        p.x+=.12*sin(p.y*.8+t*.36);
        alpha=.65*min(1.,p.y*.6);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(16./gl_Position.w,1.,4.);
      }`,
      fragmentShader: `varying float alpha; void main(){gl_FragColor=vec4(1.,.51,.14,alpha);}`,
    }),
  )
  scene.add(fall)
  const points = new T.BufferGeometry(),
    dust = []
  for (let i = 0; i < 3000; i++)
    dust.push((random() - 0.5) * 44, random() * 12, (random() - 0.5) * 44)
  points.setAttribute('position', new T.Float32BufferAttribute(dust, 3))
  const ash = new T.Points(
    points,
    new T.PointsMaterial({
      color: 0xffe6b9,
      transparent: true,
      opacity: 0.65,
      size: 0.022,
      depthWrite: false,
    }),
  )
  scene.add(ash)
  let phase
  return {
    reset(index) {
      phase = index
      chair.visible = index === 3
      table.visible = index === 0
      mirror.visible = index === 1
      door.visible = stairs.visible = index === 2
      aura.position.y = index === 2 ? 4 : 2
      halo.visible = index !== 2
      if (index === 3) lamp.position.set(0.88, 2.4, -0.15)
      else lamp.position.set(0, 2.4, 0.4)
      lamp.color.set(index === 1 ? 0x83ddff : 0xffb255)
      aura.material.opacity = [0.22, 0.48, 0.95, 0.22][index]
    },
    draw(t, { x, z, yaw, pitch, stride }, reduce) {
      const distance = Math.hypot(x, z)
      const near = clamp((4 - distance) / 2.5, 0, 1)
      const rise =
        phase === 2
          ? clamp((16 - z / 0.69) * 0.112, 0, 1.8) *
            clamp((1.57 - Math.abs(x)) * 4, 0, 1)
          : 0
      camera.position.set(
        x,
        1.68 +
          rise +
          (reduce ? 0 : 0.026 * sin(stride * 4.3) + 0.011 * sin(t * 1.3)),
        z,
      )
      camera.rotation.set(pitch, yaw, 0, 'YXZ')
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      sky.position.set(x, 77, z)
      halo.rotation.z = t * 0.031
      halo.rotation.y = 0.15 * sin(t * 0.4)
      mirror.rotation.y = 0.21 * sin(t * 0.32)
      glass.material.map.offset.y = 0.19 + 0.07 * sin(t * 0.2)
      ash.rotation.y = t * 0.024
      ash.position.y = 0.4 * sin(t * 0.46)
      lamp.intensity =
        phase === 3 ? 15 + sin(t * 1.4) * 1.5 : 37 + sin(t * 1.4) * 6
      water.material.uniforms.time.value = t
      const look = document.body.dataset.look
      scenery(look, reduce ? 0 : t)
      fall.material.uniforms.t.value = look === 'c' ? -t : t
      swim(t, phase)
      render(scene, camera, t, phase, near, look)
      return phase === 2 || Math.abs(x) < 1.07 ? z : distance
    },
  }
}

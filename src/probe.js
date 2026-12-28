import * as T from 'three'
import { briefing } from './overseer'
import { transmissions } from './transmission'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const tau = Math.PI * 2
// A continuous casting with independently cut, chamfered sections.
// UVs follow the original radius so the tooling lines join across neighboring pieces.
function craft() {
  const ship = new T.Group()
  let seed = 1419
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  const tile = document.createElement('canvas')
  tile.width = tile.height = 1024
  const ctx = tile.getContext('2d')
  ctx.fillStyle = '#b8afa0'
  ctx.fillRect(0, 0, 1024, 1024)
  for (let i = 0; i < 80000; i++) {
    const p = rand()
    ctx.fillStyle =
      p < 0.28 ? '#2a170f30' : p < 0.51 ? '#ffede522' : '#30281a17'
    ctx.fillRect(rand() * 1024, rand() * 1024, rand() * 2, rand() * 36)
  }
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() < 0.4 ? '#faf2dc50' : '#2e241a70'
    ctx.fillRect(rand() * 1024, rand() * 1024, rand() * 3, rand() * 300)
  }
  const bronze = new T.CanvasTexture(tile)
  bronze.wrapS = bronze.wrapT = T.RepeatWrapping
  bronze.anisotropy = 4
  function metal(color, roughness = 0.49, metalness = 0.6) {
    return new T.MeshStandardMaterial({
      color,
      map: bronze,
      bumpMap: bronze,
      bumpScale: 0.043,
      roughness,
      metalness,
    })
  }
  const basalt = metal(0x302a26, 0.62, 0.34),
    graphite = metal(0x52463f, 0.41, 0.58),
    gold = metal(0xe5ae66, 0.34, 0.62),
    sand = metal(0xf3d29c, 0.48, 0.46),
    dusk = metal(0xa67247, 0.45, 0.6)
  const beam = new T.MeshBasicMaterial({ color: 0xffe6ae, toneMapped: false })
  const ember = new T.MeshBasicMaterial({ color: 0xff973e, toneMapped: false })
  function ring(create) {
    const batch = new Map(),
      group = new T.Group()
    function place(g, m) {
      if (!batch.has(m)) batch.set(m, [])
      batch.get(m).push(g.index ? g.toNonIndexed() : g)
    }
    function cut(m, r0, r1, start, len, z, depth, bevel = 0.004, taper = 0) {
      const shape = new T.Shape(),
        segments = Math.max(2, Math.ceil(len * 32))
      for (let j = 0; j <= segments; j++) {
        const a = start + (len * j) / segments
        shape[j ? 'lineTo' : 'moveTo'](Math.cos(a) * r1, Math.sin(a) * r1)
      }
      for (let j = segments; j >= 0; j--) {
        let a = start + taper + ((len - 2 * taper) * j) / segments
        shape.lineTo(Math.cos(a) * r0, Math.sin(a) * r0)
      }
      shape.closePath()
      const g = new T.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 1,
        curveSegments: 2,
      })
      g.translate(0, 0, z - depth / 2)
      let uv = g.attributes.uv,
        v = g.attributes.position
      for (let i = 0; i < v.count; i++) {
        const x = v.getX(i),
          y = v.getY(i)
        uv.setXY(
          i,
          Math.hypot(x, y) * 0.53 + v.getZ(i) * 0.45,
          Math.atan2(y, x) * 0.8,
        )
      }
      place(g, m)
    }
    function line(m, r, a, len, z, tube) {
      place(
        new T.TorusGeometry(r, tube, 6, Math.ceil(len * 29), len)
          .rotateZ(a)
          .translate(0, 0, z),
        m,
      )
    }
    function block(m, r, a, z, w, h, d) {
      place(new T.BoxGeometry(w, h, d).translate(r, 0, z).rotateZ(a), m)
    }
    create(cut, line, block)
    for (const [m, geos] of batch) {
      const mesh = new T.Mesh(mergeGeometries(geos), m)
      mesh.receiveShadow = mesh.castShadow = !m.isMeshBasicMaterial
      group.add(mesh)
      geos.forEach((g) => g.dispose())
    }
    ship.add(group)
    return group
  }
  const body = ring((cut, line, block) => {
    // Three disconnected monoliths. Deep radial slots expose the warm inner rail.
    for (let i = 0; i < 3; i++) {
      const a = (tau * i) / 3 + 0.03
      cut(basalt, 2.52, 3.38, a, 1.98, 0, 0.54, 0.026, 0.067)
      cut(graphite, 2.68, 3.24, a + 0.024, 1.93, 0, 0.637, 0.018, 0.018)
      line(beam, 2.48, a + 0.085, 1.8, 0.12, 0.021)
      line(gold, 2.5, a + 0.082, 1.82, -0.15, 0.023)
      line(gold, 3.41, a + 0.013, 1.956, 0, 0.014)
      for (let k = 0; k < 8; k++) {
        const b = a + 0.042 + k * 0.24
        cut(
          k === 1 || k === 6 ? graphite : basalt,
          2.59,
          3.32,
          b,
          0.225,
          0,
          0.665,
          0.013,
          0.012,
        )
        cut(
          k === 0 ? gold : k === 5 ? dusk : sand,
          2.96,
          3.346,
          b + 0.006,
          0.211,
          0,
          0.72,
          0.012,
          0.003,
        )
        cut(
          k % 2 === 0 ? dusk : gold,
          2.62,
          2.715,
          b + 0.018,
          0.196,
          0,
          0.72,
          0.006,
        )
        line(gold, 2.765, b + 0.022, 0.188, 0.35, 0.008)
        for (let n = 0; n < 11; n++) {
          let angle = b + 0.022 + n * 0.018
          block(
            n % 4 === 0 ? gold : graphite,
            2.858,
            angle,
            0.35,
            0.124,
            0.013,
            0.018,
          )
          if (k === 0 || k === 5)
            block(
              basalt,
              3.13,
              angle,
              0.373,
              n % 3 ? 0.13 : 0.245,
              0.009,
              0.006,
            )
        }
        block(basalt, 3.196, b + 0.048, 0.374, 0.23, 0.012, 0.006)
        block(basalt, 3.205, b + 0.063, 0.374, 0.21, 0.012, 0.006)
        block(beam, 2.88, b + 0.017, 0.37, 0.09, 0.019, 0.012)
        for (let r of [3.02, 3.277])
          line(graphite, r, b + 0.01, 0.201, 0.37, 0.005)
        for (let r of [2.78, 2.93, 3.15])
          block(graphite, r, b + 0.232, 0.0, 0.054, 0.072, 0.59)
      }
      for (let n = 0; n < 29; n++)
        block(graphite, 3.384, a + 0.082 + n * 0.065, 0.0, 0.03, 0.021, 0.41)
      for (let n = 0; n < 5; n++)
        cut(
          n === 1 ? gold : graphite,
          3.4,
          3.47,
          a + 0.26 + n * 0.306,
          0.279,
          0,
          0.2,
          0.009,
        )
      // Tall detached fins, black and gold at the ends of each arc
      cut(basalt, 2.61, 3.71, a - 0.079, 0.078, 0, 0.32, 0.01, 0.029)
      cut(gold, 3.22, 3.72, a - 0.064, 0.032, 0, 0.35, 0.008)
      cut(beam, 2.58, 3.09, a - 0.047, 0.007, 0, 0.34, 0)
    }
  })
  const gate = ring((cut, line, block) => {
    for (let i = 0; i < 6; i++) {
      let a = (tau * i) / 6
      cut(graphite, 1.87, 2.186, a, 0.999, 0, 0.32, 0.018, 0.024)
      cut(i % 2 ? dusk : gold, 1.87, 1.937, a + 0.044, 0.91, 0, 0.364, 0.007)
      line(ember, 1.805, a + 0.05, 0.9, 0, 0.012)
      line(beam, 2.142, a + 0.097, 0.812, 0.166, 0.008)
      for (let k = 0; k < 23; k++) {
        block(
          k % 5 === 0 ? sand : basalt,
          2.035,
          a + 0.056 + k * 0.04,
          0.171,
          0.129,
          0.026,
          0.035,
        )
      }
      cut(basalt, 2.12, 2.248, a + 0.085, 0.248, 0, 0.382, 0.011)
      cut(sand, 2.14, 2.25, a + 0.112, 0.163, 0, 0.392, 0.008)
    }
  })
  const mantle = ring((cut, line, block) => {
    for (let i = 0; i < 4; i++) {
      let a = (tau * i) / 4
      cut(basalt, 1.42, 1.63, a, 1.466, 0, 0.38, 0.015, 0.05)
      line(beam, 1.404, a + 0.087, 1.303, 0.18, 0.012)
      for (let j = 0; j < 7; j++)
        cut(
          j % 4 === 0 ? sand : dusk,
          1.52,
          1.625,
          a + 0.053 + j * 0.195,
          0.168,
          0,
          0.393,
          0.009,
        )
    }
  })
  const orbit = ring((cut, line, block) => {
    for (let i = 0; i < 3; i++) {
      let a = (tau * i) / 3
      line(gold, 3.765, a, 1.987, 0, 0.014)
      line(sand, 3.81, a + 0.42, 0.98, 0, 0.007)
      for (let j = 0; j < 6; j++)
        block(
          j === 0 ? beam : gold,
          3.76,
          a + 0.16 + j * 0.009,
          0,
          j === 0 ? 0.178 : 0.08,
          0.015,
          0.057,
        )
      cut(basalt, 3.71, 3.84, a - 0.067, 0.062, 0, 0.085, 0.006, 0.02)
    }
  })
  const star = new T.Mesh(
    new T.SphereGeometry(1.25, 96, 64),
    new T.ShaderMaterial({
      uniforms: { time: { value: 0 }, heat: { value: 1 } },
      vertexShader: `varying vec3 N,P;
  void main(){N=normalMatrix*normal;P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 N,P; uniform float time,heat;
   float hash(vec2 p){return fract(sin(dot(p,vec2(23.63,73.21)))*4212.623);}
   float noise(vec2 p){vec2 u=fract(p);u=u*u*(3.-2.*u);vec2 i=floor(p);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
   void main(){
    vec3 n=normalize(N);vec2 u=n.xy-vec2(.13,.01);float a=atan(u.y,u.x),r=length(u);
    float rings=noise(vec2(90.*r,2.*a+time*.23))*.6+noise(vec2(7.*r,53.*a+time*.15))*.7;
    vec3 light=vec3(1.,.51,.155)*heat;
    vec3 col=vec3(.034,.026,.024)+vec3(.11,.086,.055)*noise(P.xy*4.)*max(0.,n.y);
    float d=abs(r-.48-.008*rings);
    col+=light*pow(.012/(.012+d),1.4)*1.95*(.44+rings);
    col+=light*pow(.004/(.004+abs(r-.645)),1.6)*.6;
    col+=light*pow(max(0.,1.-n.z),3.)*1.52;
    col+=vec3(.95,.8,.58)*pow(max(0.,dot(n,normalize(vec3(.6,.81,.26)))),16.)*.74;
    col+=light*smoothstep(.47,.49,r)*(1.-smoothstep(.48,.85,r))*rings*.35;
    gl_FragColor=vec4(col,1.);
   }`,
    }),
  )
  ship.add(star)
  // Thin halo and horizontal glints are additive light scattered inside the optics.
  const flare = document.createElement('canvas')
  flare.width = flare.height = 256
  const g = flare.getContext('2d'),
    grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (let [at, col] of [
    [0, '#ffffe9'],
    [0.055, '#fff4c9'],
    [0.18, '#ffb35595'],
    [0.4, '#ff891943'],
    [1, '#ff6a0000'],
  ])
    grad.addColorStop(at, col)
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const map = new T.CanvasTexture(flare)
  function glow(parent, x, y, z, w, h, intensity) {
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map,
        blending: T.AdditiveBlending,
        opacity: intensity,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    s.position.set(x, y, z)
    s.scale.set(w, h, 1)
    parent.add(s)
    return s
  }
  glow(ship, 0, 0, 0, 7, 7, 0.64)
  const glint = glow(ship, -0.443, 0, 1.22, 3.85, 0.055, 0.78)
  glow(ship, -0.443, 0, 1.22, 0.84, 0.84, 0.78)
  for (let i = 0; i < 3; i++) {
    const a = (i * tau) / 3 - 0.01
    glow(body, 2.8 * Math.cos(a), 2.8 * Math.sin(a), 0.38, 0.93, 0.93, 0.65)
  }
  const lamp = new T.PointLight(0xffa04e, 21, 5, 2)
  ship.add(lamp)
  const dust = []
  for (let i = 0; i < 2200; i++) {
    let a = rand() * tau,
      r = 1.27 + rand() ** 1.5 * 3.1
    dust.push(Math.cos(a) * r, Math.sin(a) * r, (rand() - 0.5) * 0.24)
  }
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(dust, 3))
  const stream = new T.Points(
    geom,
    new T.PointsMaterial({
      color: 0xffdda0,
      size: 0.016,
      opacity: 0.8,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  ship.add(stream)
  ship.separate = (offset, open) => {
    body.position.z = -offset
    gate.position.z = offset
    mantle.position.z = 1.6 * offset
    orbit.position.z = -1.85 * offset
    gate.scale.setScalar(1 + open * 0.19)
    mantle.scale.setScalar(1 + open * 0.29)
    star.scale.setScalar(1 + open * 0.22)
  }
  ship.update = (t, phase, level) => {
    body.rotation.z = 0.36 + t * 0.025
    gate.rotation.set(
      0.44 + 0.24 * Math.sin(t * 0.146),
      0.78 + 0.22 * Math.sin(t * 0.23),
      -t * 0.079,
    )
    mantle.rotation.set(-0.34, -0.1 + 0.21 * Math.cos(t * 0.32), 0.15 * t)
    orbit.rotation.set(-0.42, 0.19, t * -0.052)
    stream.rotation.set(0.71, 0.21, 0.12 * t)
    star.material.uniforms.time.value = t
    star.material.uniforms.heat.value = phase === 'end' ? 0.4 : 1 + level * 0.9
    lamp.intensity = 21 + level * 15
    glint.material.opacity = 0.52 + level * 0.28 + Math.sin(t * 1.5) * 0.16
  }
  return ship
}
export function flight(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  const gl = renderer.getContext(),
    debug = gl.getExtension('WEBGL_debug_renderer_info')
  const cpu =
    debug &&
    /swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.2, 80),
    ship = craft()
  scene.add(ship, new T.HemisphereLight(0xffeed9, 0x646782, 0.95))
  const sun = new T.DirectionalLight(0xffebc9, 4.6)
  sun.position.set(4, 6, 4)
  sun.castShadow = true
  sun.shadow.mapSize.set(1536, 1536)
  Object.assign(sun.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    near: 0.1,
    far: 19,
  })
  sun.shadow.normalBias = 0.008
  sun.shadow.bias = -0.00015
  scene.add(sun)
  const edge = new T.DirectionalLight(0xffc784, 7.2)
  edge.position.set(-5, 1, -4)
  scene.add(edge)
  const rim = new T.DirectionalLight(0xffad5e, 2.7)
  rim.position.set(3, -2, -4)
  scene.add(rim)
  const bounce = new T.DirectionalLight(0xffdfb8, 0.59)
  bounce.position.set(1, -4, 4)
  scene.add(bounce)
  const direct = briefing(scene, ship)
  let alternate,
    cache,
    radio = 0,
    w,
    h,
    az = 0,
    el = 0,
    turn = 0,
    tilt = 0,
    zoom = 1
  function resize() {
    if (w !== innerWidth || h !== innerHeight) {
      w = innerWidth
      h = innerHeight
      renderer.setPixelRatio(Math.min(2, devicePixelRatio, 2100 / w))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
  }
  return {
    renderer,
    cpu,
    resize,
    drag(x, y) {
      turn += x * 0.008
      tilt += y * 0.008
    },
    reset() {
      cache = null
      turn = tilt = 0
    },
    draw(t, mode, mx, my, reduce, level, line) {
      const look = document.body.dataset.look || 'a'
      if (cpu || reduce) {
        const stamp = [
          look,
          mode,
          line,
          innerWidth,
          innerHeight,
          turn,
          tilt,
        ].join()
        if (cache === stamp) return
        cache = stamp
      } else cache = null
      resize()
      if (reduce || cpu) {
        t = mx = my = 0
      }
      const portrait = w / h < 1.1
      const response = reduce || cpu ? 1 : 0.085
      az += (turn + mx * 0.18 - az) * response
      el += (tilt + my * 0.13 - el) * response
      const cut = direct(
        mode === 'wake' ? line : null,
        t,
        az,
        el,
        reduce || cpu,
      )
      // Leave space for the outer relay ring as it turns near the left edge.
      const relayZoom = portrait
        ? 1.22
        : Math.min(1.13, 0.68 * Math.max(1.55, camera.aspect))
      const target =
        look !== 'a' && ship.visible
          ? (look === 'b' ? 1.06 : 0.93) *
            (mode === 'end' ? 0.86 : 1) *
            (cut?.open ? 1.17 : 1)
          : mode === 'radio'
            ? relayZoom
            : mode === 'end'
              ? 0.68
              : (cut?.zoom ?? 1)
      zoom += (target - zoom) * (reduce || cpu ? 1 : 0.045)
      camera.position.z =
        (16.1 * Math.max(1, (portrait ? 2.16 : 1.55) / camera.aspect)) / zoom
      camera.projectionMatrix.elements[8] = portrait
        ? 0
        : mode === 'wake' || mode === 'radio'
          ? 0.39
          : -0.426
      camera.projectionMatrix.elements[9] = portrait ? -0.49 : 0
      radio += ((mode === 'radio' ? 1 : 0) - radio) * (cpu || reduce ? 1 : 0.04)
      ship.rotation.set(
        (cut?.pitch ?? -0.28) - 0.37 * radio + 0.045 * Math.sin(t * 0.21) + el,
        (cut?.yaw ?? -0.63) + 1.39 * radio + 0.091 * Math.sin(t * 0.14) + az,
        -0.45 + 0.82 * radio + 0.055 * Math.cos(t * 0.17),
        'YXZ',
      )
      ship.update(t, mode, reduce ? 0 : level)
      ship.position.y = 0.075 * Math.sin(0.28 * t)
      if (look !== 'a') alternate ??= transmissions(scene)
      alternate?.(
        look,
        mode,
        line,
        t,
        az,
        el,
        reduce || cpu,
        reduce ? 0 : level,
        ship,
        cut?.spread || 0,
      )
      renderer.render(scene, camera)
    },
  }
}

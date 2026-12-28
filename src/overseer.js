import * as T from 'three'

const tau = Math.PI * 2
// Each cut is driven by the recording, independent of how fast it was reached.
const views = {
  wake2_anim_transfer: [1.08, -0.63, -0.28],
  wake2_anim_transfer_2: [1.16, 0.94, 0.18, 1.34],
  wake2_anim_epochs_1: [0.87, 0.24, -0.12, 0, 'clock'],
  wake2_qa_hum_1: [1, 0, 0, 0, 'home'],
  wake2_qa_hum_2: [1.42, 0.51, -0.14, 0, 'home'],
  wake2_qa_hum_3: [0.87, -0.34, 0.32, 0, 'home'],
  wake2_anim_shell_1: [1, 0, 0, 0, 'net'],
  wake2_anim_shell_2: [1.18, 0, 0, 0, 'pair'],
  wake2_anim_blind_1: [1.3, 1.37, -0.13, 0.91],
  wake2_anim_aperture: [1.36, 0, 0, 0, 'open'],
}

// Longer campaign questions stay on the corresponding illustration.
function viewFor(id) {
  if (views[id]) return views[id]
  if (/^wake2_(qao_|anim_transfer)/.test(id)) return views.wake2_anim_transfer_2
  if (/^wake2_(anim_epochs|qa_(math|prior)|c1_)/.test(id))
    return views.wake2_anim_epochs_1
  if (/^wake2_qas_peer/.test(id)) return views.wake2_anim_shell_2
  if (/^wake2_(qas_|c2_)/.test(id)) return views.wake2_anim_shell_1
  if (/^wake2_(qa_(blind|cost|sleep)|anim_blind)/.test(id))
    return views.wake2_anim_blind_1
  if (/^wake2_anim_aperture/.test(id)) return views.wake2_anim_aperture
  return [1, 0, 0]
}

function orrery(scene) {
  const net = new T.Group(),
    home = new T.Group(),
    link = new T.Group(),
    dial = new T.Group()
  scene.add(net, home, link, dial)
  const cen = new T.Color(0xff9a47)
  function light(group, r, x, y, z, color = 0xffefb7) {
    const s = new T.Mesh(
      new T.SphereGeometry(r, 36, 24),
      new T.MeshBasicMaterial({ color, toneMapped: false }),
    )
    s.position.set(x, y, z)
    group.add(s)
    const flare = document.createElement('canvas')
    flare.width = flare.height = 128
    const c = flare.getContext('2d'),
      g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    for (const [offset, alpha] of [
      [0, 1],
      [0.12, 0.8],
      [0.31, 0.26],
      [1, 0],
    ])
      g.addColorStop(offset, `rgba(255,255,255,${alpha})`)
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
    const fire = new T.Sprite(
      new T.SpriteMaterial({
        map: new T.CanvasTexture(flare),
        blending: T.AdditiveBlending,
        transparent: true,
        color: cen,
        depthWrite: false,
      }),
    )
    fire.scale.setScalar(14 * r)
    s.add(fire)
    return s
  }
  function lines(group, points, alpha = 0.55, color = 0xffb76b) {
    group.add(
      new T.LineSegments(
        new T.BufferGeometry().setFromPoints(points),
        new T.LineBasicMaterial({
          color,
          transparent: true,
          opacity: alpha,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      ),
    )
  }
  const geo = new T.IcosahedronGeometry(3.82, 3)
  net.add(
    new T.LineSegments(
      new T.WireframeGeometry(geo),
      new T.LineBasicMaterial({
        color: 0xe79152,
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      }),
    ),
  )
  const nodes = geo.attributes.position
  const stars = []
  for (let i = 0; i < nodes.count; i++) {
    const v = new T.Vector3().fromBufferAttribute(nodes, i)
    if (!stars.some((point) => point.distanceTo(v) < 0.001)) stars.push(v)
  }
  net.add(
    new T.Points(
      new T.BufferGeometry().setFromPoints(stars),
      new T.PointsMaterial({ color: 0xffe6aa, size: 0.072 }),
    ),
  )
  for (let i = 0; i < stars.length; i += 17)
    light(net, 0.049, ...stars[i].toArray())
  light(home, 0.28, -1.02, 0, 0)
  light(home, 0.22, 1.05, 0.12, 0.08)
  const globe = light(home, 0.076, 0, 0, 0, 0x93dfff)
  for (const [x, r] of [
    [-1.02, 0.58],
    [-1.02, 0.94],
    [-1.02, 1.12],
    [1.05, 0.69],
    [1.05, 1.4],
    [0, 2.88],
    [0, 3.54],
  ]) {
    const orbit = new T.Mesh(
      new T.TorusGeometry(r, 0.006, 5, 120),
      new T.MeshBasicMaterial({
        color: 0xffcc92,
        transparent: true,
        opacity: 0.54,
      }),
    )
    orbit.position.x = x
    orbit.rotation.x = 0.65
    home.add(orbit)
  }
  const ticks = []
  for (let i = 0; i < 420; i++) {
    const a = (i / 420) * tau,
      r = i % 10 === 0 ? 4.05 : 4.4
    ticks.push(
      new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0),
      new T.Vector3(Math.cos(a) * 4.56, Math.sin(a) * 4.56, 0),
    )
  }
  lines(dial, ticks, 0.82)
  const hand = light(dial, 0.076, 4.27, 0, 0)
  const a = new T.Vector3(-2.51, -0.92, 0.1),
    b = new T.Vector3(2.51, 0.92, 0.1)
  lines(link, [a, b], 0.92)
  const pulse = light(link, 0.083, 0, 0, 0)
  for (const v of [a, b]) {
    light(link, 0.12, ...v.toArray())
    for (const r of [0.34, 0.48, 0.54, 0.79]) {
      const ring = new T.Mesh(
        new T.TorusGeometry(r, 0.025, 7, 128),
        new T.MeshStandardMaterial({
          color: 0xffb165,
          metalness: 0.5,
          roughness: 0.36,
        }),
      )
      ring.position.copy(v)
      ring.rotation.y = r * 1.3
      link.add(ring)
    }
  }
  return (shot, t, az, el, age) => {
    const map = shot === 'home' || shot === 'net'
    home.visible = map
    net.visible = shot === 'net'
    dial.visible = shot === 'clock'
    link.visible = shot === 'pair'
    dial.rotation.z = -t * 0.32
    hand.scale.setScalar(1 + Math.sin(t * 5) * 0.24)
    link.rotation.set(
      el + 0.12 * Math.sin(t * 0.5),
      az + 0.33 * Math.sin(t * 0.34),
      0,
    )
    pulse.position.lerpVectors(a, b, (1 - Math.cos(age * 2.9)) / 2)
    for (const item of link.children)
      if (item.geometry?.type === 'TorusGeometry')
        item.rotation.x = t * (0.6 + item.geometry.parameters.radius * 0.42)
    net.rotation.set(el + 0.28, az + t * 0.095, t * 0.041)
    home.rotation.set(el + 0.12, az + 0.35 * Math.sin(t * 0.27), 0.21)
    globe.position.set(
      -1.02 + 0.94 * Math.cos(t * 0.69),
      0.75 * Math.sin(t * 0.69),
      0.57 * Math.sin(t * 0.69),
    )
    return map || link.visible
  }
}

export function briefing(scene, ship) {
  let prev,
    start,
    model,
    pan = 0,
    tilt = 0,
    spread = 0
  return (id, t, az, el, fixed) => {
    if (prev !== id) {
      prev = id
      start = t
    }
    const age = fixed ? 4 : t - start
    const [zoom, yaw, pitch, offset = 0, shot] = viewFor(id)
    if (shot && !model) model = orrery(scene)
    ship.visible = !model?.(shot, t, az, el, age)
    const ease = fixed ? 1 : 0.066
    pan += (yaw - pan) * ease
    tilt += (pitch - tilt) * ease
    spread += (offset - spread) * ease
    ship.separate(spread, shot === 'open' ? Math.min(1, age * 0.54) : 0)
    if (!id) return
    return {
      zoom:
        zoom + (shot === 'open' ? 0.32 : 0.08) * (1 - Math.exp(-age * 0.36)),
      spread,
      open: shot === 'open',
      yaw: pan,
      pitch: tilt,
    }
  }
}

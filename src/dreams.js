import { faces } from './campaign.json'

const images = import.meta.glob('../assets/dream_*.webp', {
  eager: true,
  import: 'default',
})
const imageURL = (name) => images['../assets/dream_' + name + '.webp']
const descriptions = {
  intake:
    'The intake assistant waits behind a desk in a rain-soaked hall under a golden globe.',
  parent: 'An old man lies in a lamplit bed surrounded by rising water.',
  kitchen:
    'A woman sits at a kitchen table as dunes pour in beneath an eclipse.',
  mirror:
    'A young man fastens his watch underwater in a bathroom mirror. Fish swim through the glass.',
  threshold:
    'A table and mirror stand in the sea beside stairs leading to a door beneath inverted dunes.',
  forgotten:
    'The mirror has vanished. Only the table remains beside the stairs.',
}
const portraits = {
  intake: [
    'upload_witness',
    'An intake assistant sits opposite you in a green-lit clinic.',
  ],
  parent: ['parent', 'Your parent sits in a bed beside a small amber lamp.'],
  kitchen: [
    'spouse',
    'Your spouse faces you across the breakfast table in early sunlight.',
  ],
  mirror: [
    'younger_self',
    'Your younger self studies his reflection above the sink.',
  ],
}
const poses = {
  dream_t1_warm_a: 'lean',
  dream_t1_warm_b: 'mug',
  dream_s1_b2_fight: 'lean',
  dream_s1_b2_gutter: 'window',
  dream_s1_close_1: 'window',
  dream_s1_close_2: 'mug',
  dream_ys_open_2: 'wipe',
  dream_ys_c1_watch: 'watch',
  dream_ys_c1_awake: 'sink',
  dream_ys_b2_stub: 'wipe',
  dream_ys_b2_strap: 'watch',
  dream_ys_b3_open_2: 'watch',
}
export function vision(id) {
  if (id.startsWith('pro_ast_')) return 'intake'
  if (id.startsWith('s2p_ovs')) return 'threshold'
  if (id.startsWith('s2p_')) return 'parent'
  if (id.startsWith('dream_ys')) return 'mirror'
  if (id.startsWith('dream_')) return 'kitchen'
  if (id.startsWith('ovs_'))
    return id === 'ovs_s1_done_prune' ? 'forgotten' : 'threshold'
}

export function prepareVision(id, current) {
  const name = vision(id)
  if (
    name &&
    name !== current &&
    import.meta.env.MODE === 'pages' &&
    !navigator.connection?.saveData
  ) {
    const image = new Image()
    image.fetchPriority = 'low'
    image.src = imageURL(name)
  }
}

function motesLayer(element, name) {
  // Keep the particle paths in the same 5:4 space as the brushwork.
  const canvas = document.createElement('canvas')
  canvas.width = 1250
  canvas.height = 1000
  element.append(canvas)
  const c = canvas.getContext('2d')
  if (!c) return
  const bubbles = name === 'mirror'
  const waterfall = name === 'threshold'
  const motes = Array.from({ length: waterfall ? 390 : 85 }, (_, i) => ({
    origin: waterfall
      ? [175, 878, 399, 1105][i % 4] +
        (Math.random() - 0.5) * (i % 4 < 2 ? 54 : 15)
      : bubbles
        ? 310 + Math.random() * 800
        : Math.random() * 1140,
    phase: Math.random(),
    speed: Math.random() * 0.6 + 0.5,
    size: Math.random() ** 3 * (bubbles ? 5 : 1.55) + 0.65,
  }))
  let previous = -1
  return (time) => {
    if (time - previous < 1 / 30 && time >= previous) return
    previous = time
    c.clearRect(0, 0, 1250, 1000)
    if (!time) return
    c.globalCompositeOperation = 'lighter'
    c.fillStyle = '#ffcb79'
    c.strokeStyle = '#bbefff'
    for (const { origin, phase, speed, size } of motes) {
      const t = (phase + time * speed * (waterfall ? 0.32 : 0.08)) % 1
      const x = origin + Math.sin(7 * t + phase * 18) * (waterfall ? 3 : 14)
      const y = waterfall ? 160 + t * 425 : (1 - t) * (bubbles ? 638 : 950)
      c.globalAlpha = Math.sin(t * Math.PI) * (waterfall ? 0.48 : 0.35)
      if (bubbles) {
        c.beginPath()
        c.arc(x, y, size, 0, Math.PI * 2)
        c.stroke()
        c.fillStyle = '#cdf6ff'
        c.fillRect(x - size * 0.6, y - size * 0.8, 1.3, 1.3)
      } else c.fillRect(x, y, size, waterfall ? size * 2.7 : size)
    }
    if (name === 'kitchen') {
      c.strokeStyle = '#ffdfb1'
      for (const [x, y] of [
        [288, 714],
        [891, 596],
      ]) {
        for (let i = 0; i < 18; i++) {
          const t = (time * 0.22 + i / 18) % 1
          const a = x - t * 40 + Math.sin(10 * t + time * 1.1 + x) * t * 23
          c.globalAlpha = 0.034 * Math.sin(t * Math.PI)
          c.beginPath()
          c.ellipse(
            a,
            y - t * 140,
            5 + t * 14,
            18,
            0.4 * Math.sin(time + t * 9),
            0,
            Math.PI * 2,
          )
          c.lineWidth = 7
          c.stroke()
        }
      }
      c.lineWidth = 1
    }
  }
}

// A pose change keeps the last frame in place until the next one has decoded.
function portraitLayer(element, room) {
  const [subject, description] = portraits[room]
  let previous
  return (_, line) => {
    const pose = faces[line] || poses[line] || 'base'
    if (pose === previous) return
    previous = pose
    const image = new Image()
    image.className = 'archive'
    image.alt =
      pose === 'farewell' ? 'An empty bed beside a lamp.' : description
    image.onload = () => {
      if (element.lastElementChild !== image) return
      image.classList.add('visible')
      const old = image.previousElementSibling
      if (old) {
        old.alt = ''
        // No animation is created when reduced motion is enabled.
        const fade = image.getAnimations()[0]
        if (fade)
          fade.finished.then(
            () => old.remove(),
            () => {},
          )
        else old.remove()
      }
    }
    image.src = imageURL(subject + '_' + (pose === 'base' ? 'impasto' : pose))
    while (element.childElementCount > 1) element.lastElementChild.remove()
    element.append(image)
  }
}

function landscape(element, name) {
  const image = new Image()
  image.alt = descriptions[name]
  image.onload = () => image.classList.add('visible')
  image.src = imageURL(name)
  element.append(image)
}

export function paint(element, initial) {
  let look, room, draw
  return (time, line) => {
    const next = document.body.dataset.look || 'a'
    const name =
      next === 'c' && line.startsWith('s2p_ovs')
        ? 'interrupt'
        : vision(line) || initial
    if (next !== look || name !== room) {
      // Keep the original sea visible while the mirror dissolves.
      const retain =
        name === 'forgotten' &&
        room === 'threshold' &&
        next === look &&
        next !== 'c'
      if (retain) element.querySelector('canvas')?.remove()
      else element.replaceChildren()
      const symbolic = next === 'b' && !portraits[name]
      element.classList.toggle('triptych', symbolic)
      look = next
      room = name
      if (look === 'c') draw = signal(element, name)
      else if (look === 'b' && !symbolic) draw = portraitLayer(element, name)
      else {
        if (name === 'forgotten') {
          if (!retain) landscape(element, 'threshold')
          element.querySelector('img').alt = ''
        }
        landscape(element, name)
        draw =
          symbolic || name === 'forgotten' ? null : motesLayer(element, name)
      }
    }
    draw?.(time, line)
  }
}

// Each voice leaves a different standing wave suspended in the dark.
const signals = {
  intake: [
    '#78dad6',
    '#ffd49f',
    'A pale iris opens around a single amber point.',
  ],
  kitchen: [
    '#ff9149',
    '#ffedb3',
    'Two curls of fire circle one another like steam above a cup.',
  ],
  mirror: [
    '#5bafd9',
    '#abfff7',
    'Two blue currents meet their reflection at a trembling waterline.',
  ],
  parent: [
    '#b778aa',
    '#ffcb93',
    'Fine threads of light coil around a pulse like a sleeping shell.',
  ],
  interrupt: [
    '#a971c4',
    '#ffa883',
    'A thin fracture runs through a violet shell. The two halves pull apart.',
  ],
  threshold: [
    '#80dff6',
    '#ffd294',
    'Two lights hang on opposite sides of a radiant vertical seam.',
  ],
  forgotten: [
    '#ffd294',
    '#ba936c',
    'A single warm light hangs beside the seam. The other has gone out.',
  ],
}
function signal(element, name) {
  const canvas = document.createElement('canvas')
  canvas.className = 'signal'
  canvas.width = 1250
  canvas.height = 1000
  const [cold, warm, description] = signals[name]
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', description)
  element.append(canvas)
  const c = canvas.getContext('2d')
  if (!c) {
    canvas.remove()
    landscape(element, name === 'interrupt' ? 'threshold' : name)
    return
  }
  const { sin, cos, PI } = Math
  const tau = PI * 2
  const door = name === 'threshold' || name === 'forgotten'
  const interrupt = name === 'interrupt'
  const mirror = name === 'mirror'
  const kitchen = name === 'kitchen'
  const parent = name === 'parent'
  let previous = -1
  c.translate(584, 500)
  c.globalCompositeOperation = 'lighter'
  function glow(x, y, r, color) {
    const light = c.createRadialGradient(x, y, 0, x, y, r)
    light.addColorStop(0, color)
    light.addColorStop(1, color.slice(0, 7) + '00')
    c.fillStyle = light
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }
  function star(x, y, color) {
    glow(x, y, 88, color + '4c')
    glow(x, y, 30, color + '92')
    glow(x, y, 11, '#ffffeaff')
    c.fillStyle = color + '77'
    c.fillRect(x - 61, y - 0.5, 122, 1)
  }
  return (time) => {
    if (time >= previous && time - previous < 1 / 24) return
    previous = time
    const t = time * 0.38
    c.clearRect(-584, -500, 1250, 1000)
    glow(0, 0, 490, cold + '23')
    for (let i = 0; i < 420; i++) {
      const a = i * 2.4 + t * 0.04,
        r = 55 + (i % 173) * 2.4
      c.fillStyle = i % 17 ? cold + '55' : warm + 'bc'
      const size = i % 17 ? 1.4 : 2.8
      c.fillRect(r * cos(a), r * sin(a), size, size)
    }
    for (let i = 0; i < 80; i++) {
      const q = i / 79
      const side = i % 2 ? 1 : -1
      if (name === 'forgotten' && side > 0) continue
      c.beginPath()
      for (let j = 0; j <= 180; j++) {
        const a = (j * tau) / 180
        const phase = a + t + q * 4
        const fold = sin(phase * 2) * cos(3 * a - t)
        let x, y
        if (interrupt) {
          const r = 62 + 245 * q + 36 * fold
          x = side * (34 + 14 * sin(t) + r * Math.abs(sin(a)))
          y = 1.22 * r * cos(a) + side * 29 * sin(t)
        } else if (door) {
          x = side * (11 + q * (250 + 105 * cos(a) + 32 * fold)) * sin(a) ** 2
          y = 375 * cos(a) + 22 * fold
        } else if (mirror) {
          x = 420 * cos(a)
          y = side * (35 + q * 196 + 78 * fold) * sin(a) ** 2
        } else if (kitchen) {
          x = side * (102 + q * 103) + sin(a) * 142 + fold * 58
          y = cos(a) * 218 + 115 * sin(phase) - 67 * q
        } else if (parent) {
          const r = 46 + q * 275 + 52 * cos(3 * a + q * 6 + t)
          x = 1.14 * r * cos(a)
          y = 0.87 * r * sin(a) + 65 * fold
        } else {
          const r = 104 + q * 184 + 49 * fold + 32 * cos(7 * a + q * 6 + t)
          x = 1.29 * r * cos(a)
          y = 0.88 * r * sin(a)
        }
        c.lineTo(x, y)
      }
      c.strokeStyle = (side > 0 ? cold : warm) + (i % 9 ? '4a' : '99')
      c.lineWidth = i % 9 ? 0.9 : 1.35
      c.stroke()
    }
    if (door || kitchen) {
      star(-158, 0, warm)
      if (name !== 'forgotten') star(158, 0, cold)
    } else star(0, 0, warm)
    if (door || mirror || interrupt) {
      c.save()
      if (door || interrupt) c.rotate(PI / 2)
      const light = c.createLinearGradient(-480, 0, 480, 0)
      light.addColorStop(0, cold + '00')
      light.addColorStop(0.5, '#fff8dd')
      light.addColorStop(1, warm + '00')
      c.fillStyle = light
      c.fillRect(-480, -1, 960, 2)
      c.restore()
    }
  }
}

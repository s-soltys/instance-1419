import kitchen from '../assets/dream_kitchen.webp'
import mirror from '../assets/dream_mirror.webp'
import threshold from '../assets/dream_threshold.webp'
import forgotten from '../assets/dream_forgotten.webp'

const images = { kitchen, mirror, threshold, forgotten }

export function vision(id) {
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
    image.src = images[name]
  }
}

export function paint(element, name) {
  const image = new Image()
  image.alt = {
    kitchen:
      'A woman sits at a kitchen table as dunes pour in beneath an eclipse.',
    mirror:
      'A young man fastens his watch underwater in a bathroom mirror. Fish swim through the glass.',
    threshold:
      'A table and mirror stand in the sea beside stairs leading to a door beneath inverted dunes.',
    forgotten:
      'The mirror has vanished. Only the table remains beside the stairs.',
  }[name]
  image.src = images[name]
  image.onload = () => image.classList.add('visible')
  element.append(image)
  if (name === 'forgotten') return

  // Keep the particle paths in the same 5:4 space as the brushwork.
  const canvas = document.createElement('canvas')
  canvas.width = 1250
  canvas.height = 1000
  element.append(canvas)
  const c = canvas.getContext('2d')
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
    if (!waterfall && !bubbles) {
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

import ring from '../assets/jwst_ring_nebula.webp'
import field from '../assets/jwst_smacs0723.webp'
import { tone, lock } from './audio'
export const tasks = {
  bearing: [
    'CON–02',
    'Sol–Centauri',
    'Stellar bearing',
    'Repeat the four flashes in order. Select the stars or press their letter keys.',
    'Home bearing fixed. The prism can now use these stars as a reference.',
    'prism',
    'Calibrate prism',
  ],
  prism: [
    'PRM–09',
    'Ring Nebula',
    'Spectral alignment',
    'Move each color to its white reference mark. When the edges coincide, the shell resolves.',
    'Both emission lines match the reference. A second probe is calling.',
    'relay',
    'Answer 1420',
  ],
  lens: [
    'LNS–04',
    'Cluster J1419-A',
    'Gravitational lens',
    'Switch to near-infrared. Then turn the two plates to connect the broken line across the field.',
    'The galaxies curve around the cluster. One line cuts straight through both plates.',
    'confirm',
    'Send frame',
  ],
}
const tau = 2 * Math.PI,
  ice = '#ffe3a7',
  orange = '#ffb464',
  cream = '#fff7e2'
const points = [
  [-0.62, -0.23],
  [-0.17, -0.65],
  [0.42, -0.42],
  [0.67, 0.17],
  [0.13, 0.57],
  [-0.39, 0.31],
]
const seq = [1, 5, 4, 2]
function plate(url) {
  const img = new Image()
  img.src = url
  return img
}
let m57, cluster
let rgb
function separate() {
  rgb = [0, 1, 2].map((n) => {
    const c = document.createElement('canvas')
    c.width = m57.width
    c.height = m57.height
    const ctx = c.getContext('2d')
    ctx.drawImage(m57, 0, 0)
    const pixels = ctx.getImageData(0, 0, c.width, c.height)
    for (let i = 0; i < pixels.data.length; i += 4)
      for (let k = 0; k < 3; k++) if (k !== n) pixels.data[i + k] = 0
    ctx.putImageData(pixels, 0, 0)
    return c
  })
}

export function instrument(name, canvas, complete) {
  const c = canvas.getContext('2d'),
    ui = document.querySelector('#controls'),
    progress = document.querySelector('#progress')
  const con = name === 'bearing',
    lens = name === 'lens'
  // The next target can load during the preceding observation. Chapter
  // select may jump straight to any instrument, so also load on demand.
  if (!lens) m57 ??= plate(ring)
  if (!con) cluster ??= plate(field)
  let done = false,
    step = 0,
    show = 0,
    elapsed = -0.55,
    wrong = -1,
    lastSound = -1,
    ir = false,
    drag = -1,
    angle = 0,
    prev = 0,
    chosen = 0
  let v = lens ? [53, -68] : [-36, 39],
    ref = lens ? [0, 0] : [18, -14]
  const inPlace = (i) => Math.abs(v[i] - ref[i]) <= (lens ? 3 : 2)
  const offset = (i) => (inPlace(i) ? 0 : v[i] - ref[i])
  const rays = [0, 1, 2, 3].map((i) => `<i id="ray${i}"></i>`).join('')
  if (con) {
    ui.innerHTML = `<div class="slots">${rays}</div><button class="text" id="replay">↻ &nbsp; Replay signal</button>`
    ui.querySelector('button').onclick = () => {
      if (!done) {
        elapsed = 0
        show = step = 0
        wrong = lastSound = -1
        status()
      }
    }
  } else {
    ui.innerHTML =
      (lens
        ? '<button class="band text" id="ir">Visible &nbsp; → &nbsp; Near-IR</button>'
        : '') +
      ['Hydrogen', 'Oxygen']
        .map(
          (s, i) =>
            `<label class="dial"><span>${lens ? ['Outer plate', 'Inner plate'][i] : s}<b></b></span><i style="--target:${50 + ref[i]}%"><input aria-label="${lens ? ['Outer plate', 'Inner plate'][i] : s}" type="range" min="${lens ? -90 : -50}" max="${lens ? 90 : 50}" value="${v[i]}" ${lens ? 'disabled' : ''}></i></label>`,
        )
        .join('')
    ui.querySelectorAll('input').forEach((el, i) => {
      el.oninput = () => change(i, +el.value)
      el.onfocus = () => (chosen = i)
    })
    if (lens)
      ui.querySelector('#ir').onclick = function () {
        if (done || ir) return
        ir = true
        this.innerText = 'Near-IR   /   2.0 µm'
        this.disabled = true
        ui.querySelectorAll('input').forEach((el) => (el.disabled = false))
        tone(280, 0.4)
        status()
      }
  }
  function change(i, x) {
    if (done || (lens && !ir)) return
    chosen = i
    let before = inPlace(i)
    v[i] = Math.round(Math.max(lens ? -90 : -50, Math.min(lens ? 90 : 50, x)))
    if (!before && inPlace(i)) tone(720, 0.28)
    if (inPlace(0) && inPlace(1)) {
      v = [...ref]
      finish()
    }
    status()
  }
  function status() {
    if (done) return
    if (con) {
      ui.querySelectorAll('i').forEach(
        (e, i) => (e.className = i < step ? 'on' : ''),
      )
      progress.textContent =
        show < 4
          ? 'Watch the sequence'
          : wrong >= 0
            ? 'Missed star  /  Try again'
            : step
              ? 'Tracking  ·  ' + step + ' / 4'
              : 'Repeat the sequence'
    } else {
      ui.querySelectorAll('label').forEach((el, i) => {
        el.classList.toggle('set', inPlace(i))
        el.querySelector('input').value = v[i]
        el.querySelector('b').textContent = inPlace(i)
          ? '✓ LOCK'
          : lens
            ? (v[i] > 0 ? '+' : '') + v[i] + '°'
            : ((i ? 500.7 : 656.3) + offset(i) * 0.2).toFixed(1) + ' nm'
      })
      progress.textContent =
        lens && !ir
          ? 'Visible spectrum'
          : inPlace(0) || inPlace(1)
            ? '01 / 02 aligned'
            : lens
              ? 'Drag the rings or use the dials'
              : '02 bands dispersed'
    }
  }
  function finish() {
    done = true
    lock()
    progress.textContent = lens ? 'Anomaly recorded' : 'Reference locked'
    complete()
  }
  function select(i) {
    if (show < 4 || done) return
    if (seq[step] === i) {
      step++
      wrong = -1
      tone(380 + i * 80, 0.22, 0.07)
      if (step === 4) finish()
    } else {
      step = 0
      wrong = i
      tone(105, 0.26, 0.08)
    }
    status()
  }
  function local(e) {
    const b = canvas.getBoundingClientRect()
    return [
      (e.clientX - b.left - b.width / 2) / (0.4167 * b.width),
      (e.clientY - b.top - b.height / 2) / (0.4167 * b.width),
    ]
  }
  canvas.onpointerdown = (e) => {
    if (done) return
    const [x, y] = local(e)
    if (con) {
      let i = points.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 0.17)
      if (i >= 0) select(i)
    } else if (lens && ir) {
      const r = Math.hypot(x, y)
      if (r > 0.8 || r < 0.06) return
      drag = r > 0.415 ? 0 : 1
      angle = v[drag]
      prev = Math.atan2(y, x)
      canvas.setPointerCapture(e.pointerId)
    }
  }
  canvas.onpointermove = (e) => {
    if (drag < 0 || done) return
    const [x, y] = local(e),
      a = Math.atan2(y, x),
      d = a - prev
    const delta = (Math.atan2(Math.sin(d), Math.cos(d)) * 180) / Math.PI
    // Keep fractional degrees between events. Round the cumulative
    // angle once per update so slow drags follow the same arc as fast ones.
    prev = a
    angle = Math.max(-90, Math.min(90, angle + delta))
    if (Math.round(angle) !== v[drag]) change(drag, angle)
  }
  canvas.onlostpointercapture = canvas.onpointerup = () => (drag = -1)
  status()
  function disk(r, x = 0, y = 0) {
    c.beginPath()
    c.arc(x, y, r, 0, tau)
  }
  function line(x, y, a, b) {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(a, b)
    c.stroke()
  }
  function star(x, y, r, col) {
    c.save()
    c.translate(x, y)
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 7)
    g.addColorStop(0, '#ffffff')
    g.addColorStop(0.045, col)
    g.addColorStop(0.16, col + '8a')
    g.addColorStop(0.46, col + '20')
    g.addColorStop(1, col + '00')
    c.fillStyle = g
    c.fillRect(-r * 7, -r * 7, r * 14, r * 14)
    c.fillStyle = '#fffeee'
    disk(r * 0.39)
    c.fill()
    c.rotate(0.23)
    c.strokeStyle = col + 'aa'
    c.lineWidth = 1
    line(-r * 3, 0, r * 3, 0)
    line(0, -r * 3, 0, r * 3)
    c.restore()
  }
  function trace(t) {
    let active =
      show < 4 && elapsed % 1.02 > 0.15 && elapsed % 1.02 < 0.94
        ? seq[show]
        : -1
    if (active >= 0 && lastSound !== show) {
      tone(380 + active * 80, 0.4, 0.06)
      lastSound = show
    }
    c.lineWidth = 2
    c.strokeStyle = ice
    c.beginPath()
    for (let i = 0; i < step; i++) {
      let p = points[seq[i]]
      c.lineTo(p[0] * 500, p[1] * 500)
    }
    c.stroke()
    points.forEach(([u, v], i) => {
      const x = u * 500,
        y = v * 500,
        hit = seq.slice(0, step).includes(i),
        lit = active === i
      const color = lit ? orange : hit ? ice : wrong === i ? '#ff6545' : cream
      star(x, y, lit ? 46 : hit ? 21 : 14 + 2 * Math.sin(i + t * 2), color)
      c.strokeStyle = color
      c.lineWidth = lit ? 4 : 1.6
      disk(lit ? 55 : 36, x, y)
      c.stroke()
      if (lit) {
        disk(59 + (elapsed % 1.02) * 33, x, y)
        c.stroke()
      }
      c.fillStyle = color
      c.font = '500 23px "IBM Plex Mono"'
      c.textAlign = 'center'
      c.fillText(hit ? 1 + seq.indexOf(i) : 'ABCDEF'[i], x, y + 69)
    })
  }
  function scope() {
    c.lineWidth = 1.6
    c.strokeStyle = '#ffe3be70'
    disk(509)
    c.stroke()
    c.strokeStyle = '#ffddba4d'
    disk(550)
    c.stroke()
    c.fillStyle = '#ffeacb'
    for (let i = 0; i < 180; i++) {
      c.rotate(tau / 180)
      c.globalAlpha = i % 5 ? 0.4 : 0.9
      c.fillRect(-1, 516, i % 5 ? 1.3 : 2, i % 5 ? 7 : i % 15 ? 15 : 24)
    }
    c.globalAlpha = 1
    c.strokeStyle = done ? ice : orange
    c.lineWidth = 4
    for (let i = 0; i < 4; i++) {
      c.rotate(tau / 4)
      line(0, -565, 0, -491)
    }
    c.lineWidth = 2
    c.beginPath()
    c.arc(
      0,
      0,
      550,
      -Math.PI / 2,
      -Math.PI / 2 +
        tau * (done ? 1 : con ? step / 4 : (+inPlace(0) + +inPlace(1)) / 2),
    )
    c.stroke()
  }
  function deep(t) {
    for (let j = 2; j >= 0; j--) {
      c.save()
      disk([208, 391, 500][j])
      c.clip()
      if (j < 2) c.rotate((offset(1 - j) * Math.PI) / 180)
      if (cluster.complete && cluster.naturalWidth)
        c.drawImage(cluster, -517, -528, 1034, 1056)
      if (ir) {
        c.rotate(-0.43)
        c.translate(0, -51)
        c.shadowColor = '#ffe6bd'
        c.shadowBlur = 14
        c.fillStyle = '#ffac62'
        c.fillRect(-530, -2, 1060, 4)
        c.fillStyle = 'white'
        c.fillRect(-530, -1, 1060, 2)
        for (let i = -450; i <= 450; i += 75) {
          c.fillRect(i, -7, 1, 14)
          c.fillRect(i + 5, -4, 1, 8)
        }
      } else {
        c.fillStyle = '#10294099'
        c.fillRect(-550, -550, 1100, 1100)
      }
      c.restore()
    }
    if (ir && !done)
      for (let i = 0; i < 2; i++) {
        c.lineWidth = 6
        c.strokeStyle = '#07101a'
        disk(i === 0 ? 391 : 208)
        c.stroke()
        c.lineWidth = 2
        c.strokeStyle = inPlace(i) ? ice : chosen === i ? orange : '#e0deda9a'
        c.stroke()
      }
    if (done) {
      c.strokeStyle = '#ffebbd'
      c.globalAlpha = 0.35 + 0.33 * Math.sin(3 * t)
      c.lineWidth = 1
      c.rotate(-0.43)
      line(-450, -64, 450, -64)
      line(-450, -38, 450, -38)
      c.globalAlpha = 1
    }
  }
  return {
    key(k) {
      if (done) return
      if (con) {
        if (/^[a-f]$/i.test(k)) select('abcdef'.indexOf(k.toLowerCase()))
        if (k === 'r') ui.querySelector('button').click()
      } else if (k === ' ' && lens && !ir) ui.querySelector('button').click()
      else if (k === 'ArrowUp' || k === 'ArrowDown') {
        chosen = 1 - chosen
        ui.querySelectorAll('input')[chosen].focus()
      } else if (k === 'ArrowLeft' || k === 'ArrowRight')
        change(chosen, v[chosen] + (k === 'ArrowLeft' ? -1 : 1))
    },
    draw(dt, t) {
      if (con && show < 4) {
        elapsed += Math.min(0.1, dt)
        let n = Math.max(0, Math.floor(elapsed / 1.02))
        if (n !== show) {
          show = n
          status()
        }
      }
      const size = Math.round(
        Math.min(canvas.clientWidth * devicePixelRatio * 1.25, 1450),
      )
      if (canvas.width !== size) canvas.height = canvas.width = size
      c.setTransform(size / 1200, 0, 0, size / 1200, size / 2, size / 2)
      c.clearRect(-600, -600, 1200, 1200)
      c.save()
      disk(500)
      c.clip()
      if (con) {
        c.fillStyle = '#020e183e'
        c.fillRect(-500, -500, 1000, 1000)
        trace(t)
      } else if (lens) deep(t)
      else if (m57.complete && m57.naturalWidth) {
        if (!rgb) separate()
        c.globalCompositeOperation = 'lighter'
        rgb.forEach((channel, i) =>
          c.drawImage(
            channel,
            -705 + (i === 1 ? 0 : offset(i / 2) * 2.65),
            -440,
            1410,
            881,
          ),
        )
        c.globalCompositeOperation = 'source-over'
      }
      const shade = c.createRadialGradient(0, 0, 388, 0, 0, 502)
      shade.addColorStop(0, '#00000000')
      shade.addColorStop(1, '#02080ece')
      c.fillStyle = shade
      c.fillRect(-502, -502, 1004, 1004)
      c.restore()
      scope()
    },
  }
}

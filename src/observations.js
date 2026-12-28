import './observations.css'
import { tone, lock } from './audio'
import carina from '../assets/obs_carina.webp'
import polar from '../assets/obs_polar.webp'
import deep from '../assets/obs_deep.webp'
import glare from '../assets/obs_glare.webp'
import transit from '../assets/obs_transit.webp'

export const extraTasks = {
  carina: [
    'WAV–01',
    'Carina Rift',
    'Infrared harmonics',
    'Match the solid wave to the dashed trace. Set the distance between crests first, then slide them into phase.',
    'The dust falls away in infrared. Nothing in Carina makes a straight edge like the one at J1419-A.',
    'crossing',
    'Enter sleep',
  ],
  polar: [
    'POL–12',
    'Horsehead',
    'Polarized dust',
    'Turn the filter until the glare goes dark. Watch the three points behind the dust come into focus.',
    'The polarized glare is gone. A fine straight line remains behind the dust.',
    'deep',
    'Deep exposure',
  ],
  deep: [
    'EXP–13',
    'Ultra Deep Field',
    'Photon stacking',
    'Collect three clean exposures. Click the shutter or press Space between cosmic rays. A spoiled frame costs only that exposure.',
    'The same line cuts across the furthest galaxies in the field. A second probe has sent its readings.',
    'report',
    'Answer 1420',
  ],
  glare: [
    'COR–11',
    'Fomalhaut',
    'Coronagraph',
    'Drag the black mask over the star, or use the arrow keys to center it. Look for faint companions beneath the glare.',
    'Two faint lights emerge inside the debris ring. Neither leaves a straight reflection on the sensor.',
    'optional2',
    'Return to sky',
  ],
  transit: [
    'TRN–08',
    'Kepler-186',
    'Transit photometry',
    'Fit the solid curve to the dashed dips in starlight. Adjust the orbit to match their spacing, then change the size of the planet.',
    'A planet crosses the star on schedule. The shutter records every dip without a hitch.',
    'optional2',
    'Return to sky',
  ],
}

const plates = { carina, polar, deep, glare, transit }
// [label, initial dial value, lock, units]
const settings = {
  carina: [
    ['Crest spacing', 21, 68, (n) => `${n + 24} px`],
    ['Phase', 79, 37, (n) => `${Math.round(n * 3.6)}°`],
  ],
  polar: [['Analyzer', 21, 72, (n) => `${Math.round(1.8 * n)}°`]],
  deep: [],
  glare: [
    ['Horizontal', 15, 50, (n) => `${n - 50}`],
    ['Vertical', 78, 50, (n) => `${n - 50}`],
  ],
  transit: [
    ['Orbital period', 24, 62, (n) => `${((n + 14) / 6).toFixed(1)} d`],
    ['Radius ratio', 89, 45, (n) => `${((n + 15) / 5).toFixed(1)} %`],
  ],
}
const colors = {
  a: {
    light: '#fff0cd',
    ink: '#ffb668',
    line: '#ff9638',
    tint: 'saturate(1.16)',
  },
  b: {
    light: '#dcfbff',
    ink: '#70dbfd',
    line: '#34f4e1',
    tint: 'grayscale(1) contrast(1.15)',
  },
  c: {
    light: '#fff3ee',
    ink: '#ffad99',
    line: '#ff6688',
    tint: 'hue-rotate(-48deg) saturate(1.4)',
  },
}
const tau = 2 * Math.PI
const clamp = (n) => Math.min(100, Math.max(0, Math.round(n)))
function surface(size) {
  const element = document.createElement('canvas')
  element.width = element.height = size
  return element.getContext('2d')
}

// Prepare each film stock only when selected. The source plates stay at
// their native aspect ratios even when the instrument changes aperture.
function develop(image, look) {
  const ctx = surface(1100)
  const span = Math.min(image.naturalWidth, image.naturalHeight)
  ctx.filter = colors[look].tint
  ctx.drawImage(
    image,
    (image.naturalWidth - span) / 2,
    (image.naturalHeight - span) / 2,
    span,
    span,
    0,
    0,
    1100,
    1100,
  )
  ctx.filter = 'none'
  if (look === 'b') {
    ctx.globalCompositeOperation = 'multiply'
    ctx.fillStyle = '#82d5ff'
    ctx.fillRect(0, 0, 1100, 1100)
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = '#00101f33'
    for (let i = 0; i < 1100; i += 6) ctx.fillRect(0, i, 1100, 2)
  }
  if (look === 'c') {
    ctx.globalCompositeOperation = 'screen'
    ctx.globalAlpha = 0.22
    ctx.drawImage(
      image,
      (image.naturalWidth - span) / 2,
      (image.naturalHeight - span) / 2,
      span,
      span,
      -35,
      -35,
      1170,
      1170,
    )
  }
  return ctx.canvas
}

function circle(ctx, x, y, r) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, tau)
}
function rule(ctx, x, y, u, v) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(u, v)
  ctx.stroke()
}
function glow(ctx, x, y, r, color, intensity = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(0.21, color + '90')
  g.addColorStop(0.54, color + '2f')
  g.addColorStop(1, color + '00')
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  ctx.globalAlpha = intensity
  ctx.fillStyle = g
  ctx.fillRect(x - r, y - r, r * 2, r * 2)
  ctx.restore()
}
function star(ctx, x, y, r, color) {
  glow(ctx, x, y, r * 6, color)
  ctx.save()
  ctx.translate(x, y)
  ctx.strokeStyle = color
  ctx.lineWidth = 1.5
  for (let i = 0; i < 4; i++) {
    ctx.rotate(tau / 8)
    const s = i % 2 ? r * 4 : r * 2
    rule(ctx, -s, 0, s, 0)
  }
  circle(ctx, 0, 0, r * 0.5)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.restore()
}
function path(ctx, look) {
  if (look === 'b') {
    ctx.beginPath()
    for (const sign of [-1, 1]) {
      ctx.lineTo(454 * sign, 500 * sign)
      ctx.lineTo(500 * sign, 454 * sign)
      ctx.lineTo(500 * sign, -454 * sign)
      ctx.lineTo(454 * sign, -500 * sign)
    }
    ctx.closePath()
  } else circle(ctx, 0, 0, 500)
}
function housing(ctx, look, progress, t) {
  const { ink, light } = colors[look]
  ctx.save()
  ctx.lineWidth = 2
  ctx.strokeStyle = ink
  path(ctx, look)
  ctx.stroke()
  if (look === 'b') {
    ctx.strokeStyle = ink + '8f'
    ctx.fillStyle = light
    for (let side = 0; side < 4; side++) {
      for (let i = -45; i <= 45; i++) {
        const len = i % 10 === 0 ? 28 : i % 5 === 0 ? 14 : 7
        rule(ctx, i * 10, -510, i * 10, -510 - len)
      }
      rule(ctx, -462, -515, -515, -462)
      ctx.rotate(tau / 4)
    }
    ctx.fillRect(-450, 555, progress * 900, 5)
    ctx.strokeRect(-450, 555, 900, 5)
  } else {
    ctx.strokeStyle = ink + '77'
    circle(ctx, 0, 0, 552)
    ctx.stroke()
    if (look === 'c') {
      ctx.rotate(0.07 * t)
      for (let i = 0; i < 7; i++) {
        ctx.rotate(tau / 7)
        ctx.beginPath()
        ctx.ellipse(0, 0, 580, 481, 0, 0, tau)
        ctx.stroke()
        glow(ctx, 0, 534, 72, ink, 0.5)
      }
    } else {
      for (let i = 0; i < 240; i++) {
        ctx.rotate(tau / 240)
        const major = i % 20 === 0
        ctx.fillStyle = major ? light : ink + 'ab'
        ctx.fillRect(-1, 512, major ? 4 : 2, major ? 30 : i % 5 ? 7 : 15)
      }
    }
    ctx.strokeStyle = light
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.arc(0, 0, 552, -tau / 4, -tau / 4 + tau * progress)
    ctx.stroke()
  }
  ctx.restore()
}

// Separate the live and reference strokes even over bright cloud ridges.
function profile(ctx, look, live, reference, base) {
  const { line, light } = colors[look]
  ctx.save()
  ctx.translate(0, base)
  ctx.lineWidth = 1.5
  ctx.strokeStyle = light + '50'
  for (let x = -360; x <= 360; x += 60) rule(ctx, x, -120, x, 120)
  for (let y = -120; y <= 120; y += 40) rule(ctx, -360, y, 360, y)
  for (const [fn, color] of [
    [reference, light],
    [live, line],
  ]) {
    ctx.beginPath()
    for (let x = -374; x <= 374; x += 2) ctx.lineTo(x, fn(x))
    ctx.setLineDash(fn === reference ? [10, 8] : [])
    ctx.strokeStyle = '#040914bb'
    ctx.lineWidth = 9
    ctx.stroke()
    ctx.strokeStyle = color
    ctx.lineWidth = 4
    ctx.shadowColor = color
    ctx.shadowBlur = 6
    ctx.stroke()
    ctx.shadowBlur = 0
  }
  ctx.restore()
}

function wave([spacing, phase]) {
  return (x) =>
    Math.sin(tau * (x / ((spacing + 24) * 2.65) + phase / 100)) *
    (88 + 19 * Math.sin(x * 0.025))
}
function lightCurve([spacing, radius]) {
  const period = (spacing + 14) * 2.85
  return (x) => {
    const d = Math.abs(x - Math.round(x / period) * period)
    return (
      -54 + Math.pow((radius + 15) / 60, 2) * 72 * (1 - Math.tanh((d - 18) / 6))
    )
  }
}

function polarizer(ctx, look, value, leak, t) {
  const { ink, light } = colors[look]
  ctx.save()
  ctx.rotate(-0.43)
  ctx.strokeStyle = light
  ctx.lineWidth = 2
  ctx.globalAlpha = (1 - leak) ** 3
  rule(ctx, -490, 35, 490, 35)
  for (const x of [-270, 5, 308]) star(ctx, x, 35, 9 + Math.sin(x + t * 2), ink)
  ctx.restore()
  ctx.save()
  ctx.rotate((value * Math.PI) / 100)
  ctx.strokeStyle = light
  ctx.globalAlpha = 0.12 + leak * 0.45
  for (let x = -500; x < 500; x += 17) rule(ctx, x, -700, x, 700)
  ctx.globalAlpha = 1
  for (let i = 0; i < 2; i++) {
    ctx.rotate(Math.PI)
    ctx.fillStyle = light
    ctx.beginPath()
    ctx.moveTo(0, -419)
    ctx.lineTo(-18, -475)
    ctx.lineTo(18, -475)
    ctx.fill()
  }
  ctx.restore()
  glow(ctx, 0, 0, 790, ink, leak)
}

function occult(ctx, look, values, error, t) {
  const { ink, light } = colors[look]
  ctx.save()
  ctx.rotate(-0.34)
  for (let i = 0; i < 48; i++) {
    ctx.beginPath()
    ctx.ellipse(0, 0, 290 + i * 2.7, 140 + i * 1.1, 0, 0, tau)
    ctx.strokeStyle = ink + (i % 7 === 0 ? '55' : '14')
    ctx.lineWidth = i % 7 === 0 ? 2 : 1
    ctx.stroke()
  }
  for (const [r, a] of [
    [301, 0.22],
    [373, 3.8],
  ]) {
    const x = r * Math.cos(a + t * 0.06),
      y = 0.48 * r * Math.sin(a + t * 0.06)
    star(ctx, x, y, 9, light)
  }
  ctx.restore()
  glow(ctx, 0, 0, 810, ink, error * 0.92)
  if (error > 0) star(ctx, 0, 0, 96 * error, light)
  const [x, y] = values.map((n) => (n - 50) * 7.5)
  ctx.lineWidth = 2
  ctx.strokeStyle = light
  circle(ctx, x, y, 103)
  ctx.fillStyle = '#050608'
  ctx.fill()
  ctx.stroke()
  circle(ctx, x, y, 93)
  ctx.strokeStyle = ink + '70'
  ctx.stroke()
  ctx.strokeStyle = light
  rule(ctx, x - 14, y, x + 14, y)
  rule(ctx, x, y - 14, x, y + 14)
}

function planet(ctx, look, values, t) {
  const { ink, light } = colors[look]
  const y = -145
  glow(ctx, 0, y, 404, ink, 0.96)
  const disk = ctx.createRadialGradient(-30, y - 25, 0, 0, y, 168)
  disk.addColorStop(0, '#ffffff')
  disk.addColorStop(0.58, light)
  disk.addColorStop(0.92, ink)
  disk.addColorStop(1, ink + '55')
  ctx.fillStyle = disk
  circle(ctx, 0, y, 168)
  ctx.fill()
  const x = 313 * Math.sin((t * 46) / (values[0] + 14) - 0.25)
  ctx.fillStyle = '#07070aff'
  ctx.strokeStyle = ink
  ctx.lineWidth = 1.5
  circle(ctx, x, y + 0.095 * x, (1.68 * (values[1] + 15)) / 5)
  ctx.fill()
  ctx.stroke()
  profile(ctx, look, lightCurve(values), lightCurve([62, 45]), 181)
}

function exposure(ctx, look, count, phase, hit) {
  const { ink, light } = colors[look]
  const y = 1200 * phase - 600
  ctx.save()
  ctx.rotate(-0.58)
  if (count === 3) {
    ctx.strokeStyle = light
    ctx.lineWidth = 2
    rule(ctx, -450, -41, 450, -41)
    rule(ctx, -450, -57, 450, -57)
  } else {
    const alert = hit ? '#ff8b79' : ink
    const streak = ctx.createLinearGradient(0, y - 18, 0, y + 18)
    streak.addColorStop(0, alert + '00')
    streak.addColorStop(0.5, light)
    streak.addColorStop(1, alert + '00')
    ctx.fillStyle = streak
    ctx.fillRect(-750, y - 18, 1500, 36)
    glow(ctx, 235 * Math.sin(phase * 8), y, 140, alert)
    ctx.strokeStyle = alert + '8a'
    for (const edge of [-176, 176]) rule(ctx, -580, edge, 580, edge)
    ctx.strokeStyle = light
    ctx.lineWidth = 3
    circle(ctx, 0, 0, 176)
    ctx.stroke()
  }
  ctx.restore()
}

export function observation(id, canvas, complete) {
  const ctx = canvas.getContext('2d')
  const controls = document.querySelector('#controls')
  const progress = document.querySelector('#progress')
  const dials = settings[id]
  const values = dials.map((d) => d[1])
  const targets = dials.map((d) => d[2])
  const locked = (i) => Math.abs(values[i] - targets[i]) <= 2
  const trail = () => targets.map((n, i) => (locked(i) ? n : values[i]))
  const image = new Image()
  image.src = plates[id]
  const film = {}
  let chosen = 0,
    done = false,
    drag = false
  let count = 0,
    time = 0,
    recovery = 0,
    spoiled = false
  const phase = () => (time / 3.6) % 1
  const hit = () => Math.abs(phase() - 0.5) < 176 / 1200
  const leak = () => Math.sin((Math.PI * (trail()[0] - targets[0])) / 100) ** 2
  const miss = () => Math.min(1, Math.hypot(...trail().map((n) => n - 50)) / 30)
  const isDeep = id === 'deep'
  controls.innerHTML = isDeep
    ? `<div class="exposure"><div class="slots"><i></i><i></i><i></i></div><button class="band text" id="expose">Open shutter</button></div>`
    : `<div class="observing">${dials.map(([label, initial, target]) => `<label class="dial"><span>${label}<b></b></span><i style="--target:${target}%"><input type="range" min="0" max="100" value="${initial}" aria-label="${label}"></i></label>`).join('')}</div>`
  const button = controls.querySelector('#expose')
  const inputs = [...controls.querySelectorAll('input')]
  function finish() {
    done = true
    lock()
    progress.textContent =
      id === 'polar' || isDeep ? 'Seam confirmed' : 'Control complete'
    complete()
  }
  function status() {
    if (done) return
    if (isDeep) {
      const disabled = recovery > 0
      const clear = !hit()
      const safe = clear && !disabled ? 'true' : 'false'
      const label = disabled
        ? spoiled
          ? 'Frame spoiled'
          : 'Frame saved'
        : clear
          ? 'Open shutter'
          : 'Ray crossing'
      if (button.textContent !== label) button.textContent = label
      if (button.disabled !== disabled) button.disabled = disabled
      if (button.dataset.safe !== safe) button.dataset.safe = safe
      const footer = `${count} / 3 stacked   ·   ${clear ? 'Clear' : 'Wait for the ray'}`
      if (progress.textContent !== footer) progress.textContent = footer
      return
    }
    inputs.forEach((input, i) => {
      const label = input.parentElement.parentElement
      label.classList.toggle('set', locked(i))
      label.classList.toggle('observing-active', chosen === i)
      label.querySelector('b').textContent = locked(i)
        ? '✓ Lock'
        : dials[i][3](values[i])
      input.value = values[i]
      input.setAttribute('aria-valuetext', label.querySelector('b').textContent)
    })
    progress.textContent =
      id === 'polar'
        ? `Residual glare  ·  ${(100 * leak()).toFixed(1)}%`
        : id === 'glare'
          ? `Glare blocked  ·  ${Math.round(100 * (1 - miss()))}%`
          : `${values.filter((_, i) => locked(i)).length} / 2 matched`
  }

  function adjust(i, value) {
    if (done) return
    const before = locked(i)
    values[i] = clamp(value)
    chosen = i
    if (!before && locked(i)) tone(720, 0.28)
    if (values.every((_, j) => locked(j))) finish()
    else status()
  }

  function capture() {
    if (done || recovery > 0) return
    spoiled = hit()
    recovery = 0.62
    if (spoiled) tone(108, 0.21, 0.08)
    else {
      controls.querySelectorAll('.slots i')[count++].classList.add('on')
      if (count === 3) return finish()
      tone(465 + count * 110, 0.24)
    }
    status()
  }
  if (isDeep) button.onclick = capture
  inputs.forEach((input, i) => {
    input.oninput = () => adjust(i, +input.value)
    input.onfocus = () => {
      chosen = i
      status()
    }
  })

  function move(e) {
    const bounds = canvas.getBoundingClientRect()
    const x = (e.clientX - bounds.left) / bounds.width - 0.5
    const y = (e.clientY - bounds.top) / bounds.height - 0.5
    if (id === 'glare') {
      // Update both axes together. Locking between x and y would accept
      // the previous vertical position when a drag crosses the middle.
      values[0] = clamp(x * 160 + 50)
      adjust(1, y * 160 + 50)
    } else if (id === 'polar') {
      if (Math.hypot(x, y) > 0.025)
        adjust(0, ((Math.atan2(y, x) / Math.PI + 1.5) % 1) * 100)
    } else adjust(chosen, x * 160 + 50)
  }
  canvas.onpointerdown = (e) => {
    if (done || e.button !== 0) return
    if (isDeep) return capture()
    drag = true
    canvas.setPointerCapture(e.pointerId)
    move(e)
  }
  canvas.onpointermove = (e) => {
    if (drag && !done) move(e)
  }
  canvas.onlostpointercapture = canvas.onpointerup = () => {
    drag = false
  }
  status()

  function key(k) {
    if (done) return
    if (isDeep) {
      if (k === ' ' || k === 'Enter') capture()
      return
    }
    if (id === 'glare') {
      if (k === 'ArrowUp' || k === 'ArrowDown')
        adjust(1, values[1] + (k === 'ArrowUp' ? -1 : 1))
      if (k === 'ArrowLeft' || k === 'ArrowRight')
        adjust(0, values[0] + (k === 'ArrowLeft' ? -1 : 1))
    } else if (k === 'ArrowUp' || k === 'ArrowDown') {
      chosen = (chosen + 1) % inputs.length
      inputs[chosen].focus()
    } else if (k === 'ArrowRight' || k === 'ArrowLeft') {
      adjust(chosen, values[chosen] + (k === 'ArrowRight' ? 1 : -1))
    }
  }

  function draw(dt, t) {
    if (isDeep && !done) {
      time += dt
      recovery = Math.max(0, recovery - dt)
      status()
    }
    const size = Math.round(
      Math.min(canvas.clientWidth * devicePixelRatio * 1.25, 1450),
    )
    if (canvas.width !== size) canvas.height = canvas.width = size
    const look = ['b', 'c'].includes(document.body.dataset.look)
      ? document.body.dataset.look
      : 'a'
    ctx.setTransform(size / 1200, 0, 0, size / 1200, size / 2, size / 2)
    ctx.clearRect(-600, -600, 1200, 1200)
    ctx.save()
    path(ctx, look)
    ctx.clip()
    ctx.fillStyle = '#020710'
    ctx.fillRect(-550, -550, 1100, 1100)
    if (image.complete && image.naturalWidth) {
      film[look] ??= develop(image, look)
      ctx.globalAlpha = {
        carina: 0.68,
        polar: 0.85,
        deep: 0.24 + count * 0.25,
        glare: 0.22,
        transit: 0.24,
      }[id]
      ctx.drawImage(film[look], -550, -550)
      ctx.globalAlpha = 1
    }
    if (look === 'b') {
      ctx.lineWidth = 1
      ctx.strokeStyle = '#9deeff46'
      for (let x = -400; x <= 400; x += 100) {
        rule(ctx, x, -504, x, 504)
        rule(ctx, -504, x, 504, x)
      }
      ctx.fillStyle = '#92ffff13'
      ctx.fillRect(-500, 1000 * ((t * 0.17) % 1) - 500, 1000, 7)
    } else if (look === 'c') {
      glow(ctx, -392, -230, 470, '#fc5b83', 0.39)
      glow(ctx, 315, 344, 480, '#63ccff', 0.31)
    }
    if (id === 'carina') profile(ctx, look, wave(trail()), wave(targets), 0)
    if (id === 'polar') polarizer(ctx, look, trail()[0], leak(), t)
    if (id === 'deep') exposure(ctx, look, count, phase(), hit())
    if (id === 'glare') occult(ctx, look, trail(), miss(), t)
    if (id === 'transit') planet(ctx, look, trail(), t)
    const shade = ctx.createRadialGradient(
      0,
      0,
      326,
      0,
      0,
      look === 'b' ? 690 : 500,
    )
    shade.addColorStop(0, '#00000000')
    shade.addColorStop(1, '#01050acb')
    ctx.fillStyle = shade
    ctx.fillRect(-510, -510, 1020, 1020)
    ctx.restore()
    const progress = done
      ? 1
      : isDeep
        ? count / 3
        : id === 'polar'
          ? 1 - leak()
          : id === 'glare'
            ? 1 - miss()
            : values.filter((_, i) => locked(i)).length / 2
    housing(ctx, look, progress, t)
  }

  return { draw, key }
}

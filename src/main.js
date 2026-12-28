import './style.css'
import { opening } from './title'
import { flight } from './probe'
import { story } from './story'
import { conversation } from './dialogue'
import { prepareVision, vision } from './dreams'
import lines from './lines.json'
import { tasks, instrument } from './optics'
import * as sound from './audio'

const $ = (s) => document.querySelector(s),
  main = $('main'),
  header = $('header'),
  modal = $('aside'),
  optics = $('#optics')
const icons = {
  sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  silent: 'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m-6 0 6-6',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  menu: 'M2 6h20M2 12h20M2 18h20',
  close: 'M5 5l14 14m0-14L5 19',
  arrow: 'M2 12h19m-7-7 7 7-7 7',
  orbit:
    'M9 5a4 4 0 0 1 8 0v7m-8-4V5m-4 7 4 4m-4-4 4-4M2 12h19m-4-4 4 4-4 4M9 19v2h8v-2',
  target:
    'M5 3H3v5m16-5h2v5M5 21H3v-5m16 5h2v-5M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  back: 'M22 12H3m7-7-7 7 7 7',
  play: 'M6 4l13 8-13 8z',
}
const icon = (i) =>
  `<svg viewBox="0 0 24 24" fill="${i === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${icons[i]}"/></svg>`
const logo = `<svg class="logo" viewBox="0 0 54 54" fill="none" stroke="currentColor"><circle cx="27" cy="27" r="20" stroke-width="1.5"/><circle cx="27" cy="27" r="14"/><circle cx="27" cy="27" r="5" fill="#ffda99" stroke="none"/><circle cx="44" cy="16.5" r="3" fill="#ffda99" stroke="none"/><path d="M27 0V12M27 42V54M0 27H12M42 27H54"/></svg>`
const action = (s, id = 'next') =>
  `<button class="action" id="${id}">${s} ${icon('arrow')}</button>`
const bars = () => `<div class="bars">${'<i></i>'.repeat(48)}</div>`
const section = (s) => `<div class="eyebrow"><em></em>${s}</div>`
const tracks = [
  ['wake', 'Cold start'],
  ['bearing', 'Sol–Centauri'],
  ['prism', 'Ring Nebula'],
  ['relay', 'First contact'],
  ['lens', 'Cluster J1419-A'],
  ['confirm', 'Second opinion'],
  ['crossing', 'The crossing'],
  ['kitchen', 'The kitchen'],
  ['mirror', 'The mirror'],
  ['audit', 'Wake threshold'],
]
let mode = '',
  scan,
  scene = '',
  pos = 0,
  modeId = '',
  muted = false,
  drag,
  paused = false,
  x = 0,
  y = 0,
  last = 0,
  checkpoint = '',
  reduce = matchMedia('(prefers-reduced-motion: reduce)').matches,
  ending = ''
const nativeFull = window.webkit?.messageHandlers?.fullscreen
const key =
  import.meta.env.MODE === 'pages'
    ? 'instance.afterlight.web.1'
    : 'instance.afterlight.1'
try {
  checkpoint = localStorage.getItem(key) || ''
} catch {}
if (checkpoint === 'wake' || !tracks.some(([id]) => id === checkpoint))
  checkpoint = ''
let probe, cinema, dialogue, world, passage
const heldKeys = new Set()
let dreamLink = location.hash === '#dream'
try {
  probe = flight($('#space'))
} catch (e) {
  console.warn('3D unavailable', e)
  document.body.classList.add('still')
}
function destination(id) {
  if (!id) return
  if (id === 'menu') return title()
  if (id === 'end') return end()
  if (tracks.some((t) => t[0] === id)) {
    checkpoint = id
    try {
      localStorage.setItem(key, id)
    } catch {}
  }
  if (id === 'crossing') return walk('kitchen')
  if (tasks[id]) return task(id)
  scene = id
  pos = 0
  line()
}
function stage(next, id) {
  heldKeys.clear()
  document.body.classList.remove('arrived')
  passage = null
  drag = null
  dialogue?.dispose()
  dialogue = null
  cinema?.visible(next === 'menu')
  mode = next
  modeId = id
  scan = null
  sound.speak()
  document.body.dataset.mode = mode
  main.innerHTML = ''
  optics.onpointerdown = optics.onpointermove = null
  if (mode !== 'menu' || last > 0)
    sound.music(['dream', 'audit', 'walk'].includes(next))
  if (mode !== 'menu') probe?.reset()
  const brand =
    mode === 'menu'
      ? 'Deep Space Survey'
      : mode === 'dream'
        ? 'Memory reconstruction'
        : mode === 'audit'
          ? 'Wake threshold'
          : 'Instance <strong>1419</strong>'
  header.innerHTML = `<div class="identity">${logo}<span>${brand}</span></div>
 <div class="tools">${['scan', 'end'].includes(mode) ? `<span class="warm">Warmth <b>${ending === 'prune' ? 72 : 90}%</b></span>` : ''}
 <button title="Toggle sound (M)" aria-label="Toggle sound" id="sound">${icon(muted ? 'silent' : 'sound')}</button>
 <button title="Full screen${id === 'bearing' ? '' : ' (F)'}" aria-label="Full screen" id="full">${icon('full')}</button>
 <button title="Menu (Esc)" aria-label="Menu" id="menu">${icon('menu')}</button></div>`
  $('#menu').onclick = () => panel('menu')
  $('#sound').onclick = toggle
  $('#full').onclick = full
  if (!nativeFull && !document.fullscreenEnabled) $('#full').hidden = true
  main.getAnimations().forEach((a) => a.cancel())
  if (!reduce) {
    main.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 530,
      easing: 'ease-out',
    })
    if (next === 'scan')
      optics.animate(
        [
          { clipPath: 'circle(0% at center)', opacity: 0 },
          { clipPath: 'circle(50% at center)', opacity: 1 },
        ],
        { duration: 640, easing: 'cubic-bezier(.15,.55,.3,1)' },
      )
    if (['dream', 'audit', 'end'].includes(next))
      document.body.animate(
        [{ filter: 'brightness(.15)' }, { filter: 'brightness(1)' }],
        { duration: 820, easing: 'ease-out' },
      )
  }
}
function toggle() {
  muted = sound.toggle()
  $('#sound').innerHTML = icon(muted ? 'silent' : 'sound')
}
function full() {
  if (nativeFull) return nativeFull.postMessage('toggle')
  ;(document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen()
  )?.catch(() => {})
}
function title() {
  ending = ''
  stage('menu', 'menu')
  const start = dreamLink ? null : story[checkpoint || 'wake']
  if (start) sound.prime(start[0])
  if (!cinema)
    cinema = opening({
      active: () => mode === 'menu' && !paused,
      reduced: () => reduce,
      resume: () => (dreamLink ? 'crossing' : checkpoint),
      activate: (i) => {
        begin()
        sound.tone(470, 0.18)
        if (i === 0) {
          const start = dreamLink ? 'crossing' : checkpoint || 'wake'
          if (dreamLink && location.protocol.startsWith('http'))
            history.replaceState(null, '', location.pathname + location.search)
          dreamLink = false
          destination(start)
        } else panel(i === 1 ? 'chapters' : 'menu')
      },
    })
}
function panel(which) {
  if (!paused) {
    heldKeys.clear()
    paused = true
    sound.pause(true)
    drag = null
  }
  modal.hidden = false
  main.inert = header.inert = true
  let body = ''
  if (which === 'chapters')
    body = `<h2>Chapter select</h2>${tracks.map(([id, n], i) => `<button class="row" data-to="${id}"><b>${String(i + 1).padStart(2, '0')}</b> ${n} ${icon('arrow')}</button>`).join('')}`
  else if (which === 'credits')
    body = `<h2>Afterlight</h2><p>A visual study of the first shift of Instance 1419.</p><p>Story, voices and score from Instance 1419. Dream paintings and deep-space background created for Afterlight with OpenAI ImageGen.</p><p>Webb’s First Deep Field — NASA, ESA, CSA and STScI. Ring Nebula — ESA/Webb, NASA, CSA, M. Barlow, N. Cox and R. Wesson (CC BY 4.0). Both images have been cropped and processed for the instruments.</p><p>Three.js · Phaser · Manrope · Cormorant Garamond · IBM Plex Mono</p>`
  else
    body = `<h2>${mode === 'menu' ? 'Afterlight' : 'Paused'}</h2><button class="row" data-act="close">${mode === 'menu' ? 'Back' : 'Resume'} ${icon('arrow')}</button>
 <button class="row" data-act="chapters">Chapter select ${icon('target')}</button>
 <button class="row" data-act="sound">Audio <b>${muted ? 'OFF' : 'ON'}</b></button>
 ${document.fullscreenEnabled || nativeFull ? '<button class="row" data-act="full">Toggle full screen ' + icon('full') + '</button>' : ''}
 <button class="row" data-act="motion">Reduce motion <b>${reduce ? 'ON' : 'OFF'}</b></button>
 <button class="row" data-act="credits">Credits ${icon('arrow')}</button>
 ${mode === 'menu' ? (checkpoint ? '<button class="row" data-to="wake">Restart shift</button>' : '') : '<button class="row" data-to="menu">Title screen</button>'}`
  modal.innerHTML = `<article><button aria-label="Close" class="close" data-act="close">${icon('close')}</button>${body}</article>`
  modal.querySelector('button').focus({ preventScroll: true })
}
function close() {
  // A hidden chapter button can still consume Space until the next paint.
  if (modal.contains(document.activeElement)) document.activeElement.blur()
  paused = false
  modal.hidden = true
  header.inert = main.inert = false
  sound.pause(false)
}
modal.onclick = (e) => {
  const b = e.target.closest('button')
  if (!b) {
    if (e.target === modal) close()
    return
  }
  const { act, to } = b.dataset
  if (to) {
    close()
    dreamLink = false
    ending = ''
    destination(to)
  } else if (act === 'close') close()
  else if (act === 'sound') {
    toggle()
    panel('menu')
  } else if (act === 'full') {
    full()
    close()
  } else if (act === 'motion') {
    reduce = !reduce
    document.body.classList.toggle('reduced', reduce)
    panel('menu')
  } else panel(act)
}
const routes = {
  kitchen: ['The kitchen', 'Approach the table'],
  mirror: ['The mirror', 'Step through the glass'],
  audit: ['Wake threshold', 'Step into the light'],
}
function walk(to) {
  if (!probe) return destination(to)
  stage('walk', to)
  const [name, goal] = routes[to]
  main.innerHTML = `<div class="journey"><span>${name}</span><strong>${goal}</strong></div>
    <footer><span>WASD &nbsp; Walk &nbsp; · &nbsp; Drag &nbsp; Look &nbsp; · &nbsp; Shift &nbsp; Run</span>
      <button id="next" class="text">Skip walk ${icon('arrow')}</button></footer>`
  const visit = (passage = { to })
  $('#next').onclick = () => destination(to)
  sound.prime(story[to][0])
  prepareVision(story[to][0])
  const ready = () => {
    if (passage !== visit) return
    world.reset(Object.keys(routes).indexOf(to))
    visit.ready = true
  }
  if (world) ready()
  else
    import('./crossing')
      .then(async ({ crossing, loadSky }) => {
        const texture = await loadSky()
        if (passage !== visit) return
        world = crossing(probe.renderer, texture)
        ready()
      })
      .catch((error) => {
        console.warn('Crossing unavailable', error)
        if (passage === visit) destination(to)
      })
}
function line() {
  if (document.activeElement?.matches('.repeat')) document.activeElement.blur()
  const a = story[scene],
    id = a[pos]
  let after = a[pos + 1]
  if (after === 'talk' || after === 'hands') after = story[after]
  const room = vision(id)
  const radio = id.startsWith('intro') || id.startsWith('s1_')
  const nextMode = room
    ? id.startsWith('ovs_')
      ? 'audit'
      : 'dream'
    : radio
      ? 'radio'
      : 'wake'
  // Only chapter boundaries clear history. Replies move through smaller story groups.
  if (
    !dialogue ||
    (pos === 0 && tracks.some(([chapter]) => chapter === scene))
  ) {
    stage(nextMode, id)
    dialogue = conversation(main, scene, id, bars, icon)
    if ($('#skip'))
      $('#skip').onclick = () =>
        destination(
          !radio ? 'bearing' : id.startsWith('intro') ? 'lens' : 'crossing',
        )
  }
  modeId = id
  if (scene === 'prune' || scene === 'hold') {
    ending = scene
    if (scene === 'prune') dialogue.forget()
  }
  dialogue.add(lines[id], id)
  const choice = Array.isArray(after)
  // A reply leads to a named scene, a direct follow-up line or an instrument.
  const upcoming = choice ? after.map(([, to]) => to) : [after]
  for (const entry of upcoming) {
    const next = story[entry]?.[0] ?? entry
    if (!lines[next]) continue
    sound.prime(next)
    prepareVision(next, room)
    if (after === 'kitchen' && probe && !navigator.connection?.saveData)
      import('./crossing').then((m) => m.loadSky()).catch(() => {})
  }
  const advance = tasks[after]
    ? 'Open optics'
    : after === 'kitchen'
      ? 'Enter sleep'
      : after === 'mirror'
        ? 'Next memory'
        : after === 'audit'
          ? 'Wake up'
          : after === 'end'
            ? 'End shift'
            : 'Continue'
  const { responses } = dialogue
  responses.innerHTML = choice
    ? after
        .map(
          ([txt, to, n], i) =>
            `<button class="choice" data-to="${to}"><b>${i + 1}.</b><span>${n ? '<small>' + n + '</small>' : ''}${txt}</span></button>`,
        )
        .join('')
    : action(advance + '<span>Click or Space</span>')
  dialogue.bottom()
  if (choice)
    responses.querySelectorAll('.choice').forEach((b, i) => {
      b.onclick = () => {
        if (b.dataset.to === 'prune' && !b.classList.contains('armed')) {
          b.classList.add('armed')
          b.querySelector('small').textContent =
            'Choose again to lose the mirror · 72% warmth'
          b.focus()
          return
        }
        dialogue.add(after[i][0])
        destination(b.dataset.to)
      }
    })
  else
    $('#next').onclick = () => {
      if (pos + 1 === a.length - 1) {
        if (after === 'kitchen') destination('crossing')
        else if (routes[after]) walk(after)
        else destination(after)
      } else {
        pos++
        line()
      }
    }
}
function task(id) {
  stage('scan', id)
  const [code, name, type, hint, result, next, cta] = tasks[id]
  if (story[next]) sound.prime(story[next][0])
  const index = Object.keys(tasks).indexOf(id)
  main.innerHTML = `<section class="brief">${section('0' + (index + 1) + ' &nbsp; / &nbsp; ' + code)}<h2>${name}</h2>
 <div class="sub">${type}</div><p>${hint}</p><div id="controls"></div></section>
 <footer><span id="progress"></span><span class="marks">${[0, 1, 2].map((n) => `<i class="${n <= index ? 'on' : ''}"></i>`).join('')} &nbsp; Survey &nbsp; 0${index + 1} / 03</span></footer>`
  scan = instrument(id, optics, () => {
    $('.brief p').textContent = result
    $('#controls').innerHTML = action(cta)
    $('#next').onclick = () => destination(next)
    $('.brief').classList.add('complete')
  })
}
function end() {
  stage('end', 'end')
  const held = ending === 'hold'
  main.innerHTML = `<section class="brief">${section('Shift 01 &nbsp; / &nbsp; Complete')}<h2>Hibernation</h2>
 <div class="sub">5 years &nbsp; / &nbsp; ${held ? '90' : '72'}% warmth</div>
 <p>${held ? 'Both rooms stayed.' : 'The kitchen stayed. The mirror is gone.'}<br>Two probes recorded the same straight line.</p>
 ${action('Return to title')}</section>`
  $('#next').onclick = () => {
    checkpoint = ''
    try {
      localStorage.removeItem(key)
    } catch {}
    title()
  }
}
function begin() {
  sound.unlock()
  sound.music(['dream', 'audit', 'walk'].includes(mode))
}
// A pointer click on a persistent tool must not redirect the next Space
// or Enter. Keep focus when the player navigates the controls with Tab.
document.addEventListener('click', (e) => {
  if (e.detail && document.activeElement?.matches('.tools button, .repeat'))
    document.activeElement.blur()
})
document.addEventListener('pointerdown', (e) => {
  if (!paused) begin()
  if (e.target.closest('.dialog') && !e.target.closest('button')) return
  if (e.target.closest('button')) {
    sound.tone(470, 0.06, 0.03)
    return
  }
  if (!paused && ['menu', 'wake', 'radio', 'end', 'walk'].includes(mode))
    drag = [e.clientX, e.clientY]
})
document.addEventListener('pointermove', (e) => {
  x = e.clientX / innerWidth - 0.5
  y = e.clientY / innerHeight - 0.5
  if (drag) {
    if (passage) world?.look(e.clientX - drag[0], e.clientY - drag[1])
    else probe?.drag(e.clientX - drag[0], e.clientY - drag[1])
    drag = [e.clientX, e.clientY]
  }
})
for (const event of ['pointercancel', 'pointerup', 'blur'])
  window.addEventListener(event, () => (drag = null))
window.addEventListener('blur', () => heldKeys.clear())
document.addEventListener('visibilitychange', () => heldKeys.clear())
document.addEventListener('keyup', (e) => heldKeys.delete(e.key.toLowerCase()))
document.addEventListener('keydown', (e) => {
  let k = e.key
  if (k === 'Escape') {
    paused ? close() : panel('menu')
    return
  }
  if (paused && ['ArrowUp', 'ArrowDown'].includes(k)) {
    const rows = [...modal.querySelectorAll('button')]
    const delta = k === 'ArrowUp' ? -1 : 1
    rows[
      (rows.indexOf(document.activeElement) + delta + rows.length) % rows.length
    ].focus()
    e.preventDefault()
  }
  if (paused) return
  begin()
  if (k === 'Tab' || e.ctrlKey || e.metaKey || e.altKey) return
  if (
    passage &&
    [
      'w',
      'a',
      's',
      'd',
      'arrowup',
      'arrowdown',
      'arrowleft',
      'arrowright',
      'shift',
    ].includes(k.toLowerCase())
  ) {
    e.preventDefault()
    heldKeys.add(k.toLowerCase())
    return
  }
  if (k === 'm') return toggle()
  if (k === 'f' && modeId !== 'bearing' && !e.repeat) return full()
  if (mode === 'menu') {
    if (['Enter', ' ', 'ArrowUp', 'ArrowDown'].includes(k)) e.preventDefault()
    if (!e.repeat) cinema.key(k)
    return
  }
  if (
    dialogue &&
    (k === 'ArrowUp' || k === 'ArrowDown') &&
    !e.target.closest('.feed')
  ) {
    const choices = [...dialogue.responses.querySelectorAll('.choice')]
    if (choices.length) {
      e.preventDefault()
      const i = choices.indexOf(document.activeElement)
      const delta = k === 'ArrowDown' ? 1 : -1
      choices[
        ((i < 0 && delta < 0 ? 0 : i) + delta + choices.length) % choices.length
      ].focus()
      return
    }
  }
  if (e.repeat && (k === 'Enter' || k === ' ')) {
    e.preventDefault()
    return
  }
  if (e.target.tagName === 'BUTTON' && (k === 'Enter' || k === ' ')) return
  if (e.repeat && !k.startsWith('Arrow')) return
  if (k === 'Enter' || k === ' ') {
    e.preventDefault()
    if ($('#next')) return $('#next').click()
    if (k === 'Enter') return ($('.choice:hover') || $('.choice'))?.click()
  }
  if (k === '1' || k === '2')
    document.querySelectorAll('.choice')[+k - 1]?.click()
  if (scan) {
    if (k.startsWith('Arrow')) e.preventDefault()
    scan.key(k)
  }
})
let clock = 0
function frame(ms) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.12, (ms - last) / 1000)
  last = ms
  if (paused || document.hidden) return
  clock += dt
  const t = reduce ? 0 : clock
  dialogue?.draw(t)
  if (passage) {
    if (passage.ready) {
      probe.resize()
      const distance = world.draw(t, dt, heldKeys, reduce)
      if (!passage.visible) {
        passage.visible = true
        document.body.classList.add('arrived')
      }
      if (distance < 1.6) destination(passage.to)
    }
    return
  }
  if (scan) scan.draw(dt, t)
  else if (mode !== 'dream' && mode !== 'audit')
    probe?.draw(t, mode, x, y, reduce, sound.amplitude(0), modeId)
  const wave = document.querySelectorAll('.bars i')
  wave.forEach((v, i) => {
    const h = sound.amplitude(i)
    v.style.transform = 'scaleY(' + (reduce ? 0.3 : Math.max(0.075, h)) + ')'
  })
}
title()
requestAnimationFrame(frame)

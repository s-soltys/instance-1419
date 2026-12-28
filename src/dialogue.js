import './dialogue.css'
import * as sound from './audio'
import { paint, vision } from './dreams'

const contacts = {
  intake: ['Intake assistant', 'Upload clinic', 'First memory'],
  rise: ['Probe 1420', '14 light-minutes', 'Second watch'],
  report: ['Probe 1420', '14 light-minutes', 'Two lines'],
  parent: ['Your parent', 'Bedside memory', 'Second sleep'],
  interrupt: ['Overseer', 'Memory interruption', 'Cognitive audit'],
  wake: ['Overseer', 'Ship channel', 'Cold start'],
  relay: ['Probe 1420', '14 light-minutes', 'First contact'],
  confirm: ['Probe 1420', '14 light-minutes', 'Second opinion'],
  kitchen: ['Your spouse', 'Afternoon kitchen memory', 'Warm memory'],
  mirror: ['You, at 22', 'Bathroom mirror memory', 'Warm memory'],
  audit: ['Overseer', 'Wake threshold', 'Cognitive audit'],
}
const marks = {
  intake:
    'M12 17h20v7a10 10 0 0 1-20 0zM32 20h3a4 4 0 0 1 0 8h-4M10 37h28M22 14q-4-4 0-7',
  parent:
    'M7 25a7 7 0 1 1 14 0 7 7 0 0 1-14 0M27 25a7 7 0 1 1 14 0 7 7 0 0 1-14 0M21 25q3-4 6 0M7 24l5-11h4m25 11-5-11h-4',
  kitchen:
    'M12 19h20v7a10 10 0 0 1-10 10 10 10 0 0 1-10-10z M32 21h2a5 5 0 0 1 0 10h-3 M20 15c4-5-3-4 0-9 M25 15c4-5-3-4 0-9',
  mirror:
    'M18 14l1-8h10l1 8m-12 20 1 8h10l1-8M24 13a11 11 0 1 1 0 22 11 11 0 1 1 0-22M24 16v8l6 3',
  audit: 'M9 34h30M15 34V12h18v22M20 34V16h8v18M9 39h30',
  relay:
    'M8 24a16 7 -30 1 0 32 0 16 7 -30 1 0 -32 0M14 24a10 10 0 1 0 20 0 10 10 0 1 0 -20 0',
  wake: 'M8 24Q24 4 40 24Q24 44 8 24M17 24a7 7 0 1 0 14 0 7 7 0 1 0 -14 0',
}

export function conversation(main, chapter, id, bars, icon) {
  const [speaker, place, status] = contacts[chapter]
  const room = vision(id)
  const mark =
    marks[chapter] || (chapter === 'interrupt' ? marks.wake : marks.relay)
  main.innerHTML = `${room ? '<div id="painting"></div>' : ''}
    <section class="dialog" aria-label="Conversation">
      <div class="contact">
        <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="23" opacity=".56"/><path d="${mark}" stroke-width="1.5"/></svg>
        <div><h3>${speaker}</h3>${place}</div>${room ? '' : bars()}
      </div>
      <div class="condition"><span>${status}</span><span class="warm">Warmth <b>90%</b></span></div>
      <div class="feed" role="log" aria-label="Dialogue history" tabindex="0"></div>
      <div class="responses"></div>
    </section>
    ${room && chapter !== 'intake' ? '' : '<footer><button id="skip" class="text">Skip transmission &nbsp; ››</button></footer>'}`
  const feed = main.querySelector('.feed')
  const responses = main.querySelector('.responses')
  const painting = main.querySelector('#painting')
  const draw = room && paint(painting, room)
  let line = id
  function bottom() {
    feed.scrollTop = feed.scrollHeight
  }
  const observer = new ResizeObserver(bottom)
  observer.observe(feed)
  let active
  function add(text, clip) {
    const who = clip ? speaker : 'You · Instance-1419'
    let group = feed.lastElementChild
    if (group?.dataset.speaker !== who) {
      group = document.createElement('div')
      group.className = clip ? 'speech' : 'speech player'
      group.dataset.speaker = who
      group.innerHTML = `<div class="speaker">${who}</div>`
      feed.append(group)
    }
    const row = document.createElement('div')
    row.className = 'utterance'
    const p = document.createElement('p')
    p.textContent = text
    row.append(p)
    if (clip) line = clip
    if (clip && sound.media(clip)) {
      const button = document.createElement('button')
      button.className = 'repeat'
      button.setAttribute('aria-label', 'Replay voice — ' + text)
      button.title = 'Replay voice'
      button.innerHTML = icon('play')
      function play() {
        active?.classList.remove('playing')
        active = button
        sound.speak(clip)
      }
      button.onclick = play
      play()
      row.append(button)
    }
    group.append(row)
  }
  return {
    draw(time) {
      draw?.(time, line)
      active?.classList.toggle('playing', sound.speaking())
    },
    responses,
    add,
    bottom,
    dispose: () => observer.disconnect(),
    forget() {
      line = 'ovs_s1_done_prune'
      main.querySelector('.warm b').textContent = '72%'
      main.querySelector('.condition').classList.add('lost')
    },
  }
}

import './studio.css'

const sky = ['Afterlight', 'First Signal', 'Orrery']
const rooms = ['Afterlight', 'Oil on linen', 'Living signal']
const instruments = ['Solar brass', 'Survey grid', 'Spectral drift']
const walks = ['Afterlight', 'Drowned Cathedral', 'Last Meridian']
export const stages = [
  ['menu', 'Title', sky],
  ['intake', 'Intake assistant', rooms],
  ['wake', 'Overseer · Cold start', sky],
  ['bearing', 'Sol–Centauri', instruments],
  ['prism', 'Ring Nebula', instruments],
  ['relay', 'First contact', sky],
  ['lens', 'Cluster J1419-A', instruments],
  ['confirm', 'Second opinion', sky],
  ['carina', 'Carina · optional', instruments],
  ['crossing', 'Crossing · Table', walks],
  ['kitchen', 'The kitchen', rooms],
  ['glass', 'Crossing · Glass', walks],
  ['mirror', 'The mirror', rooms],
  ['stairs', 'Crossing · Door', walks],
  ['audit', 'Wake threshold', rooms],
  ['end', 'Five years', sky],
  ['rise', 'The second watch', sky],
  ['polar', 'Polarized veil', instruments],
  ['deep', 'Deep exposure', instruments],
  ['report', 'Two lines', sky],
  ['optional2', 'Further observations', sky],
  ['glare', 'Fomalhaut · optional', instruments],
  ['transit', 'Kepler · optional', instruments],
  ['bedside', 'Crossing · Lamp', walks],
  ['parent', 'At the bedside', rooms],
  ['interrupt', 'The interruption', rooms],
  ['final', 'Hibernation', sky],
]
const storage = 'afterlight.art-direction.1'
const letters = ['a', 'b', 'c']
const icons = {
  star: 'm12 2 3.1 6.4 7 .9-5.1 5 .9 7-5.9-3.4-6.1 3.4 1-7-5-5 7-.9Z',
  pen: 'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  close: 'M4 4l16 16M20 4 4 20',
}
const icon = (k) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${icons[k]}"/></svg>`

export function studio(jump, freeze) {
  let saved = {},
    stage,
    look,
    preview,
    volatile = false,
    panel = ''
  try {
    saved = JSON.parse(localStorage.getItem(storage)) || {}
  } catch {
    volatile = true
  }
  const dock = document.createElement('nav'),
    sheet = document.createElement('div')
  dock.id = 'studio'
  dock.setAttribute('aria-label', 'Art direction')
  sheet.id = 'review'
  sheet.setAttribute('role', 'dialog')
  sheet.setAttribute('aria-modal', 'true')
  sheet.setAttribute('aria-label', 'Visual studio')
  sheet.hidden = true
  document.body.append(dock, sheet)
  const data = () => (saved[stage[0]] ??= { notes: {} })
  const save = () => {
    try {
      localStorage.setItem(storage, JSON.stringify(saved))
    } catch {
      volatile = true
    }
  }
  const label = () => stage[2][letters.indexOf(look)]
  const selected = () => data().pick === look
  function buttons() {
    return letters
      .map(
        (k, i) =>
          `<button data-look="${k}" aria-pressed="${look === k}" title="${stage[2][i]}" aria-label="${k.toUpperCase()} · ${stage[2][i]}" class="${data().pick === k ? 'picked' : ''}">${k.toUpperCase()}</button>`,
      )
      .join('')
  }
  function paint() {
    document.body.dataset.look = look
    document.body.dataset.stage = stage[0]
    dock.innerHTML = `<button data-review="board" title="All stages and picks (V)">${icon('grid')}${preview ? 'Preview' : 'Studio'}</button><div>${buttons()}</div><button data-review="pin" title="Save this look (P)" aria-label="Save this look" aria-pressed="${selected()}">${icon('star')}</button><button data-review="note" title="Note on this look (N)" aria-label="Write a note" class="${data().notes[look] ? 'marked' : ''}">${icon('pen')}</button><output>${label()}${selected() ? ' · Saved' : ''}</output>`
    dock.classList.remove('announced')
    void dock.offsetWidth
    dock.classList.add('announced')
    if (panel) render()
  }
  function enter(id, previewing) {
    preview = previewing
    stage = stages.find((row) => row[0] === id)
    if (!stage) throw Error('Missing art direction for ' + id)
    look = saved[id]?.pick || (id === 'wake' ? 'b' : 'a')
    paint()
  }
  function show(which) {
    if (!panel && which) freeze(true)
    if (panel && !which) freeze(false)
    panel = which
    sheet.hidden = !panel
    dock.hidden = !!panel
    if (panel) render()
    else sheet.replaceChildren()
  }
  const memory = () =>
    volatile ? 'Session only · download before closing' : 'Saved on this device'
  function render() {
    sheet.className = panel
    const close = `<button data-review="close" aria-label="Close studio">${icon('close')}</button>`
    if (panel === 'note') {
      sheet.innerHTML = `<section><div class="strip"><span>${stage[1]}</span>${close}</div>
      <h2>${label()}</h2><div class="strip looks">${buttons()}<button data-review="pin" aria-pressed="${selected()}">${icon('star')}${selected() ? 'Picked' : 'Pick this'}</button></div>
      <label>Direction for ${look.toUpperCase()}<textarea placeholder="Keep the opening dark for longer…" rows="5"></textarea></label>
      <div class="strip"><span id="saveState">${memory()}</span><button data-review="board">All stages</button></div></section>`
      const area = sheet.querySelector('textarea')
      area.value = data().notes[look] || ''
      area.oninput = () => {
        data().notes[look] = area.value
        save()
        sheet.querySelector('#saveState').textContent = memory()
      }
      area.focus()
      return
    }
    const picks = stages.filter(([id]) => saved[id]?.pick).length
    sheet.innerHTML = `<section><div class="strip"><span>Afterlight &nbsp; / &nbsp; Art direction</span>${close}</div>
      <div class="strip"><h2>Visual studio</h2><button data-review="download">Export notes ↓</button></div>
      <p>Jump to any scene. Compare with [ and ], press P to pick a look and N to write a note. Studio jumps leave your story checkpoint intact. H hides the toolbar.</p>
      <div class="reel">${stages
        .map(([id, n, variants], i) => {
          const choice = saved[id]?.pick
          return `<button data-jump="${id}" class="${stage[0] === id ? 'now' : ''}"><b>${String(i + 1).padStart(2, '0')}</b><span>${n}</span><small>${choice ? '★ ' + choice.toUpperCase() + ' · ' + variants[letters.indexOf(choice)] : '—'} ${Object.values(saved[id]?.notes || {}).some(Boolean) ? icon('pen') : ''}</small></button>`
        })
        .join('')}</div>
      <div class="strip"><span>${picks} / ${stages.length} picked · ${memory()}</span>${preview ? '<button data-review="exit">Exit preview to title</button>' : ''}<button data-review="note">Note on this scene</button></div></section>`
    sheet.querySelector('.now').scrollIntoView({ block: 'nearest' })
    sheet.querySelector('.now').focus({ preventScroll: true })
  }
  function download() {
    const file = ['# Instance 1419 · Afterlight', '']
    for (const [id, n, names] of stages) {
      const row = saved[id]
      if (!row?.pick && !Object.values(row?.notes || {}).some(Boolean)) continue
      file.push('## ' + n)
      for (const [i, k] of letters.entries()) {
        if (row.pick === k || row.notes[k])
          file.push(
            '- ' +
              (row.pick === k ? '[x] ' : '[ ] ') +
              k.toUpperCase() +
              ' · ' +
              names[i] +
              (row.notes[k] ? ' — ' + row.notes[k] : ''),
          )
      }
      file.push('')
    }
    const a = document.createElement('a')
    a.href = URL.createObjectURL(
      new Blob([file.join('\n')], { type: 'text/markdown' }),
    )
    a.download = 'afterlight-direction.md'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 3000)
  }
  function pin() {
    if (selected()) delete data().pick
    else data().pick = look
    save()
    paint()
  }
  dock.onclick = sheet.onclick = (e) => {
    const b = e.target.closest('button')
    if (!b) {
      if (e.target === sheet) show('')
      return
    }
    const { jump: id, look: k, review: action } = b.dataset
    if (id || action === 'exit') {
      show('')
      jump(id || 'menu')
    } else if (k) {
      look = k
      paint()
    } else if (action === 'pin') pin()
    else if (action === 'close') {
      show('')
      paint()
    } else if (action === 'download') download()
    else show(action)
  }
  function key(e) {
    if (panel) {
      if (e.key === 'Tab') {
        const controls = Array.from(sheet.querySelectorAll('button,textarea'))
        if (
          (e.shiftKey && e.target === controls[0]) ||
          (!e.shiftKey && e.target === controls.at(-1))
        ) {
          e.preventDefault()
          controls[e.shiftKey ? controls.length - 1 : 0].focus()
        }
      }
      if (
        panel === 'board' &&
        e.target.matches('[data-jump]') &&
        e.key.startsWith('Arrow')
      ) {
        e.preventDefault()
        const jumps = [...sheet.querySelectorAll('[data-jump]')]
        const cols = getComputedStyle(
          sheet.querySelector('.reel'),
        ).gridTemplateColumns.split(' ').length
        const offset = {
          ArrowLeft: -1,
          ArrowRight: 1,
          ArrowUp: -cols,
          ArrowDown: cols,
        }[e.key]
        jumps[jumps.indexOf(e.target) + offset]?.focus()
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        show('')
        paint()
      }
      return true
    }
    if (
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      !['[', ']', 'p', 'n', 'v', 'h'].includes(e.key)
    )
      return false
    e.preventDefault()
    if (e.repeat) return true
    if (e.key === 'h') {
      dock.hidden = !dock.hidden
      return true
    }
    dock.hidden = false
    if (e.key === 'p') pin()
    else if (e.key === 'v' || e.key === 'n')
      show(e.key === 'v' ? 'board' : 'note')
    else {
      look = letters[(letters.indexOf(look) + (e.key === '[' ? 2 : 1)) % 3]
      paint()
    }
    return true
  }
  return { enter, show, key }
}

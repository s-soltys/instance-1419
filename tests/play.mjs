import { launch } from './browser.mjs'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
mkdirSync('artifacts', { recursive: true })
const browser = await launch()
try {
  const mobile = process.argv.includes('--touch')
  const p = await browser.newPage({
    viewport: mobile
      ? { width: 844, height: 390 }
      : { width: 1280, height: 760 },
    isMobile: mobile,
    hasTouch: mobile,
  })
  const errors = []
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
    console.log(m.text().slice(0, 120))
  })
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  await p.addInitScript(() => {
    window.sounds = []
    const Old = Audio
    window.Audio = function () {
      const a = new Old()
      a.onplaying = () => sounds.push(a.duration)
      return a
    }
  })
  p.setDefaultTimeout(16000)
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  await p.goto(
    process.env.GAME_URL || new URL('../dist/index.html', import.meta.url).href,
  )
  await p.locator('#acquire').waitFor({ state: 'detached' })
  const wait = (ms) => p.waitForTimeout(ms)
  async function shot(n) {
    console.log(n)
    await wait(700)
    await p.screenshot({
      path: 'artifacts/' + (mobile ? 'phone-' : '') + n + '.png',
    })
  }
  const click = async (s) =>
    mobile ? p.locator(s).first().tap() : p.locator(s).first().click()
  const key = (k) => p.keyboard.press(k)
  async function titleButton(n = 0) {
    await p.waitForSelector('#cinema canvas')
    const { width: w, height: h } = p.viewportSize()
    const x = w * 0.248,
      y = h * 0.618 + n * Math.max(35, Math.min(70, h * 0.072))
    if (mobile) await p.touchscreen.tap(x, y)
    else await p.mouse.click(x, y)
  }
  const chapter = async (id) => {
    await click('#menu')
    await click('[data-act=chapters]')
    await click('[data-to=' + id + ']')
  }
  async function advance(to, choice = 0) {
    for (let i = 0; i < 32; i++) {
      const sel = await p.evaluate(
        (to) =>
          document.querySelector(to)
            ? 'done'
            : document.querySelector('.choice')
              ? 'choice'
              : document.querySelector('#next')
                ? 'next'
                : 'bad',
        to,
      )
      if (sel === 'done') return
      if (sel === 'choice') {
        // Optional questions return to the same menu. Use a progressing
        // reply even when fewer choices are offered on this branch.
        const replies = await p.locator('.choice:not(.ask)').count()
        assert(replies > 0, 'No way forward in dialogue')
        await click(
          ':nth-match(.choice:not(.ask), ' +
            Math.min(choice + 1, replies) +
            ')',
        )
      } else if (sel === 'next') await click('#next')
      else throw Error('Could not advance to ' + to)
    }
    throw Error('Loop ' + to)
  }
  const slider = async (i, v) => {
    let b = await p.locator('input').nth(i).boundingBox()
    let x = b.x + 5 + (b.width - 10) * v,
      y = b.y + b.height / 2
    if (mobile) await p.touchscreen.tap(x, y)
    else await p.mouse.click(x, y)
  }
  await shot('title')
  await titleButton()
  await p.locator('body[data-stage=intake] .dialog').waitFor()
  await shot('intake')
  await advance('body[data-stage=wake]', mobile ? 1 : 0)
  await shot('wake')
  await advance('#replay', mobile ? 1 : 0)
  await shot('bearing')
  await p.waitForFunction(() =>
    document.querySelector('#progress').textContent.startsWith('Repeat'),
  )
  const star = async (i) => {
    const b = await p.locator('#optics').boundingBox()
    const [x, y] = [
      [-0.62, -0.23],
      [-0.17, -0.65],
      [0.42, -0.42],
      [0.67, 0.17],
      [0.13, 0.57],
      [-0.39, 0.31],
    ][i]
    const pt = [
      b.x + b.width * (0.5 + 0.4167 * x),
      b.y + b.height * (0.5 + 0.4167 * y),
    ]
    if (mobile) await p.touchscreen.tap(...pt)
    else await p.mouse.click(...pt)
  }
  await star(0)
  assert.match(await p.innerText('#progress'), /Missed/i)
  for (let i of [1, 5, 4, 2]) await star(i)
  await shot('fixed')
  await click('#next')
  await shot('prism')
  await slider(0, 0.68)
  await slider(1, 0.36)
  await shot('nebula')
  await click('#next')
  await shot('relay')
  await advance('#ir', mobile ? 1 : 0)
  await click('#ir')
  await shot('lens')
  await slider(0, 0.5)
  await slider(1, 0.5)
  await shot('anomaly')
  await click('#next')
  await shot('confirm')
  await advance(
    '.choice[data-to=reply_intro_sibling_second_qa_4]',
    mobile ? 1 : 0,
  )
  await click('.choice[data-to=reply_intro_sibling_second_qa_4]')
  await advance('body[data-stage=crossing]')
  await shot('sleep')
  await advance('body[data-stage=kitchen]')
  await shot('kitchen')
  await advance('[data-to=watch]', mobile ? 1 : 0)
  await shot('mirror')
  await advance('[data-to=prune]', mobile ? 1 : 0)
  await shot('audit')
  if (mobile) await click('[data-to=prune]')
  await click(mobile ? '[data-to=prune]' : '[data-to=hold]')
  await click('#next')
  await shot('end')
  assert.match(await p.innerText('main'), mobile ? /72%/ : /90%/)
  const sounds = await p.evaluate(() => window.sounds)
  console.log('Audio starts', sounds.length)
  assert(sounds.length >= 3)
  const save = () =>
    p.evaluate(() => {
      const key =
        location.protocol === 'file:'
          ? 'instance.afterlight.1'
          : 'instance.afterlight.web.1'
      return [
        localStorage.getItem(key),
        JSON.parse(localStorage.getItem(key + '.decisions'))?.ending,
      ]
    })
  assert.deepEqual(await save(), ['end', mobile ? 'prune' : 'hold'])
  await click('#return')
  await p.locator('body[data-stage=menu]').waitFor()
  assert.deepEqual(await save(), [null, undefined])
  // Let Phaser draw the reactivated menu before targeting the Chapters row.
  await shot('return-title')
  await titleButton(1)
  await click('[data-to=kitchen]')
  await p.reload()
  await p.locator('#acquire').waitFor({ state: 'detached' })
  await key('Enter')
  await p.locator('body[data-stage=kitchen] .dialog').waitFor()
  if (mobile) {
    await p.setViewportSize({ width: 390, height: 844 })
    await shot('portrait')
    await chapter('lens')
    await shot('portrait-lens')
  }
  assert.deepEqual(errors, [])
  console.log('PASS')
} finally {
  await browser.close()
}

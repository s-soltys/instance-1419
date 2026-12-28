import { launch } from './browser.mjs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await launch()
const url = process.env.GAME_URL || 'https://play.invalid/preview/'
const errors = []
try {
  const p = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    reducedMotion: 'reduce',
  })
  p.setDefaultTimeout(9000)
  p.on('pageerror', (err) => {
    errors.push(err.message)
    console.error(err)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  if (!process.env.GAME_URL)
    await p.route(url + '**', (r) =>
      r.fulfill({
        path: resolve(
          'web-dist',
          r.request().url().slice(url.length).split(/[?#]/)[0] || 'index.html',
        ),
      }),
    )
  await p.goto(url)
  const key = (k) => p.keyboard.press(k)
  const wait = (id) => p.locator('body[data-stage=' + id + ']').waitFor()
  const loaded = () => p.locator('#acquire').waitFor({ state: 'detached' })
  const choice = async (id) => {
    for (let i = 0; i < 9 && !(await p.locator('.choice').count()); i++)
      await key('Enter')
    const n = await p
      .locator('.choice')
      .evaluateAll(
        (buttons, id) => buttons.findIndex((b) => b.dataset.to === id),
        id,
      )
    assert(n >= 0, 'Missing option ' + id)
    await key(String(n + 1))
  }
  async function advance(id) {
    for (let i = 0; i < 9; i++) {
      if ((await p.locator('body').getAttribute('data-stage')) === id) return
      if (!(await p.locator('#next').count())) break
      await key('Enter')
    }
    await wait(id)
  }
  async function solve(id, targets) {
    await wait(id)
    const inputs = p.locator('#controls input')
    for (const [i, target] of targets.entries()) {
      if (i) await key(id === 'glare' ? 'ArrowUp' : 'ArrowDown')
      const diff = target - Number(await inputs.nth(i).inputValue())
      const arrows =
        id === 'glare' && i
          ? ['ArrowUp', 'ArrowDown']
          : ['ArrowLeft', 'ArrowRight']
      for (let step = 0; step < Math.abs(diff); step++) {
        if (await p.locator('#next').count()) break
        await key(arrows[Number(diff > 0)])
      }
      await key(']')
    }
    await p.locator('#next').waitFor()
    await key('Enter')
  }
  await loaded()
  await key('ArrowDown')
  await key('Enter')
  await p.locator('[data-to=carina]').click()
  await solve('carina', [68, 37])
  await wait('crossing')
  await key('Escape')
  await p.locator('[data-act=chapters]').click()
  await p.locator('[data-to=audit]').click()
  await choice('prune')
  await key('Enter')
  await advance('end')
  await key('Enter')
  await wait('rise')
  assert.equal(await p.locator('.warm b').innerText(), '72%')
  assert.equal(await p.locator('.repeat').count(), 0)
  await choice('reply_rise_0')
  await advance('polar')
  await solve('polar', [72])
  await wait('deep')
  await p.locator('#expose[data-safe=false]:enabled').waitFor()
  await key('Space')
  assert.match(await p.locator('#expose').innerText(), /spoiled/i)
  for (let i = 0; i < 3; i++) {
    await p.locator('#expose[data-safe=true]:enabled').waitFor()
    await key('Space')
  }
  await p.locator('#next').waitFor()
  await key('Enter')
  await wait('report')
  await choice('reply_report_2')
  await choice('reply_shift2_post_sleep_0')
  await advance('optional2')
  await p.locator('#log').click()
  assert.match(await p.locator('aside').innerText(), /1406/)
  await key('Escape')
  for (const [id, target] of [
    ['glare', [50, 50]],
    ['transit', [62, 45]],
  ]) {
    await p.locator('[data-observe=' + id + ']').click()
    await solve(id, target)
    await wait('optional2')
  }
  await p.reload()
  await loaded()
  await key('Enter')
  await wait('optional2')
  assert.equal(
    await p
      .locator('#more button')
      .filter({ hasText: /observed/i })
      .count(),
    2,
  )
  assert.equal(await p.locator('.warm b').innerText(), '72%')
  await key('Enter')
  await wait('bedside')
  await key('Enter')
  await wait('parent')
  await choice('nurse')
  await choice('joke')
  await advance('interrupt')
  await choice('clearParent')
  assert.equal(await p.locator('.armed').count(), 1)
  await key('Enter')
  await advance('parent')
  await advance('final')
  assert.match(await p.innerText('main'), /54%/)
  await p.reload()
  await loaded()
  await key('Enter')
  await wait('final')
  assert.match(await p.innerText('main'), /54%/)
  await key('Enter')
  await wait('menu')
  await key('ArrowDown')
  await key('Enter')
  await p.locator('[data-to=interrupt]').click()
  await choice('keepParent')
  await advance('parent')
  await choice('sorry')
  await advance('final')
  assert.match(await p.innerText('main'), /90%/)
  assert.deepEqual(errors, [])
  console.log(
    'Carina, Shift 2, all optional targets, archive, both bedside outcomes and reload PASS',
  )
} finally {
  await browser.close()
}

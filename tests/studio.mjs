import { launch } from './browser.mjs'
import { resolve } from 'node:path'
import { mkdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('artifacts', { recursive: true })
const browser = await launch()
const url = process.env.GAME_URL || 'https://play.invalid/preview/'
const errors = []
async function desktop(noGL = false) {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  p.setDefaultTimeout(11000)
  p.on('pageerror', (err) => {
    errors.push(err.message)
    console.error(err)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.error(m.text().slice(0, 200))
    }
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
  if (noGL)
    await p.addInitScript(() => {
      window.AudioContext = undefined
      const context = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type.includes('webgl') ? null : context.call(this, type, ...args)
      }
    })
  await p.goto(url)
  await p.locator('#acquire').waitFor({ state: 'detached' })
  return p
}
async function jump(p, id) {
  await p.keyboard.press('v')
  await p.locator('[data-jump=' + id + ']').click()
  await p.locator('body[data-stage=' + id + ']').waitFor()
}
async function shot(p, n) {
  await p.waitForTimeout(940)
  await p.screenshot({ path: 'artifacts/studio-' + n + '.png' })
}
const checkpoint = 'instance.afterlight.web.1'
async function studio() {
  const p = await desktop()
  const key = (k) => p.keyboard.press(k)
  await key('Enter')
  await p.locator('[data-stage=intake] #skip').click()
  await key('n')
  await p.locator('textarea').fill('Keep this silence. [vnp]')
  await p.locator('#review [data-review=pin]').click()
  await key('Escape')
  await key('v')
  await shot(p, 'board')
  const dl = p.waitForEvent('download')
  await p.locator('[data-review=download]').click()
  assert.match(
    readFileSync(await (await dl).path(), 'utf8'),
    /\[x\] B · First Signal — Keep this silence/,
  )
  const ids = await p
    .locator('[data-jump]')
    .evaluateAll((els) => els.map((e) => e.dataset.jump))
  assert.equal(ids.length, 27)
  await key('Escape')
  for (const id of ids) {
    await jump(p, id)
    if (['crossing', 'glass', 'stairs', 'bedside'].includes(id))
      await p.locator('.arrived').waitFor()
    for (const look of ['a', 'b', 'c']) {
      await p.locator('#studio [data-look=' + look + ']').click()
      await p
        .locator('body[data-stage=' + id + '][data-look=' + look + ']')
        .waitFor()
      if (
        [
          'intakeb',
          'kitchenc',
          'wakeb',
          'parenta',
          'interruptb',
          'polarc',
          'bedsideb',
          'optional2a',
        ].includes(id + look)
      )
        await shot(p, id + look)
    }
    assert.deepEqual(errors, [])
  }
  assert.equal(
    await p.evaluate((k) => localStorage.getItem(k), checkpoint),
    'wake',
  )
  await p.reload()
  await p.locator('#acquire').waitFor({ state: 'detached' })
  await key('Enter')
  await p.locator('[data-stage=wake][data-look=b]').waitFor()
  await key('n')
  assert.match(await p.locator('textarea').inputValue(), /Keep this silence/)
  await key('Escape')
  await p.goto(url + '#studio')
  await p.reload()
  await p.locator('#review.board').waitFor()
  await p.locator('[data-jump=parent]').click()
  await key('v')
  await p.locator('[data-review=exit]').click()
  await key('Enter')
  await p.locator('[data-stage=wake]').waitFor()
  await p.close()
  console.log('27 stages × 3 looks, notes, export, isolated checkpoints PASS')
}
async function fallback() {
  const p = await desktop(true)
  await p.locator('.still #substitute:visible').waitFor()
  await shot(p, 'fallback')
  await jump(p, 'crossing')
  await p.locator('.arrived #substitute:visible').waitFor()
  await shot(p, 'flat')
  await p.keyboard.down('Shift')
  await p.keyboard.down('w')
  await p.locator('body[data-stage=kitchen]').waitFor({ timeout: 18000 })
  await p.keyboard.up('w')
  await p.keyboard.up('Shift')
  await p.locator('#substitute').waitFor({ state: 'hidden' })
  await jump(p, 'prism')
  await p.locator('#controls input').first().waitFor()
  await jump(p, 'wake')
  await p.locator('#substitute:visible').waitFor()
  await p.close()
  const gl = await desktop()
  const cpu = await gl.evaluate(() => {
    const ctx = document.querySelector('#space').getContext('webgl2')
    const info = ctx.getExtension('WEBGL_debug_renderer_info')
    return (
      !!info &&
      /swiftshader|llvmpipe/i.test(
        ctx.getParameter(info.UNMASKED_RENDERER_WEBGL),
      )
    )
  })
  await gl.evaluate(() => {
    window.testLoss = document
      .querySelector('#space')
      .getContext('webgl2')
      .getExtension('WEBGL_lose_context')
    testLoss.loseContext()
  })
  await gl.locator('.still #substitute:visible').waitFor()
  await gl.evaluate(() => testLoss.restoreContext())
  await gl.locator('body:not(.still) #space:visible').waitFor()
  await jump(gl, 'bedside')
  await gl.locator('.arrived').waitFor()
  await gl.keyboard.down('w')
  await gl.waitForTimeout(1000)
  await gl.keyboard.up('w')
  await gl.evaluate(() => testLoss.loseContext())
  await gl.locator('.still #substitute:visible').waitFor()
  await gl.keyboard.press(']')
  await shot(gl, 'flat-b')
  await gl.evaluate(() => testLoss.restoreContext())
  await gl.locator('body:not(.still) #substitute:visible').waitFor()
  await gl.keyboard.press('Enter')
  await gl.locator('body[data-stage=parent]').waitFor()
  await jump(gl, 'crossing')
  await gl
    .locator(cpu ? '.arrived #substitute:visible' : '.arrived #space:visible')
    .waitFor()
  await shot(gl, 'recovered')
  await gl.close()
  assert.deepEqual(errors, [])
  console.log('Canvas-only startup, walking, WebGL loss and restoration PASS')
}
try {
  if (!process.argv.includes('--loss')) await studio()
  await fallback()
} finally {
  await browser.close()
}

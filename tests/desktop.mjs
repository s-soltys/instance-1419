import { launch } from './browser.mjs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const browser = await launch()
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const url = process.env.GAME_URL || 'https://play.invalid/preview/'
  if (!process.env.GAME_URL)
    await page.route(url + '**', (r) =>
      r.fulfill({
        path: resolve(
          'web-dist',
          r.request().url().slice(url.length) || 'index.html',
        ),
      }),
    )
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  const key = (k) => page.keyboard.press(k)
  const click = (s) => page.locator(s).click()
  const resize = (width, height) => page.setViewportSize({ width, height })
  const fullscreen = (state) =>
    page.waitForFunction(
      (expected) => !!document.fullscreenElement === expected,
      state,
    )
  await page.goto(url)
  await page.locator('#acquire').waitFor({ state: 'detached' })
  await key('Enter')
  await page.locator('body[data-stage=intake] .dialog').waitFor()
  await click('#full')
  await fullscreen(true)
  await key('Space')
  assert.equal(await page.locator('.utterance').count(), 2)
  assert(await page.evaluate(() => !!document.fullscreenElement))
  assert.equal(await page.locator('.choice').count(), 3)
  await key('1')
  assert.equal(await page.locator('.utterance').count(), 4)
  await click('#sound')
  await key('Space')
  assert.equal(await page.locator('.utterance').count(), 5)
  await key('f')
  await fullscreen(false)
  await resize(1280, 540)
  await key('Escape')
  await click('[data-act=chapters]')
  assert.equal(await page.locator('aside .chapters [data-to]').count(), 26)
  assert.equal(
    await page
      .locator('aside .chapters')
      .evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(' ').length,
      ),
    3,
  )
  assert(
    await page
      .locator('aside')
      .evaluate((el) => el.scrollHeight <= el.clientHeight),
    'Chapter menu overflows',
  )
  await click('aside [data-to=lens]')
  await page.evaluate(() => document.fonts.ready)
  for (const [w, h, sw, sh] of [
    [1280, 800, 1920, 1200],
    [1280, 720, 1920, 1080],
    [1680, 720, 2560, 1080],
  ]) {
    for (const full of [false, true]) {
      if (full) {
        await key('f')
        await fullscreen(true)
      }
      await resize(full ? sw : w, full ? sh : h)
      const bounds = await page.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect()
        return {
          full: !!document.fullscreenElement,
          lines: Math.round(
            rect('.brief h2').height /
              parseFloat(
                getComputedStyle(document.querySelector('.brief h2'))
                  .lineHeight,
              ),
          ),
          clear:
            rect('.brief').top > rect('header').bottom &&
            rect('.brief').bottom < rect('footer').top &&
            rect('.brief').right < rect('#optics').left,
          square: rect('#optics').width === rect('#optics').height,
        }
      })
      assert.deepEqual(
        bounds,
        { full, lines: 1, clear: true, square: true },
        JSON.stringify(page.viewportSize()),
      )
    }
    await key('f')
    await fullscreen(false)
  }
  await resize(1280, 800)
  await click('#ir')
  await page
    .locator('#optics')
    .evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  const box = await page.locator('#optics').boundingBox()
  // Cross the ±180° seam in both directions. Each pointer event contributes
  // a fraction of a degree, which must be accumulated before rounding.
  async function arc(radius, angle, steps) {
    for (let i = 0; i <= steps; i++) {
      const a = ((180 + angle * (i / steps - 0.5)) * Math.PI) / 180
      await page.mouse.move(
        box.x + box.width * (0.5 + radius * Math.cos(a)),
        box.y + box.height * (0.5 + radius * Math.sin(a)),
      )
      if (!i) await page.mouse.down()
    }
    await page.mouse.up()
  }
  await arc(0.25, -53, 88)
  assert.equal(await page.locator('input').first().inputValue(), '0')
  await arc(0.12, 68, 110)
  await page.locator('#next').waitFor()
  assert.deepEqual(errors, [])
  console.log(
    'Full screen controls, chapter menu, six desktop layouts and fine plate rotation PASS',
  )
} finally {
  await browser.close()
}

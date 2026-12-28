import { launch } from './browser.mjs'
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('artifacts', { recursive: true })
const browser = await launch()
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(String(e))
  })
  p.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  const url = process.env.GAME_URL || 'https://play.invalid/preview/'
  if (!process.env.GAME_URL)
    await p.route(url + '**', (r) =>
      r.fulfill({
        path: resolve(
          'web-dist',
          r.request().url().slice(url.length) || 'index.html',
        ),
      }),
    )
  await p.goto(url)
  await p.locator('#acquire').waitFor({ state: 'detached' })
  const key = (k) => p.keyboard.press(k)
  for (let i = 0; i < 10; i++) {
    await key(i === 3 ? '1' : 'Enter')
    await p.waitForTimeout(1250)
    await p.screenshot({ path: 'artifacts/brief' + i + '.png' })
    const result = await p.evaluate(() => {
      const feed = document.querySelector('.feed')
      const rect =
        feed.lastElementChild.lastElementChild.getBoundingClientRect()
      return [
        feed.scrollHeight - feed.clientHeight - feed.scrollTop,
        rect.top - feed.getBoundingClientRect().top,
        document.querySelector('.responses').getBoundingClientRect().bottom <=
          innerHeight,
      ]
    })
    assert(Math.abs(result[0]) < 2 && result[1] > 0 && result[2])
    console.log('Overseer', i)
  }
  assert.equal(await p.locator('.player').count(), 1)
  assert.equal(await p.locator('.repeat').count(), 10)
  assert.equal(await p.locator('.speech').count(), 3)
  await key('Enter')
  await p.locator('#replay').waitFor()
  assert.deepEqual(errors, [])
  console.log('Overseer, transcript and optics PASS')
} finally {
  await browser.close()
}

import { launch } from './browser.mjs'
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
mkdirSync('artifacts', { recursive: true })
const browser = await launch()
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 850 } })
  const errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(String(e))
  })
  p.on('console', (e) => {
    if (e.type() === 'error' || /unavailable/.test(e.text())) {
      errors.push(e.text())
      console.log(e.text().slice(0, 800))
    }
  })
  p.setDefaultTimeout(18000)
  const url = process.env.GAME_URL || 'https://play.invalid/preview/'
  if (!process.env.GAME_URL)
    await p.route(url + '**', (r) =>
      r.fulfill({
        path: resolve(
          'web-dist',
          r.request().url().slice(url.length).split(/[?#]/)[0] || 'index.html',
        ),
      }),
    )
  await p.goto(url + '#dream')
  const key = (k) => p.keyboard.press(k)
  const wait = (n) => p.waitForTimeout(n)
  const shot = async (n) => {
    await wait(1350)
    await p.screenshot({ path: 'artifacts/' + n + '.png' })
    console.log(n)
  }
  await p.locator('#acquire').waitFor({ state: 'detached' })
  await key('Enter')
  for (const [i, name] of ['kitchen', 'mirror', 'audit'].entries()) {
    await p.locator('[data-mode=walk].arrived').waitFor()
    assert.equal(
      await p.locator('body').getAttribute('data-stage'),
      ['crossing', 'glass', 'stairs'][i],
    )
    await shot('walk' + i)
    if (i === 0) {
      await p.keyboard.down('w')
      await wait(920)
      await p.keyboard.up('w')
      await key('Escape')
      await wait(230)
      await key('Escape')
      await shot('walk-mid')
    }
    await p.keyboard.down('Shift')
    await p.keyboard.down('w')
    await p.locator('.feed').waitFor()
    await p.keyboard.up('w')
    await p.keyboard.up('Shift')
    assert.equal(await p.locator('body').getAttribute('data-stage'), name)
    assert.equal(await p.locator('.speech').count(), 1)
    await shot(name + '-arrive')
    if (i === 0) {
      await key('ArrowDown')
      await key('Enter')
      assert.match(await p.locator('.player p').innerText(), /today/)
      await p.locator('.repeat').first().click()
      await p.locator('.repeat.playing').first().waitFor({ state: 'attached' })
      await shot('conversation')
      await key('Enter')
      await key('2')
    }
    if (i === 1) {
      await key('Enter')
      await key('2')
      await key('Enter')
      await key('1')
    }
    if (i === 2) {
      await key('Enter')
      await key('2')
      await p.locator('.armed').waitFor()
      await key('2')
      await p.locator('#painting img.visible').nth(1).waitFor()
      await wait(640)
      await shot('forgotten')
      assert.match(await p.innerText('.warm'), /72%/)
    }
    if (i < 2) {
      await key('Enter')
      await key('Enter')
      assert.equal(await p.locator('.choice.ask').count(), 3)
      await key('1')
      await key('Enter')
      assert.equal(await p.locator('.choice.ask').count(), 2)
      await key('3')
    }
    for (let n = 0; n < 5 && (await p.locator('.dialog #next').count()); n++)
      await key('Enter')
  }
  await p.locator('[data-mode=end]').waitFor()
  assert.match(await p.innerText('main'), /72%/)
  await p.locator('#next').click()
  await p.locator('body[data-stage=rise] .dialog').waitFor()
  assert.match(await p.innerText('.warm'), /72%/)
  await shot('after-prune')
  assert.deepEqual(errors, [])
  console.log('Dream walks, replay, history and mirror loss PASS')
} finally {
  await browser.close()
}

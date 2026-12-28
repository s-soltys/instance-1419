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
  const stage = (id) => p.locator('body[data-stage=' + id + ']').waitFor()
  const capture = async (name) => {
    await p.waitForTimeout(1000)
    await p.screenshot({ path: 'artifacts/brief-' + name + '.png' })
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
    assert(
      Math.abs(result[0]) < 2 && result[1] > 0 && result[2],
      name + ' transcript or response bounds: ' + JSON.stringify(result),
    )
    console.log(name)
  }
  await key('Enter')
  await stage('intake')
  assert.match(
    await p.innerText('.feed'),
    /let your eyes get used to the lamp/i,
  )
  await capture('intake')
  await key('Enter')
  assert.equal(await p.locator('.choice').count(), 3)
  await key('3')
  for (let i = 0; i < 4 && !(await p.locator('.choice').count()); i++)
    await key('Enter')
  assert.equal(await p.locator('.choice.ask').count(), 3)
  assert.equal(await p.locator('.choice').count(), 5)
  await capture('intake-questions')
  await key('5')
  assert.match(await p.innerText('.feed'), /the person in your coat/i)
  await p.locator('#skip').click()
  await stage('wake')
  assert.match(await p.innerText('.feed'), /waking cold/i)
  assert.equal(await p.locator('.player').count(), 0)
  // Ask the caretaker a question, return to that menu and continue through
  // epochs, shell, blind spot and aperture. Validate history after each beat.
  const answers = ['1', '4', '5', '4', '5']
  let replies = 0
  for (let i = 0; i < 22; i++) {
    await capture('wake-' + i)
    if ((await p.locator('.repeat').count()) === 14) break
    if (await p.locator('.choice').count()) {
      // The question we just asked disappears on the returning menu only.
      const asked = replies === 1 ? 1 : 0
      assert.equal(await p.locator('.choice.ask').count(), 3 - asked)
      assert.equal(await p.locator('.choice').count(), 5 - asked)
      assert(replies < answers.length, 'Unexpected extra question')
      await key(answers[replies++])
    } else await key('Enter')
  }
  assert.equal(replies, answers.length)
  assert.match(await p.innerText('.feed'), /match M57/i)
  assert.match(await p.innerText('.feed'), /automated caretaker/i)
  assert.match(await p.innerText('.feed'), /forty-one thousand/i)
  assert.equal(await p.locator('.player').count(), 5)
  assert.equal(await p.locator('.repeat').count(), 14)
  assert.equal(await p.locator('.speech').count(), 11)
  await key('Enter')
  await p.locator('#replay').waitFor()
  assert.deepEqual(errors, [])
  console.log('Overseer, transcript and optics PASS')
} finally {
  await browser.close()
}

import { launch } from './browser.mjs'
import { readFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import assert from 'node:assert/strict'
mkdirSync('artifacts', { recursive: true })
const browser = await launch()
const root = resolve('web-dist')
const base = 'https://pages.invalid/instance-1419/pr-preview/afterlight/'
const errors = []
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 768 } })
  await page.addInitScript(() => {
    const OldAudio = window.Audio
    window.players = []
    window.Audio = function () {
      const player = new OldAudio()
      window.players.push(player)
      return player
    }
  })
  page.on('pageerror', (err) => {
    console.error(err)
    errors.push(err.message)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  const requests = []
  await page.route('**/*', (route) => {
    const url = route.request().url()
    requests.push(url)
    const file = resolve(root, url.slice(base.length) || 'index.html')
    if (
      !url.startsWith(base) ||
      !file.startsWith(root + sep) ||
      !existsSync(file)
    ) {
      errors.push(url)
      return route.abort()
    }
    return route.fulfill({ path: file })
  })
  await page.goto(base)
  await page.locator('#acquire').waitFor({ state: 'detached', timeout: 20000 })
  await page.waitForTimeout(1000)
  await page.screenshot({ path: 'artifacts/pages.png' })
  assert.equal(await page.locator('#cinema canvas').count(), 1)
  assert(
    !requests.some((url) => url.includes('jwst_')),
    'No telescope plates on the title',
  )
  await page.keyboard.press('Enter')
  await page.locator('body[data-stage=intake] #skip').waitFor()
  assert.match(await page.innerText('.feed'), /eyes get used to the lamp/i)
  await page.waitForFunction(() => window.players[1].currentTime > 0.1)
  await page.keyboard.press('Enter')
  await page.waitForFunction(
    () =>
      window.players[1].src.startsWith('blob:') &&
      window.players[1].currentTime > 0.08,
  )
  await page.keyboard.press('m')
  assert(await page.evaluate(() => window.players.every((a) => a.muted)))
  await page.keyboard.press('m')
  assert(await page.evaluate(() => window.players.every((a) => !a.muted)))
  const hidden = (flag) =>
    page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { value, configurable: true })
      document.dispatchEvent(new Event('visibilitychange'))
    }, flag)
  await hidden(true)
  assert(await page.evaluate(() => window.players.every((a) => a.paused)))
  await hidden(false)
  await page.waitForFunction(() => window.players.every((a) => !a.paused))
  await page.keyboard.press('Escape')
  await hidden(true)
  await hidden(false)
  assert(await page.evaluate(() => window.players.every((a) => a.paused)))
  await page.keyboard.press('Escape')
  await page.locator('#skip').click()
  await page.locator('body[data-stage=wake] #skip').waitFor()
  assert.match(await page.innerText('.feed'), /waking cold/i)
  await page.waitForFunction(() => window.players[1].currentTime > 0.1)
  await page.locator('#skip').click()
  await page.locator('body[data-stage=bearing] #replay').waitFor()
  await page.waitForFunction(() =>
    performance
      .getEntriesByType('resource')
      .some((r) => r.name.includes('jwst_ring_nebula')),
  )
  assert(
    !requests.some((url) => url.includes('jwst_smacs')),
    'Wait for the prism before preloading cluster',
  )
  assert.deepEqual(errors, [])
  assert.equal(
    JSON.parse(readFileSync(root + '/manifest.webmanifest', 'utf8')).scope,
    './',
  )
  console.log('Nested path, title, briefing, acquisition PASS')
} finally {
  await browser.close()
}

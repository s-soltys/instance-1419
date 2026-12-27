import { launch } from './browser.mjs'
import assert from 'node:assert/strict'
const url =
  process.env.GAME_URL ||
  'https://s-soltys.github.io/instance-1419/pr-preview/afterlight/'
const browser = await launch()
try {
  for (const speed of (process.env.PROFILES || '0,1.6')
    .split(',')
    .map(Number)) {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 760 },
    })
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
    if (speed)
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: (speed * 1e6) / 8,
        uploadThroughput: 75000,
      })
    const headers = {}
    page.on('response', (r) => {
      headers[r.url()] = r.headers()['content-encoding'] || 'identity'
    })
    page.on('pageerror', console.error)
    await page.addInitScript(() => {
      const stats = (window.timing = { longTasks: [] })
      new PerformanceObserver((l) =>
        l
          .getEntries()
          .forEach((e) =>
            stats.longTasks.push([
              Math.round(e.startTime),
              Math.round(e.duration),
            ]),
          ),
      ).observe({ type: 'longtask', buffered: true })
      // Phaser uses a large texture for the wordmark and smaller textures for
      // menu rows. Record the first visible row draw after loading, then send
      // real Enter input on the next animation frame to verify it is usable.
      const old = CanvasRenderingContext2D.prototype.drawImage
      CanvasRenderingContext2D.prototype.drawImage = function (...args) {
        const result = old.apply(this, args)
        if (
          !stats.title &&
          this.canvas.parentElement?.id === 'cinema' &&
          args[0].width < 1100 &&
          this.globalAlpha >= 0.5 &&
          !document.getElementById('acquire')
        ) {
          stats.title = performance.now()
          requestAnimationFrame(() => (stats.frame = performance.now()))
        }
        return result
      }
      const a = window.Audio
      window.Audio = function () {
        const el = new a()
        el.onplaying = () => {
          if (!el.loop) stats.voice = performance.now()
        }
        return el
      }
      addEventListener('keydown', () => (stats.input = performance.now()), {
        capture: true,
        once: true,
      })
      new MutationObserver(() => {
        if (
          !stats.ready &&
          document.querySelector('#cinema canvas') &&
          !document.querySelector('#acquire')
        )
          stats.ready = performance.now()
        if (!stats.wake && document.querySelector('.dialog p'))
          stats.wake = performance.now()
      }).observe(document, { subtree: true, childList: true })
    })
    await page.goto(url, { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => window.timing.frame)
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => window.timing.voice && window.timing.wake)
    // Let requests that started before input finish, even if they were
    // still in flight at the first menu frame.
    await page.waitForLoadState('networkidle')
    const { stats, resources, renderer } = await page.evaluate(() => {
      const gl = document.querySelector('#space').getContext('webgl2')
      const debug = gl?.getExtension('WEBGL_debug_renderer_info')
      const renderer = debug
        ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)
        : 'unknown'
      return {
        stats: timing,
        renderer,
        resources: [
          ...performance.getEntriesByType('navigation'),
          ...performance.getEntriesByType('resource'),
        ]
          .filter(
            (e) => e.startTime < timing.input && e.name.startsWith('http'),
          )
          .map((e) => [
            e.name,
            e.encodedBodySize,
            e.decodedBodySize,
            Math.round(e.startTime),
            Math.round(e.responseEnd),
          ]),
      }
    })
    assert(stats.wake && stats.voice)
    console.log(
      JSON.stringify({
        mbps: speed || 'unthrottled',
        renderer,
        requests: resources.length,
        encoded: resources.reduce((a, r) => a + r[1], 0),
        titleMs: Math.round(stats.frame),
        inputToTextMs: Math.round(stats.wake - stats.input),
        inputToVoiceMs: Math.round(stats.voice - stats.input),
        longTasks: stats.longTasks,
      }),
    )
    for (const [name, ...r] of resources)
      console.log(name.split('/').pop() || 'index', headers[name], ...r)
    await page.close()
  }
} finally {
  await browser.close()
}

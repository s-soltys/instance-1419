import { launch } from './browser.mjs'
let b = await launch(),
  p = await b.newPage({ viewport: { width: 1440, height: 840 } })
p.on('pageerror', console.error)
p.on('console', (m) => console.log(m.text().slice(0, 350)))
await p.goto(new URL('../dist/index.html', import.meta.url).href)
await p.waitForTimeout(1000)
await p.screenshot({ path: '/tmp/probe.png' })
await b.close()

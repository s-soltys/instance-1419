import { chromium } from 'playwright-core'
import { existsSync, globSync } from 'node:fs'
import { homedir } from 'node:os'
export const launch = () =>
  chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      (!existsSync(chromium.executablePath())
        ? globSync(
            homedir() +
              '/Library/Caches/ms-playwright/chromium_headless_shell-*/*arm64/chrome-headless-shell',
          )
            .sort()
            .at(-1)
        : undefined),
    args: ['--enable-unsafe-swiftshader'],
  })

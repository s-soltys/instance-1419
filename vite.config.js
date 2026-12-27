import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Phaser's source tests compile-time flags with "typeof FLAG". Substitute
// them before CommonJS resolution so Rollup can drop the unused renderers.
const canvasOnly = {
  name: 'phaser-canvas-only',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('/node_modules/phaser/src/') || !id.endsWith('.js')) return
    return code
      .replace(/typeof CANVAS_RENDERER\b/g, 'true')
      .replace(
        /typeof (WEBGL_RENDERER|WEBGL_DEBUG|FEATURE_SOUND|PLUGIN_CAMERA3D|PLUGIN_FBINSTANT)\b/g,
        'false',
      )
      .replace('global.Phaser = Phaser;', 'globalThis.Phaser = Phaser;')
  },
}

export default defineConfig(({ mode }) => {
  const pages = mode === 'pages'
  return {
    base: './',
    publicDir: pages ? 'web' : false,
    resolve: pages
      ? {
          alias: [
            {
              find: /^phaser$/,
              replacement: fileURLToPath(
                new URL('./src/phaser-canvas.js', import.meta.url),
              ),
            },
          ],
        }
      : {},
    plugins: pages
      ? [
          canvasOnly,
          {
            name: 'afterlight-web',
            transformIndexHtml: {
              order: 'pre',
              handler(html) {
                return html
                  .replace('./assets/sky.png', './assets/sky.webp')
                  .replace(
                    '</head>',
                    `  <link rel="manifest" href="./manifest.webmanifest">
    <link rel="icon" type="image/png" href="./icon-192.png">
    <link rel="apple-touch-icon" href="./icon-192.png">
    <meta name="robots" content="noindex">
    </head>`,
                  )
              },
            },
            writeBundle({ dir }) {
              copyFileSync('NOTICE.txt', dir + '/NOTICE.txt')
              copyFileSync('assets/MANIFEST.json', dir + '/credits.json')
            },
          },
        ]
      : [viteSingleFile()],
    build: {
      target: 'es2022',
      ...(pages
        ? {
            outDir: 'web-dist',
            assetsInlineLimit: 0,
            rollupOptions: {
              output: {
                manualChunks: { three: ['three'], phaser: ['phaser'] },
              },
            },
          }
        : {}),
    },
  }
})

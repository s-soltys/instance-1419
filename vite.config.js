import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { copyFileSync } from 'node:fs'

export default defineConfig(({ mode }) => {
  const pages = mode === 'pages'
  return {
    base: './',
    publicDir: pages ? 'web' : false,
    plugins: pages
      ? [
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

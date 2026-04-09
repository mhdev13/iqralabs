import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Plugin untuk redirect URL tanpa trailing slash ke URL dengan trailing slash
function trailingSlashPlugin() {
  return {
    name: 'trailing-slash',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]
        // Jika URL tidak punya trailing slash dan bukan file (tidak ada extension)
        if (url && !url.endsWith('/') && !url.includes('.')) {
          res.writeHead(301, { Location: url + '/' })
          res.end()
          return
        }
        next()
      })
    }
  }
}

export default defineConfig({
  appType: 'mpa',
  plugins: [trailingSlashPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'learning-center': resolve(__dirname, 'learning-center/index.html'),
        'home-visit': resolve(__dirname, 'home-visit/index.html'),
        'kelas-online': resolve(__dirname, 'kelas-online/index.html'),
        'islami-games': resolve(__dirname, 'islami-games/index.html'),
        'edu-labs': resolve(__dirname, 'edu-labs/index.html'),
        'jariyah-labs': resolve(__dirname, 'jariyah-labs/index.html'),
        'en': resolve(__dirname, 'en/index.html'),
        'en-learning-center': resolve(__dirname, 'en/learning-center/index.html'),
        'en-home-visit': resolve(__dirname, 'en/home-visit/index.html'),
        'en-kelas-online': resolve(__dirname, 'en/kelas-online/index.html'),
        'en-islami-games': resolve(__dirname, 'en/islami-games/index.html'),
        'en-edu-labs': resolve(__dirname, 'en/edu-labs/index.html'),
        'en-jariyah-labs': resolve(__dirname, 'en/jariyah-labs/index.html'),
      }
    }
  }
})
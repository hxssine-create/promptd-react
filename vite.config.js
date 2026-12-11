import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { renderLlms, renderPreload, renderStatic } from './src/static.js'

// Fills the two placeholders of index.html from src/content.js: the preload of the first screen's
// main image, and the script-free version of the page inside <noscript>. Also emits /llms.txt.
function staticContent() {
  return {
    name: 'promptd-static-content',
    transformIndexHtml(html) {
      return html.replace('<!--preload-->', renderPreload()).replace('<!--static-->', renderStatic())
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: renderLlms() })
    },
  }
}

export default defineConfig({
  plugins: [react(), staticContent()],
  build: {
    // Hashed bundles go to /static, so /assets stays reserved for the media in public/assets
    // and each folder can have its own cache policy (see netlify.toml).
    assetsDir: 'static',
  },
})

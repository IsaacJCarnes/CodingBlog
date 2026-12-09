import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Copy index.html to 404.html so Github Pages will load and route when a page like /c/:id is refreshed
function githubPages404(): Plugin {
  let outDir = 'dist'
  return {
    name: 'github-pages-404',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), githubPages404()],
  base: "/CodingBlog",
})

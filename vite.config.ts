import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

function masterclassStaticHtmlPlugin(): Plugin {
  const rootDir = fileURLToPath(new URL('.', import.meta.url))
  return {
    name: 'masterclass-static-html',
    apply: 'build',
    closeBundle() {
      const distDir = resolve(rootDir, 'dist')
      const indexHtml = readFileSync(resolve(distDir, 'index.html'), 'utf8')
      const mcTitle = 'Masterclass 08.12 — GESTCORP ECA-USP | Renata Binotto'
      const mcDescription =
        'Masterclass gratuita com Renata Binotto na ECA-USP (08/12 às 19h30): como os CEOs consomem conteúdo e constroem reputação no LinkedIn.'

      const mcHtml = indexHtml
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${mcTitle}</title>`)
        .replace(
          /<meta\b[^>]*\bname="description"[^>]*>/,
          `<meta name="description" content="${mcDescription}" />`,
        )

      const mcDir = resolve(distDir, 'masterclass')
      mkdirSync(mcDir, { recursive: true })
      writeFileSync(resolve(mcDir, 'index.html'), mcHtml, 'utf8')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), masterclassStaticHtmlPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5199,
    proxy: { '/api': 'http://127.0.0.1:5200' },
    strictPort: true,
    watch: {
      ignored: ['**/src/img/banner-*.png'],
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client'],
  },
})

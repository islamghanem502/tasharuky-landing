import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { globSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// HTML files written by scripts/pages.mjs
const kinds = '{campaigns,stories,sectors,how-it-works,news,videos,join,contact,policies}'
const shells = globSync(['404.html', `${kinds}/**/index.html`, `en/${kinds}/**/index.html`], { cwd: path('.') })

// Serves these files at clean URLs in dev and preview, like vercel.json in production
const route: Connect.NextHandleFunction = (req, _res, next) => {
  const [url, query] = (req.url ?? '').split('?')
  const page = `${url.replace(/^\//, '').replace(/(\/contribute)?\/?$/, '')}/index.html`
  const file = shells.includes(page) ? `/${page}` : /^\/en(\/[^.]*)?$/.test(url) ? '/en/index.html' : undefined
  if (file) req.url = query ? `${file}?${query}` : file
  next()
}
const pages: Plugin = {
  name: 'pages',
  configureServer: (server) => void server.middlewares.use(route),
  configurePreviewServer: (server) => void server.middlewares.use(route),
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pages],
  resolve: {
    alias: { '@': path('./src') },
  },
  build: {
    rolldownOptions: {
      input: Object.fromEntries(
        ['index.html', 'en/index.html', ...shells].map((f) => [f.replace(/\/?(index)?\.html$/, '').replaceAll('/', '-') || 'ar', path(f)]),
      ),
      // React in its own file, so it stays cached between deploys
      output: { codeSplitting: { groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ }] } },
    },
  },
})

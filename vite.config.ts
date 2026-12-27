import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { globSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// One HTML file per page and language: the two home pages, and the shells written by scripts/pages.mjs
const kinds = '{campaigns,stories,sectors,how-it-works,news,videos,join,contact,policies}'
const shells = globSync(['404.html', `${kinds}/**/index.html`, `en/${kinds}/**/index.html`], { cwd: path('.') })

// Each page's HTML at its clean address, as vercel.json does in production. The checkout gets its campaign's HTML;
// any other address gets the home page's, where the router shows the 404 page (Vercel sends 404.html).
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
      // React and the router in a file of their own: it stays cached when the site's code changes
      output: { codeSplitting: { groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ }] } },
    },
  },
})

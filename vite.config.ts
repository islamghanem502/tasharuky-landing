import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Pages with their own HTML file (own title and share card), besides the home page
const pages = ['campaigns', 'stories', 'sectors', 'how-it-works', 'news', 'videos', 'join', 'contact']

// One HTML file per campaign, story, news post and policy, written by scripts/pages.mjs (own title and share card)
const itemKinds = ['campaigns', 'stories', 'news', 'policies']
const items = ['', 'en/'].flatMap((lang) =>
  itemKinds.flatMap((kind) =>
    existsSync(path(`./${lang}${kind}`))
      ? readdirSync(path(`./${lang}${kind}`), { withFileTypes: true })
          .filter((d) => d.isDirectory())
          .map((d) => `${lang}${kind}/${d.name}`)
      : [],
  ),
)

// Each page's HTML at its clean address, as vercel.json does in production.
// Other English addresses (campaign, policy pages) get the English home HTML, which the router fills.
const routes: [RegExp, string][] = [
  ...pages.flatMap((p): [RegExp, string][] => [
    [new RegExp(`^/en/${p}/?$`), `/en/${p}/index.html`],
    [new RegExp(`^/${p}/?$`), `/${p}/index.html`],
  ]),
  [/^\/en\/.+/, '/en/index.html'],
]
const route: Connect.NextHandleFunction = (req, _res, next) => {
  const [url, query] = (req.url ?? '').split('?')
  const clean = url.replace(/\/$/, '')
  const page = items.includes(clean.slice(1)) ? `${clean}/index.html` : routes.find(([re]) => re.test(url))?.[1]
  if (page) req.url = query ? `${page}?${query}` : page
  next()
}
const pagesPlugin: Plugin = {
  name: 'pages',
  configureServer: (server) => void server.middlewares.use(route),
  configurePreviewServer: (server) => void server.middlewares.use(route),
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pagesPlugin],
  resolve: {
    alias: { '@': path('./src') },
  },
  // one HTML page per page and language, each with its own title and share card
  build: {
    rolldownOptions: {
      input: {
        ar: path('./index.html'),
        en: path('./en/index.html'),
        // one entry per campaign, story, news post and policy page
        ...Object.fromEntries(items.map((dir) => [dir.replace(/\//g, '-'), path(`./${dir}/index.html`)])),
        ...Object.fromEntries(
          pages.flatMap((p) => [
            [`ar-${p}`, path(`./${p}/index.html`)],
            [`en-${p}`, path(`./en/${p}/index.html`)],
          ]),
        ),
      },
    },
  },
})

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Pages with their own HTML file (own title and share card), besides the home page
const pages = ['campaigns', 'stories', 'sectors', 'how-it-works', 'news', 'videos', 'join', 'contact']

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
  const page = routes.find(([re]) => re.test(url))?.[1]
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

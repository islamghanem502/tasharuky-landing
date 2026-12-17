import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Each page's HTML at its clean address, as vercel.json does in production
const routes: [RegExp, string][] = [
  [/^\/en\/campaigns\/?$/, '/en/campaigns/index.html'],
  [/^\/campaigns\/?$/, '/campaigns/index.html'],
]
const route: Connect.NextHandleFunction = (req, _res, next) => {
  const [url, query] = (req.url ?? '').split('?')
  const page = routes.find(([re]) => re.test(url))?.[1]
  if (page) req.url = query ? `${page}?${query}` : page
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
  // one HTML page per page and language, each with its own title and share card
  build: {
    rolldownOptions: {
      input: {
        ar: path('./index.html'),
        en: path('./en/index.html'),
        'ar-campaigns': path('./campaigns/index.html'),
        'en-campaigns': path('./en/campaigns/index.html'),
      },
    },
  },
})

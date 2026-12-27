import '@fontsource-variable/alexandria'
import '@/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from '@/App'
import { locales } from '@/i18n/strings'

// The language comes from <html lang>. 404.html serves both languages, so there it comes from the URL.
const html = document.documentElement
if (/^\/en(\/|$)/.test(location.pathname)) Object.assign(html, { lang: 'en', dir: 'ltr' })
const locale = html.lang === 'en' ? 'en' : 'ar'
const { base } = locales[locale]

const app = (
  <StrictMode>
    <BrowserRouter basename={base}>
      <App locale={locale} />
    </BrowserRouter>
  </StrictMode>
)

// Hydrate the prerendered home page; render anything else from scratch
const root = document.getElementById('root')!
if (root.firstElementChild && [base, base.slice(0, -1)].includes(location.pathname)) hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}

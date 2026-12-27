import '@fontsource-variable/alexandria'
import '@/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from '@/App'
import { locales } from '@/i18n/strings'

// Language comes from <html lang> of each page. 404.html is one file for both, so there the address tells.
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

// A built page arrives with the home page already in it (see prerender.tsx): take it over. Any other address, and
// development, start from nothing.
const root = document.getElementById('root')!
if (root.firstElementChild && [base, base.slice(0, -1)].includes(location.pathname)) hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}

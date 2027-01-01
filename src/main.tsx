import '@fontsource-variable/alexandria'
import '@/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from '@/App'
import { loadContent } from '@/data'
import { locales } from '@/i18n/strings'
import { loaders } from '@/pages/loaders'

// The language comes from the address. The dev server and the 404 page use one HTML file for both.
const locale = /^\/en(\/|$)/.test(location.pathname) ? 'en' : 'ar'
Object.assign(document.documentElement, { lang: locale, dir: locale === 'en' ? 'ltr' : 'rtl' })

// A file of the previous deploy is gone: take the new page, but never in a loop
window.addEventListener('vite:preloadError', () => {
  if (Date.now() - Number(sessionStorage.getItem('reloaded')) < 10_000) return
  sessionStorage.setItem('reloaded', String(Date.now()))
  location.reload()
})

void loadContent[locale]().then(({ content }) => {
  const app = (
    <StrictMode>
      <BrowserRouter basename={locales[locale].base}>
        <App locale={locale} content={content} />
      </BrowserRouter>
    </StrictMode>
  )
  // The build prerenders the pages; in dev, on /thanks and on the 404 page the root is empty
  const root = document.getElementById('root')!
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
  // a giver opens the thanks page next
  window.addEventListener('load', () => void loaders.thanks().catch(() => {}), { once: true })
})

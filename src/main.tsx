import '@fontsource-variable/alexandria'
import '@/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from '@/App'

// The language comes from <html lang>
const locale = document.documentElement.lang === 'en' ? 'en' : 'ar'

const app = (
  <StrictMode>
    <App locale={locale} />
  </StrictMode>
)

// The build prerenders the page; in dev the root is empty
const root = document.getElementById('root')!
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

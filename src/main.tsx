import '@fontsource-variable/readex-pro'
// Amiri: verses and hadith only
import '@fontsource/amiri/arabic-700.css'
import '@fontsource/amiri/latin-400.css'
import '@fontsource/amiri/latin-700.css'
// Handwritten line above the hero headline: Ruqaa in Arabic, Caveat in English
import '@fontsource/aref-ruqaa/arabic-700.css'
import '@fontsource/caveat/latin-700.css'
import '@/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'

// Language comes from <html lang> of each page
const locale = document.documentElement.lang === 'en' ? 'en' : 'ar'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App locale={locale} />
  </StrictMode>,
)

import '@fontsource-variable/readex-pro'
import '@fontsource-variable/reem-kufi'
import '@fontsource/amiri/arabic-400.css'
import '@fontsource/amiri/arabic-700.css'
import '@fontsource/amiri/latin-400.css'
import '@fontsource/amiri/latin-700.css'
import '@/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'

// Each language has its own HTML page; its lang attribute picks the content
const locale = document.documentElement.lang === 'en' ? 'en' : 'ar'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App locale={locale} />
  </StrictMode>,
)

import '@fontsource-variable/readex-pro'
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

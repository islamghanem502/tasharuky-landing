import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from '@/App'
import type { Locale } from '@/i18n/strings'

// The page as HTML, for scripts/prerender.mjs. Keep the tree the same as in main.tsx.
export const render = (locale: Locale) =>
  renderToString(
    <StrictMode>
      <App locale={locale} />
    </StrictMode>,
  )

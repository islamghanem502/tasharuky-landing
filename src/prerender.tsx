import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from '@/App'
import { locales, type Locale } from '@/i18n/strings'

// Home page as HTML, for scripts/prerender.mjs. Keep the tree the same as in main.tsx.
export const render = (locale: Locale) =>
  renderToString(
    <StrictMode>
      <StaticRouter basename={locales[locale].base} location={locales[locale].base}>
        <App locale={locale} />
      </StaticRouter>
    </StrictMode>,
  )

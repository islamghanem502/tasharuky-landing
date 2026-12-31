import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from '@/App'
import { loadContent } from '@/data'
import { locales, type Locale } from '@/i18n/strings'
import { pathIn } from '@/lib/site'

const pages = { about: 'about/AboutPage', contact: 'contact/ContactPage', thanks: 'thanks/ThanksPage', 404: 'not-found/NotFoundPage' }

// Every page of a language: its path and the source file of its code
export async function listPages(locale: Locale) {
  const { content } = await loadContent[locale]()
  return [
    { path: '/', file: undefined },
    ...content.home.campaigns.list.map(({ id }) => ({ path: `/p/${id}`, file: 'campaign/CampaignPage' })),
    ...content.policies.map(({ slug }) => ({ path: `/${slug}`, file: 'policy/PolicyPage' })),
    ...Object.entries(pages).map(([path, file]) => ({ path: `/${path}`, file })),
  ]
}

// A page as a stream of HTML, for scripts/prerender.mjs. Keep the tree the same as in main.tsx.
export async function render(locale: Locale, path: string) {
  const { content } = await loadContent[locale]()
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter basename={locales[locale].base} location={pathIn(locale, path)}>
        <App locale={locale} content={content} />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Infinity },
  )
  return prelude
}

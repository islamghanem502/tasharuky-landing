// Writes what search engines and share cards read, from the data:
//   - the HTML shell of every page but the home page, per language (own title, description, card, breadcrumb data)
//   - 404.html, which Vercel sends with a real 404 for any address that is not there (one file for both languages)
//   - public/og/: a share card per campaign, story and news post
//   - public/sitemap.xml, and the page rewrites in vercel.json
// Runs first in `npm run dev` and `npm run build`, so the files never drift from the data. The shells and the cards are not
// committed; vercel.json and the sitemap are, as Vercel reads the first before the build.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import * as arCampaigns from '../src/data/ar/campaigns.ts'
import { news as arNews } from '../src/data/ar/news.ts'
import { policies as arPolicies } from '../src/data/ar/policies.ts'
import * as arStories from '../src/data/ar/stories.ts'
import * as enCampaigns from '../src/data/en/campaigns.ts'
import { news as enNews } from '../src/data/en/news.ts'
import { policies as enPolicies } from '../src/data/en/policies.ts'
import * as enStories from '../src/data/en/stories.ts'
import { pageMeta } from '../src/data/meta.ts'
import { strings } from '../src/i18n/strings.ts'
import { makeCards } from './og-cards.mjs'

// Preview address: set the final domain at launch, and drop `noindex` in the shell below
const ORIGIN = 'https://tasharuky-landing.vercel.app'

const lang = {
  ar: { html: 'lang="ar" dir="rtl"', base: '/', locale: 'ar_AR', alt: 'en_US', name: 'منظمة أثر الإنسانية', home: 'الصفحة الرئيسية' },
  en: { html: 'lang="en" dir="ltr"', base: '/en/', locale: 'en_US', alt: 'ar_AR', name: 'Humanitarian Impact Organization', home: 'Home' },
}
const data = {
  ar: { ...arCampaigns, ...arStories, news: arNews, policies: arPolicies },
  en: { ...enCampaigns, ...enStories, news: enNews, policies: enPolicies },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const url = (l, path) => `${ORIGIN}${lang[l].base}${path}`

// Every page with its own HTML, in one language: { path, title, description, crumbs, card, published }
const pagesOf = (l) => {
  const { campaigns, campaignDetails, stories, storyDetails, news, policies } = data[l]
  const label = (key) => pageMeta[key][l].title.split(' | ')[0] // "News" from "News | the organization"
  const item = (kind, id, title, description, extra) => ({
    path: `${kind}/${id}`,
    title: `${title} | ${lang[l].name}`, // the same title the page sets on screen
    description,
    crumbs: [...(kind in pageMeta ? [{ name: label(kind), path: kind }] : []), { name: title }],
    ...extra,
  })

  return [
    ...Object.keys(pageMeta)
      .filter((key) => key !== 'home')
      .map((path) => ({ path, ...pageMeta[path][l], crumbs: [{ name: label(path) }] })),
    ...campaigns.map((c) => item('campaigns', c.id, c.title, campaignDetails[c.id].summary, { card: c.photo })),
    ...stories.map((c) => item('stories', c.id, c.title, storyDetails[c.id].summary, { card: c.photo })),
    ...news.map((n) => item('news', n.id, n.title, n.excerpt, { card: n.image, published: n.date })),
    ...policies.map((p) => item('policies', p.slug, p.title, p.summary)),
  ]
}
const cardOf = (path) => `/og/${path.replace('/', '-')}.jpg`

// schema.org data of a page: the trail to it, and the article itself for a news post
const jsonLd = (page, l) => {
  const { name, home } = lang[l]
  const trail = [{ name: home, path: '' }, ...page.crumbs]
  const list = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: url(l, c.path ?? page.path) })),
    },
  ]
  if (page.published)
    list.push({
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: page.crumbs.at(-1).name,
      description: page.description,
      datePublished: page.published,
      inLanguage: l,
      image: `${ORIGIN}${cardOf(page.path)}`,
      mainEntityOfPage: url(l, page.path),
      author: { '@type': 'Organization', name },
      publisher: { '@type': 'Organization', name },
    })
  return list.map((d) => `    <script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n')
}

// One page's HTML: head only, the app fills the body
const shell = (page, l) => {
  const { title, description, path, card } = page
  const { html, locale, alt, name } = lang[l]
  return `<!doctype html>
<html ${html}>
  <head>
    <!-- written by scripts/pages.mjs: edit the data or that script, not this file -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#ac1f47" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${url(l, path)}" />
    <link rel="alternate" hreflang="ar" href="${url('ar', path)}" />
    <link rel="alternate" hreflang="en" href="${url('en', path)}" />
    <link rel="alternate" hreflang="x-default" href="${url('ar', path)}" />
    <meta property="og:type" content="${page.published ? 'article' : 'website'}" />
    <meta property="og:site_name" content="${name}" />
    <meta property="og:locale" content="${locale}" />
    <meta property="og:locale:alternate" content="${alt}" />
    <meta property="og:url" content="${url(l, path)}" />
    <meta property="og:title" content="${esc(page.crumbs.at(-1).name)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${ORIGIN}${card ? cardOf(path) : '/images/brand/og.jpg'}" />${card ? `\n    <meta property="og:image:alt" content="${esc(card.alt)}" />` : ''}
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" sizes="48x48" href="/favicon.ico" />
    <link rel="icon" type="image/svg+xml" href="/images/brand/favicon.svg" />
    <link rel="apple-touch-icon" href="/images/brand/apple-touch-icon.png" />
${jsonLd(page, l)}
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`
}

const file = (path) => new URL(`../${path}`, import.meta.url)
const write = async (path, text) => {
  await mkdir(dirname(file(path).pathname), { recursive: true })
  await writeFile(file(path), text)
}

const pages = pagesOf('ar') // the same addresses in both languages

// 1. share cards
await makeCards(pages.filter((p) => p.card).map((p) => ({ src: p.card.src, out: cardOf(p.path) })))

// 2. page shells
for (const l of ['ar', 'en']) for (const page of pagesOf(l)) await write(`${lang[l].base.slice(1)}${page.path}/index.html`, shell(page, l))
const { notFoundTitle, notFoundText } = strings.ar
await write('404.html', shell({ path: '', title: `${notFoundTitle} | ${lang.ar.name}`, description: notFoundText, crumbs: [{ name: notFoundTitle }] }, 'ar'))

// 3. sitemap: every address in both languages, each with its twin
const entries = ['', ...pages.map((p) => p.path)].flatMap((path) =>
  ['ar', 'en'].map(
    (l) => `  <url>
    <loc>${url(l, path)}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${url('ar', path)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${url('en', path)}" />
  </url>`,
  ),
)
await write(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
)

// 4. vercel.json: each address to its HTML, the checkout to its campaign's, and a campaign that became a story to the story's.
// No address for "the rest": that is what makes Vercel answer with 404.html.
const vercel = JSON.parse(await readFile(file('vercel.json'), 'utf8'))
const to = (source, dir) => ['/en', ''].map((base) => ({ source: `${base}/${source}`, destination: `${base}/${dir}/index.html` }))
vercel.rewrites = [
  ...pages.flatMap((p) => to(p.path, p.path)),
  ...arCampaigns.campaigns.flatMap((c) => to(`campaigns/${c.id}/contribute`, `campaigns/${c.id}`)),
  ...arStories.stories.flatMap((c) => ['', '/contribute'].flatMap((end) => to(`campaigns/${c.id}${end}`, `stories/${c.id}`))),
  { source: '/en', destination: '/en/index.html' },
]
await write('vercel.json', `${JSON.stringify(vercel, null, 2)}\n`)

console.log(`${pages.length * 2} page shells, ${entries.length} sitemap addresses`)

import { readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { content } from '@/data'
import { pageMeta, type PageKey } from '@/data/meta'

// The title and description in each page's HTML (what search engines and share cards read) match src/data/meta.ts
const file = (key: PageKey, locale: 'ar' | 'en') => `${locale === 'en' ? 'en/' : ''}${key === 'home' ? '' : `${key}/`}index.html`
const read = (html: string, re: RegExp) =>
  re
    .exec(html)?.[1]
    ?.replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')

describe.each(Object.keys(pageMeta) as PageKey[])('meta of %s', (key) => {
  it.each(['ar', 'en'] as const)('matches its HTML (%s)', (locale) => {
    const html = readFileSync(file(key, locale), 'utf8')
    expect(read(html, /<title>(.*?)<\/title>/s)).toBe(pageMeta[key][locale].title)
    expect(read(html, /name="description"\s+content="(.*?)"/s)).toBe(pageMeta[key][locale].description)
  })
})

// Each campaign, story, news post and policy has its own HTML too (scripts/pages.mjs): the title is the one the page sets
// on screen, and the share card exists and is small enough for WhatsApp (300 KB)
describe.each(['ar', 'en'] as const)('page HTML of every item (%s)', (locale) => {
  const c = content[locale]
  const prefix = locale === 'en' ? 'en/' : ''
  const items = [
    ...c.campaigns.map((x) => ({ dir: `campaigns/${x.id}`, title: x.title, card: `campaigns-${x.id}` })),
    ...c.stories.map((x) => ({ dir: `stories/${x.id}`, title: x.title, card: `stories-${x.id}` })),
    ...c.news.map((x) => ({ dir: `news/${x.id}`, title: x.title, card: `news-${x.id}` })),
    ...c.policies.map((x) => ({ dir: `policies/${x.slug}`, title: x.title, card: undefined })),
  ]

  it.each(items)('$dir', ({ dir, title, card }) => {
    const html = readFileSync(`${prefix}${dir}/index.html`, 'utf8')
    expect(read(html, /<title>(.*?)<\/title>/s)).toBe(`${title} — ${c.site.name}`)
    expect(read(html, /rel="canonical" href="(.*?)"/)).toMatch(new RegExp(`/${prefix}${dir}$`))
    if (card) {
      expect(read(html, /property="og:image" content="(.*?)"/)).toMatch(new RegExp(`/og/${card}\\.jpg$`))
      expect(statSync(`public/og/${card}.jpg`).size).toBeLessThan(300_000)
    }
  })
})

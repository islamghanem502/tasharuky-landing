import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { fingerprint } from '@/components/brand/paths'
import { content } from '@/data'
import { pageMeta } from '@/data/meta'
import { strings, type Locale } from '@/i18n/strings'

const locales: Locale[] = ['ar', 'en']

// the shape of a value: its keys, list lengths, ids and links, without the text
const shape = (value: unknown, key = ''): unknown =>
  Array.isArray(value)
    ? value.map((v) => shape(v))
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v, k)]))
      : ['id', 'href', 'tone', 'src', 'raised', 'target', 'donors'].includes(key)
        ? value
        : typeof value

const texts = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(texts) : []

it('has the same structure in both languages', () => {
  expect(shape(content.en)).toEqual(shape(content.ar))
})

describe.each(locales)('content (%s)', (locale) => {
  const { site, home } = content[locale]

  it('has no empty text', () => {
    expect(texts(content[locale]).filter((s) => !s.trim())).toEqual([])
  })

  it('has one value per ridge of the fingerprint', () => {
    expect(home.values.list).toHaveLength(fingerprint.length)
  })

  it('has every photo on disk', () => {
    expect([...home.hero.photos, ...home.campaigns.list.map((c) => c.photo), home.about.photo].filter((p) => !existsSync(`public${p.src}`))).toEqual([])
  })

  it('links only to sections that exist', () => {
    const sections = ['#campaigns', '#about', '#fields', '#values', '#journey', '#contact']
    const { whatsapp, phone, email } = site.contact
    const footer = [...site.policies, ...site.socials, whatsapp, phone, email].filter((l) => l.href.startsWith('#'))
    const links = [...site.nav, site.give, home.hero.primary, home.hero.secondary, home.about.cta, home.fields.cta, home.call.cta, ...footer].map((l) => l.href)
    expect(links.filter((href) => !sections.includes(href))).toEqual([])
  })

  it('asks for an impact, never for a donation', () => {
    const labels = Object.values(strings[locale]).map((s) => (typeof s === 'function' ? String(s(3 as never)) : s))
    expect([...texts(content[locale]), ...labels].filter((s) => /تبر\u0651?ع|donat|donor/i.test(s))).toEqual([])
  })

  it('has the page title and description in its HTML', () => {
    const html = readFileSync(locale === 'en' ? 'en/index.html' : 'index.html', 'utf8')
    expect(html).toContain(`<title>${pageMeta.home[locale].title}</title>`)
    expect(html).toContain(`content="${pageMeta.home[locale].description}"`)
  })
})

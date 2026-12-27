import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { content } from '@/data'
import { pageMeta } from '@/data/meta'
import { strings, type Locale } from '@/i18n/strings'

const locales: Locale[] = ['ar', 'en']

// what must be the same in both languages: everything but the text
const fixed = ['id', 'slug', 'href', 'src', 'poster', 'video', 'category', 'status', 'topic', 'date', 'updated', 'ends', 'amount', 'raised', 'target', 'donors']

const shape = (value: unknown, key = ''): unknown =>
  Array.isArray(value)
    ? value.map((v) => shape(v))
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v, k)]))
      : fixed.includes(key)
        ? value
        : typeof value

// every value under one of these keys, at any depth
const pick = (value: unknown, keys: string[]): string[] =>
  value && typeof value === 'object' ? Object.entries(value).flatMap(([k, v]) => (keys.includes(k) && typeof v === 'string' ? [v] : pick(v, keys))) : []

const texts = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(texts) : []

it('has the same structure in both languages', () => {
  expect(shape(content.en)).toEqual(shape(content.ar))
})

it('has an address in vercel.json for every page', () => {
  const { rewrites } = JSON.parse(readFileSync('vercel.json', 'utf8')) as { rewrites: { source: string }[] }
  const sources = rewrites.map((r) => r.source)
  const c = content.ar
  const paths = [
    ...Object.keys(pageMeta).filter((k) => k !== 'home'),
    ...c.campaigns.flatMap((x) => [`campaigns/${x.id}`, `campaigns/${x.id}/contribute`]),
    ...c.stories.flatMap((x) => [`stories/${x.id}`, `campaigns/${x.id}`]), // the address it had while it was open
    ...c.news.map((x) => `news/${x.id}`),
    ...c.policies.map((x) => `policies/${x.slug}`),
  ]
  expect(paths.flatMap((p) => [`/${p}`, `/en/${p}`]).filter((p) => !sources.includes(p))).toEqual([])
  expect(sources.filter((s) => s.includes('(.*)'))).toEqual([]) // one for all the rest would hide the 404 page
})

it('never gives a campaign and a story the same id', () => {
  const ids = [...content.ar.campaigns, ...content.ar.stories].map((c) => c.id)
  expect(new Set(ids).size).toBe(ids.length)
})

describe.each(locales)('content (%s)', (locale) => {
  const c = content[locale]

  it('has no empty text', () => {
    expect(texts(c).filter((s) => !s.trim())).toEqual([])
  })

  it('has every photo on disk', () => {
    expect(pick(c, ['src', 'poster']).filter((src) => !existsSync(`public${src}`))).toEqual([])
  })

  it('links only to sections and pages that exist', () => {
    const known = [
      ...['#campaigns', '#about', '#fields', '#promise', '#contact'],
      ...Object.keys(pageMeta).map((k) => `/${k}`),
      ...c.policies.map((p) => `/policies/${p.slug}`),
    ]
    const own = pick(c, ['href']).filter((href) => /^[#/]/.test(href))
    expect(own.filter((href) => !known.includes(href))).toEqual([])
  })

  it('has the details of every campaign and story', () => {
    expect(c.campaigns.filter((x) => !c.campaignDetails[x.id])).toEqual([])
    expect(c.stories.filter((x) => !c.storyDetails[x.id])).toEqual([])
  })

  it('asks for an impact, never for a donation', () => {
    const labels = Object.values(strings[locale]).flatMap((s) => (typeof s === 'function' ? String(s(3 as never)) : texts(s)))
    const meta = texts(Object.values(pageMeta).map((m) => m[locale]))
    expect([...texts(c), ...labels, ...meta].filter((s) => /تبر\u0651?ع|donat|donor/i.test(s))).toEqual([])
  })

  it('has the page title and description in the home HTML', () => {
    const html = readFileSync(locale === 'en' ? 'en/index.html' : 'index.html', 'utf8')
    expect(html).toContain(`<title>${pageMeta.home[locale].title}</title>`)
    expect(html).toContain(`content="${pageMeta.home[locale].description}"`)
  })
})

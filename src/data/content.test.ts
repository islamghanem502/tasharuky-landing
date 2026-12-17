import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { content } from '@/data'
import { strings, type Locale } from '@/i18n/strings'

const locales: Locale[] = ['ar', 'en']

// every string in a value, with where it is
const texts = (value: unknown, at = ''): [string, string][] =>
  typeof value === 'string'
    ? [[at, value]]
    : Array.isArray(value)
      ? value.flatMap((v, i) => texts(v, `${at}[${i}]`))
      : value && typeof value === 'object'
        ? Object.entries(value).flatMap(([k, v]) => texts(v, `${at}.${k}`))
        : []

const ids = (list: { id: number | string }[]) => list.map((x) => x.id)

describe.each(locales)('content (%s)', (locale) => {
  const c = content[locale]

  it('has no empty text', () => {
    expect(texts(c).filter(([, s]) => !s.trim())).toEqual([])
  })

  it('has unique ids', () => {
    for (const list of [c.campaigns, c.stories, c.news]) expect(new Set(ids(list)).size).toBe(list.length)
  })

  it('has every photo on disk', () => {
    const photos = texts(c)
      .map(([, s]) => s)
      .filter((s) => /^\/images\/.+\.(webp|jpg|png)$/.test(s))
    expect(photos.length).toBeGreaterThan(20)
    expect(photos.filter((p) => !existsSync(`public${p}`))).toEqual([])
  })

  it('has details for every campaign and story', () => {
    for (const x of [...c.campaigns, ...c.stories]) expect(c.campaignDetails[x.id], `details of ${x.id}`).toBeDefined()
  })

  it('keeps stories completed and campaigns not', () => {
    expect(c.stories.every((s) => s.status === 'completed' && s.raised >= s.target)).toBe(true)
    expect(c.campaigns.every((s) => s.status !== 'completed')).toBe(true)
  })

  it('keeps news newest first', () => {
    const dates = c.news.map((n) => n.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  it('links every nav item to a page that exists', () => {
    const pages = ['/campaigns', '/stories', '/sectors', '/how-it-works', '/news', '/videos', '/join', '/contact']
    const policies = c.policies.map((p) => `/policies/${p.slug}`)
    const links = c.site.nav.flatMap((n) => [n, ...(n.children ?? [])]).flatMap((n) => (n.href ? [n.href] : []))
    expect(links.filter((h) => !h.startsWith('#') && ![...pages, ...policies].includes(h))).toEqual([])
  })

  it('opens the contact form with a known topic from the join page', () => {
    for (const way of c.join.ways) if (way.topic) expect(c.contact.topics?.[way.topic]).toBeTruthy()
  })
})

describe('the two languages', () => {
  const [ar, en] = [content.ar, content.en]

  it('list the same campaigns, stories, news, videos and policies', () => {
    expect(ids(en.campaigns)).toEqual(ids(ar.campaigns))
    expect(ids(en.stories)).toEqual(ids(ar.stories))
    expect(ids(en.news)).toEqual(ids(ar.news))
    expect(en.videos.videos.map((v) => v.id)).toEqual(ar.videos.videos.map((v) => v.id))
    expect(en.policies.map((p) => p.slug)).toEqual(ar.policies.map((p) => p.slug))
  })

  it('carry the same figures', () => {
    for (const [a, e] of [...ar.campaigns, ...ar.stories].map((x, i) => [x, [...en.campaigns, ...en.stories][i]] as const)) {
      expect([e.raised, e.target, e.donors, e.status]).toEqual([a.raised, a.target, a.donors, a.status])
    }
  })

  it('have the same UI labels', () => {
    expect(Object.keys(strings.en).sort()).toEqual(Object.keys(strings.ar).sort())
  })
})

// Wording rule: the Arabic site never says "تبرع" (donate); it says "ادعم" or "ساهم"
describe('Arabic wording', () => {
  it('never uses "تبرع"', () => {
    const found = [...texts(content.ar), ...texts(strings.ar)].filter(([, s]) => s.replace(/[\u064B-\u0652\u0640]/g, '').includes('تبرع'))
    expect(found).toEqual([])
  })
})

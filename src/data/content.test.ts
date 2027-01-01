import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { content as ar } from '@/data/ar'
import { content as en } from '@/data/en'
import { strings } from '@/i18n/strings'

const content = { ar, en }

// every string in a value, with where it is
const texts = (value: unknown, at = ''): [string, string][] =>
  typeof value === 'string' ? [[at, value]] : value && typeof value === 'object' ? Object.entries(value).flatMap(([k, v]) => texts(v, `${at}.${k}`)) : []

const choices = ({ home }: typeof ar) => [...home.gifts.list, ...home.gifts.extras.list]

describe.each(['ar', 'en'] as const)('content (%s)', (locale) => {
  const c = content[locale]

  it('has no empty text', () => {
    expect(texts(c).filter(([, s]) => !s.trim())).toEqual([])
  })

  it('has unique ids', () => {
    const ids = choices(c).map((x) => x.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has every picture on disk, with its small copy', () => {
    const { hero, gifts, about, lastCall } = c.home
    const photos = [hero.photo, about.photo, lastCall.photo, ...gifts.list.map((g) => g.photo)]
    const files = photos.flatMap(({ src, small }) => (small ? [src, src.replace('.webp', '-800.webp')] : [src]))
    expect(files.filter((f) => !existsSync(`public${f}`))).toEqual([])
  })

  it('links only to pages and sections that exist', () => {
    const known = ['/', '/#gifts', '/#about', '/#how', '/#questions', '/about', '/contact', ...c.policies.map((p) => `/${p.slug}`)]
    const links = texts(c).filter(([at, s]) => at.endsWith('.href') && s.startsWith('/'))
    expect(links.length).toBeGreaterThan(10)
    expect(links.filter(([, s]) => !known.includes(s))).toEqual([])
  })
})

describe('the two languages', () => {
  it('have the same gifts, prices and sums', () => {
    const figures = (c: typeof ar) => [
      ...c.home.gifts.list.map(({ id, icon, price, raised, target }) => [id, icon, price, raised, target]),
      ...c.home.gifts.extras.list.map(({ id, icon, price }) => [id, icon, price]),
    ]
    expect(figures(en)).toEqual(figures(ar))
  })

  it('have the same policies and links', () => {
    const links = (c: typeof ar) => texts(c).filter(([at]) => at.endsWith('.href'))
    expect(en.policies.map((p) => p.slug)).toEqual(ar.policies.map((p) => p.slug))
    expect(links(en)).toEqual(links(ar))
  })

  it('have the same UI labels', () => {
    expect(Object.keys(strings.en).sort()).toEqual(Object.keys(strings.ar).sort())
  })
})

// Wording rule: the Arabic site never says "تبرع" (donate), policies apart; it says "ساهم" or "قدّم عيديتك"
describe('Arabic wording', () => {
  it('never uses "تبرع"', () => {
    const found = texts([ar.site, ar.home, ar.pages, strings.ar]).filter(([, s]) => s.replace(/[\u064B-\u0652\u0640]/g, '').includes('تبرع'))
    expect(found).toEqual([])
  })
})

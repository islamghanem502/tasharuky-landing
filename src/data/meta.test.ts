import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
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

// $1,250 in whole dollars, kept left to right inside Arabic text
export const money = (n: number) => `\u2066$${Math.round(n).toLocaleString('en-US')}\u2069`

// 1,250
export const number = (n: number) => n.toLocaleString('en-US')

// 18 December 2026 / 18 ديسمبر 2026 (Latin digits, as the rest of the site)
export const longDate = (iso: string, locale: 'ar' | 'en') =>
  new Date(iso).toLocaleDateString(locale === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

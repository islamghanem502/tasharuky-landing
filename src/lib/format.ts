// Keep numbers LTR inside Arabic text
const ltr = (text: string) => `⁦${text}⁩`

// $1,250
export const money = (n: number) => ltr(`$${n.toLocaleString('en-US')}`)

// 1,250
export const number = (n: number) => n.toLocaleString('en-US')

// Plus at the end side: 1,250+ (en), +1,250 (ar)
export const plus = (n: number, dir: 'rtl' | 'ltr') => (dir === 'ltr' ? `${number(n)}+` : ltr(`+${number(n)}`))

// 18 December 2026 / ١٨ ديسمبر ٢٠٢٦ (Latin digits, as the rest of the site)
export const longDate = (iso: string, locale: 'ar' | 'en') =>
  new Date(iso).toLocaleDateString(locale === 'ar' ? 'ar-u-nu-latn' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

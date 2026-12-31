// UI labels per language. Page content is in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى',
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  previous: 'السابق',
  next: 'التالي',
  raised: 'جُمع',
  of: 'من',
  daysToEid: (n: number) => {
    if (n === 1) return 'باقي يوم واحد على العيد'
    if (n === 2) return 'باقي يومان على العيد'
    const rest = n % 100
    return `باقي ${n} ${rest < 3 ? 'يوم' : rest < 11 ? 'أيام' : 'يومًا'} على العيد`
  },
}

export type Strings = typeof ar

const en: Strings = {
  skipToContent: 'Skip to content',
  menu: 'Menu',
  closeMenu: 'Close menu',
  previous: 'Previous',
  next: 'Next',
  raised: 'Raised',
  of: 'of',
  daysToEid: (n) => `${n} ${n === 1 ? 'day' : 'days'} until Eid`,
}

export const strings = { ar, en }

// name, short: labels of the language link
export const locales = {
  ar: { base: '/', name: 'العربية', short: 'ع' },
  en: { base: '/en/', name: 'English', short: 'EN' },
} as const

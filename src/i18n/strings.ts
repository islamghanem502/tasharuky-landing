// UI labels per language. Page content lives in src/data.

export type Locale = 'ar' | 'en'

const arPlural = new Intl.PluralRules('ar')

// How many people have given; nobody yet is an invitation
const donorsAr = (n: number) =>
  ({
    zero: 'كن أول بصمة',
    one: 'مساهم واحد',
    two: 'مساهمان',
    few: `${n} مساهمين`,
    many: `${n} مساهمًا`,
    other: `${n} مساهم`,
  })[arPlural.select(n)]

const donorsEn = (n: number) => (n === 0 ? 'Be the first' : `${n} ${n === 1 ? 'donor' : 'donors'}`)

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى',
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  promise: 'وعدنا',
  leaveImpact: 'اترك أثرك',
  raised: 'جُمع',
  of: 'من',
  left: (sum: string) => `باقي ${sum}`,
  donors: donorsAr,
  previous: 'السابق',
  next: 'التالي',
  siteLinks: 'روابط الموقع',
  backToTop: 'العودة للأعلى',
  rights: (name: string) => `${name}. جميع الحقوق محفوظة.`,
}

const en: typeof ar = {
  skipToContent: 'Skip to content',
  menu: 'Menu',
  closeMenu: 'Close menu',
  promise: 'Our promise',
  leaveImpact: 'Leave your mark',
  raised: 'Raised',
  of: 'of',
  left: (sum) => `${sum} to go`,
  donors: donorsEn,
  previous: 'Previous',
  next: 'Next',
  siteLinks: 'Site links',
  backToTop: 'Back to top',
  rights: (name) => `${name}. All rights reserved.`,
}

export const strings = { ar, en }

// name, short: how the language is named on the link that switches to it
export const locales = {
  ar: { dir: 'rtl', base: '/', name: 'العربية', short: 'ع' },
  en: { dir: 'ltr', base: '/en/', name: 'English', short: 'EN' },
} as const

// UI labels per language. Page content lives in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى',
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  showPhoto: (n: number) => `اعرض الصورة ${n}`,
  promise: 'وعدنا',
  siteLinks: 'روابط الموقع',
  backToTop: 'العودة للأعلى',
  rights: (name: string) => `${name}. جميع الحقوق محفوظة.`,
}

const en: typeof ar = {
  skipToContent: 'Skip to content',
  menu: 'Menu',
  closeMenu: 'Close menu',
  showPhoto: (n) => `Show photo ${n}`,
  promise: 'Our promise',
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

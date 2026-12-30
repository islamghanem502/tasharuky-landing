// UI labels per language. Page content is in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى',
}

export type Strings = typeof ar

const en: Strings = {
  skipToContent: 'Skip to content',
}

export const strings = { ar, en }

export const locales = {
  ar: { base: '/', name: 'العربية' },
  en: { base: '/en/', name: 'English' },
} as const

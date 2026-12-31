import { locales, type Locale } from '@/i18n/strings'

// TODO: set the final domain at launch
export const origin = 'https://tasharuky-landing.vercel.app'

// Path of a page in a language, as in the address bar: ('en', '/about') -> '/en/about', ('en', '/') -> '/en'
export const pathIn = (locale: Locale, pathname: string) => (locales[locale].base + pathname).replace(/^\/\//, '/').replace(/(.)\/$/, '$1')

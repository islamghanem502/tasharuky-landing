import { createContext, useContext } from 'react'
import { locales, strings, type Locale } from './strings'

export const LocaleContext = createContext<Locale>('ar')

// Current language, its direction and UI labels
export function useLocale() {
  const locale = useContext(LocaleContext)
  return { locale, dir: locales[locale].dir, t: strings[locale] }
}

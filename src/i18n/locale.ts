import { createContext, useContext } from 'react'
import { strings, type Locale } from './strings'

export const LocaleContext = createContext<Locale>('ar')

// Current language and its UI labels
export function useLocale() {
  const locale = useContext(LocaleContext)
  return { locale, t: strings[locale] }
}

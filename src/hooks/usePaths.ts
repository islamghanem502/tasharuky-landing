import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

// Our own campaign pages, in the page's language. Not built yet: until then they lead home.
export function usePaths() {
  const { locale } = useLocale()
  const base = locales[locale].base
  return {
    campaigns: `${base}campaigns`,
    campaign: (id: number) => `${base}campaigns/${id}`,
    contribute: (id: number) => `${base}campaigns/${id}/contribute`,
  }
}

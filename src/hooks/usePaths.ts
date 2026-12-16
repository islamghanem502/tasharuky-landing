import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

// Our own pages, in the page's language. A campaign's page and payment are not built yet: until then they lead home.
export function usePaths() {
  const { locale } = useLocale()
  const base = locales[locale].base
  return {
    home: base,
    campaigns: `${base}campaigns`,
    campaign: (id: number) => `${base}campaigns/${id}`,
    contribute: (id: number) => `${base}campaigns/${id}/contribute`,
    // Home section link. Off the home page it leads home, except the page's own link
    // and #contact (the footer, on every page).
    section: (hash: string, current?: string) => (!current || hash === current || hash === '#contact' ? hash : base + hash),
  }
}

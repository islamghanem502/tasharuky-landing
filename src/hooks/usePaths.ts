import type { FieldId } from '@/types/content'
import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

// URLs of the site's pages, in the current language
export function usePaths() {
  const { locale } = useLocale()
  const base = locales[locale].base
  return {
    home: base,
    campaigns: `${base}campaigns`,
    campaignsIn: (field: FieldId) => `${base}campaigns?field=${field}`,
    campaign: (id: number) => `${base}campaigns/${id}`,
    // query: amount and frequency
    contribute: (id: number, query?: Record<string, string | number>) => {
      const qs = query ? `?${new URLSearchParams(Object.entries(query).map(([k, v]) => [k, String(v)]))}` : ''
      return `${base}campaigns/${id}/contribute${qs}`
    },
    stories: `${base}stories`,
    story: (id: number) => `${base}stories/${id}`,
    news: `${base}news`,
    post: (id: number) => `${base}news/${id}`,
    contact: `${base}contact`,
    policy: (slug: string) => `${base}policies/${slug}`,
    // nav links: a page ('/sectors') or a home section ('#about'). `current` is empty on the home page.
    // #contact is the footer, which every page has
    link: (href: string, current?: string) => {
      if (!href.startsWith('#')) return base + href.slice(1)
      return current && href !== '#contact' ? base + href : href
    },
  }
}

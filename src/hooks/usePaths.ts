import type { FieldId } from '@/types/content'
import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

// Our own pages, in the page's language
export function usePaths() {
  const { locale } = useLocale()
  const base = locales[locale].base
  return {
    home: base,
    campaigns: `${base}campaigns`,
    campaignsIn: (field: FieldId) => `${base}campaigns?field=${field}`,
    campaign: (id: number) => `${base}campaigns/${id}`,
    // amount and frequency carry over from the campaign page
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
    // A nav or footer link: a page path ('/sectors'), or a home section ('#about'), which leads home from the other pages.
    // `current` is the page on screen, none on the home page. #contact is the footer, on every page.
    link: (href: string, current?: string) => {
      if (!href.startsWith('#')) return base + href.slice(1)
      return current && href !== '#contact' ? base + href : href
    },
  }
}

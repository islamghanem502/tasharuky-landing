import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

// Our own pages, in the page's language
export function usePaths() {
  const { locale } = useLocale()
  const base = locales[locale].base
  return {
    home: base,
    campaigns: `${base}campaigns`,
    campaign: (id: number) => `${base}campaigns/${id}`,
    stories: `${base}stories`,
    story: (id: number) => `${base}stories/${id}`,
    // amount and frequency carry over from the campaign page
    contribute: (id: number, query?: Record<string, string | number>) => {
      const qs = query ? `?${new URLSearchParams(Object.entries(query).map(([k, v]) => [k, String(v)]))}` : ''
      return `${base}campaigns/${id}/contribute${qs}`
    },
    // campaigns of one field
    campaignsIn: (field: string) => `${base}campaigns?field=${field}`,
    news: `${base}news`,
    post: (id: number) => `${base}news/${id}`,
    videos: `${base}videos`,
    join: `${base}join`,
    contact: `${base}contact`,
    policy: (slug: string) => `${base}policies/${slug}`,
    // Home section link. Off the home page it leads home, except the page's own link
    // and #contact (the footer, on every page).
    section: (hash: string, current?: string) => (!current || hash === current || hash === '#contact' ? hash : base + hash),
    // A nav or footer link: a home section ('#about') or a page path ('/sectors')
    link: (href: string, current?: string) =>
      href.startsWith('#') ? (!current || href === current || href === '#contact' ? href : base + href) : base + href.slice(1),
  }
}

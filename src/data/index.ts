import type { Locale } from '@/i18n/strings'
import type { HomeContent, PagesContent, Policy, SiteContent } from '@/types/content'

export type Content = { site: SiteContent; home: HomeContent; pages: PagesContent; policies: Policy[] }

// Page content per language. A visitor loads one language only.
export const loadContent: Record<Locale, () => Promise<{ content: Content }>> = {
  ar: () => import('./ar'),
  en: () => import('./en'),
}

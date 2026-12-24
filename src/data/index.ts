import type { HomeContent, SiteContent } from '@/types/content'
import type { Locale } from '@/i18n/strings'
import { home as arHome } from './ar/home'
import { site as arSite } from './ar/site'
import { home as enHome } from './en/home'
import { site as enSite } from './en/site'

type Content = { site: SiteContent; home: HomeContent }

// Content per language
export const content: Record<Locale, Content> = {
  ar: { site: arSite, home: arHome },
  en: { site: enSite, home: enHome },
}

import type { Campaign, CampaignsPage, HomeContent, SiteContent } from '@/types/content'
import type { Locale } from '@/i18n/strings'
import { campaigns as arCampaigns, campaignsPage as arCampaignsPage } from './ar/campaigns'
import { home as arHome } from './ar/home'
import { site as arSite } from './ar/site'
import { campaigns as enCampaigns, campaignsPage as enCampaignsPage } from './en/campaigns'
import { home as enHome } from './en/home'
import { site as enSite } from './en/site'

type Content = { site: SiteContent; home: HomeContent; campaigns: Campaign[]; campaignsPage: CampaignsPage }

// Content per language
export const content: Record<Locale, Content> = {
  ar: { site: arSite, home: arHome, campaigns: arCampaigns, campaignsPage: arCampaignsPage },
  en: { site: enSite, home: enHome, campaigns: enCampaigns, campaignsPage: enCampaignsPage },
}

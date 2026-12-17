import type { Campaign, CampaignDetails, CampaignsPage, ContactPage, HomeContent, HowItWorksPage, Policy, SectorsPage, SiteContent } from '@/types/content'
import type { Locale } from '@/i18n/strings'
import { campaignDetails as arDetails, campaigns as arCampaigns, campaignsPage as arCampaignsPage } from './ar/campaigns'
import { contactPage as arContact } from './ar/contact'
import { home as arHome } from './ar/home'
import { howItWorks as arHowItWorks } from './ar/how-it-works'
import { policies as arPolicies } from './ar/policies'
import { sectorsPage as arSectors } from './ar/sectors'
import { site as arSite } from './ar/site'
import { campaignDetails as enDetails, campaigns as enCampaigns, campaignsPage as enCampaignsPage } from './en/campaigns'
import { contactPage as enContact } from './en/contact'
import { home as enHome } from './en/home'
import { howItWorks as enHowItWorks } from './en/how-it-works'
import { policies as enPolicies } from './en/policies'
import { sectorsPage as enSectors } from './en/sectors'
import { site as enSite } from './en/site'

type Content = {
  site: SiteContent
  home: HomeContent
  campaigns: Campaign[]
  campaignsPage: CampaignsPage
  campaignDetails: Record<number, CampaignDetails>
  sectors: SectorsPage
  howItWorks: HowItWorksPage
  policies: Policy[]
  contact: ContactPage
}

// Content per language
export const content: Record<Locale, Content> = {
  ar: {
    site: arSite,
    home: arHome,
    campaigns: arCampaigns,
    campaignsPage: arCampaignsPage,
    campaignDetails: arDetails,
    sectors: arSectors,
    howItWorks: arHowItWorks,
    policies: arPolicies,
    contact: arContact,
  },
  en: {
    site: enSite,
    home: enHome,
    campaigns: enCampaigns,
    campaignsPage: enCampaignsPage,
    campaignDetails: enDetails,
    sectors: enSectors,
    howItWorks: enHowItWorks,
    policies: enPolicies,
    contact: enContact,
  },
}

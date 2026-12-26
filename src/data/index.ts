import type { Locale } from '@/i18n/strings'
import * as arCampaigns from './ar/campaigns'
import * as arContact from './ar/contact'
import * as arHome from './ar/home'
import * as arHow from './ar/how-it-works'
import * as arJoin from './ar/join'
import * as arNews from './ar/news'
import * as arPolicies from './ar/policies'
import * as arSectors from './ar/sectors'
import * as arSite from './ar/site'
import * as arStories from './ar/stories'
import * as arVideos from './ar/videos'
import * as enCampaigns from './en/campaigns'
import * as enContact from './en/contact'
import * as enHome from './en/home'
import * as enHow from './en/how-it-works'
import * as enJoin from './en/join'
import * as enNews from './en/news'
import * as enPolicies from './en/policies'
import * as enSectors from './en/sectors'
import * as enSite from './en/site'
import * as enStories from './en/stories'
import * as enVideos from './en/videos'

const ar = {
  ...arSite,
  ...arHome,
  ...arCampaigns,
  ...arStories,
  ...arSectors,
  ...arHow,
  ...arNews,
  ...arVideos,
  ...arJoin,
  ...arContact,
  ...arPolicies,
}

const en: typeof ar = {
  ...enSite,
  ...enHome,
  ...enCampaigns,
  ...enStories,
  ...enSectors,
  ...enHow,
  ...enNews,
  ...enVideos,
  ...enJoin,
  ...enContact,
  ...enPolicies,
}

// Content per language, one file per page in data/ar and data/en
export const content: Record<Locale, typeof ar> = { ar, en }

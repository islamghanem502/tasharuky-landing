import type {
  Campaign,
  CampaignDetails,
  CampaignsPage,
  ContactPage,
  HomeContent,
  HowItWorksPage,
  JoinPage,
  NewsPage,
  NewsPost,
  Policy,
  SectorsPage,
  SiteContent,
  StoriesPage,
  VideosPage,
} from '@/types/content'
import type { Locale } from '@/i18n/strings'
import { campaignDetails as arDetails, campaigns as arCampaigns, campaignsPage as arCampaignsPage } from './ar/campaigns'
import { contactPage as arContact } from './ar/contact'
import { home as arHome } from './ar/home'
import { howItWorks as arHowItWorks } from './ar/how-it-works'
import { joinPage as arJoin } from './ar/join'
import { news as arNews, newsPage as arNewsPage } from './ar/news'
import { policies as arPolicies } from './ar/policies'
import { sectorsPage as arSectors } from './ar/sectors'
import { site as arSite } from './ar/site'
import { stories as arStories, storiesPage as arStoriesPage, storyDetails as arStoryDetails } from './ar/stories'
import { videosPage as arVideos } from './ar/videos'
import { campaignDetails as enDetails, campaigns as enCampaigns, campaignsPage as enCampaignsPage } from './en/campaigns'
import { contactPage as enContact } from './en/contact'
import { home as enHome } from './en/home'
import { howItWorks as enHowItWorks } from './en/how-it-works'
import { joinPage as enJoin } from './en/join'
import { news as enNews, newsPage as enNewsPage } from './en/news'
import { policies as enPolicies } from './en/policies'
import { sectorsPage as enSectors } from './en/sectors'
import { site as enSite } from './en/site'
import { stories as enStories, storiesPage as enStoriesPage, storyDetails as enStoryDetails } from './en/stories'
import { videosPage as enVideos } from './en/videos'

type Content = {
  site: SiteContent
  home: HomeContent
  campaigns: Campaign[]
  campaignsPage: CampaignsPage
  campaignDetails: Record<number, CampaignDetails> // campaigns and stories together, by id
  stories: Campaign[]
  storiesPage: StoriesPage
  sectors: SectorsPage
  howItWorks: HowItWorksPage
  policies: Policy[]
  contact: ContactPage
  news: NewsPost[]
  newsPage: NewsPage
  videos: VideosPage
  join: JoinPage
}

// Content per language
export const content: Record<Locale, Content> = {
  ar: {
    site: arSite,
    home: arHome,
    campaigns: arCampaigns,
    campaignsPage: arCampaignsPage,
    campaignDetails: { ...arDetails, ...arStoryDetails },
    stories: arStories,
    storiesPage: arStoriesPage,
    sectors: arSectors,
    howItWorks: arHowItWorks,
    policies: arPolicies,
    contact: arContact,
    news: arNews,
    newsPage: arNewsPage,
    videos: arVideos,
    join: arJoin,
  },
  en: {
    site: enSite,
    home: enHome,
    campaigns: enCampaigns,
    campaignsPage: enCampaignsPage,
    campaignDetails: { ...enDetails, ...enStoryDetails },
    stories: enStories,
    storiesPage: enStoriesPage,
    sectors: enSectors,
    howItWorks: enHowItWorks,
    policies: enPolicies,
    contact: enContact,
    news: enNews,
    newsPage: enNewsPage,
    videos: enVideos,
    join: enJoin,
  },
}

import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import { locales, type Locale } from '@/i18n/strings'
import ScrollManager from '@/components/layout/ScrollManager'
import HomePage from '@/pages/home/HomePage'
import { loaders, preloadPages } from '@/pages/loaders'
import { sendContact } from '@/services/contact'
import { createDonation } from '@/services/donations'

// Every page but the home page loads when it is opened (and is fetched in the background once the browser is idle)
const CampaignPage = lazy(loaders.campaign)
const CampaignsPage = lazy(loaders.campaigns)
const ContactPage = lazy(loaders.contact)
const ContributePage = lazy(loaders.contribute)
const HowItWorksPage = lazy(loaders.howItWorks)
const JoinPage = lazy(loaders.join)
const NewsPage = lazy(loaders.news)
const NewsPostPage = lazy(loaders.newsPost)
const PolicyPage = lazy(loaders.policy)
const SectorsPage = lazy(loaders.sectors)
const StoriesPage = lazy(loaders.stories)
const VideosPage = lazy(loaders.videos)

type Props = { locale: Locale }

// Routes. Pages get data as props; the checkout and contact pages also get the function that sends their data.
export default function App({ locale }: Props) {
  const { site, home, campaigns, campaignsPage, campaignDetails, stories, storiesPage, sectors, howItWorks, policies, contact, news, newsPage, videos, join } =
    content[locale]

  useEffect(preloadPages, [])

  return (
    <LocaleContext value={locale}>
      <BrowserRouter basename={locales[locale].base}>
        <ScrollManager />
        <Suspense>
          <Routes>
            <Route path="/" element={<HomePage site={site} content={home} campaigns={campaigns} />} />
            <Route path="/campaigns" element={<CampaignsPage site={site} page={campaignsPage} list={campaigns} />} />
            <Route path="/campaigns/:id" element={<CampaignPage site={site} list={campaigns} details={campaignDetails} />} />
            <Route
              path="/campaigns/:id/contribute"
              element={<ContributePage site={site} list={campaigns} details={campaignDetails} onDonate={createDonation} />}
            />
            <Route path="/stories" element={<StoriesPage site={site} page={storiesPage} list={stories} />} />
            <Route path="/stories/:id" element={<CampaignPage site={site} list={stories} details={campaignDetails} kind="story" />} />
            <Route path="/sectors" element={<SectorsPage site={site} page={sectors} />} />
            <Route path="/how-it-works" element={<HowItWorksPage site={site} page={howItWorks} />} />
            <Route path="/news" element={<NewsPage site={site} page={newsPage} list={news} />} />
            <Route path="/news/:id" element={<NewsPostPage site={site} list={news} />} />
            <Route path="/videos" element={<VideosPage site={site} page={videos} />} />
            <Route path="/join" element={<JoinPage site={site} page={join} />} />
            <Route path="/contact" element={<ContactPage site={site} page={contact} onSend={sendContact} />} />
            <Route path="/policies/:slug" element={<PolicyPage site={site} list={policies} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LocaleContext>
  )
}

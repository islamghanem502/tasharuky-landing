import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { content } from '@/data'
import ScrollManager from '@/components/layout/ScrollManager'
import { LocaleContext } from '@/i18n/locale'
import type { Locale } from '@/i18n/strings'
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
// The router around it comes from main.tsx in the browser, and prerender.tsx at build time.
export default function App({ locale }: Props) {
  const c = content[locale]
  const { site } = c

  useEffect(preloadPages, [])

  return (
    <LocaleContext value={locale}>
      <ScrollManager />
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage site={site} content={c.home} campaigns={c.campaigns} />} />
          <Route path="/campaigns" element={<CampaignsPage site={site} page={c.campaignsPage} list={c.campaigns} />} />
          <Route path="/campaigns/:id" element={<CampaignPage site={site} list={c.campaigns} details={c.campaignDetails} />} />
          <Route
            path="/campaigns/:id/contribute"
            element={<ContributePage site={site} list={c.campaigns} details={c.campaignDetails} onDonate={createDonation} />}
          />
          <Route path="/stories" element={<StoriesPage site={site} page={c.storiesPage} list={c.stories} />} />
          <Route path="/stories/:id" element={<CampaignPage site={site} list={c.stories} details={c.storyDetails} kind="story" />} />
          <Route path="/sectors" element={<SectorsPage site={site} page={c.sectorsPage} />} />
          <Route path="/how-it-works" element={<HowItWorksPage site={site} page={c.howItWorks} />} />
          <Route path="/news" element={<NewsPage site={site} page={c.newsPage} list={c.news} />} />
          <Route path="/news/:id" element={<NewsPostPage site={site} list={c.news} />} />
          <Route path="/videos" element={<VideosPage site={site} page={c.videosPage} />} />
          <Route path="/join" element={<JoinPage site={site} page={c.joinPage} />} />
          <Route path="/contact" element={<ContactPage site={site} page={c.contactPage} onSend={sendContact} />} />
          <Route path="/policies/:slug" element={<PolicyPage site={site} list={c.policies} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </LocaleContext>
  )
}

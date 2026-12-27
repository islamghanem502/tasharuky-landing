import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { content } from '@/data'
import BrokenPage from '@/components/layout/BrokenPage'
import ErrorBoundary from '@/components/layout/ErrorBoundary'
import ScrollManager from '@/components/layout/ScrollManager'
import { LocaleContext } from '@/i18n/locale'
import type { Locale } from '@/i18n/strings'
import { loadOrReload } from '@/lib/reload'
import HomePage from '@/pages/home/HomePage'
import { loaders, preloadPages } from '@/pages/loaders'
import { sendContact } from '@/services/contact'
import { createDonation } from '@/services/donations'

// Every page but the home page loads when it is opened (and is fetched in the background once the browser is idle)
const CampaignPage = lazy(() => loadOrReload(loaders.campaign))
const CampaignsPage = lazy(() => loadOrReload(loaders.campaigns))
const ContactPage = lazy(() => loadOrReload(loaders.contact))
const ContributePage = lazy(() => loadOrReload(loaders.contribute))
const HowItWorksPage = lazy(() => loadOrReload(loaders.howItWorks))
const JoinPage = lazy(() => loadOrReload(loaders.join))
const NewsPage = lazy(() => loadOrReload(loaders.news))
const NewsPostPage = lazy(() => loadOrReload(loaders.newsPost))
const NotFoundPage = lazy(() => loadOrReload(loaders.notFound))
const PolicyPage = lazy(() => loadOrReload(loaders.policy))
const SectorsPage = lazy(() => loadOrReload(loaders.sectors))
const StoriesPage = lazy(() => loadOrReload(loaders.stories))
const VideosPage = lazy(() => loadOrReload(loaders.videos))

type Props = { locale: Locale }

// Routes. Pages get data as props; the checkout and contact pages also get the function that sends their data.
// The router around it comes from main.tsx in the browser, and prerender.tsx at build time.
export default function App({ locale }: Props) {
  const c = content[locale]
  const { site } = c
  const { pathname } = useLocation()

  useEffect(preloadPages, [])

  return (
    <LocaleContext value={locale}>
      <ScrollManager />
      <ErrorBoundary path={pathname} fallback={<BrokenPage site={site} />}>
        <Suspense>
          <Routes>
            <Route path="/" element={<HomePage site={site} content={c.home} campaigns={c.campaigns} />} />
            <Route path="/campaigns" element={<CampaignsPage site={site} page={c.campaignsPage} list={c.campaigns} />} />
            <Route path="/campaigns/:id" element={<CampaignPage site={site} list={c.campaigns} details={c.campaignDetails} completed={c.stories} />} />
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
            <Route path="*" element={<NotFoundPage site={site} />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </LocaleContext>
  )
}

import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import { locales, type Locale } from '@/i18n/strings'
import HomePage from '@/pages/home/HomePage'
import { createDonation } from '@/services/donations'

// Every page but the home page loads when it is opened
const CampaignPage = lazy(() => import('@/pages/campaign/CampaignPage'))
const CampaignsPage = lazy(() => import('@/pages/campaigns/CampaignsPage'))
const ContributePage = lazy(() => import('@/pages/contribute/ContributePage'))
const HowItWorksPage = lazy(() => import('@/pages/how-it-works/HowItWorksPage'))
const PolicyPage = lazy(() => import('@/pages/policy/PolicyPage'))
const SectorsPage = lazy(() => import('@/pages/sectors/SectorsPage'))

type Props = { locale: Locale }

// Routes. Pages get data as props; the checkout also gets the function that creates a donation.
export default function App({ locale }: Props) {
  const { site, home, campaigns, campaignsPage, campaignDetails, sectors, howItWorks, policies } = content[locale]

  return (
    <LocaleContext value={locale}>
      <BrowserRouter basename={locales[locale].base}>
        <Suspense>
          <Routes>
            <Route path="/" element={<HomePage site={site} content={home} campaigns={campaigns} />} />
            <Route path="/campaigns" element={<CampaignsPage site={site} page={campaignsPage} list={campaigns} />} />
            <Route path="/campaigns/:id" element={<CampaignPage site={site} list={campaigns} details={campaignDetails} />} />
            <Route path="/campaigns/:id/contribute" element={<ContributePage site={site} list={campaigns} onDonate={createDonation} />} />
            <Route path="/sectors" element={<SectorsPage site={site} page={sectors} />} />
            <Route path="/how-it-works" element={<HowItWorksPage site={site} page={howItWorks} />} />
            <Route path="/policies/:slug" element={<PolicyPage site={site} list={policies} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LocaleContext>
  )
}

import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import ScrollManager from '@/components/layout/ScrollManager'
import type { Content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import type { Locale } from '@/i18n/strings'
import HomePage from '@/pages/home/HomePage'
import { loaders } from '@/pages/loaders'
import { sendGift } from '@/services/gifts'

const CampaignPage = lazy(loaders.campaign)
const ThanksPage = lazy(loaders.thanks)
const AboutPage = lazy(loaders.about)
const ContactPage = lazy(loaders.contact)
const PolicyPage = lazy(loaders.policy)
const NotFoundPage = lazy(loaders.notFound)

type Props = { locale: Locale; content: Content }

// Routes. Pages get their data as props: to use the API, pass its data here in the shapes of types/content.ts.
export default function App({ locale, content }: Props) {
  const { site, home, pages, policies } = content
  const missing = <NotFoundPage site={site} content={pages.notFound} />

  return (
    <LocaleContext value={locale}>
      <ScrollManager />
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage site={site} content={home} />} />
          <Route
            path="/p/:id"
            element={<CampaignPage site={site} campaigns={home.campaigns} how={home.how} eid={home.lastCall.eid} onGive={sendGift} missing={missing} />}
          />
          <Route path="/thanks" element={<ThanksPage site={site} content={pages.thanks} campaigns={home.campaigns} />} />
          <Route path="/about" element={<AboutPage site={site} content={pages.about} about={home.about} lastCall={home.lastCall} />} />
          <Route path="/contact" element={<ContactPage site={site} content={pages.contact} questions={home.questions} />} />
          {policies.map((policy) => (
            <Route key={policy.slug} path={policy.slug} element={<PolicyPage site={site} policy={policy} list={policies} />} />
          ))}
          <Route path="*" element={missing} />
        </Routes>
      </Suspense>
    </LocaleContext>
  )
}

import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import ScrollManager from '@/components/layout/ScrollManager'
import type { Content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import type { Locale } from '@/i18n/strings'
import HomePage from '@/pages/home/HomePage'
import { loaders } from '@/pages/loaders'
import { sendGift } from '@/services/gifts'

const ThanksPage = lazy(loaders.thanks)
const AboutPage = lazy(loaders.about)
const ContactPage = lazy(loaders.contact)
const PolicyPage = lazy(loaders.policy)
const NotFoundPage = lazy(loaders.notFound)

type Props = { locale: Locale; content: Content }

// Routes. Pages get their data as props: to use the API, pass its data here in the shapes of types/content.ts.
export default function App({ locale, content }: Props) {
  const { site, campaign, home, pages, policies } = content

  return (
    <LocaleContext value={locale}>
      <ScrollManager />
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage site={site} campaign={campaign} content={home} onGive={sendGift} />} />
          <Route path="/thanks" element={<ThanksPage site={site} content={pages.thanks} currency={campaign.currency} />} />
          <Route path="/about" element={<AboutPage site={site} content={pages.about} about={home.about} lastCall={home.lastCall} eid={campaign.eid} />} />
          <Route path="/contact" element={<ContactPage site={site} content={pages.contact} />} />
          {policies.map((policy) => (
            <Route key={policy.slug} path={policy.slug} element={<PolicyPage site={site} policy={policy} list={policies} />} />
          ))}
          <Route path="*" element={<NotFoundPage site={site} content={pages.notFound} />} />
        </Routes>
      </Suspense>
    </LocaleContext>
  )
}

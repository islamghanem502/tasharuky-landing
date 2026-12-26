import type { Campaign, HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { isOpen } from '@/lib/campaign'
import About from './sections/About'
import Campaigns from './sections/Campaigns'
import Fields from './sections/Fields'
import Hero from './sections/Hero'
import OurPromise from './sections/OurPromise'
import LastCall from './sections/LastCall'

type Props = { site: SiteContent; content: HomeContent; campaigns: Campaign[] }

// Home page
export default function HomePage({ site, content, campaigns }: Props) {
  useStaticMeta('home')

  return (
    <>
      <SiteHeader site={site} dark />
      <main id="main">
        <Hero hero={content.hero} slogan={site.slogan} />
        <Campaigns heading={content.campaigns} list={campaigns.filter(isOpen)} />
        <About about={content.about} />
        <Fields fields={content.fields} />
        <OurPromise promise={content.promise} />
        <LastCall call={content.call} />
      </main>
      <SiteFooter site={site} />
    </>
  )
}

import type { Campaign, HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import { isOpen } from '@/lib/campaign'
import About from './sections/About'
import Campaigns from './sections/Campaigns'
import Hero from './sections/Hero'
import Impact from './sections/Impact'
import Vision from './sections/Vision'
import { useStaticMeta } from '@/hooks/usePageMeta'

type Props = { site: SiteContent; content: HomeContent; campaigns: Campaign[] }

// Home page
export default function HomePage({ site, content, campaigns }: Props) {
  useStaticMeta('home')

  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Hero hero={content.hero} donateHref={site.donateHref} />
        <Campaigns campaigns={content.campaigns} list={campaigns.filter(isOpen)} />
        <About about={content.about} />
        <Vision vision={content.vision} />
        <Impact impact={content.impact} />
      </main>
      <SiteFooter site={site} />
    </>
  )
}

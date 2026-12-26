import type { HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import { useStaticMeta } from '@/hooks/usePageMeta'
import About from './sections/About'
import Campaigns from './sections/Campaigns'
import Fields from './sections/Fields'
import Hero from './sections/Hero'
import Journey from './sections/Journey'
import LastCall from './sections/LastCall'
import Values from './sections/Values'

type Props = { site: SiteContent; content: HomeContent }

// Home page
export default function HomePage({ site, content }: Props) {
  useStaticMeta('home')

  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Hero hero={content.hero} slogan={site.slogan} />
        <Campaigns campaigns={content.campaigns} />
        <About about={content.about} />
        <Fields fields={content.fields} />
        <Values values={content.values} />
        <Journey journey={content.journey} />
        <LastCall call={content.call} />
      </main>
      <SiteFooter site={site} />
    </>
  )
}

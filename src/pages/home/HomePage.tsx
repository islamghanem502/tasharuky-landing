import { useEffect } from 'react'
import type { Campaign, HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import About from './sections/About'
import Campaigns from './sections/Campaigns'
import Closing from './sections/Closing'
import FieldStrip from './sections/FieldStrip'
import Hero from './sections/Hero'
import Impact from './sections/Impact'
import Steps from './sections/Steps'
import Vision from './sections/Vision'

type Props = { site: SiteContent; content: HomeContent; campaigns: Campaign[] }

// Home page
export default function HomePage({ site, content, campaigns }: Props) {
  // Arriving from another page at /#about: the browser looked for it before the page was drawn
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <SiteHeader site={site} />
      <main>
        <Hero hero={content.hero} donateHref={site.donateHref} />
        <Impact impact={content.impact} />
        <Campaigns campaigns={content.campaigns} list={campaigns} />
        <Steps steps={content.steps} />
        <About about={content.about} />
        <FieldStrip field={content.field} />
        <Vision vision={content.vision} />
        <Closing closing={content.closing} donateHref={site.donateHref} />
      </main>
      <SiteFooter site={site} />
    </>
  )
}

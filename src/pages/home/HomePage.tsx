import { useEffect } from 'react'
import type { Campaign, HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import About from './sections/About'
import Campaigns from './sections/Campaigns'
import Closing from './sections/Closing'
import Dua from './sections/Dua'
import Hero from './sections/Hero'
import Impact from './sections/Impact'
import Partners from './sections/Partners'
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
        <Dua dua={content.dua} />
        <Campaigns campaigns={content.campaigns} list={campaigns} />
        <About about={content.about} />
        <Vision vision={content.vision} />
        <Partners partners={content.partners} />
        <Closing closing={content.closing} donateHref={site.donateHref} />
      </main>
      <SiteFooter site={site} />
    </>
  )
}

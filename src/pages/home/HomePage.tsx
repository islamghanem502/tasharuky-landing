import type { HomeContent, SiteContent } from '@/types/content'
import EarthBand from '@/components/brand/EarthBand'
import SiteHeader from '@/components/layout/SiteHeader'
import HadithCard from './sections/HadithCard'
import Hero from './sections/Hero'
import Impact from './sections/Impact'

type Props = { site: SiteContent; content: HomeContent }

// Landing page. Sections are added here one by one.
export default function HomePage({ site, content }: Props) {
  return (
    <>
      <EarthBand />
      <SiteHeader site={site} />
      <main>
        <Hero hero={content.hero} donateHref={site.donateHref} />
        <Impact impact={content.impact} />
        <HadithCard hadith={content.hadith} />
        {/* next: projects */}
      </main>
    </>
  )
}

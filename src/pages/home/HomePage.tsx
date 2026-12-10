import type { HomeContent, SiteContent } from '@/types/content'
import EarthBand from '@/components/brand/EarthBand'
import SiteHeader from '@/components/layout/SiteHeader'
import HadithCard from './sections/HadithCard'
import Hero from './sections/Hero'
import Impact from './sections/Impact'
import Projects from './sections/Projects'
import Track from './sections/Track'

type Props = { site: SiteContent; content: HomeContent }

// Landing page. Sections are added here one by one.
export default function HomePage({ site, content }: Props) {
  return (
    <>
      <EarthBand />
      <SiteHeader site={site} />
      <main>
        <Hero hero={content.hero} donateHref={site.donateHref}>
          <Impact impact={content.impact} />
        </Hero>
        <HadithCard hadith={content.hadith} />
        <Projects projects={content.projects} />
        {/* follows a white section, so it only pads its bottom */}
        <Track track={content.track} whatsappHref={site.contact.whatsapp} />
        {/* next: goals, about, partners, footer */}
      </main>
    </>
  )
}

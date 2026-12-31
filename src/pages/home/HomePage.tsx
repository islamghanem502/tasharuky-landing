import SiteHeader from '@/components/layout/SiteHeader'
import About from '@/pages/home/sections/About'
import Campaigns from '@/pages/home/sections/Campaigns'
import Hero from '@/pages/home/sections/Hero'
import HowItArrives from '@/pages/home/sections/HowItArrives'
import LastCall from '@/pages/home/sections/LastCall'
import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent }

export default function HomePage({ site, content }: Props) {
  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Hero content={content.hero} />
        <Campaigns content={content.campaigns} />
        <About content={content.about} />
        <HowItArrives content={content.how} />
        <LastCall content={content.lastCall} />
      </main>
    </>
  )
}

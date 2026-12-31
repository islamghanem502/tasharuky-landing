import SiteHeader from '@/components/layout/SiteHeader'
import Eidiya from '@/pages/home/sections/Eidiya'
import Hero from '@/pages/home/sections/Hero'
import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent }

export default function HomePage({ site, content }: Props) {
  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Hero content={content.hero} />
        <Eidiya content={content.eidiya} />
      </main>
    </>
  )
}

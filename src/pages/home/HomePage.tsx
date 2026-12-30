import SiteHeader from '@/components/layout/SiteHeader'
import Hero from '@/pages/home/sections/Hero'
import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent }

export default function HomePage({ site, content }: Props) {
  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Hero content={content.hero} />
      </main>
    </>
  )
}

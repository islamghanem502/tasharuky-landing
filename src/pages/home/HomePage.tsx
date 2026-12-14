import type { HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import About from './sections/About'
import Campaigns from './sections/Campaigns'
import Dua from './sections/Dua'
import Field from './sections/Field'
import Hero from './sections/Hero'
import Impact from './sections/Impact'
import NextGoal from './sections/NextGoal'
import Partners from './sections/Partners'
import Vision from './sections/Vision'

type Props = { site: SiteContent; content: HomeContent }

// Home page
export default function HomePage({ site, content }: Props) {
  return (
    <>
      <SiteHeader site={site} />
      <main>
        <Hero hero={content.hero} donateHref={site.donateHref} />
        <Impact impact={content.impact} />
        <Dua dua={content.dua} />
        <Campaigns campaigns={content.campaigns} giving={site.giving} />
        <Field field={content.field} socials={site.socials} />
        <About about={content.about} />
        <Vision vision={content.vision} />
        <Partners partners={content.partners} />
        <NextGoal goal={content.nextGoal} />
      </main>
      <SiteFooter site={site} />
    </>
  )
}

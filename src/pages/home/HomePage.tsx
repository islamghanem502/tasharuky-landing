import type { HomeContent, SiteContent } from '@/types/content'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import About from './sections/About'
import Field from './sections/Field'
import HadithCard from './sections/HadithCard'
import Hero from './sections/Hero'
import Impact from './sections/Impact'
import NextGoal from './sections/NextGoal'
import Partners from './sections/Partners'
import Projects from './sections/Projects'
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
        <HadithCard hadith={content.hadith} />
        <Projects projects={content.projects} />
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

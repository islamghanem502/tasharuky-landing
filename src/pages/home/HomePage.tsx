import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import Questions from '@/components/shared/Questions'
import About from '@/pages/home/sections/About'
import Campaigns from '@/pages/home/sections/Campaigns'
import Hero from '@/pages/home/sections/Hero'
import HowItArrives from '@/pages/home/sections/HowItArrives'
import LastCall from '@/pages/home/sections/LastCall'
import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent }

export default function HomePage({ site, content }: Props) {
  return (
    <Layout site={site}>
      <PageMeta {...content.meta} />
      <Hero content={content.hero} />
      <Campaigns content={content.campaigns} />
      <About content={content.about} />
      <HowItArrives content={content.how} />
      <Questions content={content.questions} className="section-y" />
      <LastCall content={content.lastCall} className="bg-shade" />
    </Layout>
  )
}

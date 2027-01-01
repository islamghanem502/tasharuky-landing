import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import Questions from '@/pages/home/sections/Questions'
import About from '@/pages/home/sections/About'
import Gifts from '@/pages/home/sections/Gifts'
import Hero from '@/pages/home/sections/Hero'
import HowItArrives from '@/pages/home/sections/HowItArrives'
import LastCall from '@/pages/home/sections/LastCall'
import type { SendGift } from '@/services/gifts'
import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent; onGive: SendGift }

export default function HomePage({ site, content, onGive }: Props) {
  return (
    <Layout site={site} light>
      <PageMeta {...content.meta} />
      <Hero content={content.hero} gifts={content.gifts} eid={content.lastCall.eid} />
      <Gifts content={content.gifts} eid={content.lastCall.eid} onGive={onGive} />
      <About content={content.about} />
      <HowItArrives content={content.how} />
      <Questions content={content.questions} />
      <LastCall content={content.lastCall} className="bg-shade" />
    </Layout>
  )
}

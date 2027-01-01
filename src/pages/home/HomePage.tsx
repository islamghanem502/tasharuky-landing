import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import About from '@/pages/home/sections/About'
import Gifts from '@/pages/home/sections/Gifts'
import Hero from '@/pages/home/sections/Hero'
import HowItArrives from '@/pages/home/sections/HowItArrives'
import LastCall from '@/pages/home/sections/LastCall'
import Questions from '@/pages/home/sections/Questions'
import type { SendGift } from '@/services/gifts'
import type { Campaign, HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; campaign: Campaign; content: HomeContent; onGive: SendGift }

// The landing page: all the giving is in Gifts
export default function HomePage({ site, campaign, content, onGive }: Props) {
  return (
    <Layout site={site} light>
      <PageMeta {...content.meta} />
      <Hero content={content.hero} campaign={campaign} />
      <Gifts content={content.gifts} campaign={campaign} onGive={onGive} />
      <About content={content.about} />
      <HowItArrives content={content.how} />
      <Questions content={content.questions} />
      <LastCall content={content.lastCall} eid={campaign.eid} className="bg-shade" />
    </Layout>
  )
}

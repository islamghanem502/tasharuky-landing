import type { CampaignsContent } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import Rail from '@/components/shared/Rail'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { campaigns: CampaignsContent }

// Open campaigns, cards in a row that scrolls sideways
export default function Campaigns({ campaigns }: Props) {
  const paths = usePaths()

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y">
      <Rail head={<SectionHeading id="campaigns-title" heading={campaigns} className="max-w-3xl" />}>
        {campaigns.list.map((c) => (
          // TODO: the campaign's own page and its giving form, once there are any
          <CampaignCard key={c.id} campaign={c} giveHref={paths.link('#campaigns')} detailsHref={paths.link('#campaigns')} />
        ))}
      </Rail>

      {campaigns.note && <p className="wrap mt-2 text-center text-sm">{campaigns.note}</p>}
    </section>
  )
}

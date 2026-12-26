import type { CampaignsContent } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import Rail from '@/components/shared/Rail'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { campaigns: CampaignsContent }

// Open campaigns: cards in a row that scrolls sideways, and a button that lays them all out
export default function Campaigns({ campaigns }: Props) {
  const paths = usePaths()
  const { t } = useLocale()

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y">
      <Rail allLabel={t.allCampaigns} head={<SectionHeading id="campaigns-title" heading={campaigns} className="max-w-3xl" />}>
        {campaigns.list.map((c) => (
          // TODO: the campaign's own page and its giving form, once there are any
          <CampaignCard key={c.id} campaign={c} giveHref={paths.link('#campaigns')} detailsHref={paths.link('#campaigns')} />
        ))}
      </Rail>
    </section>
  )
}

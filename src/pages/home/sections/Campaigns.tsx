import type { Campaign, Heading } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import Rail from '@/components/shared/Rail'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { heading: Heading; list: Campaign[] }

// Open campaigns: cards in a row that scrolls sideways, and a button to the page of all campaigns
export default function Campaigns({ heading, list }: Props) {
  const paths = usePaths()
  const { t } = useLocale()

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y">
      <Rail all={{ label: t.allCampaigns, href: paths.campaigns }} head={<SectionHeading id="campaigns-title" heading={heading} className="max-w-3xl" />}>
        {list.map((c) => (
          <CampaignCard key={c.id} campaign={c} />
        ))}
      </Rail>
    </section>
  )
}

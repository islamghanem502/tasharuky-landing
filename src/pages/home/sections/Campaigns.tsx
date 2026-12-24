import type { CampaignsContent } from '@/types/content'
import CampaignPill from '@/components/campaign/CampaignPill'
import SectionHeading from '@/components/shared/SectionHeading'
import { usePaths } from '@/hooks/usePaths'

type Props = { campaigns: CampaignsContent }

// Open campaigns, one long pill each, their ends swapped in turn
export default function Campaigns({ campaigns }: Props) {
  const paths = usePaths()

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y">
      <div className="wrap">
        <SectionHeading id="campaigns-title" heading={campaigns} className="max-w-3xl" />

        <ul className="mt-10 grid gap-5 lg:mt-14 lg:gap-6">
          {campaigns.list.map((c, i) => (
            <li key={c.id}>
              {/* TODO: the campaign's own page, once there is one */}
              <CampaignPill campaign={c} href={paths.link('#campaigns')} flip={i % 2 === 1} />
            </li>
          ))}
        </ul>

        {campaigns.note && <p className="mt-6 text-center text-[15px]">{campaigns.note}</p>}
      </div>
    </section>
  )
}

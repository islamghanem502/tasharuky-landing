import CampaignCard from '@/components/campaign/CampaignCard'
import type { CampaignsContent } from '@/types/content'

type Props = { content: CampaignsContent }

// Campaigns of Eid: three in a row, a row to swipe on smaller screens
export default function Campaigns({ content }: Props) {
  const { title, text, currency, list } = content

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="overflow-hidden bg-cream section-y">
      <div className="wrap text-center">
        <h2 id="campaigns-title" className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.35] font-bold text-green en:leading-[1.15]">
          {title}
        </h2>
        <p className="mt-1.5 text-base text-balance text-ink/80 lg:text-lg">{text}</p>
      </div>

      <ul className="no-bar mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto px-(--gutter) pb-9 lg:wrap lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-4 lg:gap-8">
        {list.map((campaign) => (
          <li key={campaign.id} className="w-[min(82vw,330px)] shrink-0 snap-center lg:w-auto">
            <CampaignCard campaign={campaign} currency={currency} />
          </li>
        ))}
      </ul>
    </section>
  )
}

import CampaignCard from '@/components/campaign/CampaignCard'
import DrawnHeart from '@/components/shared/DrawnHeart'
import Rail from '@/components/shared/Rail'
import type { CampaignsContent } from '@/types/content'

type Props = { content: CampaignsContent }

// Campaigns of Eid in a row of cards
export default function Campaigns({ content }: Props) {
  const { title, text, currency, list } = content

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="overflow-hidden bg-shade pt-(--section-y) pb-[calc(var(--section-y)-24px)]">
      <Rail
        title={
          <h2 id="campaigns-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-green en:leading-[1.15]">
            {title}
            {'\u00a0'}
            <DrawnHeart className="align-[-0.12em]" />
          </h2>
        }
        text={<p className="mt-1.5 text-base/[1.8] text-pretty text-ink/80 en:leading-[1.65]">{text}</p>}
      >
        {list.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} currency={currency} />
        ))}
      </Rail>
    </section>
  )
}

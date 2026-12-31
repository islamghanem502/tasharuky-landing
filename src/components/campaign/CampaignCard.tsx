import CampaignPhoto from '@/components/campaign/CampaignPhoto'
import LightGauge from '@/components/campaign/LightGauge'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/utils'
import type { Campaign } from '@/types/content'

type Props = { campaign: Campaign; currency: string }

// Campaign card: photo with the progress in its corner, title, sums and a button
export default function CampaignCard({ campaign, currency }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.35)
  const { title, text, photo, raised, target, give } = campaign
  const percent = Math.min(100, Math.floor((raised / target) * 100))

  return (
    <article
      ref={ref}
      className="group/card flex h-full flex-col rounded-[36px] border-[1.5px] border-yellow/60 bg-cream p-2.5 shadow-cast transition-[border-color] duration-300 hover:border-yellow"
    >
      <CampaignPhoto photo={photo}>
        <LightGauge percent={percent} on={seen} />
      </CampaignPhoto>

      <div className="flex flex-1 flex-col px-2.5 pt-3.5 pb-2.5">
        <h3 className="text-xl/snug font-bold text-green">{title}</h3>
        <p className="mt-1 text-[15px]/relaxed text-ink/80">{text}</p>

        {/* at the bottom, so the cards of a row line up */}
        <div className="mt-auto pt-4">
          <p className="text-[15px] text-ink/80 tabular-nums">
            {t.raised}{' '}
            <b dir="ltr" className="inline-block text-lg/none font-bold text-ink">
              {money(raised, currency)}
            </b>{' '}
            {t.of}{' '}
            <span dir="ltr" className="inline-block">
              {money(target, currency)}
            </span>
          </p>
          <Button href={give.href} className="mt-3 h-13 w-full justify-between">
            {give.label}
          </Button>
        </div>
      </div>
    </article>
  )
}

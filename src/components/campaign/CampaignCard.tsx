import type { Campaign } from '@/types/content'
import CampaignPhoto from '@/components/campaign/CampaignPhoto'
import EndedMark from '@/components/campaign/EndedMark'
import PrintGauge from '@/components/campaign/PrintGauge'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { isOpen } from '@/lib/campaign'
import { money } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { campaign: Campaign; heading?: 'h2' | 'h3' }

// Campaign card: photo with progress, title, sums and a button to the campaign's page
// Sizes follow the width of the card: compact under 318px.
export default function CampaignCard({ campaign, heading: Title = 'h3' }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const { ref, seen } = useInView<HTMLElement>(0.35)
  const { id, category, title, raised, target, donors } = campaign
  const open = isOpen(campaign)

  return (
    <article
      ref={ref}
      className="group/card @container h-full o-corners-36 border-[1.5px] border-gold/50 bg-ivory transition-[border-color] duration-300 hover:border-gold"
    >
      <div className="flex h-full flex-col p-2 @min-[318px]:p-2.5">
        <CampaignPhoto photo={campaign.photo} stamp={<PrintGauge campaign={campaign} on={seen} className="size-full" />}>
          {!open && <EndedMark />}
        </CampaignPhoto>

        <div className="flex flex-1 flex-col px-2 pt-3 pb-2 @min-[318px]:px-2.5 @min-[318px]:pt-3.5 @min-[318px]:pb-2.5">
          <p className="flex justify-between gap-3 text-sm/[1.5] tabular-nums">
            <span className="font-semibold">{t.category[category]}</span>
            <span>{t.donors(donors)}</span>
          </p>
          <Title className="mt-1 line-clamp-3 text-base/[1.5] font-bold text-blue @min-[318px]:text-[17px]/[1.5]">{title}</Title>

          {/* at the bottom, so the cards of a row line up */}
          <div className="mt-auto pt-3 @min-[318px]:pt-4">
            <p className="text-[15px]/[1.6] tabular-nums">
              <span className="sr-only">{t.raised}</span> <b className="text-lg/none font-bold text-ink">{money(raised)}</b> {t.of} {money(target)}
            </p>

            <Button href={paths.campaign(id)} variant={open ? 'gold' : 'quiet'} small className={cn('mt-3 h-12 w-full', open && 'justify-between')}>
              {open ? t.giveNow : t.details}
              <span className="sr-only">: {title}</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

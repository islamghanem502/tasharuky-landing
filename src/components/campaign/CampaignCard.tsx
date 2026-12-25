import type { Campaign } from '@/types/content'
import CutPhoto from '@/components/brand/CutPhoto'
import PrintGauge from '@/components/campaign/PrintGauge'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/campaign'

type Props = { campaign: Campaign; giveHref: string; detailsHref: string }

// A campaign card: photo and print, what it is, one line of sums, and two buttons. The description waits in the details.
// Its edge is the identity's own: the curve of its O and the thin gold line of its pattern.
// Sizes follow the card's own width: compact under 318px, as on phones.
export default function CampaignCard({ campaign, giveHref, detailsHref }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.35)
  const { category, title, photo, raised, target, donors } = campaign

  return (
    <article
      ref={ref}
      className="@container h-full o-corners-36 border-[1.5px] border-gold/50 bg-ivory transition-[border-color] duration-300 hover:border-gold"
    >
      <div className="flex h-full flex-col p-2 @min-[318px]:p-2.5">
        <CutPhoto photo={photo} className="aspect-5/3 o-corners-26" gapClassName="size-[90.7px] @min-[318px]:size-[102px]">
          <PrintGauge campaign={campaign} on={seen} className="absolute end-0 bottom-0 size-16 @min-[318px]:size-18" />
        </CutPhoto>

        <div className="flex flex-1 flex-col px-2 pt-3 pb-2 @min-[318px]:px-2.5 @min-[318px]:pt-3.5 @min-[318px]:pb-2.5">
          <p className="flex justify-between gap-3 text-sm/[1.5] tabular-nums">
            <span className="font-semibold text-crimson">{category}</span>
            {/* right under the print they left */}
            <span>{t.donors(donors)}</span>
          </p>
          <h3 className="mt-1 line-clamp-3 text-[17px]/[1.45] font-bold text-blue @min-[318px]:text-xl/[1.4] en:@min-[318px]:text-lg/[1.4]">{title}</h3>

          {/* at the foot, so the cards line up */}
          <div className="mt-auto pt-3 @min-[318px]:pt-4">
            <p className="text-[15px]/[1.6] tabular-nums">
              <span className="sr-only">{t.raised}</span> <b className="text-lg/none font-bold text-ink">{money(raised)}</b> {t.of} {money(target)}
            </p>

            <div className="mt-3 flex gap-2">
              <Button
                href={giveHref}
                className="h-11 flex-1 px-3 text-[15px] hover:bg-crimson hover:text-ivory en:text-sm md:px-3 @min-[318px]:h-12 @min-[318px]:justify-between @min-[318px]:ps-5 @min-[318px]:pe-1 @min-[318px]:text-base en:@min-[318px]:text-[15px]"
                arrowClassName="hidden @min-[318px]:grid"
              >
                {t.leaveImpact}
                <span className="sr-only">: {title}</span>
              </Button>
              <Button href={detailsHref} variant="quiet" className="h-11 px-3.5 text-[15px] en:px-3 en:text-sm md:px-5 @min-[318px]:h-12 @min-[318px]:px-5">
                {t.details}
                <span className="sr-only">: {title}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

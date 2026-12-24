import type { Campaign } from '@/types/content'
import Button from '@/components/shared/Button'
import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { left, money } from '@/lib/campaign'

type Props = { campaign: Campaign; href: string }

// A campaign card. Its progress is a print, stamped on the edge of the photo as the card comes into view: a quarter of the
// card wide, so the photo stays first.
export default function CampaignCard({ campaign, href }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.35)
  const { category, title, text, photo, raised, target, donors } = campaign

  return (
    <article ref={ref} className="@container flex h-full flex-col rounded-[36px] bg-ivory p-2.5 ring-1 ring-line">
      <div className="relative">
        <img src={photo.src} alt={photo.alt} width={840} height={560} loading="lazy" className="aspect-3/2 w-full rounded-[27px] object-cover" />
        <PrintGauge
          campaign={campaign}
          on={seen}
          className="absolute end-3 -bottom-10 size-20 ring-6 ring-ivory @min-[340px]:-bottom-12 @min-[340px]:size-24"
        />
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-4 pb-3.5">
        {/* beside the print */}
        <div className="min-h-13 pe-24 @min-[340px]:pe-28 text-[15px]/[1.7]">
          <p className="font-semibold text-crimson">{category}</p>
          <p className="tabular-nums">{t.donors(donors)}</p>
        </div>

        <h3 className="mt-3 line-clamp-3 text-xl sm:text-[22px] leading-snug font-bold text-blue">{title}</h3>
        <p className="mt-2 line-clamp-4 text-[15px]/[1.75] en:leading-normal">{text}</p>

        {/* at the foot, so the cards line up */}
        <div className="mt-auto pt-5">
          <p className="text-[15px]/[1.75] tabular-nums">
            {t.raised} <b className="text-xl font-bold text-ink">{money(raised)}</b> {t.of} {money(target)}
          </p>
          <p className="text-[15px]/[1.75] tabular-nums">
            {t.left} {money(left(campaign))}
          </p>
          <Button href={href} className="mt-4 w-full justify-between hover:bg-crimson hover:text-ivory">
            {t.leaveImpact}
            <span className="sr-only">: {title}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}

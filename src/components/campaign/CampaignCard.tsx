import type { Campaign } from '@/types/content'
import Button from '@/components/shared/Button'
import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { left, money } from '@/lib/campaign'

type Props = { campaign: Campaign; href: string }

// A campaign card. Its progress is a print, stamped on the edge of the photo as the card comes into view: a quarter of the
// card wide, so the photo stays first. Sizes follow the card's own width: compact under 340px, as on phones.
export default function CampaignCard({ campaign, href }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.35)
  const { category, title, text, photo, raised, target, donors } = campaign

  return (
    <article ref={ref} className="@container h-full rounded-[28px] bg-ivory ring-1 ring-line sm:rounded-[34px]">
      <div className="flex h-full flex-col p-2 @min-[340px]:p-2.5">
        <div className="relative">
          <img
            src={photo.src}
            alt={photo.alt}
            width={840}
            height={560}
            loading="lazy"
            className="aspect-16/10 w-full rounded-[21px] object-cover sm:rounded-[26px]"
          />
          <PrintGauge
            campaign={campaign}
            on={seen}
            className="absolute end-2.5 -bottom-9 size-18 ring-5 ring-ivory @min-[340px]:end-3 @min-[340px]:-bottom-12 @min-[340px]:size-24 @min-[340px]:ring-6"
          />
        </div>

        <div className="flex flex-1 flex-col px-2.5 pt-2.5 pb-2 @min-[340px]:px-3.5 @min-[340px]:pt-3.5 @min-[340px]:pb-3">
          {/* beside the print */}
          <div className="pe-22 text-sm/[1.6] @min-[340px]:pe-28 @min-[340px]:text-[15px]/[1.6]">
            <p className="font-semibold text-crimson">{category}</p>
            <p className="tabular-nums">{t.donors(donors)}</p>
          </div>

          <h3 className="mt-2 line-clamp-3 text-lg/[1.35] font-bold text-blue @min-[340px]:text-[21px]/[1.35]">{title}</h3>
          <p className="mt-1.5 line-clamp-3 text-sm/[1.65] @min-[340px]:text-[15px]/[1.65] en:leading-normal">{text}</p>

          {/* at the foot, so the cards line up */}
          <div className="mt-auto pt-3 @min-[340px]:pt-4">
            <p className="text-sm/[1.6] tabular-nums @min-[340px]:flex @min-[340px]:items-baseline @min-[340px]:justify-between">
              <span className="block">
                {t.raised} <b className="text-lg/none font-bold text-ink">{money(raised)}</b> {t.of} {money(target)}
              </span>
              <span className="block">{t.left(money(left(campaign)))}</span>
            </p>
            <Button href={href} className="mt-2.5 h-12 w-full justify-between pe-1 hover:bg-crimson hover:text-ivory @min-[340px]:mt-3">
              {t.leaveImpact}
              <span className="sr-only">: {title}</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

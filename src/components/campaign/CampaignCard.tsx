import HeartProgress from '@/components/campaign/HeartProgress'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import Picture from '@/components/shared/Picture'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, percentOf } from '@/lib/utils'
import type { Campaign } from '@/types/content'

type Props = { campaign: Campaign; currency: string }

// Campaign card: photo with the progress on its lower edge, title, sums and a button.
// The whole card opens the campaign, and the button goes straight to its giving box.
// Pointing at it brings the photo closer and sends a soft light over it from the heart.
export default function CampaignCard({ campaign, currency }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.45)
  const { id, title, text, photo, raised, target, give } = campaign

  return (
    <article ref={ref} className="group/card relative flex h-full flex-col overflow-clip rounded-[30px] bg-white shadow-cast">
      <div className="relative">
        <div className="light-wave">
          <Picture
            photo={photo}
            sizes="350px"
            className="aspect-3/2 w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.03]"
          />
        </div>
        <HeartProgress
          percent={percentOf(raised, target)}
          on={seen}
          className="absolute end-4 bottom-0 w-21 translate-y-1/2 overflow-visible drop-shadow-[3px_5px_4px_rgb(16_35_29/0.3)]"
        />
      </div>

      <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
        <h3 className="pe-22 text-[22px]/snug font-bold text-green">
          <Link
            href={`/p/${id}`}
            className="after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-ink"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-[15px]/relaxed text-ink/80">{text}</p>

        {/* at the bottom, so the cards of a row line up. On phones the button takes the full width. */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
          <p className="text-sm/snug text-ink/80 tabular-nums">
            <span className="sr-only">{t.raised}</span>
            <b dir="ltr" className="inline-block text-xl/snug font-bold text-ink sm:block rtl:text-right">
              {money(raised, currency)}
            </b>{' '}
            {t.of}{' '}
            <span dir="ltr" className="inline-block">
              {money(target, currency)}
            </span>
          </p>
          <Button href={`/p/${id}#support`} className="relative z-1 h-12 gap-3 ps-5 pe-1.5 max-sm:justify-between" arrowClassName="size-9">
            {give}
          </Button>
        </div>
      </div>
    </article>
  )
}

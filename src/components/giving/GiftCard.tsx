import CountButton from '@/components/giving/CountButton'
import HeartLevel from '@/components/shared/HeartLevel'
import Picture from '@/components/shared/Picture'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn, money, percentOf } from '@/lib/utils'
import type { Gift } from '@/types/content'

type Props = {
  gift: Gift
  currency: string
  badge?: string
  count: number
  onCount: (count: number) => void
}

// One of the main gifts: photo with the progress on its lower edge, title, price and how many.
// Pointing at it brings the photo closer and sends a soft light over it from the heart.
export default function GiftCard({ gift, currency, badge, count, onCount }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.45)
  const { title, text, price, photo, raised, target } = gift
  const percent = percentOf(raised, target)

  return (
    <article
      ref={ref}
      className={cn(
        'group/card relative flex h-full flex-col overflow-clip rounded-[22px] bg-white shadow-cast after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-3 after:ring-green after:transition-opacity after:duration-300 after:ring-inset sm:rounded-[30px]',
        !count && 'after:opacity-0',
      )}
    >
      <div className="relative">
        <div className="light-wave">
          <Picture
            photo={photo}
            className="aspect-square w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.03] sm:aspect-3/2"
          />
        </div>
        {badge && (
          <p className="absolute start-3 top-3 rounded-full bg-red px-3 py-0.5 text-[13px]/relaxed font-bold text-white sm:start-4 sm:top-4 sm:px-3.5 sm:text-sm/relaxed">
            {badge}
          </p>
        )}
        <HeartLevel
          percent={percent}
          on={seen}
          className="absolute end-2.5 bottom-0 w-15 translate-y-1/4 overflow-visible drop-shadow-[3px_5px_4px_rgb(16_35_29/0.3)] sm:end-4 sm:w-21 sm:translate-y-1/2"
        />
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-3.5 pb-3.5 sm:px-5 sm:pt-4 sm:pb-5">
        <h3 className="text-lg/snug font-bold text-green sm:pe-22 sm:text-[22px]/snug">{title}</h3>
        <p className="sr-only">{t.progress(percent)}</p>
        <p className="mt-1 text-sm/relaxed text-ink/80 sm:text-[15px]/relaxed">{text}</p>

        {/* at the bottom, so the cards of a row line up */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
          <b dir="ltr" className="text-[22px]/snug font-bold text-ink sm:text-[26px]/snug">
            {money(price, currency)}
          </b>
          <CountButton title={title} count={count} onChange={onCount} className="max-sm:w-full sm:min-w-34" />
        </div>
      </div>
    </article>
  )
}

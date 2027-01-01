import type { CSSProperties } from 'react'
import { useDaysUntil } from '@/hooks/useDaysUntil'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, percentOf } from '@/lib/utils'
import type { GiftsContent } from '@/types/content'

type Props = Pick<GiftsContent, 'raised' | 'target' | 'currency'> & { eid: string } // eid: first day of Eid, YYYY-MM-DD

// How far the whole campaign is, and the days left. It fills once.
export default function GoalBar({ raised, target, currency, eid }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLDivElement>()
  const days = useDaysUntil(eid)
  const percent = percentOf(raised, target)

  return (
    <div ref={ref} className="grid max-w-[28rem] gap-y-1.5 text-[15px]/relaxed sm:grid-cols-[1fr_auto] sm:items-baseline">
      <p>
        {t.raised}{' '}
        <b dir="ltr" className="inline-block text-xl font-bold">
          {money(raised, currency)}
        </b>{' '}
        {t.of}{' '}
        <span dir="ltr" className="inline-block">
          {money(target, currency)}
        </span>
      </p>
      <p className="min-h-[1.625em] max-sm:order-last">{days && t.daysToEid(days)}</p>
      <p className="sr-only">{t.progress(percent)}</p>
      <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-white/20 sm:col-span-2">
        <div
          className="h-full rounded-full bg-yellow transition-[translate] duration-[1.6s] ease-soft ltr:-translate-x-(--left) rtl:translate-x-(--left)"
          style={{ '--left': `${seen ? 100 - percent : 100}%` } as CSSProperties}
        />
      </div>
    </div>
  )
}

import type { Campaign } from '@/types/content'
import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { daysLeft, isOpen, left } from '@/lib/campaign'
import { money } from '@/lib/format'

// How far a campaign has come: its print, what was raised, what is left and until when
export default function Progress({ c }: { c: Campaign }) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLDivElement>(0.4)
  const days = daysLeft(c.ends)
  const rest = isOpen(c) ? left(c) : 0

  return (
    <div ref={ref} className="@container flex items-center gap-4">
      <PrintGauge campaign={c} on={seen} className="size-18 shrink-0" />
      <div className="min-w-0 tabular-nums">
        <p className="text-[15px]/[1.6]">
          {t.raised} <b className="text-xl/none font-bold text-ink">{money(c.raised)}</b> {t.of} {money(c.target)}
        </p>
        <p className="text-sm/[1.7]">
          {rest > 0 && (
            <>
              {t.stillNeeded} <b className="font-semibold text-ink">{money(rest)}</b>
              {' · '}
            </>
          )}
          {t.donors(c.donors)}
        </p>
        {days > 0 && <p className="text-sm/[1.7]">{t.daysLeft(days)}</p>}
      </div>
    </div>
  )
}

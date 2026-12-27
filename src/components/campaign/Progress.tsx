import type { Campaign } from '@/types/content'
import PrintGauge from '@/components/campaign/PrintGauge'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { daysLeft, isOpen, left } from '@/lib/campaign'
import { money } from '@/lib/format'

// Campaign progress: raised, still needed, supporters and days left
export default function Progress({ campaign }: { campaign: Campaign }) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLDivElement>(0.4)
  const days = daysLeft(campaign.ends)
  const rest = isOpen(campaign) ? left(campaign) : 0

  return (
    <div ref={ref} className="@container flex items-center gap-4">
      <PrintGauge campaign={campaign} on={seen} className="size-18 shrink-0" />
      <div className="min-w-0 tabular-nums">
        <p className="text-[15px]/[1.6]">
          {t.raised} <b className="text-xl/none font-bold text-ink">{money(campaign.raised)}</b> {t.of} {money(campaign.target)}
        </p>
        <p className="text-sm/[1.7]">
          {rest > 0 && (
            <>
              {t.stillNeeded} <b className="font-semibold text-ink">{money(rest)}</b>
              {' · '}
            </>
          )}
          {t.donors(campaign.donors)}
        </p>
        {days > 0 && <p className="text-sm/[1.7]">{t.daysLeft(days)}</p>}
      </div>
    </div>
  )
}

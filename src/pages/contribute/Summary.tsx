import { Receipt, ShieldCheck } from '@phosphor-icons/react'
import type { DonationFrequency } from '@/types/api'
import type { Campaign } from '@/types/content'
import ProgressBar from '@/components/campaign/ProgressBar'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { left, levelColor, pct, usd } from '@/lib/campaign'
import Link from '@/components/shared/Link'

type Props = { c: Campaign; amount: number | null; frequency: DonationFrequency; impact?: string }

// The campaign and the sum, beside the form
export default function Summary({ c, amount, frequency, impact }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const v = pct(c)
  const labels: Record<DonationFrequency, string> = { one_time: t.oneTime, weekly: t.weekly, monthly: t.monthly }

  return (
    <aside
      aria-label={t.yourContribution}
      className="rounded-[24px] bg-white p-5 shadow-card ring-1 ring-forest/5 lg:sticky lg:top-[calc(var(--nav-top)+var(--nav-h)+20px)]"
    >
      <img src={c.image} alt="" className="aspect-[16/10] w-full rounded-2xl object-cover" />
      <h2 className="mt-4 text-[17px] leading-snug font-bold text-charcoal">
        <Link href={paths.campaign(c.id)} className="transition-colors hover:text-green-ink">
          {c.title}
        </Link>
      </h2>
      <ProgressBar value={v} label={t.raisedPct(v)} className="mt-3 h-2.5 bg-smoke" color={levelColor(v)} />
      <p className="mt-2 flex justify-between text-[13px] text-muted tabular-nums">
        <span>{t.raisedPct(v)}</span>
        <span>
          {t.stillNeeded} {usd(left(c))}
        </span>
      </p>

      <dl className="mt-4 grid gap-2 border-t border-line pt-4 text-[15px]">
        <div className="flex justify-between">
          <dt className="text-muted">{labels[frequency]}</dt>
          <dd className="font-semibold tabular-nums">{amount !== null ? usd(amount) : '—'}</dd>
        </div>
        <div className="flex justify-between text-lg font-extrabold">
          <dt>{t.total}</dt>
          <dd className="tabular-nums">{amount !== null ? usd(amount) : '—'}</dd>
        </div>
      </dl>

      {impact && (
        <p aria-live="polite" className="mt-4 rounded-xl bg-green-pale px-4 py-3 text-[14px] leading-relaxed text-forest">
          <b className="block text-[12.5px] font-bold text-green-ink">{t.yourImpact}</b>
          {impact}
        </p>
      )}

      <ul className="mt-4 grid gap-2 border-t border-line pt-4 text-[13.5px] text-muted">
        <li className="flex items-center gap-2">
          <ShieldCheck aria-hidden="true" weight="duotone" className="size-5 text-green-ink" />
          {t.securePayment}
        </li>
        <li className="flex items-center gap-2">
          <Receipt aria-hidden="true" weight="duotone" className="size-5 text-green-ink" />
          {t.instantReceipt}
        </li>
      </ul>
      <Link href={paths.campaign(c.id)} className="mt-4 inline-block text-[14px] font-semibold text-green-ink underline underline-offset-4">
        {t.backToCampaign}
      </Link>
    </aside>
  )
}

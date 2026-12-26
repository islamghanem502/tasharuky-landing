import type { Icon } from '@phosphor-icons/react'
import { Receipt, ShieldCheck } from '@phosphor-icons/react'
import type { DonationFrequency } from '@/types/api'
import type { Campaign } from '@/types/content'
import ImpactLine from '@/components/campaign/ImpactLine'
import Progress from '@/components/campaign/Progress'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/format'

type Props = { c: Campaign; amount: number | null; frequency: DonationFrequency; impact?: string }

// The campaign and the sum, beside the form
export default function Summary({ c, amount, frequency, impact }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const labels: Record<DonationFrequency, string> = { one_time: t.oneTime, weekly: t.weekly, monthly: t.monthly }

  return (
    <aside aria-label={t.yourContribution} className="grid gap-4 panel p-5 lg:sticky lg:top-[calc(var(--nav-h)+20px)]">
      <img src={c.photo.src} alt="" width={840} height={560} className="aspect-2/1 w-full o-corners-20 object-cover" />
      <h2 className="text-[17px]/[1.55] font-bold text-ink">{c.title}</h2>
      <Progress c={c} />

      <dl className="grid gap-1 border-t border-line pt-4">
        <div className="flex justify-between">
          <dt>{t.frequency}</dt>
          <dd className="font-semibold text-ink">{labels[frequency]}</dd>
        </div>
        <div className="flex justify-between text-lg font-bold text-ink">
          <dt>{t.total}</dt>
          <dd className="tabular-nums">{amount !== null ? money(amount) : '—'}</dd>
        </div>
      </dl>
      <ImpactLine text={impact} />

      <ul className="grid gap-1.5 border-t border-line pt-4 text-sm">
        <Assurance icon={ShieldCheck}>{t.securePayment}</Assurance>
        <Assurance icon={Receipt}>{t.instantReceipt}</Assurance>
      </ul>
      <Link href={paths.campaign(c.id)} className="justify-self-start text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-crimson">
        {t.backToCampaign}
      </Link>
    </aside>
  )
}

function Assurance({ icon: AssuranceIcon, children }: { icon: Icon; children: string }) {
  return (
    <li className="flex items-center gap-2">
      <AssuranceIcon aria-hidden="true" className="size-5 text-crimson" />
      {children}
    </li>
  )
}

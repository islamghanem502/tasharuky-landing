import { CheckCircle } from '@phosphor-icons/react'
import type { Campaign } from '@/types/content'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { usd } from '@/lib/campaign'

type Props = { c: Campaign; amount: number; reference: string }

// After a payment: thanks, the reference, and where to go next
export default function Thanks({ c, amount, reference }: Props) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <output className="mx-auto block max-w-[640px] rounded-[28px] bg-white px-6 py-10 text-center shadow-lift ring-1 ring-forest/5 sm:px-10">
      <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-full bg-green-pale text-green-ink">
        <CheckCircle weight="duotone" className="size-9" />
      </span>
      <h2 className="mt-5 text-2xl font-extrabold text-ink">{t.thanksTitle}</h2>
      <p className="mt-2 text-muted">{t.thanksText(usd(amount))}</p>
      <p className="mt-1 text-sm font-semibold text-charcoal">{c.title}</p>
      <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl bg-smoke px-4 py-2 text-sm">
        <span className="text-muted">{t.reference}</span>
        <b dir="ltr" className="tabular-nums">
          {reference}
        </b>
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button href={paths.campaigns}>{t.browseCampaigns}</Button>
        <Button href={paths.stories} variant="outline">
          {t.stories}
        </Button>
      </div>
      <div className="mt-5 flex justify-center">
        <ShareButton title={c.title} />
      </div>
    </output>
  )
}

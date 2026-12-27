import type { Campaign } from '@/types/content'
import PrintGauge from '@/components/campaign/PrintGauge'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/format'

type Props = { campaign: Campaign; amount: number; reference: string }

// After the payment: progress with this gift added, the reference, and where to go next
export default function Thanks({ campaign, amount, reference }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const { ref, seen } = useInView<HTMLOutputElement>(0.2)

  return (
    <output ref={ref} className="mx-auto block max-w-[640px] panel px-5 py-8 text-center sm:px-10">
      <div className="@container">
        <PrintGauge campaign={{ ...campaign, raised: campaign.raised + amount }} on={seen} className="mx-auto size-20" />
      </div>
      <h2 className="mt-4 text-lg/[1.6] font-bold text-ink">{t.thanksText(money(amount))}</h2>
      <p>{campaign.title}</p>
      <p className="mt-3 text-[15px]">
        {t.reference}:{' '}
        <b dir="ltr" className="font-semibold text-ink tabular-nums">
          {reference}
        </b>
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Button href={paths.campaigns} small>
          {t.otherCampaigns}
        </Button>
        <Button href={paths.stories} variant="quiet" className="h-12">
          {t.stories}
        </Button>
      </div>
      <div className="mt-3 flex justify-center">
        <ShareButton title={campaign.title} />
      </div>
    </output>
  )
}

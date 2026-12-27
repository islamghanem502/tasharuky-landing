import { useState } from 'react'
import type { DonationFrequency } from '@/types/api'
import type { Campaign, CampaignDetails } from '@/types/content'
import AmountPicker from '@/components/campaign/AmountPicker'
import FrequencyToggle from '@/components/campaign/FrequencyToggle'
import ImpactLine from '@/components/campaign/ImpactLine'
import Progress from '@/components/campaign/Progress'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { giftFor, isOpen } from '@/lib/campaign'
import { parseAmount } from '@/lib/donation'
import { money } from '@/lib/format'

type Props = { campaign: Campaign; gifts?: CampaignDetails['gifts'] }

// Giving box of a campaign: progress, amount and the button to checkout. The amount and frequency go in the URL.
// An ended campaign shows a thank you and a link to the open ones.
export default function DonateBox({ campaign, gifts }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const [value, setValue] = useState('50')
  const [frequency, setFrequency] = useState<DonationFrequency>('one_time')
  const open = isOpen(campaign)
  const amount = parseAmount(value)

  return (
    <section id="support" aria-labelledby="support-title" className="panel p-5 sm:p-6">
      <h2 id="support-title" className="text-xl font-bold text-ink">
        {open ? t.supportCampaign : t.campaignEnded}
      </h2>
      <p className="mb-4 text-[15px]">{open ? t.supportHint : t.endedThanks}</p>
      <Progress campaign={campaign} />

      {open ? (
        <div className="mt-5 grid gap-4">
          <FrequencyToggle value={frequency} onChange={setFrequency} />
          <AmountPicker value={value} onChange={setValue} />
          <ImpactLine text={giftFor(gifts, amount)} />
          <Button href={amount ? paths.contribute(campaign.id, { amount, frequency }) : undefined} disabled={!amount} className="w-full justify-between">
            {amount ? t.contributeAmount(money(amount)) : t.giveNow}
          </Button>
        </div>
      ) : (
        <Button href={paths.campaigns} className="mt-5 w-full justify-between">
          {t.joinNext}
        </Button>
      )}

      <div className="mt-4 flex justify-center border-t border-line pt-3">
        <ShareButton title={campaign.title} />
      </div>
    </section>
  )
}

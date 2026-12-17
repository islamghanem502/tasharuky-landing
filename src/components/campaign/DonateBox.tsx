import { useState } from 'react'
import { Heart } from '@phosphor-icons/react'
import type { Campaign, CampaignDetails } from '@/types/content'
import type { DonationFrequency } from '@/types/api'
import AmountPicker from '@/components/campaign/AmountPicker'
import FrequencyToggle from '@/components/campaign/FrequencyToggle'
import ProgressBar from '@/components/campaign/ProgressBar'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { daysLeft, giftFor, isOpen, left, levelColor, pct, usd } from '@/lib/campaign'
import { parseAmount } from '@/lib/donation'
import { number } from '@/lib/format'

// Where the amount is picked: the progress, the amounts and the way on to checkout.
// Amount and frequency travel to the checkout in the address.
export default function DonateBox({ c, gifts }: { c: Campaign; gifts?: CampaignDetails['gifts'] }) {
  const { t } = useLocale()
  const paths = usePaths()
  const [amount, setAmount] = useState('50')
  const [frequency, setFrequency] = useState<DonationFrequency>('one_time')
  const v = pct(c)
  const days = daysLeft(c.ends)
  const ended = !isOpen(c)
  const valid = parseAmount(amount)

  const figures = [
    { label: t.raised, value: usd(c.raised) },
    { label: t.goal, value: usd(c.target) },
    { label: t.stillNeeded, value: usd(left(c)) },
  ]

  return (
    <section id="support" aria-labelledby="support-title" className="rounded-[24px] bg-white p-5 shadow-lift ring-1 ring-forest/5 sm:p-6">
      <h2 id="support-title" className="text-xl font-extrabold text-ink">
        {ended ? t.endedShort : t.supportCampaign}
      </h2>
      <p className="mt-1 text-sm text-muted">{ended ? t.endedThanks : t.supportHint}</p>

      <div className="mt-5">
        <p className="flex items-baseline justify-between gap-3">
          <b className="text-3xl leading-none font-extrabold text-ink tabular-nums" dir="ltr">
            {v}%
          </b>
          <span className="text-[13px] text-muted tabular-nums">
            {c.donors !== undefined && t.backers(number(c.donors))}
            {days > 0 && <> · {t.daysLeft(days)}</>}
          </span>
        </p>
        <ProgressBar value={v} label={t.raisedFor(c.title)} className="mt-3 h-3 bg-smoke" color={levelColor(v)} />
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse rounded-xl bg-smoke px-1 py-2.5">
              <dt className="text-[12px] text-muted">{f.label}</dt>
              <dd className="text-[15px] font-extrabold text-ink tabular-nums">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {ended ? (
        <div className="mt-5 rounded-2xl bg-[#fbf3e4] p-4 text-center ring-1 ring-gold/30">
          <span aria-hidden="true" className="mx-auto grid size-12 place-items-center rounded-full bg-white text-gold-ink ring-4 ring-gold/25">
            <Heart weight="fill" className="size-6" />
          </span>
          <p className="mt-3 font-extrabold text-ink">{t.campaignEnded}</p>
          <Button href={paths.campaigns} className="mt-4 w-full justify-between">
            {t.joinNext}
          </Button>
        </div>
      ) : (
        <div className="mt-5 grid gap-4">
          <FrequencyToggle value={frequency} onChange={setFrequency} />
          <AmountPicker value={amount} onChange={setAmount} />
          {giftFor(gifts, valid) && (
            <p aria-live="polite" className="rounded-xl bg-green-pale px-4 py-2.5 text-[14px] leading-relaxed text-forest">
              <b className="text-green-ink">{t.yourImpact}: </b>
              {giftFor(gifts, valid)}
            </p>
          )}
          <Button href={valid ? paths.contribute(c.id, { amount: valid, frequency }) : undefined} disabled={!valid} className="w-full justify-between">
            {valid ? t.contributeAmount(usd(valid)) : t.contributeNow}
          </Button>
        </div>
      )}

      <div className="mt-5 flex justify-center border-t border-line pt-4">
        <ShareButton title={c.title} />
      </div>
    </section>
  )
}

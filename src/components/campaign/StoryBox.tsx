import { SealCheck } from '@phosphor-icons/react'
import type { Campaign } from '@/types/content'
import ProgressBar from '@/components/campaign/ProgressBar'
import ShareButton from '@/components/campaign/ShareButton'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { usd } from '@/lib/campaign'
import { number } from '@/lib/format'

// Side box of a completed campaign: thanks, the figures and the way to the next campaign
export default function StoryBox({ c }: { c: Campaign }) {
  const { t } = useLocale()
  const paths = usePaths()

  const figures = [
    { label: t.raised, value: usd(c.raised) },
    { label: t.goal, value: usd(c.target) },
    ...(c.donors !== undefined ? [{ label: t.contributorsLabel, value: number(c.donors) }] : []),
  ]

  return (
    <section id="support" aria-labelledby="story-title" className="rounded-[24px] bg-linear-to-b from-gold-ink to-[#7a470a] p-5 text-white shadow-lift sm:p-6">
      <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-white text-gold-ink">
        <SealCheck weight="fill" className="size-8" />
      </span>
      <h2 id="story-title" className="mt-4 text-xl leading-snug font-extrabold">
        {t.storyThanksTitle}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-white/85">{t.storyThanksText}</p>

      <ProgressBar value={100} label={t.raisedFor(c.title)} className="mt-5 h-3 bg-white/15" color="#fff3d6" />
      <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col-reverse rounded-xl bg-white/10 px-1 py-2.5">
            <dt className="text-[12px] text-white/80">{f.label}</dt>
            <dd className="text-[15px] font-extrabold tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-3">
        <Button href={paths.campaigns} variant="outline" className="w-full justify-between">
          {t.joinNext}
        </Button>
        <div className="flex justify-center text-white [&_button]:text-white">
          <ShareButton title={c.title} />
        </div>
      </div>
    </section>
  )
}

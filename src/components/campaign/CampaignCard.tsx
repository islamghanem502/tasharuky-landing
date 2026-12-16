import { Users } from '@phosphor-icons/react'
import type { Campaign } from '@/types/content'
import ProgressBar from '@/components/campaign/ProgressBar'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cardShadow, daysLeft, pct, usd } from '@/lib/campaign'
import { number } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { c: Campaign; heading?: 'h2' | 'h3' }

// Open campaign card: photo to the edges, thick bar, the same contribute button as everywhere
export default function CampaignCard({ c, heading: Heading = 'h3' }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const to = paths.campaign(c.id)

  return (
    <article
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-forest/[.05] transition-[translate,box-shadow] duration-300 ease-soft hover:-translate-y-1',
        cardShadow,
      )}
    >
      <div className="relative">
        <img src={c.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
        {days > 0 && <span className="absolute start-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-forest shadow-sm">{t.daysLeft(days)}</span>}
      </div>

      <div className="flex flex-1 flex-col px-5 pt-5 sm:px-6">
        <p className="flex items-center gap-1.5 text-[13px] font-bold text-green-ink">
          <BrandIcon name={c.icon} size={18} />
          {t.category[c.category]}
        </p>
        <Heading className="mt-1.5 line-clamp-2 text-lg leading-snug font-bold text-forest">
          <a href={to} className="transition-colors hover:text-green-ink">
            {c.title}
          </a>
        </Heading>

        <div className="mt-auto pt-5">
          <ProgressBar value={v} label={t.raisedFor(c.title)} className="h-7 bg-forest/[.07]" fill="bg-green-light">
            <span dir="ltr">{v}%</span>
          </ProgressBar>
          <p className="mt-3 flex justify-between gap-3 text-[13px] text-muted">
            <span>
              {t.raised} <b className="text-forest">{usd(c.raised)}</b>
            </span>
            <span>
              {t.goal} <b className="text-forest">{usd(c.target)}</b>
            </span>
          </p>
        </div>
      </div>

      {/* wraps on narrow cards: the button then sits under the count */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 px-5 pb-5 sm:px-6 sm:pb-6">
        {c.donors !== undefined && (
          <p className="flex items-center gap-1.5 text-[13px] text-muted">
            <Users aria-hidden="true" className="size-4 shrink-0" />
            {t.contributors(number(c.donors))}
          </p>
        )}
        <Button href={paths.contribute(c.id)} className="ms-auto">
          {t.contributeNow}
          <span className="sr-only">: {c.title}</span>
        </Button>
      </div>
    </article>
  )
}

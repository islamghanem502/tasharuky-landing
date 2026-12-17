import { Heart } from '@phosphor-icons/react'
import type { Campaign } from '@/types/content'
import EndedBand from '@/components/campaign/EndedBand'
import Liquid from '@/components/campaign/Liquid'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { daysLeft, isOpen, left, pct, usd } from '@/lib/campaign'
import { number } from '@/lib/format'
import { cn } from '@/lib/utils'
import Link from '@/components/shared/Link'

type Props = { c: Campaign; heading?: 'h2' | 'h3' }

// Campaign card: inset photo, a panel with the filling circle, then the contribute button and what is still needed.
// An ended campaign shows its mark and a link to its page instead.
export default function CampaignCard({ c, heading: Heading = 'h3' }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const open = isOpen(c)
  const to = paths.campaign(c.id)

  return (
    <article
      className={cn(
        'group/card flex h-full flex-col rounded-[22px] bg-white p-2 shadow-card ring-1 transition-shadow duration-300 hover:shadow-card-hover',
        open ? 'ring-forest/[.04]' : 'ring-rose/40',
      )}
    >
      {/* photo inset 8px: inner radius 22 - 8 */}
      <div className="photo-sweep relative aspect-[16/10] overflow-hidden rounded-[14px] bg-smoke">
        <img
          src={c.image}
          alt=""
          loading="lazy"
          className={cn(
            'size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04] motion-reduce:transition-none',
            !open && 'saturate-[.6]',
          )}
        />
        <span className="absolute start-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-charcoal">
          <BrandIcon name={c.icon} size={16} className="text-green" />
          {t.category[c.category]}
        </span>
        {open && days > 0 && (
          <span className="absolute end-3 top-3 rounded-lg bg-charcoal/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">{t.daysLeft(days)}</span>
        )}
        {!open && <EndedBand />}
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
        <Heading className="line-clamp-2 text-lg leading-snug font-bold text-charcoal">
          <Link href={to} className="transition-colors hover:text-green-ink">
            {c.title}
          </Link>
        </Heading>

        {/* panel and button pinned to the bottom so cards line up */}
        <div className="mt-auto pt-4">
          <div className={cn('flex items-center gap-3.5 rounded-2xl p-3', open ? 'bg-smoke' : 'bg-rose-pale')}>
            {open ? (
              <Liquid value={v} label={t.raisedPct(v)} />
            ) : (
              <span aria-hidden="true" className="grid size-[84px] shrink-0 place-items-center rounded-full bg-white text-rose-ink ring-4 ring-rose/25">
                <Heart weight="fill" className="size-9" />
              </span>
            )}
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-gray">{t.raised}</p>
              <p className="text-[22px] leading-[1.3] font-extrabold text-charcoal tabular-nums">{usd(c.raised)}</p>
              <p className="text-[13px] text-gray tabular-nums">
                {t.of} {usd(c.target)}
                {c.donors !== undefined && <> · {t.backers(number(c.donors))}</>}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Button href={open ? paths.contribute(c.id) : to} small variant={open ? 'primary' : 'outline'}>
              {open ? t.contributeNow : t.viewDetails}
              <span className="sr-only">: {c.title}</span>
            </Button>
            {open && (
              <p className="text-[13px] text-gray tabular-nums">
                {t.stillNeeded} <b className="text-base font-extrabold text-charcoal">{usd(left(c))}</b>
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

import { SealCheck, Users } from '@phosphor-icons/react'
import type { Campaign } from '@/types/content'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { usd } from '@/lib/campaign'
import { number } from '@/lib/format'
import { cn } from '@/lib/utils'
import Link from '@/components/shared/Link'

type Props = { c: Campaign; heading?: 'h2' | 'h3'; featured?: boolean }

// Completed campaign: its photo with a "completed" mark, what was raised and what it covered.
// `featured` lays it out wide, photo beside the text, from desktop up.
export default function StoryCard({ c, heading: Heading = 'h3', featured }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const to = paths.story(c.id)

  return (
    <article
      className={cn(
        'group/card flex h-full flex-col rounded-[22px] bg-white p-2 shadow-card ring-1 ring-gold/40 transition-shadow duration-300 hover:shadow-card-hover',
        featured && 'lg:flex-row lg:items-stretch lg:p-3',
      )}
    >
      <div
        className={cn(
          'photo-sweep relative aspect-[16/10] overflow-hidden rounded-[14px] bg-smoke',
          featured && 'lg:aspect-auto lg:min-h-[340px] lg:w-[54%] lg:shrink-0 lg:rounded-[18px]',
        )}
      >
        <img
          src={c.image}
          alt=""
          loading={featured ? undefined : 'lazy'}
          className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04] motion-reduce:transition-none"
        />
        <span className="absolute start-3 top-3 z-[2] flex items-center gap-1.5 rounded-lg bg-gold-ink px-2.5 py-1 text-xs font-bold text-white shadow-soft">
          <SealCheck aria-hidden="true" weight="fill" className="size-4" />
          {t.completed} · 100%
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col px-2.5 pt-4 pb-2', featured && 'lg:justify-center lg:px-8 lg:py-6')}>
        <p className="flex items-center gap-1.5 text-[13px] font-semibold text-gold-ink">
          <BrandIcon name={c.icon} size={16} className="text-gold-ink [&_[opacity]]:fill-gold" />
          {t.category[c.category]}
        </p>
        <Heading
          className={cn('mt-1.5 line-clamp-2 text-lg leading-snug font-bold text-charcoal', featured && 'lg:line-clamp-none lg:text-3xl lg:leading-[1.4]')}
        >
          <Link href={to} className="transition-colors hover:text-green-ink">
            {c.title}
          </Link>
        </Heading>
        {c.impact && <p className={cn('mt-2 text-[14.5px] leading-relaxed text-muted', featured && 'lg:text-base')}>{c.impact}</p>}

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3 rounded-2xl bg-cream p-3.5">
            <div>
              <p className="text-[13px] font-semibold text-gray">{t.raised}</p>
              <p className={cn('text-[24px] leading-[1.3] font-extrabold text-gold-ink tabular-nums', featured && 'lg:text-4xl')}>{usd(c.raised)}</p>
            </div>
            {c.donors !== undefined && (
              <p className="flex items-center gap-1.5 text-[13.5px] font-semibold text-charcoal tabular-nums">
                <Users aria-hidden="true" weight="duotone" className="size-5 text-gold-ink" />
                {t.backers(number(c.donors))}
              </p>
            )}
          </div>
          <div className="mt-4">
            <Button href={to} small variant="outline">
              {t.seeImpact}
              <span className="sr-only">: {c.title}</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

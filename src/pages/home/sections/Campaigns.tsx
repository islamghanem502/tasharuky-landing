import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, Users } from '@phosphor-icons/react'
import type { Campaign, Campaigns as CampaignsContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import CampaignCard from '@/components/campaign/CampaignCard'
import ProgressBar from '@/components/campaign/ProgressBar'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cardShadow, daysLeft, levelColor, pct, usd } from '@/lib/campaign'
import { number } from '@/lib/format'
import { cn } from '@/lib/utils'
import { HangingDrops } from '@/components/brand/Illustrations'
import Link from '@/components/shared/Link'

type Props = { campaigns: CampaignsContent; list: Campaign[] }

// Open campaigns: the one nearest its goal large, the rest in a row under it.
// Links go to our own campaign pages only.
export default function Campaigns({ campaigns, list }: Props) {
  const lead = list.reduce((a, b) => (pct(b) > pct(a) ? b : a))
  const rest = list.filter((c) => c !== lead)

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="sheet section-y bg-stone">
      <div className="wrap">
        <p className="eyebrow">{campaigns.lead}</p>
        <h2 id="campaigns-title" className="section-title mt-2">
          {campaigns.title} <Underline className="fill-green-light">{campaigns.accent}</Underline>
        </h2>
        <p className="section-text mt-3">{campaigns.text}</p>

        <Featured c={lead} />

        <Rail>
          {rest.map((c) => (
            <CampaignCard key={c.id} c={c} />
          ))}
        </Rail>
      </div>
    </section>
  )
}

// card width plus the gap
const stepOf = (ul: HTMLUListElement) => {
  const li = ul.firstElementChild as HTMLElement | null
  return li ? li.offsetWidth + parseFloat(getComputedStyle(ul).columnGap) : 1
}

// The other open campaigns in a row that scrolls sideways: arrows on its edges while some are out of view,
// and a dot for each place the row can stop at
function Rail({ children }: { children: ReactNode[] }) {
  const { dir, t } = useLocale()
  const paths = usePaths()
  const reduce = useReducedMotion()
  const rail = useRef<HTMLUListElement>(null)
  const [state, setState] = useState({ page: 0, pages: 1 })

  // which place the row is at, and how many there are; RTL: scrollLeft goes negative
  const count = children.length
  useEffect(() => {
    const ul = rail.current
    if (!ul) return
    const track = () => {
      const step = stepOf(ul)
      const shown = Math.max(1, Math.round((ul.clientWidth - parseFloat(getComputedStyle(ul).paddingInlineStart) * 2) / step))
      const pages = Math.max(1, count - shown + 1)
      const page = Math.min(pages - 1, Math.round(Math.abs(ul.scrollLeft) / step))
      setState((cur) => (cur.page === page && cur.pages === pages ? cur : { page, pages }))
    }
    track()
    ul.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      ul.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [count])

  const goTo = (page: number) => {
    const ul = rail.current
    if (!ul) return
    ul.scrollTo({ left: (dir === 'rtl' ? -1 : 1) * page * stepOf(ul), behavior: reduce ? 'auto' : 'smooth' })
  }
  const { page, pages } = state

  return (
    <div className="mt-10 sm:mt-12">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h3 className="text-lg font-bold text-ink sm:text-xl">{t.otherCampaigns}</h3>
        <Link
          href={paths.campaigns}
          className="inline-flex items-center gap-2 text-[15px] font-semibold whitespace-nowrap text-ink underline decoration-ink/25 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-green"
        >
          {t.allCampaigns}
          <ArrowLeft aria-hidden="true" weight="bold" className="size-4 ltr:rotate-180" />
        </Link>
      </div>

      <div className="relative">
        <ul
          ref={rail}
          id="open-campaigns"
          className="no-scrollbar relative -mx-(--gutter) mt-5 flex [mask-image:linear-gradient(to_right,transparent,black_var(--gutter),black_calc(100%-var(--gutter)),transparent)] snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pt-1 pb-7 sm:gap-5 lg:gap-6"
        >
          {children.map((card, i) => (
            <li key={i} className="w-[84%] max-w-[340px] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-3rem)/3)]">
              {card}
            </li>
          ))}
        </ul>

        {/* arrows on the edges, over the photos */}
        {pages > 1 && (
          <>
            <Flip label={t.prevCampaign} hidden={page === 0} onClick={() => goTo(page - 1)} className="start-0 sm:-start-5" />
            <Flip label={t.nextCampaign} next hidden={page >= pages - 1} onClick={() => goTo(page + 1)} className="end-0 sm:-end-5" />
          </>
        )}
      </div>

      {pages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1} / ${pages}`}
              aria-current={i === page ? 'true' : undefined}
              aria-controls="open-campaigns"
              onClick={() => goTo(i)}
              className="grid h-6 place-items-center px-0.5"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'block h-2 rounded-full transition-all duration-300 ease-soft',
                  i === page ? 'w-6 bg-green' : 'w-2 bg-charcoal/20 hover:bg-charcoal/40',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

type FlipProps = { label: string; next?: boolean; hidden: boolean; onClick: () => void; className: string }

// Round arrow button on the edge of the row, mirrored by direction; it fades out at the row's end
function Flip({ label, next, hidden, onClick, className }: FlipProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls="open-campaigns"
      disabled={hidden}
      onClick={onClick}
      className={cn(
        'absolute top-[calc(50%-1.25rem)] z-10 grid size-12 max-sm:hidden -translate-y-1/2 place-items-center rounded-full bg-green text-white shadow-lift ring-4 ring-white transition-[opacity,scale,background-color] duration-300 hover:scale-105 hover:bg-green-ink active:scale-95 disabled:pointer-events-none disabled:opacity-0',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn('size-5 fill-none stroke-current', next ? 'ltr:rotate-180' : 'rtl:rotate-180')}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 6 8.5 12l6 6" />
      </svg>
    </button>
  )
}

// The open campaign nearest its goal, large on the dark green
function Featured({ c }: { c: Campaign }) {
  const { t } = useLocale()
  const paths = usePaths()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const to = paths.campaign(c.id)

  return (
    <article
      className={cn(
        'group/card mt-8 grid overflow-hidden rounded-[28px] panel-deep text-white [&_:focus-visible]:outline-white sm:mt-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]',
        cardShadow,
      )}
    >
      <div className="photo-sweep relative min-h-[200px] sm:min-h-[260px]">
        <img
          src={c.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04] motion-reduce:transition-none"
        />
        {days > 0 && <span className="absolute start-4 top-4 rounded-lg bg-white px-3 py-1 text-xs font-bold text-charcoal">{t.daysLeft(days)}</span>}
      </div>

      <div className="relative isolate flex flex-col p-6 sm:p-7 lg:p-8">
        <HangingDrops className="absolute end-[6%] top-0 -z-10 w-[30%] max-w-[150px] origin-top text-white/[.07] motion-safe:animate-sway" />
        <p className="flex items-center gap-2 text-sm font-semibold text-white/75">
          <BrandIcon name={c.icon} size={20} />
          {t.category[c.category]}
        </p>
        <h3 className="mt-2 text-[clamp(1.25rem,2vw,1.65rem)] leading-snug font-bold">
          <Link href={to} className="transition-colors hover:text-white/80">
            {c.title}
          </Link>
        </h3>

        <div className="mt-auto pt-6">
          <p className="flex items-baseline justify-between gap-3">
            <b className="text-[36px] leading-none tabular-nums" dir="ltr">
              {v}%
            </b>
            <span className="text-sm text-white/70">
              <b className="text-white">{usd(c.raised)}</b> {t.of} {usd(c.target)}
            </span>
          </p>
          <ProgressBar value={v} label={t.raisedFor(c.title)} className="mt-3 h-3 bg-white/15" color={levelColor(v)} />
          {c.donors !== undefined && (
            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-white/70">
              <Users aria-hidden="true" className="size-4" />
              {t.backers(number(c.donors))}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={paths.contribute(c.id)}>
              {t.contributeNow}
              <span className="sr-only">: {c.title}</span>
            </Button>
            <Link
              href={to}
              className="text-[15px] font-semibold underline decoration-white/35 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-white"
            >
              {t.details}
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

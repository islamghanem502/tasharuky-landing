import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, Users } from '@phosphor-icons/react'
import type { Campaign, Campaigns as CampaignsContent, IconName } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { money, number } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { campaigns: CampaignsContent; giving: string }

// bar color by what the campaign gives
const tones: Partial<Record<IconName, string>> = { water: 'bg-mint', food: 'bg-mustard', support: 'bg-coral' }
const tone = (c: Campaign) => tones[c.icon] ?? 'bg-green-light'

const pct = (c: Campaign) => Math.min(100, Math.round((c.raised / c.target) * 100))
const usd = (n: number) => money(Math.round(n))
// a sample has no page yet: it opens the campaign list
const page = (giving: string, c: Campaign) => (c.sample ? `${giving}/campaigns` : `${giving}/campaign/${c.id}`)

// whole days until the last day; 0 once it has passed
function daysLeft(ends?: string) {
  if (!ends) return 0
  return Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5))
}

const shadow = 'shadow-[0_2px_6px_rgb(7_58_47/0.05),0_30px_60px_-32px_rgb(7_58_47/0.55)]'

// Open campaigns from the giving platform: the one nearest its goal large, the rest as cards under it.
// Every button goes to the platform, where the payment happens.
export default function Campaigns({ campaigns, giving }: Props) {
  const lead = campaigns.open.filter((c) => !c.sample).reduce((a, b) => (pct(b) > pct(a) ? b : a)) // a real one
  const rest = campaigns.open.filter((c) => c !== lead)

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y bg-white">
      <div className="wrap">
        <p className="flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
          {campaigns.lead}
        </p>
        <h2 id="campaigns-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {campaigns.title} <Underline className="fill-orange">{campaigns.accent}</Underline>
        </h2>
        <p className="mt-4 max-w-[36em] text-[15px] text-muted sm:text-base">{campaigns.text}</p>

        <Featured c={lead} giving={giving} />

        <Rail giving={giving}>
          {rest.map((c) => (
            <Card key={c.id} c={c} giving={giving} />
          ))}
        </Rail>
      </div>
    </section>
  )
}

// The other open campaigns in a row that scrolls sideways, with arrows while some are out of view
function Rail({ giving, children }: { giving: string; children: ReactNode[] }) {
  const { dir, t } = useLocale()
  const reduce = useReducedMotion()
  const rail = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true }) // arrows stay hidden until measured

  // RTL: scrollLeft goes negative
  const track = () => {
    const ul = rail.current
    if (!ul) return
    const x = Math.abs(ul.scrollLeft)
    setEdge({ start: x < 4, end: x > ul.scrollWidth - ul.clientWidth - 4 })
  }
  useEffect(() => {
    track()
    window.addEventListener('resize', track)
    return () => window.removeEventListener('resize', track)
  }, [])

  const go = (by: 1 | -1) => {
    const ul = rail.current
    const li = ul?.firstElementChild as HTMLElement | null
    if (!ul || !li) return
    const step = li.offsetWidth + parseFloat(getComputedStyle(ul).columnGap)
    ul.scrollBy({ left: (dir === 'rtl' ? -by : by) * step, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="mt-10 sm:mt-12">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h3 className="text-lg font-bold text-forest sm:text-xl">{t.otherCampaigns}</h3>
        <div className="flex items-center gap-4">
          <a
            href={`${giving}/campaigns`}
            className="inline-flex items-center gap-2 text-[15px] font-semibold whitespace-nowrap text-forest underline decoration-forest/25 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-orange"
          >
            {t.allCampaigns}
            <ArrowLeft aria-hidden="true" weight="bold" className="size-4 ltr:rotate-180" />
          </a>
          {!(edge.start && edge.end) && (
            <div className="flex gap-2">
              <Flip label={t.prevCampaign} disabled={edge.start} onClick={() => go(-1)} />
              <Flip label={t.nextCampaign} next disabled={edge.end} onClick={() => go(1)} />
            </div>
          )}
        </div>
      </div>

      <ul
        ref={rail}
        id="open-campaigns"
        onScroll={track}
        className="no-scrollbar relative -mx-(--gutter) mt-5 -mb-8 flex [mask-image:linear-gradient(to_right,transparent,black_var(--gutter),black_calc(100%-var(--gutter)),transparent)] snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pt-1 pb-16 sm:gap-5 lg:gap-6"
      >
        {children.map((card, i) => (
          <li key={i} className="w-[84%] max-w-[340px] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-3rem)/3)]">
            {card}
          </li>
        ))}
      </ul>
    </div>
  )
}

type FlipProps = { label: string; next?: boolean; disabled: boolean; onClick: () => void }

// Round arrow button, mirrored by direction
function Flip({ label, next, disabled, onClick }: FlipProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls="open-campaigns"
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full bg-white text-forest shadow-soft ring-1 ring-forest/10 transition-[opacity,scale] active:scale-95 disabled:opacity-35"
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

// Progress bar that fills when seen; a real <progress> for screen readers
function Bar({ value, label, className, fill, children }: { value: number; label: string; className: string; fill: string; children?: ReactNode }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  return (
    <div ref={ref} className="relative">
      <progress className="sr-only" value={value} max={100} aria-label={label} />
      <div aria-hidden="true" className={cn('relative overflow-hidden rounded-full', className)}>
        <div
          className={cn('h-full rounded-full transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none', fill)}
          style={{ width: seen ? `${value}%` : 0 }}
        />
        {children && <b className="absolute inset-0 grid place-items-center text-[13px] text-forest">{children}</b>}
      </div>
    </div>
  )
}

// The open campaign nearest its goal, large on the dark green
function Featured({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const to = page(giving, c)

  return (
    <article
      className={cn(
        'mt-8 grid overflow-hidden rounded-[32px] bg-forest text-white [&_:focus-visible]:outline-orange sm:mt-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]',
        shadow,
      )}
    >
      <div className="relative min-h-[240px] sm:min-h-[300px]">
        <img src={c.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        {days > 0 && <span className="absolute start-4 top-4 rounded-full bg-orange px-3 py-1 text-xs font-bold text-forest-deep">{t.daysLeft(days)}</span>}
      </div>

      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <p className="flex items-center gap-2 text-sm font-bold text-green-light">
          <BrandIcon name={c.icon} size={20} />
          {t.category[c.category]}
        </p>
        <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,2rem)] leading-snug font-bold">
          <a href={to} className="transition-colors hover:text-green-light">
            {c.title}
          </a>
        </h3>
        {c.virtue && (
          <p className="mt-3">
            <span className="font-naskh text-lg font-bold text-green-light">{t.quote(c.virtue.text)}</span>
            <span className="mt-1 block text-xs text-white/55">{c.virtue.source}</span>
          </p>
        )}

        <div className="mt-auto pt-7">
          <p className="flex items-baseline justify-between gap-3">
            <b className="text-[44px] leading-none tabular-nums" dir="ltr">
              {v}%
            </b>
            <span className="text-sm text-white/70">
              <b className="text-white">{usd(c.raised)}</b> {t.of} {usd(c.target)}
            </span>
          </p>
          <Bar value={v} label={t.raisedFor(c.title)} className="mt-3 h-4 bg-white/15" fill="bg-orange" />
          {c.donors !== undefined && (
            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-white/70">
              <Users aria-hidden="true" className="size-4" />
              {t.contributors(number(c.donors))}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={`${to}/donation`}>
              {t.contributeNow}
              <span className="sr-only">: {c.title}</span>
            </Button>
            <a
              href={to}
              className="text-[15px] font-semibold underline decoration-white/35 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-orange"
            >
              {t.details}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

// Another open campaign: photo to the edges, thick bar, the same contribute button as everywhere
function Card({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const to = page(giving, c)

  return (
    <article
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-forest/[.05] transition-[translate,box-shadow] duration-300 ease-soft hover:-translate-y-1',
        shadow,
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
        <h3 className="mt-1.5 line-clamp-2 text-lg leading-snug font-bold text-forest">
          <a href={to} className="transition-colors hover:text-green-ink">
            {c.title}
          </a>
        </h3>

        <div className="mt-auto pt-5">
          <Bar value={v} label={t.raisedFor(c.title)} className="h-7 bg-forest/[.07]" fill={tone(c)}>
            <span dir="ltr">{v}%</span>
          </Bar>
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

      <div className="mt-5 flex items-center justify-between gap-3 px-5 pb-5 sm:px-6 sm:pb-6">
        {c.donors !== undefined && (
          <p className="flex items-center gap-1.5 text-[13px] text-muted">
            <Users aria-hidden="true" className="size-4 shrink-0" />
            {t.contributors(number(c.donors))}
          </p>
        )}
        <Button href={`${to}/donation`} className="ms-auto">
          {t.contributeNow}
          <span className="sr-only">: {c.title}</span>
        </Button>
      </div>
    </article>
  )
}

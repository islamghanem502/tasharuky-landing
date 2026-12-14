import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, Check, LockSimple, Receipt, SealCheck, Users } from '@phosphor-icons/react'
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

// card color by what the campaign gives
const tones: Partial<Record<IconName, string>> = { water: 'bg-mint', food: 'bg-mustard', support: 'bg-coral' }
const tone = (c: Campaign) => tones[c.icon] ?? 'bg-green-light'

const pct = (c: Campaign) => Math.min(100, Math.round((c.raised / c.target) * 100))
const usd = (n: number) => money(Math.round(n))

// whole days until the last day; 0 once it has passed
function daysLeft(ends?: string) {
  if (!ends) return 0
  return Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5))
}

// Campaigns from the giving platform: the open one nearest its goal large and dark, the rest beside it,
// then a row of completed ones. Every button goes to the platform, where the payment happens.
export default function Campaigns({ campaigns, giving }: Props) {
  const { t } = useLocale()
  const lead = campaigns.open.reduce((a, b) => (pct(b) > pct(a) ? b : a))
  const rest = campaigns.open.filter((c) => c !== lead)
  const trust = [SealCheck, LockSimple, Receipt]

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y bg-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
              {campaigns.lead}
            </p>
            <h2 id="campaigns-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
              {campaigns.title} <Underline className="fill-orange">{campaigns.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[36em] text-[15px] text-muted sm:text-base">{campaigns.text}</p>
          </div>
          <TextLink href={`${giving}/campaigns`} className="max-sm:hidden">
            {t.allCampaigns}
          </TextLink>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] xl:gap-5">
          <Featured c={lead} giving={giving} />

          <div className="flex flex-col gap-3 sm:gap-4">
            <ul className="grid gap-3 sm:gap-4 lg:grid-cols-2 xl:grid-cols-1">
              {rest.map((c) => (
                <li key={c.id}>
                  <Row c={c} giving={giving} />
                </li>
              ))}
            </ul>
            {/* the platform's promises */}
            <ul className="mt-auto grid grid-cols-3 divide-x divide-forest/10 rounded-[20px] bg-paper py-3.5 text-center">
              {t.trust.map((label, i) => {
                const Icon = trust[i]
                return (
                  <li key={label} className="flex flex-col items-center gap-1.5 px-2 text-xs/snug font-semibold text-forest sm:text-[13px]">
                    <Icon aria-hidden="true" weight="duotone" className="size-6 text-green-ink" />
                    {label}
                  </li>
                )
              })}
            </ul>
            <TextLink href={`${giving}/campaigns`} className="self-center sm:hidden">
              {t.allCampaigns}
            </TextLink>
          </div>
        </div>

        <Done done={campaigns.done} giving={giving} />
      </div>
    </section>
  )
}

// Underlined link with a forward arrow
function TextLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center gap-2 text-[15px] font-semibold text-forest underline decoration-forest/25 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-orange',
        className,
      )}
    >
      {children}
      <ArrowLeft aria-hidden="true" weight="bold" className="size-4 ltr:rotate-180" />
    </a>
  )
}

// Progress bar that fills when seen; a real <progress> for screen readers
function Bar({ value, label, className, fill }: { value: number; label: string; className: string; fill: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  return (
    <div ref={ref}>
      <progress className="sr-only" value={value} max={100} aria-label={label} />
      <div aria-hidden="true" className={cn('overflow-hidden rounded-full', className)}>
        <div
          className={cn('h-full rounded-full transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none', fill)}
          style={{ width: seen ? `${value}%` : 0 }}
        />
      </div>
    </div>
  )
}

// The open campaign nearest its goal, large on the dark green
function Featured({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const page = `${giving}/campaign/${c.id}`

  return (
    <article className="grid overflow-hidden rounded-[28px] bg-forest text-white [&_:focus-visible]:outline-orange sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="relative min-h-[220px]">
        <img src={c.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        {days > 0 && <span className="absolute start-4 top-4 rounded-full bg-orange px-3 py-1 text-xs font-bold text-forest-deep">{t.daysLeft(days)}</span>}
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <p className="flex items-center gap-2 text-sm font-bold text-green-light">
          <BrandIcon name={c.icon} size={20} />
          {t.category[c.category]}
        </p>
        <h3 className="mt-2 text-[clamp(1.35rem,2.1vw,1.75rem)] leading-snug font-bold">
          <a href={page} className="transition-colors hover:text-green-light">
            {c.title}
          </a>
        </h3>
        {c.virtue && (
          <p className="mt-3">
            <span className="font-naskh text-lg font-bold text-green-light">{t.quote(c.virtue.text)}</span>
            <span className="mt-1 block text-xs text-white/55">{c.virtue.source}</span>
          </p>
        )}

        <div className="mt-auto pt-6">
          <p className="flex items-baseline justify-between gap-3">
            <b className="text-[40px] leading-none tabular-nums" dir="ltr">
              {v}%
            </b>
            <span className="text-sm text-white/70">
              <b className="text-white">{usd(c.raised)}</b> {t.of} {usd(c.target)}
            </span>
          </p>
          <Bar value={v} label={t.raisedFor(c.title)} className="mt-3 h-2.5 bg-white/15" fill="bg-orange" />
          {c.donors !== undefined && (
            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-white/70">
              <Users aria-hidden="true" className="size-4" />
              {t.contributors(number(c.donors))}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={`${page}/donation`}>{t.contributeNow}</Button>
            <a
              href={page}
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

// Another open campaign, in a short row
function Row({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const page = `${giving}/campaign/${c.id}`

  return (
    <article className="flex items-center gap-3.5 rounded-[20px] bg-white p-2.5 pe-3.5 shadow-[0_1px_3px_rgb(7_58_47/0.06),0_18px_36px_-26px_rgb(7_58_47/0.5)] sm:gap-4 sm:pe-4">
      <img src={c.image} alt="" loading="lazy" className="size-20 shrink-0 rounded-[14px] object-cover sm:size-24" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-muted">
          <span aria-hidden="true" className={cn('size-2 rounded-full', tone(c))} />
          {t.category[c.category]}
          {days > 0 && <> · {t.daysLeft(days)}</>}
        </p>
        <h3 className="mt-1 line-clamp-2 text-[15px] leading-snug font-bold text-forest sm:text-base">
          <a href={page} className="transition-colors hover:text-green-ink">
            {c.title}
          </a>
        </h3>
        <Bar value={v} label={t.raisedFor(c.title)} className="mt-2 h-1.5 bg-forest/[.07]" fill={tone(c)} />
        <p className="mt-1.5 text-[13px] text-muted">
          <b className="text-forest">{usd(c.raised)}</b> {t.of} {usd(c.target)} ·{' '}
          <b className="text-forest" dir="ltr">
            {v}%
          </b>
        </p>
      </div>
      <a
        href={`${page}/donation`}
        aria-label={t.contributeTo(c.title)}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-orange text-forest-deep shadow-[0_8px_18px_-8px_color-mix(in_oklab,var(--color-orange)_90%,transparent)] transition-transform duration-300 ease-soft hover:scale-110"
      >
        <ArrowLeft aria-hidden="true" weight="bold" className="size-5 ltr:rotate-180" />
      </a>
    </article>
  )
}

// Completed campaigns: arch cards in a row that scrolls, with arrows
function Done({ done, giving }: { done: CampaignsContent['done']; giving: string }) {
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
    <div className="mt-16 sm:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            {done.lead}
          </p>
          <h3 className="mt-1.5 text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-bold text-forest">{done.title}</h3>
        </div>
        <div className="flex items-center gap-4">
          <TextLink href={`${giving}/campaigns/completed`}>{t.allStories}</TextLink>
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
        id="done-campaigns"
        onScroll={track}
        className="no-scrollbar -mx-(--gutter) mt-6 flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pt-2 pb-6 sm:mx-0 sm:scroll-px-0 sm:gap-5 sm:px-0"
      >
        {done.items.map((c) => (
          <li
            key={c.id}
            className="w-[76%] max-w-[300px] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
          >
            <DoneCard c={c} giving={giving} />
          </li>
        ))}
      </ul>
    </div>
  )
}

// A completed campaign: its photo in an arch over its color, a check where it meets the card
function DoneCard({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  return (
    <article className="flex h-full flex-col rounded-[24px] bg-white p-2 shadow-[0_1px_3px_rgb(7_58_47/0.06),0_20px_40px_-28px_rgb(7_58_47/0.55)]">
      <div className={cn('relative rounded-[18px] px-5 pt-5', tone(c))}>
        <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-t-full object-cover" />
        <span className="absolute inset-x-0 -bottom-6 mx-auto grid size-12 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgb(1_34_25/0.5)]">
          <Check aria-hidden="true" weight="bold" className="size-6 text-green-ink" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-9 pb-3 text-center">
        <p className="text-xs font-bold text-green-ink">
          {t.completed} · <span dir="ltr">100%</span>
        </p>
        <h4 className="mt-1.5 line-clamp-2 leading-snug font-bold text-forest">{c.title}</h4>
        <p className="mt-2 text-[13px] text-muted">
          <b className="text-forest">{usd(c.raised)}</b> {t.of} {usd(c.target)}
        </p>
        <a
          href={`${giving}/campaign/${c.id}`}
          className="mt-auto inline-flex items-center gap-1.5 self-center pt-4 text-sm font-semibold text-forest underline decoration-forest/25 underline-offset-[6px] transition-colors hover:decoration-orange"
        >
          {t.seeImpact}
          <ArrowLeft aria-hidden="true" weight="bold" className="size-3.5 ltr:rotate-180" />
        </a>
      </div>
    </article>
  )
}

type FlipProps = { label: string; next?: boolean; disabled: boolean; onClick: () => void }

// Round arrow button, mirrored by direction
function Flip({ label, next, disabled, onClick }: FlipProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls="done-campaigns"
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

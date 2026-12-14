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

// Campaigns from the giving platform: open ones first, then the completed ones.
// Every button goes to the platform, where the payment happens.
export default function Campaigns({ campaigns, giving }: Props) {
  const { t } = useLocale()
  const trust = [SealCheck, LockSimple, Receipt]

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y bg-white">
      <div className="wrap">
        <Rail
          id="open-campaigns"
          head={
            <Head lead={campaigns.lead} text={campaigns.text}>
              <h2 id="campaigns-title" className="text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
                {campaigns.title} <Underline className="fill-orange">{campaigns.accent}</Underline>
              </h2>
            </Head>
          }
          more={{ href: `${giving}/campaigns`, label: t.allCampaigns }}
          item="w-[84%] max-w-[340px] sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-2.5rem)/3)]"
        >
          {campaigns.open.map((c) => (
            <Card key={c.id} c={c} giving={giving} />
          ))}
        </Rail>

        {/* the platform's promises */}
        <ul className="-mt-2 grid grid-cols-3 divide-x divide-forest/10 rounded-[20px] bg-paper py-3.5 text-center sm:py-4">
          {t.trust.map((label, i) => {
            const Icon = trust[i]
            return (
              <li
                key={label}
                className="flex flex-col items-center justify-center gap-1.5 px-2 text-xs/snug font-semibold text-forest sm:flex-row sm:gap-2.5 sm:text-sm"
              >
                <Icon aria-hidden="true" weight="duotone" className="size-6 shrink-0 text-green-ink" />
                {label}
              </li>
            )
          })}
        </ul>

        <Rail
          id="done-campaigns"
          className="mt-14 sm:mt-16"
          head={
            <Head lead={campaigns.done.lead}>
              <h3 className="text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-bold text-forest">{campaigns.done.title}</h3>
            </Head>
          }
          more={{ href: `${giving}/campaigns/completed`, label: t.allStories }}
          item="w-[76%] max-w-[300px] sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
        >
          {campaigns.done.items.map((c) => (
            <Card key={c.id} c={c} giving={giving} done />
          ))}
        </Rail>
      </div>
    </section>
  )
}

// Small orange-dot line over a heading, with an optional paragraph
function Head({ lead, text, children }: { lead: string; text?: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
        {lead}
      </p>
      {children}
      {text && <p className="mt-3 max-w-[36em] text-[15px] text-muted sm:text-base">{text}</p>}
    </div>
  )
}

// Underlined link with a forward arrow
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 text-[15px] font-semibold whitespace-nowrap text-forest underline decoration-forest/25 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-orange"
    >
      {children}
      <ArrowLeft aria-hidden="true" weight="bold" className="size-4 ltr:rotate-180" />
    </a>
  )
}

type RailProps = {
  id: string
  head: ReactNode
  more: { href: string; label: string }
  item: string // width of each card
  className?: string
  children: ReactNode[]
}

// Cards in a row that scrolls, with arrows that hide when all of them fit
function Rail({ id, head, more, item, className, children }: RailProps) {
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
    <div className={className}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        {head}
        <div className="flex items-center gap-4">
          <TextLink href={more.href}>{more.label}</TextLink>
          {!(edge.start && edge.end) && (
            <div className="flex gap-2">
              <Flip controls={id} label={t.prevCampaign} disabled={edge.start} onClick={() => go(-1)} />
              <Flip controls={id} label={t.nextCampaign} next disabled={edge.end} onClick={() => go(1)} />
            </div>
          )}
        </div>
      </div>

      <ul
        ref={rail}
        id={id}
        onScroll={track}
        className="no-scrollbar -mx-(--gutter) mt-6 flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pt-2 pb-10 sm:mx-0 sm:mt-8 sm:scroll-px-0 sm:gap-5 sm:px-0"
      >
        {children.map((card, i) => (
          <li key={i} className={cn('shrink-0 snap-start', item)}>
            {card}
          </li>
        ))}
      </ul>
    </div>
  )
}

// Thick bar that fills when seen, its figure inside; a real <progress> for screen readers
function Bar({ value, label, fill, text }: { value: number; label: string; fill: string; text: ReactNode }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  return (
    <div ref={ref} className="relative">
      <progress className="sr-only" value={value} max={100} aria-label={label} />
      <div aria-hidden="true" className="relative h-7 overflow-hidden rounded-full bg-forest/[.07]">
        <div
          className={cn('h-full rounded-full transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none', fill)}
          style={{ width: seen ? `${value}%` : 0 }}
        />
        <b className="absolute inset-0 grid place-items-center text-[13px] text-forest">
          <span>{text}</span>
        </b>
      </div>
    </div>
  )
}

// A campaign: its photo in an arch over its color, its sign where the photo meets the card.
// Open ones end with the contribute button, completed ones with a link to what was done.
function Card({ c, giving, done }: { c: Campaign; giving: string; done?: boolean }) {
  const { t } = useLocale()
  const v = done ? 100 : pct(c)
  const days = done ? 0 : daysLeft(c.ends)
  const page = `${giving}/campaign/${c.id}`
  const Title = done ? 'h4' : 'h3' // completed cards sit under an h3

  return (
    <article className="flex h-full flex-col rounded-[24px] bg-white p-2 shadow-[0_1px_3px_rgb(7_58_47/0.06),0_22px_44px_-28px_rgb(7_58_47/0.55)]">
      <div className={cn('relative rounded-[18px] px-6 pt-6', tone(c))}>
        <img src={c.image} alt="" loading="lazy" className="aspect-[5/4] w-full rounded-t-full object-cover" />
        {days > 0 && (
          <span className="absolute start-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-forest shadow-sm">{t.daysLeft(days)}</span>
        )}
        <span className="absolute inset-x-0 -bottom-7 mx-auto grid size-14 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgb(1_34_25/0.5)]">
          {done ? <Check aria-hidden="true" weight="bold" className="size-7 text-green-ink" /> : <BrandIcon name={c.icon} size={28} />}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pt-10 pb-3 text-center">
        <p className="text-xs font-bold text-green-ink">{t.category[c.category]}</p>
        <Title className={cn('mt-1.5 line-clamp-2 leading-snug font-bold text-forest', done ? 'text-base' : 'text-lg')}>
          <a href={page} className="transition-colors hover:text-green-ink">
            {c.title}
          </a>
        </Title>
        {c.donors !== undefined && (
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[13px] text-muted">
            <Users aria-hidden="true" className="size-4" />
            {t.contributors(number(c.donors))}
          </p>
        )}

        <div className="mt-auto pt-5">
          <Bar
            value={v}
            label={t.raisedFor(c.title)}
            fill={tone(c)}
            text={
              <>
                {done && `${t.completed} · `}
                <span dir="ltr">{v}%</span>
              </>
            }
          />
          <p className="mt-2.5 text-[13px] text-muted">
            <b className="text-forest">{usd(c.raised)}</b> {t.of} {usd(c.target)}
          </p>
        </div>

        {done ? (
          <a
            href={page}
            className="mt-4 inline-flex h-10 items-center justify-center gap-1.5 self-center text-sm font-semibold text-forest underline decoration-forest/25 underline-offset-[6px] transition-colors hover:decoration-orange"
          >
            {t.seeImpact}
            <ArrowLeft aria-hidden="true" weight="bold" className="size-3.5 ltr:rotate-180" />
          </a>
        ) : (
          <Button href={`${page}/donation`} small className="mt-4 w-full justify-between">
            {t.contributeNow}
            <span className="sr-only">: {c.title}</span>
          </Button>
        )}
      </div>
    </article>
  )
}

type FlipProps = { controls: string; label: string; next?: boolean; disabled: boolean; onClick: () => void }

// Round arrow button, mirrored by direction
function Flip({ controls, label, next, disabled, onClick }: FlipProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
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

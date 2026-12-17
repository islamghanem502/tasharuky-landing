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

type Props = { campaigns: CampaignsContent; list: Campaign[] }

// Open campaigns: the one nearest its goal large, the rest in a row under it.
// Links go to our own campaign pages only.
export default function Campaigns({ campaigns, list }: Props) {
  const lead = list.filter((c) => !c.sample).reduce((a, b) => (pct(b) > pct(a) ? b : a)) // a real one
  const rest = list.filter((c) => c !== lead)

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="relative section-y">
      {/* rain drops hanging from the section's top edge, beside the heading */}
      <HangingDrops className="pointer-events-none absolute end-[max(var(--gutter),calc(50%-600px))] top-0 w-[170px] text-forest/[.08] max-lg:hidden xl:w-[200px]" />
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

// The other open campaigns in a row that scrolls sideways, with arrows while some are out of view
function Rail({ children }: { children: ReactNode[] }) {
  const { dir, t } = useLocale()
  const paths = usePaths()
  const reduce = useReducedMotion()
  const rail = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true }) // arrows stay hidden until measured
  const [dragging, setDragging] = useState(false)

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

  // mouse: drag the row sideways; a drag does not count as a click on a card
  useEffect(() => {
    const ul = rail.current
    if (!ul) return
    let from: { x: number; left: number; moved: boolean } | null = null
    let dragged = false
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      from = { x: e.clientX, left: ul.scrollLeft, moved: false }
      dragged = false
    }
    const move = (e: PointerEvent) => {
      if (!from) return
      const dx = e.clientX - from.x
      if (!from.moved && Math.abs(dx) > 6) {
        from.moved = dragged = true
        ul.setPointerCapture(e.pointerId)
        setDragging(true)
      }
      if (from.moved) ul.scrollLeft = from.left - dx
    }
    const up = () => {
      from = null
      setDragging(false) // snapping comes back and settles on a card
    }
    const click = (e: MouseEvent) => {
      if (dragged) {
        e.preventDefault()
        e.stopPropagation()
        dragged = false
      }
    }
    const noDrag = (e: DragEvent) => e.preventDefault() // no ghost image of a photo or link
    ul.addEventListener('pointerdown', down)
    ul.addEventListener('pointermove', move)
    ul.addEventListener('pointerup', up)
    ul.addEventListener('pointercancel', up)
    ul.addEventListener('click', click, true)
    ul.addEventListener('dragstart', noDrag)
    return () => {
      ul.removeEventListener('pointerdown', down)
      ul.removeEventListener('pointermove', move)
      ul.removeEventListener('pointerup', up)
      ul.removeEventListener('pointercancel', up)
      ul.removeEventListener('click', click, true)
      ul.removeEventListener('dragstart', noDrag)
    }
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
            href={paths.campaigns}
            className="inline-flex items-center gap-2 text-[15px] font-semibold whitespace-nowrap text-forest underline decoration-forest/25 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-green"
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
        className={cn(
          'no-scrollbar relative -mx-(--gutter) mt-5 -mb-8 flex [mask-image:linear-gradient(to_right,transparent,black_var(--gutter),black_calc(100%-var(--gutter)),transparent)] snap-x scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pt-1 pb-16 sm:gap-5 lg:gap-6',
          dragging ? 'cursor-grabbing snap-none select-none' : 'snap-mandatory lg:cursor-grab',
        )}
      >
        {children.map((card, i) => (
          <li
            key={i}
            className="w-[78%] max-w-[300px] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]"
          >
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
        'mt-8 grid overflow-hidden rounded-[28px] bg-forest text-white [&_:focus-visible]:outline-white sm:mt-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]',
        cardShadow,
      )}
    >
      <div className="relative min-h-[200px] sm:min-h-[260px]">
        <img src={c.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        {days > 0 && <span className="absolute start-4 top-4 rounded-lg bg-white px-3 py-1 text-xs font-bold text-charcoal">{t.daysLeft(days)}</span>}
      </div>

      <div className="flex flex-col p-6 sm:p-7 lg:p-8">
        <p className="flex items-center gap-2 text-sm font-semibold text-white/75">
          <BrandIcon name={c.icon} size={20} />
          {t.category[c.category]}
        </p>
        <h3 className="mt-2 text-[clamp(1.25rem,2vw,1.65rem)] leading-snug font-bold">
          <a href={to} className="transition-colors hover:text-white/80">
            {c.title}
          </a>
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
              {t.contributors(number(c.donors))}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={paths.contribute(c.id)}>
              {t.contributeNow}
              <span className="sr-only">: {c.title}</span>
            </Button>
            <a
              href={to}
              className="text-[15px] font-semibold underline decoration-white/35 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-white"
            >
              {t.details}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

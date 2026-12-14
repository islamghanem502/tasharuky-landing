import { useRef, useState } from 'react'
import { Users } from '@phosphor-icons/react'
import type { Project, Projects as ProjectsContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { money, number } from '@/lib/format'
import { cn } from '@/lib/utils'
import { torn } from '@/lib/torn'

type Props = { projects: ProjectsContent }

const strip = torn({ left: true, right: true }, { seed: 7, depth: 5, steps: 10 })

// Projects: a scroll row with arrows on phones, a grid from tablets
export default function Projects({ projects }: Props) {
  const list = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)
  const reduce = useReducedMotion()
  const { dir, t } = useLocale()
  const last = projects.items.length - 1

  // card width plus gap
  const step = () => {
    const ul = list.current
    const li = ul?.firstElementChild as HTMLElement | null
    return ul && li ? li.offsetWidth + parseFloat(getComputedStyle(ul).columnGap) : 0
  }
  // RTL: scrollLeft goes negative
  const go = (by: 1 | -1) => list.current?.scrollBy({ left: (dir === 'rtl' ? -by : by) * step(), behavior: reduce ? 'auto' : 'smooth' })
  const track = () => {
    const ul = list.current
    if (ul) setAt(Math.min(last, Math.round(Math.abs(ul.scrollLeft) / (step() || 1))))
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y bg-white max-sm:pb-10">
      <div className="wrap">
        <h2 id="projects-title" className="text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {projects.title} <Underline className="fill-orange">{projects.accent}</Underline>
        </h2>
        <p className="mt-4 max-w-[34em] text-[15px] text-muted sm:text-base">{projects.text}</p>

        <ul
          ref={list}
          id="projects-list"
          onScroll={track}
          className="no-scrollbar -mx-(--gutter) mt-6 flex snap-x snap-mandatory scroll-px-(--gutter) gap-3.5 overflow-x-auto px-(--gutter) pt-2 pb-6 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4"
        >
          {projects.items.map((p) => (
            <li key={p.id} className="w-[84%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>

        {/* phone arrows and dots */}
        <div className="flex items-center justify-center gap-4 sm:hidden">
          <Flip label={t.prevProject} disabled={at === 0} onClick={() => go(-1)} />
          <p className="flex items-center gap-1.5" aria-live="polite">
            <span className="sr-only">{t.projectOf(at + 1, last + 1)}</span>
            {projects.items.map((p, i) => (
              <span
                key={p.id}
                aria-hidden="true"
                className={cn('h-1.5 rounded-full transition-[width,background-color] duration-300', i === at ? 'w-5 bg-forest' : 'w-1.5 bg-forest/20')}
              />
            ))}
          </p>
          <Flip label={t.nextProject} next disabled={at === last} onClick={() => go(1)} />
        </div>
      </div>
    </section>
  )
}

type FlipProps = { label: string; next?: boolean; disabled: boolean; onClick: () => void }

// Round arrow button, mirrored by direction
function Flip({ label, next, disabled, onClick }: FlipProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls="projects-list"
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full bg-white text-forest shadow-soft transition-[opacity,scale] active:scale-95 disabled:opacity-35"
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

// Project card: photo, funding bar, gift line and actions
function ProjectCard({ project: p }: { project: Project }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.5)
  const { t } = useLocale()
  const pct = Math.min(100, Math.round((p.funding.raised / p.funding.target) * 100))

  return (
    <article className="relative flex h-full flex-col rounded-[20px] bg-white p-2 shadow-[0_1px_3px_rgb(7_58_47/0.06),0_20px_44px_-28px_rgb(7_58_47/0.5)]">
      <div className="relative">
        <img src={p.image} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-[13px] object-cover" />
        <span className="absolute start-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-forest shadow-soft">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-ink" />
          {p.status === 'ongoing' ? t.ongoing : t.completed}
        </span>
        <p
          className="absolute end-3 -bottom-3 max-w-[calc(100%-1.5rem)] -rotate-[1.5deg] ltr:rotate-[1.5deg] bg-forest px-2.5 pt-0.5 pb-1 text-[13px] font-bold text-white en:text-[12px] en:font-semibold"
          style={{ clipPath: strip }}
          title={p.virtue.source}
        >
          {t.quote(p.virtue.text)}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-5 pb-2 sm:px-3">
        <h3 className="flex items-center gap-2.5 text-lg font-bold text-forest sm:text-xl">
          <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-teal-pale">
            <BrandIcon name={p.icon} size={20} />
          </span>
          <a href={p.href} className="transition-colors hover:text-teal-ink">
            {p.title}
          </a>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{p.summary}</p>

        {/* funding bar, fills when in view */}
        <div ref={ref} className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            <p className="text-muted">
              <b className="text-[15px] text-forest">{money(p.funding.raised)}</b> {t.of} {money(p.funding.target)}
            </p>
            <p className="font-bold text-teal-ink" dir="ltr">
              {pct}%
            </p>
          </div>
          <progress className="sr-only" value={pct} max={100} aria-label={t.raisedFor(p.title)} />
          <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-forest/[.07] shadow-[inset_0_1px_2px_rgb(7_58_47/0.14)]">
            <div
              className="relative h-full rounded-full bg-linear-to-l from-teal-light to-teal ltr:bg-linear-to-r transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none"
              style={{ width: seen ? `${pct}%` : 0 }}
            >
              {/* knob at the reached point */}
              <span className="absolute -end-1.5 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-[3px] border-teal bg-white shadow-[0_1px_3px_rgb(7_58_47/0.35)]" />
            </div>
          </div>
          <p className="mt-2.5 flex items-center gap-1.5 text-[12.5px] text-muted">
            <Users aria-hidden="true" className="size-4" />
            {t.contributors(number(p.funding.donors))}
          </p>
        </div>

        <p className="mt-4 rounded-[10px] bg-teal-pale px-3 py-2 text-[13px] text-ink/80">
          <b className="text-forest">{money(p.gift.amount)}</b> {p.gift.gives}
        </p>

        <div className="mt-3 flex gap-2">
          <Button href={p.donateHref} small className="flex-1 justify-between">
            {t.contribute}
          </Button>
          <Button href={p.href} variant="outline" small arrow={false}>
            {t.details}
          </Button>
        </div>
      </div>
    </article>
  )
}

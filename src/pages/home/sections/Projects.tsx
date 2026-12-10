import type { Project, Projects as ProjectsContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { money } from '@/lib/format'
import { torn } from '@/lib/torn'

type Props = { projects: ProjectsContent }

const strip = torn({ left: true, right: true }, { seed: 7, depth: 5, steps: 10 })

// Projects to give to directly. A side-scrolling row on phones, a grid from tablets up.
export default function Projects({ projects }: Props) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y bg-white">
      <div className="wrap">
        <h2 id="projects-title" className="font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {projects.title} <Underline className="fill-soil">{projects.accent}</Underline>
        </h2>
        <p className="mt-4 max-w-[34em] text-[15px] text-muted sm:text-base">{projects.text}</p>

        <ul className="no-scrollbar -mx-(--gutter) mt-6 flex snap-x snap-mandatory scroll-px-(--gutter) gap-3.5 overflow-x-auto px-(--gutter) pt-2 pb-8 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
          {projects.items.map((p) => (
            <li key={p.id} className="w-[84%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Photo in a paper frame, the project's verse or hadith on a strip of earth paper, then funding and a donate button.
function ProjectCard({ project: p }: { project: Project }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.5)
  const pct = Math.min(100, Math.round((p.funding.raised / p.funding.target) * 100))

  return (
    <article className="relative flex h-full flex-col rounded-[20px] bg-white p-2 shadow-[0_18px_40px_-26px_rgb(7_58_47/0.5)] ring-1 ring-line/80">
      <div className="relative">
        <img src={p.image} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-[13px] object-cover" />
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-forest shadow-soft">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-moss" />
          {p.status === 'ongoing' ? 'مستمر' : 'مكتمل'}
        </span>
        <p
          className="absolute -bottom-3.5 left-3 max-w-[calc(100%-1.5rem)] -rotate-[1.5deg] bg-earth px-3.5 pt-1 pb-1.5 font-naskh text-[15px] font-bold text-cream"
          style={{ clipPath: strip }}
          title={p.virtue.source}
        >
          «{p.virtue.text}»
        </p>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-5 pb-2 sm:px-3">
        <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-forest">
          <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-forest-soft">
            <BrandIcon name={p.icon} size={20} />
          </span>
          {p.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{p.summary}</p>

        {/* funding: the bar fills once the card is in view; a drop marks how far it got */}
        <div ref={ref} className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            <p className="text-muted">
              <b className="text-[15px] text-forest">{money(p.funding.raised)}</b> من {money(p.funding.target)}
            </p>
            <p className="font-bold text-rust" dir="ltr">
              {pct}%
            </p>
          </div>
          <progress className="sr-only" value={pct} max={100} aria-label={`ما جُمع لمشروع ${p.title}`} />
          <div aria-hidden="true" className="relative mt-2.5 h-1.5 rounded-full bg-forest/[.08]">
            <div
              className="relative h-full rounded-full bg-soil transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none"
              style={{ width: seen ? `${pct}%` : 0 }}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute -top-[7px] -left-[7px] size-[19px] drop-shadow-[0_2px_3px_rgb(0_0_0/0.2)]">
                <path d="M12 2.5C12 2.5 5 11.5 5 16.5A7 7 0 0 0 19 16.5C19 11.5 12 2.5 12 2.5Z" className="fill-soil stroke-white" strokeWidth="2.2" />
              </svg>
            </div>
          </div>
        </div>

        <p className="mt-4 rounded-[10px] bg-paper px-3 py-2 text-[13px] text-ink/80 ring-1 ring-line/60">
          <b className="text-forest">{money(p.gift.amount)}</b> {p.gift.gives}
        </p>

        <Button href={p.donateHref} small className="mt-3 w-full justify-between">
          تبرّع لهذا المشروع
        </Button>
      </div>
    </article>
  )
}

import { useRef } from 'react'
import Button from '../../components/Button'
import ProjectCard from '../../components/ProjectCard'
import Highlight from '../../components/Highlight'
import SectionHeader from '../../components/SectionHeader'
import { featured } from '../../data/projects'
import { useRail } from '../../hooks/useRail'
import { gsap, onceInView, reduced, useGSAP } from '../../lib/gsap'

// Line arrow pointing left (forward in RTL); `flip` points it right.
const Arrow = ({ flip }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={flip ? '-scale-x-100' : ''}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

const arrowButton =
  'grid h-10 w-12 place-items-center rounded-full text-ink transition-[background-color,color,transform] duration-200 enabled:hover:bg-teal-soft enabled:hover:text-teal-dark enabled:active:scale-92 disabled:cursor-default disabled:text-[#c4c9d2]'

// Landing row of featured projects: 3 cards on laptops, 2 on tablets, 1 + a peek on phones.
// --bleed leaves room for card shadows; the edges fade out instead of cutting cards.
export default function Projects() {
  const root = useRef(null)
  const { ref, barRef, atStart, atEnd, go } = useRail()

  // cards rise in the first time the row is seen
  useGSAP(
    () => {
      if (reduced()) return
      gsap.from('.project-card', { y: 28, opacity: 0, duration: 0.8, stagger: 0.09, scrollTrigger: onceInView(ref.current, 0.15) })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="projects" className="section-y sheet overflow-hidden bg-page">
      <div className="wrap-wide">
        <SectionHeader
          title={
            <>
              مشاريع <Highlight>موثوقة</Highlight> تنتظر دعمك
            </>
          }
          text="كل مشروع هنا موثّق، والدائرة تمتلئ بقدر ما جُمع له."
        />

        <div
          ref={ref}
          className={[
            'no-scrollbar flex cursor-grab gap-(--gap) overflow-x-auto overscroll-x-contain select-none [--bleed:20px] [--gap:14px] md:[--gap:24px]',
            '-mx-(--bleed) px-(--bleed) pt-2 pb-12 [scroll-behavior:auto] scroll-px-(--bleed)',
            '[mask-image:linear-gradient(to_right,transparent,#000_var(--bleed),#000_calc(100%-var(--bleed)),transparent)]',
            '*:flex-none *:snap-start *:w-[calc(100%-44px)] sm:*:w-[calc((100%-var(--gap))/2)] lg:*:w-[calc((100%-2*var(--gap))/3)]',
            // CSS snap for touch only; mouse and arrows are handled by useRail
            'pointer-coarse:snap-x pointer-coarse:snap-mandatory',
            // while dragging or gliding, cards ignore the pointer
            'data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:*:pointer-events-none data-moving:snap-none data-moving:*:pointer-events-none',
          ].join(' ')}
        >
          {featured.map((c) => (
            <ProjectCard key={c.id} project={c} />
          ))}
        </div>

        {/* progress bar, plus arrows on tablets and up */}
        <div className="-mt-4 flex items-center gap-6 md:mt-0">
          <div className="relative h-1 flex-1 rounded bg-line" aria-hidden="true">
            <span ref={barRef} className="absolute inset-y-0 rounded bg-teal-dark" />
          </div>
          <div className="hidden flex-none rounded-full border border-line bg-surface p-1 shadow-soft md:flex">
            <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="المشاريع السابقة" className={arrowButton}>
              <Arrow flip />
            </button>
            <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="المشاريع التالية" className={arrowButton}>
              <Arrow />
            </button>
          </div>
        </div>

        {/* link to the projects page */}
        <div className="mt-9 flex justify-center md:mt-11">
          <Button to="/projects" variant="outline" className="max-sm:w-full">
            عرض كل المشاريع
          </Button>
        </div>
      </div>
    </section>
  )
}

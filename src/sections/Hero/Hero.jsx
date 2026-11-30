import { useRef } from 'react'
import Button from '../../components/Button'
import Highlight from '../../components/Highlight'
import Underline from '../../components/Underline'
import { donateHref, sponsorHref, stats } from '../../data/site'
import { number } from '../../lib/format'
import { gsap, reduced, useGSAP } from '../../lib/gsap'
import Orbit from './Orbit'

// Each photo has a black-and-white and a colour version (in /public/hero).
const photos = [
  { before: '/hero/boy-before.webp', after: '/hero/boy-after.webp', label: 'طفل يبتسم من جديد' },
  { before: '/hero/street-before.webp', after: '/hero/street-after.webp', label: 'شارع عادت إليه الحياة' },
  { before: '/hero/water-before.webp', after: '/hero/water-after.webp', label: 'طفل يحمل كوبًا من الماء النظيف' },
]

export default function Hero() {
  const root = useRef(null)

  // The words come in one after another, then the photos; the note rises and its arrow draws itself.
  useGSAP(
    () => {
      if (reduced()) return
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-in', { y: 18, opacity: 0, duration: 0.8, stagger: 0.1 })
        .from('.hero-visual', { opacity: 0, scale: 0.96, duration: 1.1 }, 0.15)
        .from('.hero-note', { y: 12, opacity: 0, duration: 0.7 }, 0.6)
        .from('.hero-arrow path', { drawSVG: 0, duration: 0.7, ease: 'power1.out', stagger: 0.65 }, 1.3)
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="top"
      className="bg-surface pt-[calc(var(--nav-top)+var(--nav-h)+28px)] pb-[calc(84px+var(--sheet-r))] desk:pt-[calc(var(--nav-top)+var(--nav-h)+48px)] desk:pb-[calc(96px+var(--sheet-r))]"
    >
      <div className="wrap grid grid-cols-1 items-center gap-9 desk:grid-cols-[1.1fr_1fr] desk:gap-14">
        <div>
          {/* a short brick line before it */}
          <p className="hero-in flex items-center gap-3 text-base font-bold text-teal-dark before:h-0.5 before:w-7 before:rounded-sm before:bg-brick">
            كل مساهمة منك تصنع أثرًا يمكن تتبعه بوضوح
          </p>
          <h1 className="hero-in mt-3.5 text-[34px] leading-[1.3] font-extrabold text-balance desk:text-[50px]">
            نعزز أثر العطاء الإنساني ونبني <Highlight delay={400}>جسور الثقة</Highlight>
          </h1>
          <p className="hero-in mt-[18px] max-w-[30em] text-base text-muted desk:text-lg">
            نعمل على دعم المجتمعات من خلال مبادرات إنسانية وتنموية تسهم في تحسين جودة الحياة وتعزيز الاستقرار المجتمعي.
          </p>
          <div className="hero-in mt-6 flex flex-wrap gap-3 max-desk:*:flex-1 desk:mt-[34px]">
            <Button href={donateHref}>تبرع الآن</Button>
            <Button href={sponsorHref} variant="teal">
              اكفل يتيمًا في غزة
            </Button>
          </div>
        </div>

        <div className="relative w-[min(100%,420px)] justify-self-center desk:w-[min(100%,440px)] desk:justify-self-end">
          <div className="hero-visual">
            <Orbit photos={photos} />
          </div>

          {/* A hand-written note under the photos: the number, a brush stroke under it, an arrow to the
              photos. Its arrow stays in the box's corner, which the small photos never reach. */}
          <p className="hero-note absolute top-[calc(100%+4px)] right-0 z-[2] grid justify-items-start gap-1.5">
            <svg
              className="hero-arrow absolute right-0 bottom-full size-14 overflow-visible fill-none stroke-ink stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 56 56"
              aria-hidden="true"
            >
              <path d="M48 54C48 33 35 18 12 12" />
              <path d="M12 12l10-1M12 12l6 8" />
            </svg>
            <Underline delay={900}>
              <b dir="ltr" className="text-[28px] leading-[1.1] font-extrabold tabular-nums desk:text-[34px]">
                +{number(stats[0].value)}
              </b>
            </Underline>
            <span className="text-sm leading-normal font-semibold whitespace-nowrap text-[#475467]">{stats[0].label}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

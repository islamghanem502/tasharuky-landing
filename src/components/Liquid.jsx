import { useRef } from 'react'
import { gsap, reduced, useGSAP } from '../lib/gsap'
import Count from './Count'

// A circle that fills with liquid up to `percent` once `run` is true, with the % in the middle.
// Colours come from the parent as CSS variables (see CampaignCard): --liquid, --liquid-empty (above it),
// --liquid-ink (text above the liquid), --liquid-on (text on the liquid). Teal by default.
// GSAP raises --level; the liquid's height and the line where the % changes colour both read it.
export default function Liquid({ percent, run }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (!run) return
      if (reduced()) {
        gsap.set(root.current, { '--level': `${percent}%` })
        return
      }
      gsap.to(root.current, { '--level': `${percent}%`, duration: 1.6, ease: 'power3.out' })
      // the wave on top: two waves wide, sliding by one to loop; it rests while the circle is off screen,
      // so a page with many campaigns only moves the ones you can see
      gsap.to('.liquid-wave', {
        xPercent: -50,
        duration: 2.6,
        ease: 'none',
        repeat: -1,
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
      })
    },
    { scope: root, dependencies: [run, percent] },
  )

  return (
    <span
      ref={root}
      className="relative size-16 flex-none overflow-hidden rounded-full bg-(--liquid-empty,var(--color-teal-soft)) [--level:0%]"
      role="img"
      aria-label={`تم جمع ${percent}%`}
    >
      <span className="absolute inset-x-0 bottom-0 h-(--level) bg-(--liquid,var(--color-teal-dark))">
        <svg className="liquid-wave absolute bottom-[calc(100%-1px)] left-0 h-1.5 w-[200%] fill-(--liquid,var(--color-teal-dark))" viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 4Q15 0 30 4T60 4T90 4T120 4V8H0Z" />
        </svg>
      </span>
      {/* the % takes one colour under the liquid line and another above it, so it reads at any level */}
      <b
        className="absolute inset-0 grid place-items-center bg-[linear-gradient(to_top,var(--liquid-on,#fff)_var(--level),var(--liquid-ink,var(--color-teal-dark))_var(--level))] bg-clip-text text-base font-extrabold text-transparent tabular-nums"
        aria-hidden="true"
      >
        <span>
          <Count to={percent} run={run} duration={1600} />%
        </span>
      </b>
    </span>
  )
}

import { useRef } from 'react'
import { gsap, reduced, useGSAP } from '../lib/gsap'
import Count from './Count'

// Circle that fills to `percent` once `run` is true. Colours come from CSS variables set by the parent
// (--liquid, --liquid-empty, --liquid-ink, --liquid-on). GSAP animates --level.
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
      // looping wave on the surface, paused while off screen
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
      {/* the % changes colour at the liquid line */}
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

import { useRef } from 'react'
import { gsap, onceInView, reduced, useGSAP } from '../lib/gsap'

// A brush stroke under the key words of a heading, drawn in from the right (the way Arabic reads).
// tone: a Tailwind fill class; gold on the dark sections.
export default function Underline({ children, delay = 0, tone = 'fill-teal' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reduced()) return
      gsap.fromTo(
        '.ul-stroke',
        { clipPath: 'inset(0 0 0 100%)' },
        { clipPath: 'inset(0 0 0 0%)', duration: 1.1, ease: 'power2.inOut', delay: delay / 1000, scrollTrigger: onceInView(root.current, 0.2) },
      )
    },
    { scope: root },
  )

  return (
    <span ref={root} className="relative inline-block">
      {children}
      <svg
        className={`ul-stroke pointer-events-none absolute -bottom-[0.12em] -left-[0.04em] h-[0.28em] w-[calc(100%+0.08em)] overflow-visible ${tone}`}
        viewBox="0 0 200 18"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="underline-rough" x="-4%" y="-40%" width="108%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.7 0.08" numOctaves="2" seed="11" />
            <feDisplacementMap in="SourceGraphic" scale="2.4" />
          </filter>
        </defs>
        <g filter="url(#underline-rough)">
          <path d="M3 10.5C28 8.4 60 7.2 98 6.6C134 6.1 168 6.4 197 5.2L198.5 7.2C176 9.4 142 10.6 104 11.6C66 12.6 34 13.6 5 14.8C2.6 14.4 1.6 11.6 3 10.5Z" />
        </g>
      </svg>
    </span>
  )
}

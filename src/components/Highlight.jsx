import { useRef } from 'react'
import { gsap, onceInView, reduced, useGSAP } from '../lib/gsap'

// A marker stroke behind the key words of a heading, painted in from the right (the way Arabic reads).
export default function Highlight({ children, delay = 0 }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reduced()) return
      gsap.fromTo(
        '.hl-stroke',
        { clipPath: 'inset(0 0 0 100%)' },
        { clipPath: 'inset(0 0 0 0%)', duration: 0.9, ease: 'power2.inOut', delay: delay / 1000, scrollTrigger: onceInView(root.current, 0.2) },
      )
    },
    { scope: root },
  )

  return (
    <span ref={root} className="relative isolate inline-block">
      <svg
        className="hl-stroke absolute top-[28%] -left-[0.12em] z-0 h-[64%] w-[calc(100%+0.24em)] overflow-visible fill-mark stroke-mark mix-blend-multiply"
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="highlight-rough" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" seed="3" />
            <feDisplacementMap in="SourceGraphic" scale="3.2" />
          </filter>
        </defs>
        <g filter="url(#highlight-rough)">
          <path d="M5 11C32 7 66 10 104 8C138 6 168 9 195 6L198 11L193 15L199 20L194 26L198 31C172 33 136 35 96 34C64 33 34 36 7 34L2 29L7 24L1 18L6 14Z" />
          <path d="M14 5.5C52 3.8 98 4.6 150 3.6L186 3.2" fill="none" strokeWidth="1.6" opacity=".55" />
          <path d="M22 37.5C70 38.6 122 37.4 178 37.6" fill="none" strokeWidth="1.4" opacity=".45" />
        </g>
      </svg>
      <span className="relative z-[1]">{children}</span>
    </span>
  )
}

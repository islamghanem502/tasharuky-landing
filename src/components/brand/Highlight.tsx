import { useId, type ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { children: ReactNode; className?: string }

// Marker highlight painted in from the start side when in view. Color via fill-* and stroke-*.
export default function Highlight({ children, className }: Props) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.6)
  const rough = `hl${useId().replace(/[^\w-]/g, '')}`

  return (
    <span ref={ref} className="relative isolate inline-block">
      <svg
        aria-hidden="true"
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        className={cn(
          'absolute top-[30%] -left-[0.12em] -z-10 h-[62%] w-[calc(100%+0.24em)] overflow-visible fill-green-light/60 stroke-green-light/60',
          seen
            ? 'motion-safe:animate-draw ltr:motion-safe:animate-draw-ltr'
            : 'motion-safe:[clip-path:inset(0_0_0_100%)] ltr:motion-safe:[clip-path:inset(0_100%_0_0)]',
          className,
        )}
      >
        <defs>
          <filter id={rough} x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" seed="3" />
            <feDisplacementMap in="SourceGraphic" scale="3.2" />
          </filter>
        </defs>
        <g filter={`url(#${rough})`}>
          <path d="M5 11C32 7 66 10 104 8C138 6 168 9 195 6L198 11L193 15L199 20L194 26L198 31C172 33 136 35 96 34C64 33 34 36 7 34L2 29L7 24L1 18L6 14Z" />
          <path d="M14 5.5C52 3.8 98 4.6 150 3.6L186 3.2" fill="none" strokeWidth="1.6" opacity=".55" />
          <path d="M22 37.5C70 38.6 122 37.4 178 37.6" fill="none" strokeWidth="1.4" opacity=".45" />
        </g>
      </svg>
      {children}
    </span>
  )
}

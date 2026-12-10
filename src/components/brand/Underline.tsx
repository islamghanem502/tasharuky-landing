import { useId, type ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { children: ReactNode; className?: string }

// Brush-stroke underline (after Tasharuky), drawn in from the right once it scrolls into view.
// Sits low enough to clear the dots under ي. Color via fill-* in className.
export default function Underline({ children, className }: Props) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.6)
  const rough = `ul${useId().replace(/[^\w-]/g, '')}` // safe inside url(#…)

  return (
    <span ref={ref} className="relative isolate inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 18"
        preserveAspectRatio="none"
        className={cn(
          'pointer-events-none absolute -bottom-[0.3em] -left-[0.04em] -z-10 h-[0.2em] w-[calc(100%+0.08em)] overflow-visible',
          seen ? 'motion-safe:animate-draw' : 'motion-safe:[clip-path:inset(0_0_0_100%)]',
          className,
        )}
      >
        <defs>
          <filter id={rough} x="-4%" y="-40%" width="108%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.7 0.08" numOctaves="2" seed="11" />
            <feDisplacementMap in="SourceGraphic" scale="2.4" />
          </filter>
        </defs>
        <path
          filter={`url(#${rough})`}
          d="M3 10.5C28 8.4 60 7.2 98 6.6C134 6.1 168 6.4 197 5.2L198.5 7.2C176 9.4 142 10.6 104 11.6C66 12.6 34 13.6 5 14.8C2.6 14.4 1.6 11.6 3 10.5Z"
        />
      </svg>
    </span>
  )
}

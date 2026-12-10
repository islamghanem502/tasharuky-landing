import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { className?: string }

const heart =
  'M16 26C9 20 2.5 15 3 8.8 3.5 3.8 9.5 2 13.2 5.4 14.8 6.9 16 9.2 16 9.2S17.4 5.7 20.4 4.1C25 1.8 29.9 4.6 29.4 10.2 28.9 16 22 21 16.6 26.4 15.6 27.4 14 26.2 15.1 25'

// Hand-drawn heart that draws itself once in view, over a soft offset fill like a brush tint.
export default function DrawnHeart({ className }: Props) {
  const { ref, seen } = useInView<SVGSVGElement>(0.8)

  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 32 29" className={cn('inline-block h-[0.95em] w-auto overflow-visible align-[-0.1em]', className)}>
      <path d={heart} transform="translate(1.6 1.4)" className="fill-soil/30" />
      <path
        d={heart}
        pathLength={1}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-soil transition-[stroke-dashoffset] delay-300 duration-[1.2s] ease-swing motion-reduce:transition-none"
        style={{ strokeDasharray: 1, strokeDashoffset: seen ? 0 : 1 }}
      />
    </svg>
  )
}

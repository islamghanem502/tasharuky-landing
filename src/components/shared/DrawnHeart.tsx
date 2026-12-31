import { heart, shine } from '@/components/shared/heart'
import { useAway } from '@/hooks/useAway'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

const line = { d: heart, pathLength: 1, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

type Props = { className?: string }

// Heart beside a title: a point of light draws it, then it fills. The point comes back twice.
export default function DrawnHeart({ className }: Props) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.9)
  const away = useAway<SVGSVGElement>()
  const run = (animation: string) => (seen ? animation : 'motion-safe:opacity-0')

  return (
    <span ref={ref} aria-hidden="true" className={cn('inline-block w-[0.92em]', className)}>
      <svg ref={away} viewBox="0 0 32 30" className="block w-full overflow-visible">
        <g className={cn('origin-center', run('motion-safe:animate-fill'))}>
          <path d={heart} className="fill-yellow" />
          <path d={shine} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        </g>
        <path {...line} strokeWidth="2.5" strokeDasharray="1" className={cn('stroke-yellow', run('motion-safe:animate-draw'))} />
        <path
          {...line}
          strokeWidth="1.5"
          className={cn('origin-center stroke-yellow opacity-0', seen && 'motion-safe:animate-ripple [animation-delay:2.2s]')}
        />
        <path {...line} strokeWidth="7" strokeDasharray="0.001 2" className={cn('stroke-green opacity-0', seen && 'motion-safe:animate-travel')} />
      </svg>
    </span>
  )
}

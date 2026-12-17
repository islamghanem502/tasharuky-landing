import type { ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

// fill: a class for the bar's colour, or color: any CSS colour
type Props = { value: number; label: string; className: string; fill?: string; color?: string; children?: ReactNode }

// Progress bar that fills when seen; a real <progress> for screen readers
export default function ProgressBar({ value, label, className, fill, color, children }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  return (
    <div ref={ref} className="relative">
      <progress className="sr-only" value={value} max={100} aria-label={label} />
      <div aria-hidden="true" className={cn('relative overflow-hidden rounded-full', className)}>
        <div
          className={cn('h-full rounded-full transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none', fill)}
          style={{ width: seen ? `${value}%` : 0, backgroundColor: color }}
        />
        {children && <b className="absolute inset-0 grid place-items-center text-[13px] text-forest">{children}</b>}
      </div>
    </div>
  )
}

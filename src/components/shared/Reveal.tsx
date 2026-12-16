import type { ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { children: ReactNode; delay?: number; className?: string }

// Fades and rises into place the first time it is seen; delay in seconds
export default function Reveal({ children, delay = 0, className }: Props) {
  const { ref, seen } = useInView<HTMLDivElement>(0.15)
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={cn('transition-[opacity,translate] duration-700 ease-soft', !seen && 'motion-safe:translate-y-6 motion-safe:opacity-0', className)}
    >
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { on: boolean; className?: string; children: ReactNode }

// Crimson badge on a campaign photo. `on` plays its entrance.
export default function Stamp({ on, className, children }: Props) {
  return (
    <div
      className={cn(
        'grid place-content-center justify-items-center o-corners-full bg-crimson text-ivory transition-[scale,opacity] duration-500 ease-soft',
        !on && 'scale-125 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}

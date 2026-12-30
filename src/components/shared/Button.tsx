import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { href: string; children: ReactNode; className?: string }

// Main call to action. Red is kept for it, so use one per screen.
export default function Button({ href, children, className }: Props) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex h-15 items-center justify-center rounded-full bg-red px-10 pt-1 text-xl font-bold whitespace-nowrap text-white transition-[background-color,scale] duration-300 hover:bg-red-deep active:scale-[0.98]',
        className,
      )}
    >
      {children}
    </a>
  )
}

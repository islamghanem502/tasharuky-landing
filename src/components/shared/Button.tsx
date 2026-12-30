import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'white'

type Props = { href: string; onClick?: () => void; variant?: Variant; small?: boolean; children: ReactNode; className?: string }

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-white',
  white: 'bg-white text-ink hover:bg-gold',
}

// Pill button. `gold` is the main one.
export default function Button({ href, onClick, variant = 'gold', small, children, className }: Props) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center rounded-full pt-0.5 font-bold whitespace-nowrap transition-[background-color,color,scale] duration-300 active:scale-[0.98]',
        small ? 'h-11 px-5 text-[15px]' : 'h-15 px-10 text-xl',
        variants[variant],
        className,
      )}
    >
      {children}
    </a>
  )
}

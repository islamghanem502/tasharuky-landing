import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  href: string
  tone?: 'wheat' | 'forest' // wheat on dark green, forest on white
  size?: 'sm' | 'md'
  children: ReactNode
  className?: string
}

// The donate action: a printed label on a darker edge of its own color; it presses in on hover.
export default function DonateButton({ href, tone = 'wheat', size = 'md', children, className }: Props) {
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex shrink-0 items-center gap-2.5 rounded-[10px] font-bold transition-[translate,box-shadow] duration-200 ease-soft',
        'shadow-[-4px_4px_0_var(--btn-shadow)] hover:-translate-x-0.5 hover:translate-y-0.5 hover:shadow-[-2px_2px_0_var(--btn-shadow)] active:-translate-x-1 active:translate-y-1 active:shadow-none',
        tone === 'wheat'
          ? 'bg-wheat text-forest-deep [--btn-shadow:var(--color-wheat-deep)]'
          : 'bg-forest text-cream [--btn-shadow:var(--color-forest-deep)]',
        size === 'md' ? 'h-14 px-7 text-base' : 'h-11 px-5 text-[15px]',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 32"
        className={cn('h-5 w-4', tone === 'wheat' ? 'fill-forest-deep' : 'fill-wheat')}
      >
        <path d="M12 2C12 2 3.5 13 3.5 20A8.5 8.5 0 0 0 20.5 20C20.5 13 12 2 12 2Z" />
      </svg>
      {children}
    </a>
  )
}

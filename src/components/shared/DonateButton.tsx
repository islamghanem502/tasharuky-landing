import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { href: string; size?: 'sm' | 'md'; children: ReactNode; className?: string }

// The one donate action. Leaf fill, drop mark, square-ish corners (not a pill).
export default function DonateButton({ href, size = 'md', children, className }: Props) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex shrink-0 items-center gap-2.5 rounded-[14px] bg-leaf font-semibold text-forest-deep shadow-[0_8px_20px_-8px_rgb(7_58_47/0.55)] transition-colors hover:bg-[#93cf80]',
        size === 'md' ? 'h-14 px-7 text-base' : 'h-11 px-5 text-[15px]',
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 24 32" className="h-5 w-4 fill-current">
        <path d="M12 2C12 2 3.5 13 3.5 20A8.5 8.5 0 0 0 20.5 20C20.5 13 12 2 12 2Z" />
      </svg>
      {children}
    </a>
  )
}

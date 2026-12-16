import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'accent' | 'outline'

type Props = {
  href: string
  variant?: Variant
  arrow?: boolean
  small?: boolean
  children: ReactNode
  className?: string
}

// Colors per variant; --sweep is the hover fill. Green turns light green on hover.
const variants: Record<Variant, string> = {
  accent:
    'bg-green-ink text-white ring-green-ink [--sweep:var(--color-green-light)] hover:text-forest-deep shadow-[0_12px_26px_-14px_color-mix(in_oklab,var(--color-green-ink)_85%,transparent)]',
  outline: 'bg-white text-forest ring-forest/20 [--sweep:var(--color-green-pale)] hover:ring-forest/40',
}
const circles: Record<Variant, string> = {
  accent: 'bg-white text-green-ink group-hover:bg-forest-deep group-hover:text-white',
  outline: 'bg-forest text-white',
}

// Pill button with a label and an arrow in a circle
export default function Button({ href, variant = 'accent', arrow = true, small, children, className }: Props) {
  return (
    <a
      href={href}
      className={cn(
        'group relative isolate inline-flex shrink-0 items-center justify-center gap-3 overflow-hidden rounded-full leading-none font-bold whitespace-nowrap ring-2 ring-inset',
        'transition-[box-shadow,color,scale] duration-300 active:scale-[0.98]',
        'before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 ltr:before:origin-left before:bg-(--sweep) before:transition-transform before:duration-500 before:ease-swing hover:before:scale-x-100 motion-reduce:before:transition-none',
        small ? 'h-10 text-[14px] lg:h-11 lg:text-[15px]' : 'h-12 text-[15px] sm:h-14 sm:text-[17px]',
        arrow ? (small ? 'ps-4 pe-1 lg:ps-5 lg:pe-1.5' : 'ps-5 pe-1.5 sm:ps-7 sm:pe-2') : small ? 'px-5' : 'px-6 sm:px-8',
        variants[variant],
        className,
      )}
    >
      <span className="leading-[1.6]">{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={cn('grid place-items-center rounded-full transition-colors duration-300', small ? 'size-8' : 'size-9 sm:size-10', circles[variant])}
        >
          <Arrow />
        </span>
      )}
    </a>
  )
}

// Arrow leaves forward on hover, a new one comes in behind it
function Arrow() {
  return (
    <span className="grid size-[18px] overflow-hidden ltr:-scale-x-100">
      {['group-hover:-translate-x-[150%]', 'translate-x-[150%] group-hover:translate-x-0'].map((motion) => (
        <svg
          key={motion}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn('size-full [grid-area:1/1] transition-transform duration-500 ease-swing motion-reduce:transition-none', motion)}
        >
          <path d="M19 12H5m6-6-6 6 6 6" />
        </svg>
      ))}
    </span>
  )
}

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

// Colors per variant; --sweep is the hover fill
const variants: Record<Variant, string> = {
  accent:
    'border-orange bg-orange text-forest-deep [--sweep:var(--color-forest)] hover:border-forest hover:text-white shadow-[0_10px_24px_-14px_color-mix(in_oklab,var(--color-clay)_70%,transparent)]',
  outline: 'border-forest/20 bg-white text-forest [--sweep:var(--color-green-pale)] hover:border-forest/40',
}
const boxes: Record<Variant, string> = {
  accent: 'bg-forest-deep text-white group-hover:bg-orange group-hover:text-forest-deep',
  outline: 'bg-forest text-white',
}

// Button with a label and an arrow box
export default function Button({ href, variant = 'accent', arrow = true, small, children, className }: Props) {
  return (
    <a
      href={href}
      className={cn(
        'group relative isolate inline-flex shrink-0 items-center justify-center gap-3.5 overflow-hidden rounded-xl border-[1.5px] leading-none font-bold whitespace-nowrap',
        'transition-[border-color,box-shadow,color,scale] duration-300 active:scale-[0.98]',
        'before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 ltr:before:origin-left before:bg-(--sweep) before:transition-transform before:duration-500 before:ease-swing hover:before:scale-x-100 motion-reduce:before:transition-none',
        small ? 'h-10 text-[14px] lg:h-11 lg:text-[15px]' : 'h-11 text-[14px] sm:h-[52px] sm:text-base',
        arrow ? (small ? 'ps-4 pe-1 lg:ps-[18px] lg:pe-[5px]' : 'ps-4 pe-[5px] sm:ps-[22px] sm:pe-1.5') : small ? 'px-5' : 'px-5 sm:px-[26px]',
        variants[variant],
        className,
      )}
    >
      <span className="leading-[1.6]">{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={cn(
            'grid place-items-center transition-colors duration-300',
            small ? 'size-8 rounded-lg lg:size-[34px]' : 'size-[34px] rounded-lg sm:size-10 sm:rounded-[9px]',
            boxes[variant],
          )}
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

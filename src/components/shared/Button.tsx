import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'light' | 'forest' | 'ghost'
type Icon = 'drop' | 'ripple'

type Props = {
  href: string
  variant?: Variant
  icon?: Icon | null
  small?: boolean
  children: ReactNode
  className?: string
}

// Colors per variant, as in Tasharuky: a solid button with a contrasting icon box; --sweep is the hover fill.
const variants: Record<Variant, string> = {
  light: 'border-transparent bg-white text-forest-deep [--sweep:var(--color-forest-soft)] shadow-[0_12px_26px_-14px_rgb(0_0_0/0.5)]',
  forest: 'border-transparent bg-forest text-white [--sweep:var(--color-forest-deep)] shadow-[0_10px_24px_-14px_rgb(6_46_37/0.6)]',
  ghost: 'border-white/30 bg-transparent text-white [--sweep:rgb(255_255_255/0.08)] hover:border-white/60',
}
const boxes: Record<Variant, string> = {
  light: 'bg-forest text-white',
  forest: 'bg-white text-forest',
  ghost: 'bg-white text-forest',
}

// Shape of the Tasharuky button: label and an icon box, a darker fill sweeping in on hover.
// Gayth icons: a drop that falls and drips again (give), a drop whose ripples spread (follow).
export default function Button({ href, variant = 'forest', icon = 'drop', small, children, className }: Props) {
  return (
    <a
      href={href}
      className={cn(
        'group relative isolate inline-flex shrink-0 items-center justify-center gap-3.5 overflow-hidden rounded-xl border-[1.5px] leading-none font-bold whitespace-nowrap',
        'transition-[border-color,box-shadow,color,scale] duration-300 active:scale-[0.98]',
        'before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:bg-(--sweep) before:transition-transform before:duration-500 before:ease-swing hover:before:scale-x-100 motion-reduce:before:transition-none',
        small ? 'h-10 text-[14px] lg:h-11 lg:text-[15px]' : 'h-12 text-[15px] sm:h-[52px] sm:text-base',
        icon ? (small ? 'ps-4 pe-1 lg:ps-[18px] lg:pe-[5px]' : 'ps-5 pe-1.5 sm:ps-[22px]') : small ? 'px-5' : 'px-[26px]',
        variants[variant],
        className,
      )}
    >
      <span className="leading-[1.6]">{children}</span>
      {icon && (
        <span
          aria-hidden="true"
          className={cn(
            'grid place-items-center transition-colors duration-300',
            small ? 'size-8 rounded-lg lg:size-[34px]' : 'size-9 rounded-[9px] sm:size-10',
            boxes[variant],
          )}
        >
          {icon === 'drop' ? <Drip /> : <Ripple />}
        </span>
      )}
    </a>
  )
}

const dropPath = 'M12 2.5C12 2.5 5 11.5 5 16.5A7 7 0 0 0 19 16.5C19 11.5 12 2.5 12 2.5Z'

// The drop falls out of the box and a new one drips in from the top.
function Drip() {
  return (
    <span className="grid size-[18px] overflow-hidden">
      {[
        'transition-transform duration-500 ease-swing group-hover:translate-y-[170%]',
        '-translate-y-[170%] transition-transform duration-500 ease-swing group-hover:translate-y-0',
      ].map((motion) => (
        <svg key={motion} viewBox="0 0 24 24" className={cn('size-full fill-current [grid-area:1/1] motion-reduce:transition-none', motion)}>
          <path d={dropPath} />
        </svg>
      ))}
    </span>
  )
}

// A drop over still water; on hover its rings spread out.
function Ripple() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 2.5C12 2.5 8.6 7 8.6 9.4A3.4 3.4 0 0 0 15.4 9.4C15.4 7 12 2.5 12 2.5Z" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="18" rx="4" ry="1.6" className="origin-[12px_18px] group-hover:animate-ripple" />
      <ellipse cx="12" cy="18" rx="9" ry="3.4" opacity=".55" className="origin-[12px_18px] group-hover:animate-ripple [animation-delay:.35s]" />
    </svg>
  )
}

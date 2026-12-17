import type { ReactNode } from 'react'
import Link from '@/components/shared/Link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'gold' | 'ghost'

type Props = {
  href?: string // a link; without it the button acts on click or submits a form
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  variant?: Variant
  arrow?: boolean
  small?: boolean
  children: ReactNode
  className?: string
}

// Colors per variant; --sweep is the hover fill
const variants: Record<Variant, string> = {
  primary:
    'border-transparent bg-green-ink text-white [--sweep:var(--color-forest)] shadow-[0_10px_24px_-14px_rgb(2_126_88/0.55)] hover:shadow-[0_16px_30px_-14px_rgb(2_126_88/0.6)]',
  outline: 'border-line bg-white text-ink [--sweep:var(--color-green-pale)] shadow-soft hover:border-green/40',
  // on dark green
  gold: 'border-transparent bg-gold text-forest-deep [--sweep:#eeb252] shadow-[0_12px_28px_-14px_rgb(224_161_58/0.7)]',
  ghost: 'border-white/30 bg-white/[.06] text-white [--sweep:rgb(255_255_255/0.12)] backdrop-blur-sm hover:border-white/50',
}
const boxes: Record<Variant, string> = {
  primary: 'bg-white text-green-ink',
  outline: 'bg-green-pale text-green-ink group-hover:bg-green-ink group-hover:text-white',
  gold: 'bg-forest-deep text-gold',
  ghost: 'bg-white/12 text-white group-hover:bg-white group-hover:text-forest',
}

// Button with a label and an arrow in a small square box. A link with href, otherwise a <button>.
export default function Button({ href, type = 'button', disabled, onClick, variant = 'primary', arrow = true, small, children, className }: Props) {
  const classes = cn(
    'group relative isolate inline-flex shrink-0 items-center justify-center gap-3.5 overflow-hidden rounded-[9px] border-[1.5px] leading-none font-bold whitespace-nowrap',
    'transition-[border-color,box-shadow,color,scale] duration-300 active:scale-[0.98]',
    'before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 ltr:before:origin-left before:bg-(--sweep) before:transition-transform before:duration-500 before:ease-swing hover:before:scale-x-100 motion-reduce:before:transition-none',
    small ? 'h-10 text-[14px] lg:h-11 lg:text-[15px]' : 'h-12 text-[15px] sm:h-[52px] sm:text-base',
    arrow ? (small ? 'ps-4 pe-[5px] lg:ps-[18px]' : 'ps-5 pe-1.5 sm:ps-[22px]') : small ? 'px-5' : 'px-6 sm:px-[26px]',
    'disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    className,
  )
  const inner = (
    <>
      <span className="leading-[1.6]">{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={cn(
            'grid shrink-0 place-items-center transition-colors duration-300',
            small ? 'size-[30px] rounded-[6px] lg:size-[34px]' : 'size-9 rounded-[6px] sm:size-10',
            boxes[variant],
          )}
        >
          <Arrow />
        </span>
      )}
    </>
  )

  return href ? (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  ) : (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {inner}
    </button>
  )
}

// Diagonal arrow (up and forward): it flies out on hover and a copy slides in
function Arrow() {
  return (
    <span className="grid size-[18px] overflow-hidden ltr:-scale-x-100">
      {['group-hover:-translate-[160%]', 'translate-[160%] group-hover:translate-0'].map((motion) => (
        <svg
          key={motion}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn('size-full [grid-area:1/1] transition-transform duration-500 ease-swing motion-reduce:transition-none', motion)}
        >
          <path d="M17 17 7 7M7 16V7h9" />
        </svg>
      ))}
    </span>
  )
}

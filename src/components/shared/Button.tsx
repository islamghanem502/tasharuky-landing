import type { ReactNode } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'bright' | 'ghost' | 'quiet'

type Props = {
  href?: string // without it, or when disabled, this is a real button
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  variant?: Variant
  small?: boolean
  children: ReactNode
  className?: string
  arrowClassName?: string
}

const gold = 'bg-gold ps-5 pe-2 tight:ps-4 md:ps-6 text-ink'
const variants: Record<Variant, string> = {
  gold: `${gold} hover:bg-crimson hover:text-ivory`,
  bright: `${gold} hover:bg-ivory`,
  ghost: 'px-5 tight:px-3.5 md:px-6 text-ivory ring-[1.5px] ring-ivory/40 ring-inset hover:bg-ivory/10 hover:ring-ivory',
  quiet: 'px-5 text-ink ring-[1.5px] ring-ink/20 ring-inset hover:bg-ink hover:text-ivory hover:ring-ink',
}
const smallSize: Record<Variant, string> = {
  gold: 'h-12 md:ps-5 md:pe-1.5',
  bright: 'h-12 md:ps-5 md:pe-1.5',
  ghost: 'h-12 md:px-5',
  quiet: 'h-11 px-4 text-[15px] tight:px-4',
}

// Pill, the shape of the brand pattern. The gold one ends in a round arrow: `gold` for light grounds, `bright` for dark ones;
// `ghost` is the second button on dark grounds, `quiet` on light ones.
export default function Button({ href, type = 'button', onClick, disabled, variant = 'gold', small, children, className, arrowClassName }: Props) {
  const look = cn(
    'group inline-flex h-14 cursor-pointer items-center justify-center gap-3 rounded-full text-base tight:gap-2 tight:text-[15px] md:gap-4 font-semibold whitespace-nowrap transition-[background-color,box-shadow,scale] duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55',
    variants[variant],
    small && smallSize[variant],
    className,
  )
  const inside = (
    <>
      {children}
      {(variant === 'gold' || variant === 'bright') && (
        <span aria-hidden="true" className={cn('grid place-items-center rounded-full bg-ink text-gold', small ? 'size-9' : 'size-10', arrowClassName)}>
          <ArrowLeft
            weight="bold"
            className="size-[18px] transition-transform duration-300 group-hover:-translate-x-0.5 ltr:-scale-x-100 ltr:group-hover:translate-x-0.5"
          />
        </span>
      )}
    </>
  )

  return href && !disabled ? (
    <Link href={href} onClick={onClick} className={look}>
      {inside}
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={look}>
      {inside}
    </button>
  )
}

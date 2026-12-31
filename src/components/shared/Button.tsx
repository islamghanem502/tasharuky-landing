import type { ReactNode } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'bright' | 'ghost'

type Props = {
  href?: string // without it, renders a button
  onClick?: () => void
  variant?: Variant
  children: ReactNode
  className?: string
  arrowClassName?: string
}

const gold = 'bg-gold ps-5 pe-2 tight:ps-4 md:ps-6 text-ink'
const variants: Record<Variant, string> = {
  gold: `${gold} hover:bg-night hover:text-white`,
  bright: `${gold} hover:bg-white`,
  ghost: 'px-5 tight:px-3.5 md:px-6 text-white ring-[1.5px] ring-white/40 ring-inset hover:bg-white/10 hover:ring-white',
}

// Pill button. On light: `gold`. On dark: `bright` is the main one, `ghost` the second.
export default function Button({ href, onClick, variant = 'gold', children, className, arrowClassName }: Props) {
  const look = cn(
    'group inline-flex h-14 cursor-pointer items-center justify-center gap-3 rounded-full text-base tight:gap-2 tight:text-[15px] md:gap-4 font-semibold whitespace-nowrap transition-[background-color,box-shadow,scale] duration-300 active:scale-[0.98]',
    variants[variant],
    className,
  )
  const inside = (
    <>
      {children}
      {(variant === 'gold' || variant === 'bright') && (
        <span aria-hidden="true" className={cn('grid size-10 place-items-center rounded-full bg-ink text-gold', arrowClassName)}>
          <ArrowLeft
            weight="bold"
            className="size-[18px] transition-transform duration-300 group-hover:-translate-x-0.5 ltr:-scale-x-100 ltr:group-hover:translate-x-0.5"
          />
        </span>
      )}
    </>
  )

  return (
    <Link href={href} onClick={onClick} className={look}>
      {inside}
    </Link>
  )
}

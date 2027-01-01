import type { ReactNode } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import { cn } from '@/lib/utils'

type Variant = 'main' | 'quiet'

type Props = {
  href?: string // without it, renders a button
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  variant?: Variant
  light?: boolean // on a green background
  children: ReactNode
  className?: string
  arrowClassName?: string
}

const variants: Record<Variant, { shape: string; dark: string; light: string }> = {
  main: {
    shape: 'ps-5 pe-2 tight:ps-4 md:ps-6',
    dark: 'bg-green text-white hover:bg-ink',
    light: 'bg-yellow text-ink hover:bg-white',
  },
  quiet: {
    shape: 'px-5 ring-[1.5px] ring-inset tight:px-3.5 md:px-6',
    dark: 'text-ink ring-ink/25 hover:bg-ink hover:text-white hover:ring-ink',
    light: 'text-white ring-white/55 hover:bg-white hover:text-ink hover:ring-white',
  },
}

// Pill button. `main` has an arrow, `quiet` is the second one.
export default function Button({ href, type, disabled, onClick, variant = 'main', light, children, className, arrowClassName }: Props) {
  const look = cn(
    'group inline-flex h-14 cursor-pointer items-center justify-center gap-3 rounded-full text-base tight:gap-2 tight:text-[15px] md:gap-4 font-semibold whitespace-nowrap transition-[background-color,box-shadow,scale] duration-300 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60',
    variants[variant].shape,
    variants[variant][light ? 'light' : 'dark'],
    className,
  )
  const inside = (
    <>
      {children}
      {variant === 'main' && (
        <span
          aria-hidden="true"
          className={cn('grid size-10 place-items-center rounded-full', light ? 'bg-ink text-white' : 'bg-yellow text-ink', arrowClassName)}
        >
          <ArrowLeft
            weight="bold"
            className="size-[18px] transition-transform duration-300 group-hover:-translate-x-0.5 ltr:-scale-x-100 ltr:group-hover:translate-x-0.5"
          />
        </span>
      )}
    </>
  )

  return (
    <Link href={href} type={type} disabled={disabled} onClick={onClick} className={look}>
      {inside}
    </Link>
  )
}

import type { ReactNode } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'ghost'

type Props = { href: string; variant?: Variant; children: ReactNode; className?: string }

const variants: Record<Variant, string> = {
  gold: 'bg-gold ps-5 pe-2 max-[379px]:ps-4 sm:ps-6 text-ink hover:bg-ivory',
  ghost: 'px-5 max-[379px]:px-3.5 sm:px-6 text-ivory ring-[1.5px] ring-ivory/40 ring-inset hover:bg-ivory/10 hover:ring-ivory',
}

// Pill link, the shape of the brand pattern. The gold one ends in a round arrow.
export default function Button({ href, variant = 'gold', children, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex h-14 items-center justify-center gap-3 rounded-full text-base max-[379px]:gap-2 max-[379px]:text-[15px] sm:gap-4 font-semibold whitespace-nowrap transition-[background-color,box-shadow,scale] duration-300 active:scale-[0.98]',
        variants[variant],
        className,
      )}
    >
      {children}
      {variant === 'gold' && (
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-ink text-gold">
          <ArrowLeft
            weight="bold"
            className="size-[18px] transition-transform duration-300 group-hover:-translate-x-0.5 ltr:-scale-x-100 ltr:group-hover:translate-x-0.5"
          />
        </span>
      )}
    </Link>
  )
}

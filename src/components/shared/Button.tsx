import type { ReactNode } from 'react'
import { ArrowLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'ghost' | 'quiet'

type Props = { href: string; onClick?: () => void; variant?: Variant; children: ReactNode; className?: string; arrowClassName?: string }

const variants: Record<Variant, string> = {
  gold: 'bg-gold ps-5 pe-2 tight:ps-4 md:ps-6 text-ink hover:bg-ivory',
  ghost: 'px-5 tight:px-3.5 md:px-6 text-ivory ring-[1.5px] ring-ivory/40 ring-inset hover:bg-ivory/10 hover:ring-ivory',
  quiet: 'px-5 text-blue ring-[1.5px] ring-blue/25 ring-inset hover:bg-blue hover:text-ivory hover:ring-blue',
}

// Pill link, the shape of the brand pattern. The gold one ends in a round arrow; ghost is for dark grounds, quiet for light.
export default function Button({ href, onClick, variant = 'gold', children, className, arrowClassName }: Props) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        'group inline-flex h-14 items-center justify-center gap-3 rounded-full text-base tight:gap-2 tight:text-[15px] md:gap-4 font-semibold whitespace-nowrap transition-[background-color,box-shadow,scale] duration-300 active:scale-[0.98]',
        variants[variant],
        className,
      )}
    >
      {children}
      {variant === 'gold' && (
        <span aria-hidden="true" className={cn('grid size-10 place-items-center rounded-full bg-ink text-gold', arrowClassName)}>
          <ArrowLeft
            weight="bold"
            className="size-[18px] transition-transform duration-300 group-hover:-translate-x-0.5 ltr:-scale-x-100 ltr:group-hover:translate-x-0.5"
          />
        </span>
      )}
    </Link>
  )
}

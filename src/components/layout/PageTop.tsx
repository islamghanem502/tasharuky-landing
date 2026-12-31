import type { ReactNode } from 'react'
import { CaretLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import type { Action } from '@/types/content'

type Props = {
  parent?: Action // link to the page above, over the title
  title: string
  text?: string
  children?: ReactNode
}

// Title of an inner page, under the header
export default function PageTop({ parent, title, text, children }: Props) {
  return (
    <div className="wrap pt-[calc(var(--nav-h)+1.5rem)] md:pt-[calc(var(--nav-h)+2.5rem)]">
      {parent && (
        <Link href={parent.href} className="inline-flex min-h-8 items-center gap-1.5 text-[15px] font-semibold text-green transition-colors hover:text-ink">
          <CaretLeft aria-hidden="true" weight="bold" className="size-3.5 rtl:-scale-x-100" />
          {parent.label}
        </Link>
      )}
      <h1 className="text-[clamp(1.875rem,3.8vw,3rem)] leading-[1.4] font-bold text-balance text-green en:leading-[1.15]">{title}</h1>
      {text && <p className="mt-1.5 max-w-[38rem] text-[17px]/[1.85] text-pretty text-ink/80 en:mt-3 en:leading-[1.7]">{text}</p>}
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'
import Underline from '@/components/brand/Underline'
import { cn } from '@/lib/utils'
import Breadcrumb, { type Crumb } from '@/components/layout/Breadcrumb'

// a soft light from the end corner
const glow = {
  green:
    'bg-[radial-gradient(50%_80%_at_0%_0%,color-mix(in_oklab,var(--color-green-light)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(50%_80%_at_100%_0%,color-mix(in_oklab,var(--color-green-light)_30%,transparent),transparent_70%)]',
  gold: 'bg-[radial-gradient(50%_80%_at_0%_0%,color-mix(in_oklab,var(--color-gold)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(50%_80%_at_100%_0%,color-mix(in_oklab,var(--color-gold)_30%,transparent),transparent_70%)]',
}

type Props = {
  crumbs: Crumb[]
  lead?: string // small line above the title
  title: string
  accent?: string // last words, underlined
  text?: string
  aside?: ReactNode // beside the title from desktop up (figures, a button)
  children?: ReactNode // under the text
  tone?: 'green' | 'gold' // gold for the success stories
}

// Top of an inner page: breadcrumb and title on the warm band, under the floating header.
// Content that follows may overlap its bottom edge (-mt-10).
export default function PageHero({ crumbs, lead, title, accent, text, aside, children, tone = 'green' }: Props) {
  return (
    <section
      id="top"
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-paper pt-[calc(var(--nav-top)+var(--nav-h)+28px)] pb-20 sm:pt-[calc(var(--nav-top)+var(--nav-h)+40px)] sm:pb-24"
    >
      {/* faint drops, a soft green light from the end corner */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-drops [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <span aria-hidden="true" className={cn('absolute inset-0 -z-10', glow[tone])} />

      <div className="wrap">
        <Breadcrumb items={crumbs} />

        <div className="mt-6 grid items-end gap-8 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div>
            {lead && <p className="eyebrow">{lead}</p>}
            <h1 id="page-title" className="mt-2 text-[clamp(1.9rem,4vw,3rem)] leading-[1.3] font-extrabold text-balance text-ink">
              {title} {accent && <Underline className={tone === 'gold' ? 'fill-gold/60' : 'fill-green-light'}>{accent}</Underline>}
            </h1>
            {text && <p className="section-text mt-3">{text}</p>}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </section>
  )
}

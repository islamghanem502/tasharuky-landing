import type { ReactNode } from 'react'
import Underline from '@/components/brand/Underline'
import { cn } from '@/lib/utils'
import Breadcrumb, { type Crumb } from '@/components/layout/Breadcrumb'

// a soft light from the end corner
const glow = {
  green:
    'bg-[radial-gradient(50%_80%_at_0%_0%,color-mix(in_oklab,var(--color-green-light)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(50%_80%_at_100%_0%,color-mix(in_oklab,var(--color-green-light)_30%,transparent),transparent_70%)]',
  rose: 'bg-[radial-gradient(50%_80%_at_0%_0%,color-mix(in_oklab,var(--color-rose)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(50%_80%_at_100%_0%,color-mix(in_oklab,var(--color-rose)_30%,transparent),transparent_70%)]',
  gold: 'bg-[radial-gradient(50%_80%_at_0%_0%,color-mix(in_oklab,var(--color-gold)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(50%_80%_at_100%_0%,color-mix(in_oklab,var(--color-gold)_30%,transparent),transparent_70%)]',
}

// the dark band of a campaign page: green for an open campaign, gold for a success story, rose for an ended one
const band = {
  green: 'bg-linear-to-b from-deep to-forest',
  gold: 'bg-linear-to-b from-gold-ink to-[#6e3f08]',
  rose: 'bg-linear-to-b from-rose-ink to-[#6f1d33]',
}
const bandGlow =
  'bg-[radial-gradient(50%_90%_at_0%_0%,rgb(255_255_255/0.14),transparent_70%)] ltr:bg-[radial-gradient(50%_90%_at_100%_0%,rgb(255_255_255/0.14),transparent_70%)]'

type Props = {
  crumbs: Crumb[]
  lead?: string // small line above the title
  title: string
  accent?: string // last words, underlined
  text?: string
  aside?: ReactNode // beside the title from desktop up (figures, a button)
  children?: ReactNode // under the text
  tone?: 'green' | 'gold' | 'rose' // gold for the success stories, rose for an ended campaign
  dark?: boolean // a coloured band with white text, for a campaign page; the content that follows overlaps its foot
}

// Top of an inner page: breadcrumb and title on the warm band, under the floating header.
// Content that follows may overlap its bottom edge (-mt-10).
export default function PageHero({ crumbs, lead, title, accent, text, aside, children, tone = 'green', dark }: Props) {
  return (
    <section
      id="top"
      aria-labelledby="page-title"
      className={cn(
        'relative isolate overflow-hidden pt-[calc(var(--nav-top)+var(--nav-h)+28px)] sm:pt-[calc(var(--nav-top)+var(--nav-h)+40px)]',
        dark ? cn(band[tone], 'pb-28 text-white [--eyebrow:rgb(255_255_255/0.85)] [--text:rgb(255_255_255/0.8)] sm:pb-32') : 'bg-paper pb-20 sm:pb-24',
      )}
    >
      {/* faint drops, a soft light from the end corner */}
      <span
        aria-hidden="true"
        className={cn('absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]', dark ? 'bg-drops-light' : 'bg-drops')}
      />
      <span aria-hidden="true" className={cn('absolute inset-0 -z-10', dark ? bandGlow : glow[tone])} />

      <div className="wrap">
        <Breadcrumb items={crumbs} dark={dark} />

        <div className="mt-6 grid items-end gap-8 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div>
            {lead && <p className="eyebrow">{lead}</p>}
            <h1
              id="page-title"
              className={cn('mt-2 text-[clamp(1.9rem,4vw,3rem)] leading-[1.3] font-extrabold text-balance', dark ? 'text-white' : 'text-ink')}
            >
              {title} {accent && <Underline className={dark ? 'fill-gold/70' : tone === 'gold' ? 'fill-gold/60' : 'fill-green-light'}>{accent}</Underline>}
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

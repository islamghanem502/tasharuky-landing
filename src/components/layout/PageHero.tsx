import type { ReactNode } from 'react'
import LargePrint from '@/components/brand/LargePrint'
import Breadcrumb, { type Crumb } from '@/components/layout/Breadcrumb'
import Eyebrow from '@/components/shared/Eyebrow'
import { cn } from '@/lib/utils'

type Props = {
  crumbs: Crumb[]
  lead?: string // small line above the title
  title: string
  accent?: string // last words, in crimson; the title before them is blue
  text?: string
  aside?: ReactNode // beside the title on computers (figures)
  children?: ReactNode // under the text
  dark?: 'crimson' | 'coal' // a coloured band for a campaign's page: crimson, or coal once it ended
}

const grounds = {
  light: { band: 'bg-ivory pb-16 md:pb-20', print: 'fill-crimson/[.05]' },
  crimson: { band: 'bg-crimson pb-24 text-ivory [--focus:var(--color-gold)] md:pb-28', print: 'fill-ivory/[.06]' },
  coal: { band: 'bg-coal pb-24 text-ivory [--focus:var(--color-gold)] md:pb-28', print: 'fill-ivory/[.04]' },
}

// Top of an inner page, under the header: the trail and the title, over the guide's large print.
// The content that follows overlaps its foot (-mt-8 on the light one, -mt-16 on a dark one).
export default function PageHero({ crumbs, lead, title, accent, text, aside, children, dark }: Props) {
  const { band, print } = grounds[dark ?? 'light']

  return (
    <section
      id="top"
      aria-labelledby="page-title"
      className={cn('relative isolate overflow-hidden pt-[calc(var(--nav-h)+16px)] md:pt-[calc(var(--nav-h)+28px)]', band)}
    >
      <LargePrint className={cn('absolute bottom-0 left-0 -z-10 w-[70%] max-w-[420px] ltr:right-0 ltr:left-auto ltr:-scale-x-100', print)} />

      <div className="wrap">
        <Breadcrumb items={crumbs} dark={!!dark} />
        <div className="mt-5 grid items-end gap-x-12 gap-y-6 md:mt-7 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            {lead && <Eyebrow dark={!!dark}>{lead}</Eyebrow>}
            <h1
              id="page-title"
              className={cn(
                'mt-2 max-w-[24em] text-[clamp(1.625rem,3.4vw,2.5rem)] leading-[1.4] font-bold text-balance en:leading-[1.15]',
                !dark && (accent ? 'text-blue' : 'text-ink'),
              )}
            >
              {title} {accent && <span className="text-crimson">{accent}</span>}
            </h1>
            {text && <p className={cn('mt-3 max-w-[42em] text-base/[1.8] text-pretty en:leading-[1.65]', dark && 'text-ivory/90')}>{text}</p>}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </section>
  )
}

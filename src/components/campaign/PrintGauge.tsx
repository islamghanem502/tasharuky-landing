import type { CSSProperties } from 'react'
import type { Campaign } from '@/types/content'
import { fingerprint } from '@/components/brand/paths'
import { pct, ridgesLit } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { campaign: Pick<Campaign, 'raised' | 'target'>; on: boolean; className?: string }

// How far a campaign has come, as the logo's print, in the logo's crimson on every card. A ridge lights for every seventh
// of the goal, from the core out, and the ridge whose turn it is beats softly until someone completes it;
// it lights up while the card is pointed at.
// `on` stamps it, then lights it.
export default function PrintGauge({ campaign, on, className }: Props) {
  const lit = ridgesLit(campaign, fingerprint.length)

  return (
    <div
      className={cn(
        'grid place-content-center justify-items-center o-corners-full bg-crimson text-ivory transition-[scale,opacity] duration-500 ease-soft',
        !on && 'scale-125 opacity-0',
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 100 102" className="w-[33px] @min-[318px]:w-[38px]">
        {fingerprint.map((d, i) => {
          const turn = fingerprint.length - 1 - i // the paths run from the outer ridge in
          return (
            <path
              key={d}
              d={d}
              style={{ '--turn': turn } as CSSProperties}
              className={cn(
                'transition-[fill] delay-[calc(450ms+var(--turn)*160ms)] duration-500',
                on && turn <= lit ? 'fill-gold' : 'fill-ivory/25',
                on && turn === lit && 'opacity-50 group-hover/card:opacity-100 motion-safe:not-group-hover/card:animate-next',
              )}
            />
          )
        })}
      </svg>
      <b dir="ltr" className="mt-1 text-[13px] leading-none @min-[318px]:text-sm font-bold tabular-nums">
        {pct(campaign)}%
      </b>
    </div>
  )
}

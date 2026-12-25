import type { CSSProperties } from 'react'
import type { Campaign } from '@/types/content'
import { fingerprint } from '@/components/brand/paths'
import { ridgesLit } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { campaign: Campaign; on: boolean; lit: string; rest: string; className?: string }

// The logo's print as progress: a ridge lights for every seventh of the goal, from the core out, and the ridge whose turn
// it is beats softly. `on` starts it; `lit` and `rest` are fill classes.
export default function Ridges({ campaign, on, lit, rest, className }: Props) {
  const count = ridgesLit(campaign, fingerprint.length)
  return (
    <svg aria-hidden="true" viewBox="0 0 100 102" className={className}>
      {fingerprint.map((d, i) => {
        const turn = fingerprint.length - 1 - i // the paths run from the outer ridge in
        return (
          <path
            key={d}
            d={d}
            style={{ '--turn': turn } as CSSProperties}
            className={cn(
              'transition-[fill] delay-[calc(450ms+var(--turn)*160ms)] duration-500',
              on && turn <= count ? lit : rest,
              on && turn === count && 'opacity-50 motion-safe:animate-next',
            )}
          />
        )
      })}
    </svg>
  )
}

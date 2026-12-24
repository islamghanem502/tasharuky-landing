import type { CSSProperties } from 'react'
import type { Campaign, WordTone } from '@/types/content'
import { fingerprint } from '@/components/brand/paths'
import { pct, ridgesLit } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { campaign: Campaign; on: boolean; className?: string }

const tones: Record<WordTone, { disc: string; lit: string; rest: string }> = {
  crimson: { disc: 'bg-crimson text-ivory', lit: 'fill-gold', rest: 'fill-ivory/20' },
  blue: { disc: 'bg-blue text-ivory', lit: 'fill-gold', rest: 'fill-ivory/20' },
  gold: { disc: 'bg-gold text-ink', lit: 'fill-crimson', rest: 'fill-ink/15' },
}

// How far a campaign has come, as the logo's print: a ridge lights for every seventh of the goal, from the core out,
// and the ridge whose turn it is beats softly until someone completes it. `on` starts it.
export default function PrintGauge({ campaign, on, className }: Props) {
  const tone = tones[campaign.tone]
  const lit = ridgesLit(campaign, fingerprint.length)

  return (
    <div className={cn('grid aspect-square place-content-center justify-items-center rounded-full', tone.disc, className)}>
      <svg aria-hidden="true" viewBox="0 0 100 102" className="w-11 sm:w-14 lg:w-[72px] xl:w-28">
        {fingerprint.map((d, i) => {
          const turn = fingerprint.length - 1 - i // the paths run from the outer ridge in
          const next = turn === lit
          return (
            <path
              key={d}
              d={d}
              style={{ '--turn': turn } as CSSProperties}
              className={cn(
                'transition-[fill] delay-[calc(700ms+var(--turn)*160ms)] duration-500',
                on && turn < lit ? tone.lit : tone.rest,
                on && next && cn(tone.lit, 'opacity-50 motion-safe:animate-next'),
              )}
            />
          )
        })}
      </svg>
      <b dir="ltr" className="mt-1 text-sm leading-none font-bold tabular-nums sm:text-lg xl:mt-3 xl:text-[28px]">
        {pct(campaign)}%
      </b>
    </div>
  )
}

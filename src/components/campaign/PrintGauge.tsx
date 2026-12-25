import type { Campaign } from '@/types/content'
import Ridges from '@/components/campaign/Ridges'
import { pct } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { campaign: Campaign; on: boolean; className?: string }

// How far a campaign has come, as the logo's print, in the logo's crimson on every card. `on` stamps it, then lights it.
export default function PrintGauge({ campaign, on, className }: Props) {
  return (
    <div
      className={cn(
        'grid place-content-center justify-items-center rounded-full bg-crimson text-ivory transition-[scale,opacity] duration-500 ease-soft',
        !on && 'scale-125 opacity-0',
        className,
      )}
    >
      <Ridges campaign={campaign} on={on} lit="fill-gold" rest="fill-ivory/25" className="w-[38px] @min-[318px]:w-[42px]" />
      <b dir="ltr" className="mt-1 text-sm leading-none font-bold tabular-nums">
        {pct(campaign)}%
      </b>
    </div>
  )
}

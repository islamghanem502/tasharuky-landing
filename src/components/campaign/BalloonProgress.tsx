import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type Props = { percent: number; on: boolean } // on: starts moving

// Progress of a campaign: an Eid balloon rides on the line up to the percent of the goal
export default function BalloonProgress({ percent, on }: Props) {
  const move = 'translate-x-(--to) transition-transform delay-150 duration-[1.8s] ease-soft rtl:-translate-x-(--to)'
  const to = (value: number) => ({ '--to': `${on ? value : 0}%` }) as CSSProperties

  return (
    <div className="relative h-2 bg-shade">
      <div className="absolute inset-0 overflow-hidden">
        <span className={cn('absolute inset-y-0 end-full w-full rounded-e-full bg-yellow', move)} style={to(percent)} />
      </div>

      {/* as wide as the line, so its own percent moves the balloon. It stays inside the card near both ends. */}
      <div className={cn('pointer-events-none absolute inset-0', move)} style={to(Math.min(90, Math.max(10, percent)))}>
        <svg
          viewBox="0 0 100 160"
          aria-hidden="true"
          className="absolute start-0 bottom-1 w-15 origin-bottom overflow-visible transition-[scale] duration-500 ease-soft group-hover/card:scale-115 ltr:-translate-x-1/2 rtl:translate-x-1/2"
        >
          <g className="origin-[50px_160px] motion-safe:animate-sway">
            <path d="M50 116q-9 11 0 22t0 22" fill="none" stroke="#fff" strokeWidth="4" />
            <path
              d="M50 2c31 0 47 22 47 50 0 31-24 53-41 57l5 9H39l5-9C27 105 3 83 3 52 3 24 19 2 50 2Z"
              className="fill-yellow drop-shadow-[4px_6px_4px_rgb(16_35_29/0.4)]"
            />
            <path d="M15 40q4-15 16-22" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" opacity="0.8" />
            <text x="50" y="65" textAnchor="middle" direction="ltr" className="fill-ink text-[27px] font-bold">
              {percent}%
            </text>
          </g>
        </svg>
      </div>
    </div>
  )
}

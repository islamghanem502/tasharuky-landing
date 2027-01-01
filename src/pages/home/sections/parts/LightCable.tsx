import { useId } from 'react'
import Bulb from '@/components/shared/Bulb'
import { cn } from '@/lib/utils'

// On the 1480 x 990 grid of the hero picture: one round curve from the giver's window to the child's room
const cable = 'M735 74C940 64 1180 130 1226 300Q1240 352 1236 404'
const end = { x: 1236, y: 404 }

// x and y of each bulb, at equal steps on the cable
const bulbs = [
  [835, 75],
  [951, 92],
  [1061, 129],
  [1159, 192],
  [1223, 289],
]

// All but the open shutter, so the cable comes out from behind it
const wall = 'M752-60L753 20 780 590V990H1600V-60Z'

const start = 1.2 // seconds before the first light leaves the window
const travel = 2.2 // seconds from the window to the child, as in --animate-travel
const passes = (i: number) => start + (travel * (i + 1)) / (bulbs.length + 1)

type Props = { className?: string }

// Joy on its way: a light travels along the cable, turns on every bulb it passes, then the one above the child
export default function LightCable({ className }: Props) {
  const id = useId()
  const arrives = `${start + travel}s`

  return (
    <svg viewBox="0 0 1480 990" aria-hidden="true" className={cn('pointer-events-none overflow-visible text-[#d6dcd9]', className)}>
      <clipPath id={id}>
        <path d={wall} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={cable} fill="none" stroke="#10231d" strokeWidth="7" opacity="0.12" transform="translate(15 20)" />
        <path d={cable} fill="none" stroke="#10231d" strokeWidth="5" strokeLinecap="round" />

        {bulbs.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(2.1)`}>
            <g className="motion-safe:animate-light" style={{ animationDelay: `${passes(i)}s` }}>
              <circle cy="19" r="22" className="origin-[0_19px] fill-yellow opacity-20 motion-safe:animate-pass" style={{ animationDelay: `${passes(i)}s` }} />
            </g>
            <Bulb delay={passes(i)} />
          </g>
        ))}

        {/* the light on its way: a dash of no length with round ends */}
        <g fill="none" strokeLinecap="round" strokeDasharray="0.001 2" className="stroke-yellow">
          <path
            d={cable}
            pathLength="1"
            strokeWidth="64"
            className="opacity-0 [--peak:0.3] motion-safe:animate-travel"
            style={{ animationDelay: `${start}s` }}
          />
          <path d={cable} pathLength="1" strokeWidth="27" className="opacity-0 motion-safe:animate-travel" style={{ animationDelay: `${start}s` }} />
        </g>

        <g transform={`translate(${end.x} ${end.y}) scale(2.4)`}>
          <g className="motion-safe:animate-light" style={{ animationDelay: arrives }}>
            <circle cy="19" r="21" className="origin-[0_19px] fill-[#ff9d1e] opacity-35 motion-safe:animate-pass" style={{ animationDelay: arrives }} />
          </g>
          <circle
            cy="19"
            r="21"
            fill="none"
            strokeWidth="2"
            className="origin-[0_19px] stroke-yellow opacity-0 motion-safe:animate-ripple"
            style={{ animationDelay: arrives }}
          />
          <Bulb delay={start + travel} />
        </g>
      </g>
    </svg>
  )
}

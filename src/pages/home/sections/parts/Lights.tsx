import { useId } from 'react'
import Bulb from '@/components/shared/Bulb'
import { cn } from '@/lib/utils'

// Each cable: start, middle handle and end, on the 1416 x 1821 grid of the hero picture.
// It starts at the top corner of the open shutter and goes past the edge of any screen.
const cables = [
  { from: [1049, 143], bend: [1650, 300], to: [2302, 20], bulbs: 6 },
  { from: [2302, 20], bend: [3183, 190], to: [4116, 0], bulbs: 9 },
  { from: [4116, 0], bend: [5000, 180], to: [6100, 0], bulbs: 8 },
]

// Point of a cable, t from 0 to 1
const at = ({ from, bend, to }: (typeof cables)[number], t: number) =>
  [0, 1].map((i) => Math.round((1 - t) ** 2 * from[i] + 2 * t * (1 - t) * bend[i] + t ** 2 * to[i]))

type Props = { mirror?: boolean; className?: string } // mirror: goes to the left, for the English page

// String of Eid lights. The bulbs turn on one after the other, then sway. Their shadow falls on the wall.
export default function Lights({ mirror, className }: Props) {
  const id = useId()
  const x = (value: number) => (mirror ? 1053 - value : value)
  const d = cables.map(({ from, bend, to }) => `M${x(from[0])} ${from[1]}Q${x(bend[0])} ${bend[1]} ${x(to[0])} ${to[1]}`).join('')
  const bulbs = cables.flatMap((cable) => Array.from({ length: cable.bulbs }, (_, i) => at(cable, (i + 0.6) / (cable.bulbs + 0.2))))
  const turnOn = (i: number) => 0.7 + i * 0.11

  return (
    <svg viewBox="0 0 1416 1821" aria-hidden="true" className={cn('pointer-events-none overflow-visible text-[#6d5526]', className)}>
      <defs>
        <filter id={`${id}-shadow`} x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0.2" stopColor="#ffc640" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffc640" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(42 56)" opacity="0.5" filter={`url(#${id}-shadow)`} fill="#030a1c">
        <path d={d} fill="none" stroke="#030a1c" strokeWidth="9" />
        {bulbs.map(([bx, by]) => (
          <path key={bx} transform={`translate(${x(bx)} ${by}) scale(2.7)`} d="M-3-2h6v10q6 5 6 12a9 9 0 0 1-18 0q0-7 6-12Z" />
        ))}
      </g>

      <path d={d} fill="none" stroke="#0b1a3d" strokeWidth="7" />
      {bulbs.map(([bx, by], i) => (
        <g key={bx} transform={`translate(${x(bx)} ${by}) scale(2.7)`}>
          <g className="motion-safe:animate-sway" style={{ animationDelay: `${(i % 5) * -0.8}s` }}>
            <circle cy="18" r="30" fill={`url(#${id}-glow)`} className="motion-safe:animate-light" style={{ animationDelay: `${turnOn(i)}s` }} />
            <Bulb delay={turnOn(i)} />
          </g>
        </g>
      ))}
    </svg>
  )
}

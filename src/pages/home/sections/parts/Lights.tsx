import { useId } from 'react'
import Bulb from '@/components/shared/Bulb'
import { cn } from '@/lib/utils'

// Each cable: start, middle handle and end, on the 1055 x 1367 grid of the hero picture.
// It starts at the top corner of the open shutter and goes past the edge of any screen.
const cables = [
  { from: [728, 74], bend: [1180, 190], to: [1670, -20], bulbs: 6 },
  { from: [1670, -20], bend: [2330, 108], to: [3030, -36], bulbs: 9 },
  { from: [3030, -36], bend: [3700, 100], to: [4520, -36], bulbs: 8 },
]

// Point of a cable, t from 0 to 1
const at = ({ from, bend, to }: (typeof cables)[number], t: number) =>
  [0, 1].map((i) => Math.round((1 - t) ** 2 * from[i] + 2 * t * (1 - t) * bend[i] + t ** 2 * to[i]))

type Props = { mirror?: boolean; className?: string } // mirror: goes to the left, for the English page

// String of Eid lights. The bulbs turn on one after the other, then sway. Their shadow falls on the wall.
export default function Lights({ mirror, className }: Props) {
  const id = useId()
  const x = (value: number) => (mirror ? 740 - value : value)
  const d = cables.map(({ from, bend, to }) => `M${x(from[0])} ${from[1]}Q${x(bend[0])} ${bend[1]} ${x(to[0])} ${to[1]}`).join('')
  const bulbs = cables.flatMap((cable) => Array.from({ length: cable.bulbs }, (_, i) => at(cable, (i + 0.6) / (cable.bulbs + 0.2))))
  const turnOn = (i: number) => 0.7 + i * 0.11

  return (
    <svg viewBox="0 0 1055 1367" aria-hidden="true" className={cn('pointer-events-none overflow-visible text-[#8a6a22]', className)}>
      <defs>
        <filter id={`${id}-shadow`} x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0.2" stopColor="#ffc640" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffc640" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="translate(26 34)" opacity="0.35" filter={`url(#${id}-shadow)`} fill="#54421e">
        <path d={d} fill="none" stroke="#54421e" strokeWidth="6" />
        {bulbs.map(([bx, by]) => (
          <path key={bx} transform={`translate(${x(bx)} ${by}) scale(2)`} d="M-3-2h6v10q6 5 6 12a9 9 0 0 1-18 0q0-7 6-12Z" />
        ))}
      </g>

      <path d={d} fill="none" stroke="#10231d" strokeWidth="4.5" />
      {bulbs.map(([bx, by], i) => (
        <g key={bx} transform={`translate(${x(bx)} ${by}) scale(2)`}>
          <g className="motion-safe:animate-sway" style={{ animationDelay: `${(i % 5) * -0.8}s` }}>
            <circle cy="18" r="30" fill={`url(#${id}-glow)`} className="motion-safe:animate-light" style={{ animationDelay: `${turnOn(i)}s` }} />
            <Bulb delay={turnOn(i)} />
          </g>
        </g>
      ))}
    </svg>
  )
}

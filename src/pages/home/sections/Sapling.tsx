import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

type Props = { seen: boolean; dark?: boolean; className?: string } // dark: on the dark green card

// Olive leaf from its stalk (0, 0) to its tip (44, -6), with a midrib
const LEAF = 'M0 0C10 -9 28 -13 44 -6C30 3 12 4 0 0Z'
const RIB = 'M3 -1C15 -5 28 -7 39 -6'
const DROP = 'M0 -8C-2.6 -4.2 -5 -1.2 -5 2a5 5 0 0 0 10 0C5 -1.2 2.6 -4.2 0 -8Z'

const tones = { ink: '#027e58', green: '#039d6e', mint: '#4fbf91', light: '#81cfb7' }

// x, y: stalk; r: rotation; s: scale; flip: points to the left
const LEAVES: { x: number; y: number; r: number; s: number; tone: keyof typeof tones; flip?: true }[] = [
  { x: 90, y: 236, r: -30, s: 1, tone: 'ink' },
  { x: 90, y: 220, r: 24, s: 0.95, tone: 'green', flip: true },
  { x: 106, y: 170, r: -58, s: 0.85, tone: 'light' },
  { x: 120, y: 163, r: 36, s: 0.77, tone: 'ink' },
  { x: 134, y: 158, r: -12, s: 1, tone: 'green' },
  { x: 92, y: 158, r: -42, s: 0.83, tone: 'mint' },
  { x: 78, y: 131, r: 56, s: 0.83, tone: 'light', flip: true },
  { x: 66, y: 127, r: -28, s: 0.75, tone: 'ink', flip: true },
  { x: 52, y: 124, r: 12, s: 1, tone: 'green', flip: true },
  { x: 96, y: 106, r: -30, s: 0.87, tone: 'green' },
  { x: 95, y: 100, r: 30, s: 0.85, tone: 'mint', flip: true },
  { x: 100, y: 66, r: -62, s: 0.95, tone: 'green' },
  { x: 100, y: 66, r: 62, s: 0.95, tone: 'ink', flip: true },
  { x: 100, y: 64, r: -90, s: 0.83, tone: 'light' },
]

const OLIVES = [
  { x: 117, y: 174, tone: '#013c2a' },
  { x: 127, y: 171, tone: '#027e58' },
  { x: 70, y: 137, tone: '#013c2a' },
  { x: 108, y: 82, tone: '#027e58' },
]

const DROPS = [
  { x: 54, y: 4, delay: 1.6 },
  { x: 146, y: -4, delay: 2.8 },
  { x: 100, y: -12, delay: 4 },
]

// Grows once seen: stem draws up, leaves open bottom to top, olives come last.
// Light rain keeps falling over it, except with reduced motion.
export default function Sapling({ seen, dark, className }: Props) {
  const stem = dark ? '#81cfb7' : '#013c2a'
  const draw = (delay: number): { className: string; style: CSSProperties } => ({
    className: 'transition-[stroke-dashoffset] duration-[1.3s] ease-soft motion-reduce:transition-none',
    style: { strokeDasharray: 1, strokeDashoffset: seen ? 0 : 1, transitionDelay: `${delay}s` },
  })
  const pop = (delay: number) => ({
    className: cn(
      'origin-top-left transition-[scale] duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none',
      seen ? 'scale-100' : 'scale-0',
    ),
    style: { transitionDelay: `${delay}s` },
  })

  return (
    <svg aria-hidden="true" viewBox="0 -24 180 286" className={cn('block h-auto overflow-visible', className)}>
      {/* sun */}
      <circle
        cx="130"
        cy="62"
        r="36"
        fill="#f2b450"
        className="transition-opacity duration-1000 motion-reduce:transition-none"
        style={{ opacity: seen ? (dark ? 0.85 : 0.4) : 0 }}
      />

      {/* rain */}
      {DROPS.map((d) => (
        <path
          key={d.x}
          d={DROP}
          transform={`translate(${d.x} ${d.y})`}
          fill={dark ? '#81cfb7' : '#039d6e'}
          fillOpacity=".55"
          className={cn(seen ? 'motion-safe:animate-rain' : 'opacity-0')}
          style={{ animationDelay: `${d.delay}s` }}
        />
      ))}

      {/* stem and branches */}
      <g fill="none" stroke={stem} strokeLinecap="round">
        <path pathLength={1} strokeWidth="4.6" d="M90 262C88 230 95 204 91 176C88 150 92 122 97 92C99 80 100 72 100 64" {...draw(0)} />
        <path pathLength={1} strokeWidth="3" d="M91 182C102 170 116 162 134 158" {...draw(0.5)} />
        <path pathLength={1} strokeWidth="2.8" d="M92 142C80 132 68 126 52 124" {...draw(0.7)} />
      </g>

      {LEAVES.map((l) => (
        <g key={`${l.x}-${l.y}-${l.r}`} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.flip ? -l.s : l.s} ${l.s})`}>
          <g {...pop(0.35 + ((262 - l.y) / 200) * 0.9)}>
            <path d={LEAF} fill={tones[l.tone]} />
            <path d={RIB} fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </g>
      ))}

      {OLIVES.map((o, i) => (
        <g key={`${o.x}-${o.y}`} transform={`translate(${o.x} ${o.y})`}>
          <g {...pop(1.5 + i * 0.12)}>
            <ellipse rx="4.2" ry="5.4" fill={dark ? '#e8f5f0' : o.tone} />
            <circle cx="-1.4" cy="-2" r="1.2" fill="#fff" fillOpacity=".5" />
          </g>
        </g>
      ))}

      {/* grass at the foot */}
      <path
        d="M68 262c2-8 6-14 12-18M78 262c0-7 2-12 6-15M104 262c-1-8-4-13-9-17M113 262c1-6 4-10 8-12"
        fill="none"
        stroke="#81cfb7"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

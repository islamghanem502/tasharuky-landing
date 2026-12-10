import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Line drawings growing from the ground: the logo's leaf hand, wheat, sprouts, and rain falling on them.
// Decorative only. Sits at the bottom of a dark panel.

// Leaf-fingered hand from the logo (48×60, wrist at the bottom)
const hand = (
  <>
    <path d="M16.2 60C15.6 51.5 15.2 47 15.6 44M16.4 39.5C16.6 37.5 16.8 36.5 16.4 35.4M32.7 36.5C33.4 39 33.6 42 33.2 46C32.8 50.5 32 55 31.6 60" />
    <path transform="translate(18.6 35) rotate(-17)" d="M-2.3 0C-2.3 -11.8 -1.1 -17.1 0 -19C1.1 -17.1 2.3 -11.8 2.3 0" />
    <path transform="translate(22.8 33.2) rotate(-5)" d="M-2.3 0C-2.3 -14.3 -1.1 -20.7 0 -23C1.1 -20.7 2.3 -14.3 2.3 0" />
    <path transform="translate(27 33.6) rotate(6)" d="M-2.3 0C-2.3 -13 -1.1 -18.9 0 -21C1.1 -18.9 2.3 -13 2.3 0" />
    <path transform="translate(30.6 35.6) rotate(18)" d="M-2.3 0C-2.3 -9.9 -1.1 -14.4 0 -16C1.1 -14.4 2.3 -9.9 2.3 0" />
    <path transform="translate(15.8 42) rotate(-62)" d="M-2.2 0C-2.2 -8.1 -1.1 -11.7 0 -13C1.1 -11.7 2.2 -8.1 2.2 0" />
  </>
)

// Wheat stalk (48×48, stem at the bottom)
const wheat = (
  <>
    <path d="M24 48V11M24 38C20 37 17 34 16 30M24 8V3M20 8l-2-4M28 8l2-4" />
    <path d="M24 15C21 14 19.5 11 20 8C23 9 24.5 12 24 15ZM24 15C27 14 28.5 11 28 8C25 9 23.5 12 24 15Z" />
    <path d="M24 22C21 21 19 18 19.5 15C22.5 16 24.5 19 24 22ZM24 22C27 21 29 18 28.5 15C25.5 16 23.5 19 24 22Z" />
    <path d="M24 29C21 28 19 25 19.5 22C22.5 23 24.5 26 24 29ZM24 29C27 28 29 25 28.5 22C25.5 23 23.5 26 24 29Z" />
  </>
)

// Young sprout (48×48)
const sprout = (
  <path d="M24 48V24M24 32C16 32 11.5 26 12 19C20 19 24 24.5 24 32ZM24 27C32 27 36.5 21 36 14C28 14 24 19.5 24 27Z" />
)

// Olive branch, standing (48×64)
const olive = (
  <>
    <path d="M24 64C24 46 26 28 32 4" />
    <path d="M24.5 52C18 50 15 45 15.5 40C21 42 24 46 24.5 52ZM25 42C31 40 34 35 33.5 30C28 32 25 36 25 42Z" />
    <path d="M26 32C20 30 17.5 25 18 20C23.5 22 26 26 26 32ZM28 22C33.5 20 36 15 35.5 10C30.5 12 28 16 28 22Z" />
    <ellipse cx="18" cy="56" rx="2.6" ry="3.4" />
    <ellipse cx="34" cy="44" rx="2.6" ry="3.4" />
  </>
)

const drop = 'M0 -7C0 -7 -3.6 -2 -3.6 0.6A3.6 3.6 0 0 0 3.6 0.6C3.6 -2 0 -7 0 -7Z'

type Item = { art: ReactNode; x: number; s: number; w: number; h: number; flip?: boolean; delay: number }

// Placed by hand, bottoms sink a little below the ground line
const items: Item[] = [
  { art: wheat, x: 8, s: 3.4, w: 48, h: 48, delay: 0.5 },
  { art: hand, x: 120, s: 2.9, w: 48, h: 60, delay: 0.3 },
  { art: sprout, x: 262, s: 1.9, w: 48, h: 48, delay: 0.7 },
  { art: olive, x: 380, s: 2.6, w: 48, h: 64, delay: 0.4 },
  { art: sprout, x: 532, s: 1.5, w: 48, h: 48, delay: 0.8 },
  { art: hand, x: 590, s: 2.3, w: 48, h: 60, flip: true, delay: 0.6 },
]

// Rain: [x, y, scale]. Kept above the drawings
const drops: [number, number, number][] = [
  [440, 70, 1.3],
  [470, 130, 1],
  [418, 168, 0.85],
  [190, 40, 0.9],
  [640, 60, 1],
  [330, 110, 0.8],
  [80, 120, 0.8],
]
const streaks = 'M150 30l-5 14M560 20l-5 14M260 60l-5 14M690 120l-5 14M30 60l-5 14M510 90l-5 14'

const H = 300

export default function GroundArt({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 720 ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={cn('pointer-events-none', className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        {/* slight wobble so lines feel drawn, not plotted */}
        <filter id="ground-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="1" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>

      <g filter="url(#ground-rough)" strokeWidth="1.6">
        {items.map((it, i) => {
          const y = H - it.h * it.s + 8
          const flip = it.flip ? `translate(${it.w * it.s} 0) scale(-1 1)` : ''
          return (
            // stroke divided by scale keeps every line the same weight
            <g key={i} transform={`translate(${it.x} ${y}) ${flip} scale(${it.s})`} strokeWidth={1.6 / it.s}>
              <g
                className="origin-bottom [transform-box:fill-box] motion-safe:animate-grow"
                style={{ animationDelay: `${it.delay}s` }}
              >
                {it.art}
              </g>
            </g>
          )
        })}

        <path d={streaks} opacity=".6" className="motion-safe:animate-fall" style={{ animationDelay: '1s' }} />
        {drops.map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={1.6 / s}>
            <path d={drop} className="motion-safe:animate-fall" style={{ animationDelay: `${1 + i * 0.12}s` }} />
          </g>
        ))}
      </g>
    </svg>
  )
}

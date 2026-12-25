import { useId, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { phone, wide, type Wave } from './wave'

type Props = { alt: string; photos: string[]; className?: string }

type Spot = { left: number; foot: number; width: number; grey: number } // in pixels of the drawing; the wave hides what is under it
type Shape = { x: number; y: number; w: number; h?: number; tone: string; line?: boolean }

// Same order as the photos: from the print outwards
const wideSpots: Spot[] = [
  { left: 334, foot: 478, width: 344, grey: 0 },
  { left: 636, foot: 476, width: 232, grey: 0 },
  { left: 872, foot: 486, width: 186, grey: 0.55 },
  { left: 1062, foot: 536, width: 112, grey: 1 },
  { left: 1186, foot: 522, width: 150, grey: 1 },
]
const phoneSpots: (Spot | null)[] = [
  { left: 98, foot: 200, width: 168, grey: 0 },
  null,
  { left: 252, foot: 201, width: 80, grey: 0.6 },
  null,
  { left: 332, foot: 206, width: 64, grey: 1 },
]

// Grey ones take a colour with the rest when the button is pointed at
const grey = 'text-[#d3cec3] transition-colors delay-300 duration-700'
const wideShapes: Shape[] = [
  { x: 452, y: 92, w: 236, tone: 'text-gold' },
  { x: 664, y: 214, w: 176, tone: 'text-turquoise' },
  { x: 352, y: 92, w: 30, h: 78, tone: 'text-gold', line: true },
  { x: 394, y: 92, w: 30, tone: 'text-blue' },
  { x: 394, y: 140, w: 30, tone: 'text-crimson', line: true },
  { x: 912, y: 344, w: 120, tone: cn(grey, 'group-has-[a:hover]:text-crimson') },
  { x: 1346, y: 404, w: 26, h: 66, tone: cn(grey, 'group-has-[a:hover]:text-gold'), line: true },
]
const phoneShapes: Shape[] = [
  { x: 150, y: 10, w: 112, tone: 'text-gold' },
  { x: 106, y: 18, w: 14, h: 38, tone: 'text-gold', line: true },
  { x: 126, y: 42, w: 14, tone: 'text-crimson', line: true },
  { x: 268, y: 92, w: 60, tone: grey },
]

// The logo's print, its lines running on as a wave. People near the print are in full colour, and the colour fades with the
// distance: what a mark leaves in the lives of others. Pointing at the section's button carries the colour to the end.
export default function PrintWave({ alt, photos, className }: Props) {
  return (
    <div className={className}>
      <p className="sr-only">{alt}</p>
      <Scene wave={phone} spots={phoneSpots} shapes={phoneShapes} photos={photos} className="sm:hidden" />
      <Scene wave={wide} spots={wideSpots} shapes={wideShapes} photos={photos} className="max-sm:hidden" />
    </div>
  )
}

type SceneProps = { wave: Wave; spots: (Spot | null)[]; shapes: Shape[]; photos: string[]; className: string }

function Scene({ wave: { width, height, ground, lines }, spots, shapes, photos, className }: SceneProps) {
  const id = useId()
  // the print comes in from the end side: from the left in Arabic, mirrored in English
  const percent = (part: number, whole: number) => `${(part / whole) * 100}%`

  return (
    <div className={cn('relative ltr:-scale-x-100', className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className="absolute inset-0">
        {shapes.map(({ x, y, w, h = w, tone, line }) =>
          h > 100 || (h === w && !line) ? (
            <path
              key={`${x} ${y}`}
              d="M50 0C86 0 100 14 100 50S86 100 50 100 0 86 0 50 14 0 50 0Z"
              transform={`translate(${x} ${y}) scale(${w / 100})`}
              fill="currentColor"
              className={tone}
            />
          ) : (
            <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} rx={w / 2} fill="none" stroke="currentColor" strokeWidth={w / 10} className={tone} />
          ),
        )}
      </svg>

      {/* the first photo stands in front of the second, and hides where it was cut */}
      {photos.map((src, i) => {
        const spot = spots[i]
        return (
          spot && (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              style={
                {
                  left: percent(spot.left, width),
                  bottom: percent(height - spot.foot, height),
                  width: percent(spot.width, width),
                  zIndex: i === 0 ? 1 : undefined,
                  transitionDelay: `${i * 90}ms`,
                  '--grey': spot.grey,
                } as CSSProperties
              }
              className="absolute grayscale-(--grey) transition-[filter] duration-700 group-has-[a:hover]:grayscale-0"
            />
          )
        )
      })}

      <svg aria-hidden="true" viewBox={`0 0 ${width * 10} ${height * 10}`} className="absolute inset-0 z-2">
        <defs>
          <linearGradient id={`${id}fading`} gradientUnits="userSpaceOnUse" x2={width * 10}>
            <stop offset=".25" stopColor="var(--color-crimson)" />
            <stop offset=".44" stopColor="var(--color-gold)" />
            <stop offset=".54" stopColor="var(--color-gold)" />
            <stop offset=".7" stopColor="#cdc8be" />
            <stop offset="1" stopColor="#d9d5cc" />
          </linearGradient>
          <linearGradient id={`${id}full`} gradientUnits="userSpaceOnUse" x2={width * 10}>
            <stop offset=".25" stopColor="var(--color-crimson)" />
            <stop offset=".44" stopColor="var(--color-gold)" />
            <stop offset=".66" stopColor="var(--color-gold)" />
            <stop offset=".95" stopColor="var(--color-crimson)" />
          </linearGradient>
          <g id={`${id}lines`}>
            {lines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </defs>
        <path d={ground} className="fill-ivory" />
        <use href={`#${id}lines`} fill={`url(#${id}fading)`} />
        <use href={`#${id}lines`} fill={`url(#${id}full)`} className="opacity-0 transition-opacity duration-700 group-has-[a:hover]:opacity-100" />
      </svg>
    </div>
  )
}

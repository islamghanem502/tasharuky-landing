import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { phone, wide, type Journey } from './journey'

type Props = { alt: string; photos: string[]; className?: string }

type Spot = { left: number; foot: number; width: number; grey?: number; front?: boolean } // in pixels of the drawing
type Tone = { shape: string; link?: string } // `link`: where the shape crosses the next one

// Same order as the photos: from the print outwards. The first two stand behind the wave, which hides where they were cut.
const wideSpots: Spot[] = [
  { left: 326, foot: 488, width: 334 },
  { left: 648, foot: 500, width: 232 },
  { left: 842, foot: 516, width: 226, grey: 0.35, front: true },
  { left: 1092, foot: 546, width: 112, grey: 1, front: true },
  { left: 1266, foot: 562, width: 126, grey: 1, front: true },
]
const phoneSpots: (Spot | null)[] = [
  { left: 104, foot: 232, width: 154 },
  null,
  { left: 240, foot: 242, width: 88, grey: 0.35, front: true },
  null,
  { left: 334, foot: 256, width: 52, grey: 1, front: true },
]

// Grey ones take a colour with the rest when the button is pointed at
const tones: Tone[] = [
  { shape: 'text-gold', link: 'text-blue' },
  { shape: 'text-turquoise', link: 'text-[#8f7fb0]' },
  { shape: 'text-[#e2b3bd]', link: 'text-[#c9a3a9]' },
  { shape: 'text-[#d8d3c9] group-has-[a:hover]:text-gold', link: 'text-[#b9b4aa] group-has-[a:hover]:text-crimson' },
  { shape: 'text-[#c9c4ba] group-has-[a:hover]:text-turquoise', link: 'text-[#a7a299] group-has-[a:hover]:text-blue' },
  { shape: 'text-[#b9b4aa] group-has-[a:hover]:text-[#e2b3bd]', link: 'text-[#96918a] group-has-[a:hover]:text-crimson' },
  { shape: 'text-[#aaa59c] group-has-[a:hover]:text-gold' },
]

// The way from hardship to ease. A grey tangle of lines comes loose and becomes the logo's print; the shapes behind it go from
// tilted squares to the O; and colour returns to the people as they near the print. Pointing at the section's button colours it all.
export default function PrintWave({ alt, photos, className }: Props) {
  return (
    <div className={className}>
      <p className="sr-only">{alt}</p>
      <Scene journey={phone} waves={['/images/about/wave-phone.svg']} spots={phoneSpots} photos={photos} className="sm:hidden" />
      <Scene journey={wide} waves={['/images/about/wave.svg', '/images/about/wave-full.svg']} spots={wideSpots} photos={photos} className="max-sm:hidden" />
    </div>
  )
}

type SceneProps = { journey: Journey; waves: string[]; spots: (Spot | null)[]; photos: string[]; className: string }

function Scene({ journey: { width, height, shapes, links }, waves, spots, photos, className }: SceneProps) {
  const percent = (part: number, whole: number) => `${(part / whole) * 100}%`
  const colour = 'transition-colors delay-200 duration-700'

  // the print comes in from the end side: from the left in Arabic, mirrored in English
  return (
    <div className={cn('relative isolate ltr:-scale-x-100', className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <svg aria-hidden="true" viewBox={`0 0 ${width * 10} ${height * 10}`} className="absolute inset-0" fill="currentColor">
        {shapes.map((d, i) => <path key={d} d={d} className={cn(colour, tones[i].shape)} />).reverse()}
        {links.map((d, i) => (
          <path key={d} d={d} className={cn(colour, tones[i].link)} />
        ))}
      </svg>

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
                  zIndex: spot.front ? 3 : i === 0 ? 1 : undefined,
                  transitionDelay: `${i * 90}ms`,
                  '--grey': spot.grey ?? 0,
                } as CSSProperties
              }
              className="absolute grayscale-(--grey) transition-[filter] duration-700 group-has-[a:hover]:grayscale-0"
            />
          )
        )
      })}

      {/* the wide one is longer than the drawing, so its lines reach the edge of any screen */}
      {waves.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className={cn('absolute top-0 left-0 z-2 h-full max-w-none', i > 0 && 'opacity-0 transition-opacity duration-700 group-has-[a:hover]:opacity-100')}
        />
      ))}
    </div>
  )
}

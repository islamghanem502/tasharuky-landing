import { HandHeartIcon } from '@phosphor-icons/react'
import { useId, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Badge, Birds, Block, Drops, Ripples, Sprig, Tent, Tile, Wheat } from './elements'
import { phone, wide, type Wave } from './wave'

type Props = { alt: string; photos: string[]; className?: string }

type Spot = { left: number; foot: number; width: number; grey?: number; front?: boolean } // in pixels of the drawing

// Same order as the photos: from the print outwards. They rise from behind the wave; `front` stands on it.
const wideSpots: Spot[] = [
  { left: 318, foot: 494, width: 352 },
  { left: 648, foot: 512, width: 256 },
  { left: 846, foot: 566, width: 262, grey: 0.35, front: true },
  { left: 1092, foot: 606, width: 130, grey: 1 },
  { left: 1240, foot: 600, width: 152, grey: 1 },
]
const phoneSpots: (Spot | null)[] = [
  { left: 104, foot: 232, width: 170 },
  null,
  { left: 204, foot: 272, width: 118, grey: 0.35, front: true },
  null,
  { left: 322, foot: 272, width: 66, grey: 1 },
]

// Grey ones take a colour, with the people, when the section's button is pointed at
const grey = {
  light: 'text-[#e4dfd5] group-has-[a:hover]:text-gold',
  soft: 'text-[#cfcac0] group-has-[a:hover]:text-turquoise',
  rosy: 'text-[#c3beb3] group-has-[a:hover]:text-[#eac3cb]',
  mid: 'text-[#b5b0a6] group-has-[a:hover]:text-turquoise',
  dark: 'text-[#8f8b85] group-has-[a:hover]:text-crimson',
}

// One whole wave that begins as the logo's print: its lines run out of the O and close up. People and elements rise from it as a
// collage, grey at the far end and in colour by the print. Pointing at the section's button brings the colour to all of it.
export default function PrintWave({ alt, photos, className }: Props) {
  return (
    <div className={className}>
      <p className="sr-only">{alt}</p>

      <Scene wave={phone} spots={phoneSpots} photos={photos} className="sm:hidden">
        <Block x={216} y={88} size={116} className="text-gold" />
        <Birds x={226} y={50} size={6} className="text-gold-deep" />
        <Ripples x={278} y={98} rows={4} waves={5} length={13} className="text-turquoise" />
        <Block x={306} y={152} size={88} className="text-turquoise" />
        <Wheat x={338} y={86} pairs={5} size={9} className="text-gold" />
        <Tile x={340} y={196} size={56} round={8} tilt={16} className={grey.light} />
        <Drops x={362} y={140} columns={2} rows={2} size={7} className={grey.mid} />
        <Tile x={386} y={212} size={60} round={3} tilt={45} className={grey.rosy} />
      </Scene>

      <Scene wave={wide} spots={wideSpots} photos={photos} className="max-sm:hidden">
        <Block x={552} y={196} size={240} className="text-gold" />
        <Birds x={570} y={122} size={12} className="text-gold-deep" />
        <Ripples x={676} y={214} rows={5} waves={6} className="text-turquoise" />
        <Block x={776} y={336} size={204} className="text-turquoise" />
        <Tile x={936} y={388} size={150} round={40} tilt={8} className="text-[#eac3cb]" />
        <Wheat x={836} y={232} pairs={6} size={17} className="text-gold" />
        <Sprig x={668} y={420} pairs={6} size={19} tilt={14} className="text-blue" />
        <Tile x={1062} y={430} size={128} round={22} tilt={16} className={grey.light} />
        <Badge x={1010} y={344} size={46} icon={HandHeartIcon} className="text-crimson" />
        <Drops x={1092} y={356} columns={3} rows={3} className={grey.mid} />
        <Tile x={1186} y={486} size={136} round={10} tilt={32} className={grey.soft} />
        <Ripples x={1246} y={420} rows={4} waves={4} className={grey.mid} />
        <Tile x={1356} y={474} size={130} round={3} tilt={45} className={grey.rosy} />
        <Tent x={1338} y={520} width={128} className={grey.dark} door={grey.rosy} />
      </Scene>
    </div>
  )
}

type SceneProps = { wave: Wave; spots: (Spot | null)[]; photos: string[]; className: string; children: ReactNode }

// `children` are the elements behind the people
function Scene({ wave: { width, height, ground, body, lines }, spots, photos, className, children }: SceneProps) {
  const fade = useId()
  const percent = (part: number, whole: number) => `${(part / whole) * 100}%`
  const stop = 'transition-[stop-color] delay-200 duration-700 group-has-[a:hover]:[stop-color:var(--color-crimson)]'

  // the print comes in from the end side: from the left in Arabic, mirrored in English
  return (
    <div className={cn('relative isolate ltr:-scale-x-100', className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 overflow-visible">
        {children}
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

      <svg aria-hidden="true" viewBox={`0 0 ${width * 10} ${height * 10}`} className="absolute inset-0 z-2 overflow-visible">
        <linearGradient id={fade} gradientUnits="userSpaceOnUse" x2={width * 10}>
          <stop offset="0.38" stopColor="var(--color-crimson)" />
          <stop offset="0.72" className={cn(stop, '[stop-color:#6b2438]')} />
          <stop offset="1" className={cn(stop, '[stop-color:var(--color-charcoal)]')} />
        </linearGradient>
        <path d={ground} className="fill-ivory" />
        <g fill={`url(#${fade})`}>
          <path d={body} />
          {lines.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
    </div>
  )
}

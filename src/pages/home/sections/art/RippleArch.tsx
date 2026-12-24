import { useRef, type CSSProperties } from 'react'
import type { HeroPhoto } from '@/types/content'
import { useCycle } from '@/hooks/useCycle'
import { cn } from '@/lib/utils'
import Wall from './Wall'

type Props = { photos: HeroPhoto[] }

// Colours of a photo's turn, and how its people stand in the arch, in % of it.
// heads: the part allowed to come out of the arch (none when the photo itself cuts the head:
// those people appear in place instead of rising)
type Turn = { ground: string; arch: string; size: number; drop: number; shift: number; heads?: string }

const turns: Record<HeroPhoto['id'], Turn> = {
  dignity: { ground: 'var(--color-crimson)', arch: 'var(--color-gold)', size: 112, drop: 0, shift: -2, heads: 'inset(-40% -1% 48% 9%)' },
  mercy: { ground: 'var(--color-blue)', arch: 'var(--color-ivory)', size: 110, drop: 6, shift: 0 },
  growth: { ground: 'var(--color-crimson-deep)', arch: 'var(--color-turquoise)', size: 110, drop: 0, shift: 0, heads: 'inset(-40% 5% 46% 10%)' },
}

const phases = [700, 5800] as const // ms: the colour spreads, then the people stand in it
const step = 60 // ms from one ridge to the next

// Ridges and the grooves between them, by turns wide and narrow: how far each reaches past the arch, in units of --gap
const rings = Array.from({ length: 18 }, (_, i) => ({ n: i + 1, groove: i % 2 === 0, reach: Math.ceil((i + 1) / 2) * 0.62 + Math.floor((i + 1) / 2) * 1.38 }))

// People step out of an arch, and the ridges of a print spread from it like rings on water, each cut from its own sheet
// of paper. Every new photo sends a new brand colour through the whole hero, from the centre out.
export default function RippleArch({ photos }: Props) {
  const { active, phase } = useCycle(photos.length, phases, 1)
  const turn = turns[photos[active].id]
  const boxRef = useRef<HTMLElement>(null)

  return (
    <div className="contents" style={{ '--ground': turn.ground, '--arch': turn.arch } as CSSProperties}>
      <span aria-hidden="true" className="absolute inset-0 -z-20 bg-(--ground) transition-colors delay-900 duration-900" />
      <Wall around={boxRef} carve={0} className="-z-5" />
      <figure
        ref={boxRef}
        className="relative mx-auto mt-24 aspect-[1/0.94] w-[min(76%,430px)] [--gap:30px] lg:absolute lg:bottom-0 lg:left-[7vw] lg:mt-0 lg:w-[min(38vw,72svh,640px)] lg:[--gap:56px] ltr:lg:right-[7vw] ltr:lg:left-auto"
      >
        {/* the widest ring first: ridges lighter than the ground, grooves darker, each with its shadow on the next */}
        {rings.toReversed().map(({ n, groove, reach }) => (
          <span
            key={n}
            className="absolute bottom-0 left-1/2 -z-10 -translate-x-1/2 rounded-t-full shadow-[0_-5px_22px_rgb(20_0_10/0.24),inset_0_1.5px_0_rgb(255_255_255/0.10)] transition-[background-color] duration-700"
            style={{
              width: `calc(100% + ${reach * 2} * var(--gap))`,
              height: `calc(100% + ${reach} * var(--gap))`,
              backgroundColor: `color-mix(in oklab, var(--ground), ${groove ? `black ${20 - n * 0.6}%` : `white ${Math.max(11 - n * 0.6, 0)}%`})`,
              transitionDelay: `${n * step}ms`,
            }}
          />
        ))}
        <span className="absolute inset-0 rounded-t-full bg-(--arch) shadow-[inset_0_10px_40px_rgb(0_0_0/0.2)] transition-colors duration-500" />

        {photos.map((photo, p) => {
          const { size, drop, shift, heads } = turns[photo.id]
          const on = p === active && phase === 1
          const person = (
            <img
              src={photo.cut}
              alt=""
              className={cn(
                'absolute max-w-none origin-bottom transition-[translate,scale,opacity]',
                on ? 'duration-1300 ease-soft' : heads ? 'translate-y-[104%] duration-650 ease-in' : 'scale-108 opacity-0 duration-500 ease-in',
              )}
              style={{ width: `${size}%`, left: `${(100 - size) / 2 + shift}%`, bottom: `${-drop}%` }}
            />
          )
          return (
            <div key={photo.id} className="absolute inset-0">
              <div className="absolute inset-0 overflow-hidden rounded-t-full">{person}</div>
              {heads && (
                <div className="absolute inset-0" style={{ clipPath: heads }}>
                  {person}
                </div>
              )}
            </div>
          )
        })}
        <figcaption className="sr-only">{photos[active].alt}</figcaption>
      </figure>
    </div>
  )
}

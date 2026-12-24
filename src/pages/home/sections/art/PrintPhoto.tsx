import { useId, type CSSProperties } from 'react'
import type { HeroPhoto } from '@/types/content'
import { largePrint } from '@/components/brand/paths'
import { cn } from '@/lib/utils'

type Props = {
  photos: HeroPhoto[]
  active: number
  open: boolean // the ridges have spread and the photo is whole
}

const inner = largePrint.length - 1
const step = 90 // ms between one ridge and the next, from the inside out
const size = 300 // the print's own units
const box = { x: 0, y: -5, width: size, height: size }

// Where each photo sits behind the print, so that no eye falls in a gap between the ridges. Found by measuring; a new
// photo needs its own. turned: mirrored, to bring the face away from the corner that the print cuts.
const frames: Record<HeroPhoto['id'], { x: number; y: number; side: number; turned?: boolean }> = {
  dignity: { x: -15, y: -26, side: 354 },
  mercy: { x: -30, y: -29, side: 354, turned: true },
  growth: { x: -45, y: -5, side: 390 },
}

// Stroke added to the ridges, so they grow until they meet
const closed = 4
const opened = 28

// A smooth line around the whole print: its shape once open
const edge = 'M0 -2H20C220 -2 298 130 298 300'
const shape = `${edge}H-60V-2Z`

// Photos seen through the ridges of the large print. A new photo comes in ridge by ridge, from the centre out.
// When it opens, the ridges grow until they meet while a gold line runs around the print.
export default function PrintPhoto({ photos, active, open }: Props) {
  const id = useId()
  // the English page is the mirror image of the Arabic one, print and photos alike
  const flip = 'ltr:[transform:matrix(-1,0,0,1,300,0)]'
  const unflip = 'rtl:[transform:matrix(-1,0,0,1,300,0)]'
  const time = open ? '1.6s' : '0.7s'

  return (
    <svg aria-hidden="true" viewBox={`0 -5 ${size} ${size}`} className="absolute inset-0 size-full overflow-visible">
      <clipPath id={`${id}shape`}>
        <path d={shape} className={flip} />
      </clipPath>

      {photos.map((photo, p) => {
        const on = p === active
        const { x, y, side, turned } = frames[photo.id]
        // the photo that leaves waits until the new one has covered it
        const ridge = (i: number): CSSProperties => ({ opacity: on ? 1 : 0, transitionDelay: `${(inner - i) * step + (on ? 0 : 500)}ms` })
        const whole = open && on
        return (
          <g key={photo.src}>
            <mask id={`${id}${p}`} maskUnits="userSpaceOnUse" {...box}>
              <g
                strokeLinejoin="round"
                className={cn('fill-white stroke-white transition-[stroke-width] ease-linear', flip)}
                style={{ strokeWidth: whole ? opened : closed, transitionDuration: time }}
              >
                {largePrint.map((d, i) => (
                  <path key={d} d={d} className="transition-opacity duration-500" style={ridge(i)} />
                ))}
                {/* what the ridges leave uncovered, at the very end */}
                <path d={shape} stroke="none" className={cn('transition-opacity', whole ? 'opacity-100 delay-1000 duration-600' : 'opacity-0 duration-300')} />
              </g>
            </mask>
            <g clipPath={`url(#${id}shape)`}>
              <g mask={`url(#${id}${p})`}>
                <image href={photo.src} x={x} y={y} width={side} height={side} className={turned ? unflip : flip} />
              </g>
            </g>
          </g>
        )
      })}

      <path
        d={edge}
        pathLength={1}
        fill="none"
        strokeWidth={3}
        strokeDasharray="1 1"
        className={cn('stroke-gold transition-[stroke-dashoffset,opacity] ease-linear', flip)}
        style={{ strokeDashoffset: open ? 0 : 1, opacity: open ? 1 : 0, transitionDuration: `${time}, 0.2s`, transitionDelay: open ? '0s' : '0s, 0.5s' }}
      />
    </svg>
  )
}

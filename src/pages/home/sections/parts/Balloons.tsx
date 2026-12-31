import { cn } from '@/lib/utils'

const round = 'M70 8c32 0 50 24 50 54 0 34-26 62-45 70l5 9H60l5-9c-19-8-45-36-45-70C20 32 38 8 70 8Z'
const moon = 'M92 10a62 62 0 1 0 36 88 50 50 0 1 1-36-88Z'

// Three balloons whose threads meet at 210,560. The page-coloured edge keeps them apart where they touch.
const balloons = [
  { shape: moon, place: 'translate(150 -6) rotate(6) scale(1.12)', thread: 'M222 146Q236 330 210 560' },
  { shape: round, place: 'translate(6 84) rotate(-12) scale(1.3)', thread: 'M134 256Q196 400 210 560' },
  { shape: round, place: 'translate(246 112) rotate(12) scale(1.18)', thread: 'M298 292Q222 420 210 560' },
]

type Props = { className?: string } // className: its place and width

// A bunch of flat Eid balloons, just darker than the page. It floats slowly.
export default function Balloons({ className }: Props) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute -z-10', className)}>
      {/* a box moves, not the drawing, so the graphics card does all the work */}
      <div className="motion-safe:animate-float">
        <svg viewBox="0 0 420 560" className="w-full overflow-visible">
          {balloons.map(({ thread }) => (
            <path key={thread} d={thread} fill="none" strokeWidth="4" className="stroke-shade" />
          ))}
          {balloons.map(({ shape, place }) => (
            <path key={place} d={shape} transform={place} strokeWidth="7" className="fill-shade stroke-white" />
          ))}
        </svg>
      </div>
    </div>
  )
}

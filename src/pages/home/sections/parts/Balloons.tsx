import { cn } from '@/lib/utils'

const thread = 'q-14 40 4 76t-6 80'

// Eid balloons, on a 140 x 300 grid
const shapes = {
  round: ['M70 8c32 0 50 24 50 54 0 34-26 62-45 70l5 9H60l5-9c-19-8-45-36-45-70C20 32 38 8 70 8Z', `M70 140${thread}`],
  moon: ['M92 10a62 62 0 1 0 36 88 50 50 0 1 1-36-88Z', `M66 132${thread}`],
}

// x, y and width in % of the group, then the tilt
type Balloon = [shape: keyof typeof shapes, x: number, y: number, width: number, tilt: number]

const underText: Balloon[] = [
  ['round', 3, 58, 14, 8],
  ['round', 68, 20, 15, -8],
  ['moon', 85, 52, 12, 8],
]

const underWindow: Balloon[] = [
  ['round', 8, 17, 16, 8],
  ['moon', 31, 38, 13.5, -8],
]

type GroupProps = { list: Balloon[]; from: 'insetInlineStart' | 'left'; className: string } // from: the side x counts from

const Group = ({ list, from, className }: GroupProps) => (
  <div className={cn('absolute bottom-0', className)}>
    {list.map(([shape, x, y, width, tilt], i) => (
      // the box moves, not the drawing, so the graphics card does all the work
      <div key={i} className="absolute motion-safe:animate-float" style={{ [from]: `${x}%`, top: `${y}%`, width: `${width}%`, animationDelay: `${i * -2.3}s` }}>
        <svg viewBox="0 0 140 300" className="w-full overflow-visible" style={{ rotate: `${tilt}deg` }}>
          <path d={shapes[shape][0]} className="fill-shade" />
          <path d={shapes[shape][1]} fill="none" strokeWidth="3" className="stroke-shade" />
        </svg>
      </div>
    ))}
  </div>
)

// Flat Eid balloons, just darker than the page. They rise from the bottom edge of the hero and float slowly.
export default function Balloons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Group list={underText} from="insetInlineStart" className="start-0 hidden aspect-[100/28] w-1/2 lg:side:block" />
      {/* the picture is the same in both languages, so its side always counts from the left */}
      <Group list={underWindow} from="left" className="end-0 aspect-[100/46] w-full side:aspect-[100/28] side:w-1/2" />
    </div>
  )
}

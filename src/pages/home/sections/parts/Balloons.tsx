import { cn } from '@/lib/utils'

const thread = 'q-14 40 4 76t-6 80'

// Eid balloons, on a 140 x 300 grid: the balloon, its thread and the shine on it
const shapes = {
  round: ['M70 8c32 0 50 24 50 54 0 34-26 62-45 70l5 9H60l5-9c-19-8-45-36-45-70C20 32 38 8 70 8Z', `M70 140${thread}`, 'M40 56q3-20 19-26'],
  moon: ['M92 10a62 62 0 1 0 36 88 50 50 0 1 1-36-88Z', `M66 132${thread}`, 'M20 74q3-22 18-33'],
}

const colors = { red: 'text-red', yellow: 'text-yellow', green: 'text-green' }

// x, y and width in % of the group, then the tilt
type Balloon = [shape: keyof typeof shapes, color: keyof typeof colors, x: number, y: number, width: number, tilt: number]

const underText: Balloon[] = [
  ['round', 'yellow', 3, 58, 14, 8],
  ['round', 'red', 73, 31, 15, -8],
  ['moon', 'green', 55, 56, 12, 8],
]

const underWindow: Balloon[] = [
  ['round', 'red', 8, 27, 16, 8],
  ['moon', 'yellow', 31, 38, 13.5, -8],
]

type GroupProps = { list: Balloon[]; from: 'insetInlineStart' | 'left'; className: string } // from: the side x counts from

const Group = ({ list, from, className }: GroupProps) => (
  <div className={cn('absolute bottom-0', className)}>
    {list.map(([shape, color, x, y, width, tilt], i) => (
      // the box moves, not the drawing, so the graphics card does all the work
      <div key={i} className="absolute motion-safe:animate-float" style={{ [from]: `${x}%`, top: `${y}%`, width: `${width}%`, animationDelay: `${i * -2.3}s` }}>
        <svg viewBox="0 0 140 300" className={cn('w-full overflow-visible', colors[color])} style={{ rotate: `${tilt}deg` }}>
          <path d={shapes[shape][0]} className="fill-current" />
          <path d={shapes[shape][1]} fill="none" stroke="currentColor" strokeWidth="3" />
          <path d={shapes[shape][2]} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        </svg>
      </div>
    ))}
  </div>
)

// Flat Eid balloons. They rise from the bottom edge of the hero and float slowly.
export default function Balloons() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Group list={underText} from="insetInlineStart" className="start-0 hidden aspect-[100/28] w-1/2 lg:side:block" />
      {/* the picture is the same in both languages, so its side always counts from the left */}
      <Group list={underWindow} from="left" className="end-0 -bottom-[12vw] aspect-[100/46] w-full side:bottom-0 side:aspect-[100/28] side:w-1/2" />
    </div>
  )
}

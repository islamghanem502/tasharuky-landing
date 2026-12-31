import { cn } from '@/lib/utils'

const thread = 'q-14 40 4 76t-6 80'

// Eid balloons, on a 140 x 300 grid
const shapes = {
  round: [
    'M70 8c32 0 50 24 50 54 0 34-26 62-45 70l5 9H60l5-9c-19-8-45-36-45-70C20 32 38 8 70 8ZM70 80l15-15a9.5 9.5 0 0 0-15-11.5 9.5 9.5 0 0 0-15 11.5Z',
    `M70 140${thread}`,
  ],
  star: [
    'M70 12q5 0 8 7l13 29 32 4q7 1 8 5t-4 9l-24 22 6 32q1 7-3 9.5t-10-1L70 113l-26 15.5q-6 3.5-10 1t-3-9.5l6-32-24-22q-5-5-4-9t8-5l32-4 13-29q3-7 8-7Z',
    `M70 113${thread}`,
  ],
  moon: ['M92 10a62 62 0 1 0 36 88 50 50 0 1 1-36-88Z', `M66 132${thread}`],
}

// x (from the side of the text), y and width in % of the hero, then the tilt
type Balloon = [shape: keyof typeof shapes, x: number, y: number, width: number, tilt: number]

const wide: Balloon[] = [
  ['round', 1.5, 15, 10.5, 8],
  ['moon', 12.5, 10, 8.6, -6],
  ['star', -1.5, 34, 7.2, 14],
  ['round', 41, 68, 10.7, -9],
  ['star', 34.5, 78, 8.7, 6],
  ['round', 90, 62, 11.7, -10],
  ['moon', 84, 71, 8.3, 6],
]

const phone: Balloon[] = [
  ['round', 76, 9, 23, 8],
  ['moon', 2, 47, 23, -6],
  ['round', 80, 74, 27, -8],
  ['star', 62, 84, 20, 8],
]

const Group = ({ list, className }: { list: Balloon[]; className: string }) => (
  <div className={className}>
    {list.map(([shape, x, y, width, tilt], i) => (
      <svg
        key={i}
        viewBox="0 0 140 300"
        className="absolute overflow-visible motion-safe:animate-float"
        style={{ insetInlineStart: `${x}%`, top: `${y}%`, width: `${width}%`, rotate: `${tilt}deg`, animationDelay: `${i * -2.3}s` }}
      >
        <path d={shapes[shape][0]} fillRule="evenodd" className="fill-shade" />
        <path d={shapes[shape][1]} fill="none" strokeWidth="3" className="stroke-shade" />
      </svg>
    ))}
  </div>
)

type Props = { className?: string }

// Flat Eid balloons, just darker than the page. They float slowly.
export default function Balloons({ className }: Props) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none overflow-hidden', className)}>
      <Group list={wide} className="hidden side:block" />
      <Group list={phone} className="side:hidden" />
    </div>
  )
}

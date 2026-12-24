import { cn } from '@/lib/utils'

const cell = 48
const pitch = 73

// [column, row, columns wide, rows high] on the pattern's grid
const pills = [
  [0, 0, 1, 2],
  [1, 1, 1, 2],
  [2, -1, 1, 3],
  [3, 1, 1, 2],
  [4, 0, 1, 2],
  [5, 0, 1, 2],
  [5, 2, 2, 1],
]
const dots = [
  [1, 0],
  [3, 0],
  [6, 1],
  [0, 2],
  [2, 2],
  [4, 2],
]
const size = (n: number) => cell + (n - 1) * pitch

// The guide's pattern: gold outlined pills and ivory dots, coming in from a top corner
export default function PillPattern({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 488 196" className={cn('pointer-events-none', className)}>
      {pills.map(([x, y, w, h]) => (
        <rect
          key={`${x}-${y}`}
          x={x * pitch + 1}
          y={y * pitch + 1}
          width={size(w)}
          height={size(h)}
          rx={23}
          fill="none"
          strokeWidth={2.5}
          className="stroke-gold"
        />
      ))}
      {dots.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * pitch + 1} y={y * pitch + 1} width={cell} height={cell} rx={21} className="fill-ivory" />
      ))}
    </svg>
  )
}

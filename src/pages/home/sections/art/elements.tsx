import type { Icon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

// The drawn elements of the collage. All are SVG parts, sized in pixels of the drawing and coloured with `text-*`.

type Part = { className?: string }
type Placed = Part & { x: number; y: number }

const paint = 'transition-colors delay-200 duration-700'
const times = (count: number) => Array.from({ length: count }, (_, i) => i)

// The O of the logo, by its centre
export function Block({ x, y, size, className }: Placed & { size: number }) {
  return (
    <path
      d="M50 0C86 0 100 14 100 50S86 100 50 100 0 86 0 50 14 0 50 0Z"
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 100})`}
      className={cn(paint, className)}
      fill="currentColor"
    />
  )
}

// A tilted square, by its centre: the harder the place, the sharper
export function Tile({ x, y, size, round, tilt, className }: Placed & { size: number; round: number; tilt: number }) {
  return (
    <rect
      x={x - size / 2}
      y={y - size / 2}
      width={size}
      height={size}
      rx={round}
      transform={`rotate(${tilt} ${x} ${y})`}
      className={cn(paint, className)}
      fill="currentColor"
    />
  )
}

export function Ripples({ x, y, rows, waves, length = 22, className }: Placed & { rows: number; waves: number; length?: number }) {
  const wave = `q${length / 4}-${length / 3.4} ${length / 2} 0t${length / 2} 0`
  const d = times(rows).map((row) => `M${x} ${y + (row * length) / 2}${wave.repeat(waves)}`)

  return <path d={d.join('')} className={cn(paint, className)} fill="none" stroke="currentColor" strokeWidth={length * 0.12} strokeLinecap="round" />
}

export function Drops({ x, y, columns, rows, size = 11, className }: Placed & { columns: number; rows: number; size?: number }) {
  return (
    <g className={cn(paint, className)} fill="currentColor">
      {times(columns * rows).map((i) => (
        <path
          key={i}
          d="M0 0C.55.7.6 1.3 0 1.35C-.6 1.35-.55.7 0 0Z"
          transform={`translate(${x + (i % columns) * size * 1.55} ${y + Math.floor(i / columns) * size * 2}) scale(${size})`}
        />
      ))}
    </g>
  )
}

// An ear of wheat, from its tip down
export function Wheat({ x, y, pairs, size, className }: Placed & { pairs: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} className={cn(paint, className)} fill="currentColor">
      <path d="M0 1.35C-.45.9-.35.35 0 0C.35.35.45.9 0 1.35Z" />
      {times(pairs).map((i) => (
        <path key={i} d="M0 1.1C-.9 1-1 .3-.9 0C-.3.1 0 .5 0 1.1ZM0 1.1C.9 1 1 .3.9 0C.3.1 0 .5 0 1.1Z" transform={`translate(0 ${1.3 + i * 0.98})`} />
      ))}
    </g>
  )
}

// A twig that grows up from x, y
export function Sprig({ x, y, pairs, size, tilt, className }: Placed & { pairs: number; size: number; tilt: number }) {
  const top = -pairs * 0.8
  const leaf = 'M0 0C.2-.75.9-1 1.35-.95C1.25-.35.7.05 0 0Z'

  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${size})`} className={cn(paint, className)} fill="currentColor">
      <path d={`M0 0V${top}`} stroke="currentColor" strokeWidth={0.14} strokeLinecap="round" />
      <path d="M0 .3C-.5-.4-.3-.9 0-1.3C.3-.9.5-.4 0 .3Z" transform={`translate(0 ${top})`} />
      {times(pairs).map((i) => (
        <g key={i} transform={`translate(0 ${-(i + 0.35) * 0.8})`}>
          <path d={leaf} />
          <path d={leaf} transform="scale(-1 1)" />
        </g>
      ))}
    </g>
  )
}

// Three birds, by the first one
export function Birds({ x, y, size, className }: Placed & { size: number }) {
  return (
    <path
      d="M0 0q.5-.45 1 .15q.3-.65 1-.45M3.5-1.5q.4-.37.83.12q.25-.54.83-.37M4.2 1.3q.33-.3.67.1q.2-.43.67-.3"
      transform={`translate(${x} ${y}) scale(${size})`}
      className={cn(paint, className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={0.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

// A tent, by its bottom corner
export function Tent({ x, y, width, className, door }: Placed & { width: number; door: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${width / 100})`}>
      <path
        d="M0 0L50-88L100 0ZM50-88L57-99M50-88L43-99"
        className={cn(paint, className)}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M50-63L68 0H32Z" className={cn(paint, door)} fill="currentColor" />
    </g>
  )
}

// An icon on a small O, by its centre
export function Badge({ x, y, size, icon: Mark, className }: Placed & { size: number; icon: Icon }) {
  const side = size * 0.64

  return (
    <>
      <Block x={x} y={y} size={size} className={className} />
      <Mark x={x - side / 2} y={y - side / 2} size={side} weight="fill" className="text-ivory" />
    </>
  )
}

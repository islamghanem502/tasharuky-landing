import { useId } from 'react'
import { heart } from '@/components/shared/heart'

const [width, drop] = [344, 24] // of one swag
const moon = 'M3 -6A6.4 6.4 0 1 0 6.4 2.8A5.2 5.2 0 1 1 3 -6Z'

// A heart on red and a green moon on yellow, like the gift envelope. No moon on red or white: those are flags and
// emblems of others.
const red = { paper: 'fill-red', drawing: heart, color: 'fill-yellow', place: 'translate(-8 -7) scale(0.5)' }
const yellow = { paper: 'fill-yellow', drawing: moon, color: 'fill-wall', place: '' }
const white = { paper: 'fill-white', drawing: heart, color: 'fill-wall', place: 'translate(-8 -7) scale(0.5)' }
const flags = [red, yellow, white, red, yellow, white, yellow]

const step = width / flags.length
const cord = (x: number) => 2 + 4 * drop * (x / width) * (1 - x / width) // how low the cord is at x
const line = Array.from({ length: 33 }, (_, i) => `${i ? 'L' : 'M'}${(width * i) / 32} ${cord((width * i) / 32).toFixed(1)}`).join('')

// The paper flags that hang over the street on Eid, in swags that repeat to the width of the screen
export default function Bunting() {
  const id = useId()

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-[calc(var(--nav-h)-2px)] left-0 -z-10 h-17 w-[143%] origin-top-left scale-70 side:w-full side:scale-100"
    >
      <pattern id={id} width={width} height="68" patternUnits="userSpaceOnUse">
        {flags.map(({ paper, drawing, color, place }, i) => {
          const [from, to] = [step * i + 7, step * (i + 1) - 7]
          const middle = (from + to) / 2
          const low = cord(middle)
          return (
            <g key={i}>
              <path d={`M${from} ${cord(from)}L${to} ${cord(to)}V${cord(to) + 32}L${middle} ${low + 24}L${from} ${cord(from) + 32}Z`} className={paper} />
              <path d={drawing} transform={`translate(${middle} ${low + 12}) ${place}`} className={color} />
            </g>
          )
        })}
        <path d={line} fill="none" strokeWidth="2" className="stroke-white/80" />
      </pattern>
      <rect width="100%" height="68" fill={`url(#${id})`} />
    </svg>
  )
}

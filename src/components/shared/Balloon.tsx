import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

const cord = 'q-14 40 4 76t-6 80'

// On a 140 x 300 grid: the balloon, its thread and the shine on it
const shapes = {
  round: ['M70 8c32 0 50 24 50 54 0 34-26 62-45 70l5 9H60l5-9c-19-8-45-36-45-70C20 32 38 8 70 8Z', `M70 140${cord}`, 'M40 56q3-20 19-26'],
  moon: ['M92 10a62 62 0 1 0 36 88 50 50 0 1 1-36-88Z', `M66 132${cord}`, 'M20 74q3-22 18-33'],
}

const colors = { red: 'text-red', yellow: 'text-yellow', white: 'text-white' }

type Props = { shape: keyof typeof shapes; color: keyof typeof colors; className?: string; style?: CSSProperties }

export type BalloonLook = Pick<Props, 'shape' | 'color'>

// A flat Eid balloon with its thread
export default function Balloon({ shape, color, className, style }: Props) {
  const [balloon, thread, shine] = shapes[shape]

  return (
    <svg viewBox="0 0 140 300" aria-hidden="true" className={cn('overflow-visible', colors[color], className)} style={style}>
      <path d={balloon} className="fill-current" />
      <path d={thread} fill="none" stroke="currentColor" strokeWidth="3" />
      <path d={shine} fill="none" strokeWidth="6" strokeLinecap="round" opacity="0.7" className={color === 'white' ? 'stroke-ink/20' : 'stroke-white'} />
    </svg>
  )
}

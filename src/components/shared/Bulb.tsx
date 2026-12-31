import { cn } from '@/lib/utils'

const glass = 'M-3 8h6q6 5 6 12a9 9 0 0 1-18 0q0-7 6-12Z'

type Props = { on?: boolean; delay?: number } // delay: seconds before it turns on

// One Eid light, to draw inside an <svg>: it hangs from 0,0 and is 31 high. Off, it has the text colour.
export default function Bulb({ on = true, delay = 0 }: Props) {
  return (
    <>
      <path d="M-3.4-2h6.8V8h-6.8Z" fill="#0b1a3d" />
      <path d={glass} fill="currentColor" />
      <g className={cn(on ? 'motion-safe:animate-light' : 'opacity-0')} style={{ animationDelay: `${delay}s` }}>
        <path d={glass} fill="#ffc02e" />
        <ellipse cy="19" rx="5" ry="6" fill="#fff1c2" />
      </g>
      <ellipse cx="-3.5" cy="15" rx="1.5" ry="3" fill="#fff" opacity="0.8" />
    </>
  )
}

import { useId } from 'react'
import { heart, shine } from '@/components/shared/heart'

const [top, bottom] = [2.5, 28] // of the heart

type Props = { percent: number; on: boolean; className?: string } // on: fills once, then stays still

// Progress of a campaign: a heart filled up to the percent of the goal
export default function HeartProgress({ percent, on, className }: Props) {
  const id = useId()
  const level = bottom - ((bottom - top) * (on ? percent : 0)) / 100

  return (
    <svg viewBox="-1 0 34 31" aria-hidden="true" className={className}>
      <clipPath id={id}>
        <path d={heart} />
      </clipPath>
      <path d={heart} strokeWidth="5" strokeLinejoin="round" className="fill-white stroke-white" />
      <path d={heart} className="fill-line" />
      <g clipPath={`url(#${id})`}>
        <rect
          width="32"
          height="32"
          className="fill-yellow transition-transform delay-150 duration-[1.6s] ease-soft"
          style={{ transform: `translateY(${level}px)` }}
        />
      </g>
      <path d={shine} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <text x="16" y="17.4" textAnchor="middle" direction="ltr" className="fill-ink text-[7.2px] font-bold">
        {percent}%
      </text>
    </svg>
  )
}

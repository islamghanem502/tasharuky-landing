import { useId } from 'react'

const glass = 'M-4 5h8c.6 4.6 7.5 6.6 7.5 14a11.5 11.5 0 0 1-23 0c0-7.4 6.9-9.4 7.5-14Z'
const wave = 'M-27 0q4.5-2.4 9 0t9 0 9 0 9 0 9 0 9 0V24H-27Z' // three times as wide as the glass, to slide without an end
const [top, bottom] = [6, 30.5] // of the glass

type Props = { percent: number; on: boolean } // on: starts filling

// Progress of a campaign: an Eid light in a round stamp, filled with light up to the percent of the goal
export default function LightGauge({ percent, on }: Props) {
  const id = useId()
  const level = on ? bottom - ((bottom - top) * percent) / 100 : bottom + 2

  return (
    <div className="grid size-full place-content-center justify-items-center rounded-full bg-green text-white">
      <svg viewBox="-12 -1 24 32" aria-hidden="true" className="h-[41px] w-auto overflow-visible">
        <clipPath id={id}>
          <path d={glass} />
        </clipPath>
        <path d="M-3-1h6a1.5 1.5 0 0 1 1.5 1.5V5.5h-9V.5A1.5 1.5 0 0 1-3-1Z" className="fill-ink" />
        <path d={glass} className="fill-white/25" />
        <g clipPath={`url(#${id})`}>
          <g className="transition-transform delay-200 duration-[1.6s] ease-soft" style={{ transform: `translateY(${level}px)` }}>
            <path d={wave} className="fill-yellow motion-safe:animate-wave" />
          </g>
        </g>
        <ellipse cx="-6.6" cy="17" rx="1.3" ry="3" fill="#fff" opacity="0.8" transform="rotate(22 -6.6 17)" />
      </svg>
      <b dir="ltr" className="mt-1 text-sm leading-none font-bold tabular-nums">
        {percent}%
      </b>
    </div>
  )
}

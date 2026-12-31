import Bulb from '@/components/shared/Bulb'

const count = 10

type Props = { percent: number; on: boolean }

// Progress of a campaign as a string of Eid lights: one bulb for every tenth of the goal.
// They turn on one after the other once `on` is true.
export default function LightsProgress({ percent, on }: Props) {
  const lit = percent > 0 ? Math.max(1, Math.floor(percent / count)) : 0

  return (
    <svg viewBox="0 0 400 62" aria-hidden="true" className="w-full overflow-visible text-[#dddcc6] light-shadow rtl:-scale-x-100">
      <path d="M0 2Q200 46 400 2" fill="none" stroke="#10231d" strokeWidth="2.2" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count
        return (
          <g key={i} transform={`translate(${400 * t} ${2 + 88 * t * (1 - t)}) scale(1.15)`}>
            <Bulb on={on && i < lit} delay={0.25 + i * 0.14} />
          </g>
        )
      })}
    </svg>
  )
}

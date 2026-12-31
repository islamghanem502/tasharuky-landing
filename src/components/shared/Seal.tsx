import { useInView } from '@/hooks/useInView'

// Edge of the seal: a ring of 16 small arcs
const bumps = 16
const point = (i: number) => {
  const angle = (i / bumps) * 2 * Math.PI
  return `${(50 + 43 * Math.cos(angle)).toFixed(2)} ${(50 + 43 * Math.sin(angle)).toFixed(2)}`
}
const edge = `M${point(0)}${Array.from({ length: bumps }, (_, i) => `A9.2 9.2 0 0 1 ${point(i + 1)}`).join('')}Z`

type Props = { code: string; label: string; className?: string }

// Seal of a registered organization, shaped like an Eid cookie. Its check mark is drawn once, when it comes into view.
export default function Seal({ code, label, className }: Props) {
  const { ref, seen } = useInView<SVGSVGElement>(0.8)

  return (
    <svg ref={ref} viewBox="-3 -3 106 106" role="img" aria-label={`${label} ${code}`} className={className}>
      <path d={edge} strokeWidth="6" className="fill-white stroke-white" />
      <path d={edge} className="fill-yellow" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.001 6.283" />
      <path
        d="M40 28.5l7 7L60.5 22"
        pathLength={1}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1"
        className={seen ? 'stroke-green motion-safe:animate-draw motion-safe:[animation-duration:0.8s]' : 'stroke-green motion-safe:opacity-0'}
      />
      <g textAnchor="middle" className="fill-ink font-bold">
        <text x="50" y="57" direction="ltr" className="text-[13.5px]">
          {code}
        </text>
        <text x="50" y="69" className="text-[8.5px]">
          {label}
        </text>
      </g>
    </svg>
  )
}

const glass = 'M-3 8h6q6 5 6 12a9 9 0 0 1-18 0q0-7 6-12Z'

type Props = { delay?: number } // delay: seconds before it turns on

// One Eid light, to draw inside an <svg>: it hangs from 0,0 and is 31 high. Until then it has the text colour.
export default function Bulb({ delay = 0 }: Props) {
  return (
    <>
      <path d="M-3.4-2h6.8V8h-6.8Z" fill="#10231d" />
      <path d={glass} fill="currentColor" />
      <g className="motion-safe:animate-light" style={{ animationDelay: `${delay}s` }}>
        <path d={glass} fill="#ffc02e" />
        <ellipse cy="19" rx="5" ry="6" fill="#fff1c2" />
      </g>
      <ellipse cx="-3.5" cy="15" rx="1.5" ry="3" fill="#fff" opacity="0.8" />
    </>
  )
}

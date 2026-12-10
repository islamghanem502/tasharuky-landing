type Props = { className?: string }

// Two hands clasped: the giver in forest, the one helped in soil. White outlines keep the overlaps readable.
export default function ClaspedHands({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 20 120 52" className={className}>
      <g className="stroke-white [paint-order:stroke]" strokeWidth="2.2" strokeLinejoin="round">
        {/* sleeves */}
        <path d="M-4 55 20 40 30 56 2 72Z" className="fill-forest-deep" strokeWidth="0" />
        <path d="M124 53 98 40 90 57 118 70Z" className="fill-earth" strokeWidth="0" />
        {/* forest hand from the left */}
        <path d="M19 40C28 32 40 27 52 27L60 30 66 44C58 52 46 56 34 57L30 56Z" className="fill-forest" />
        {/* soil hand from the right, its fingers over the forest palm */}
        <path d="M99 40C90 33 78 30 66 31 56 32 49 36 46 42L50 56C62 60 78 60 90 57Z" className="fill-soil" />
        <g className="fill-soil">
          <rect x="38" y="38" width="24" height="7.5" rx="3.75" transform="rotate(28 50 41.75)" />
          <rect x="38" y="45.5" width="23" height="7.5" rx="3.75" transform="rotate(28 49.5 49.25)" />
          <rect x="40" y="53" width="20" height="7.5" rx="3.75" transform="rotate(28 50 56.75)" />
        </g>
        {/* forest thumb over the back of the soil hand */}
        <path d="M51 30C59 25.5 70 24.5 78 27.5 82 29 81.5 33.5 77.5 34 70 35 62 35.5 56 35.5 52.5 35.5 50.5 33 51 30Z" className="fill-forest" />
      </g>
    </svg>
  )
}

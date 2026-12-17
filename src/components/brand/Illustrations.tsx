// Ghaith line drawings: rain (غيث) that brings good (خير). Faint, decorative, colour from text-*.

const drop = 'M0 0C6 10 15 18 15 27A15 15 0 0 1 -15 27C-15 18 -6 10 0 0Z'
const heart = 'M0 3C-1.5 0-6 0-6 4C-6 7.5-2 9.5 0 11.5C2 9.5 6 7.5 6 4C6 0 1.5 0 0 3Z'

// x, string length, scale
const strings: [number, number, number][] = [
  [30, 40, 1],
  [82, 100, 1.15],
  [134, 58, 0.95],
  [186, 128, 1.1],
  [236, 76, 0.9],
]

type Props = { className?: string }

// Rain drops hanging on strings, a heart in each; one heart in gold.
// Hang it from the top edge of a section.
export function HangingDrops({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 250" fill="currentColor" className={className}>
      {strings.map(([x, length, s], i) => (
        <g key={x}>
          <path d={`M${x} 0V${length}`} stroke="currentColor" strokeWidth={1.6} />
          <g transform={`translate(${x} ${length}) scale(${s})`}>
            <path d={drop} />
            <path d={heart} transform="translate(0 19) scale(.95)" className={i === 3 ? 'fill-gold' : 'fill-page'} />
          </g>
          {i % 2 === 0 && <path d={heart} transform={`translate(${x} ${length + 70 * s}) scale(1.2)`} />}
        </g>
      ))}
    </svg>
  )
}

// A cloud raining on a sapling that grows from the ground
export function RainSapling({ className }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="40 20 220 250"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M86 96H218a26 26 0 0 0 0-52a36 36 0 0 0-66-14a30 30 0 0 0-52 18a24 24 0 0 0-14 48Z" />
      <path d="M112 112v16M142 112v16M172 112v16M202 112v16M127 140v14M157 140v14M187 140v14" strokeDasharray="6 6" />
      <path d="M150 236V170" />
      <path d="M150 204c-20-1-32-13-31-31c18 0 30 12 31 31Z" />
      <path d="M150 188c18-3 28-16 26-33c-17 2-27 15-26 33Z" />
      <path d="M150 220c-9 0-15-6-15-14c8 0 14 6 15 14Z" />
      <path d="M58 252c40-18 144-18 184 0" />
      <path d="M84 262c30-6 102-6 132 0" strokeDasharray="2 9" />
      <path d="M96 244l-4-10M104 242l2-11M200 244l4-10M192 242l-2-11" />
    </svg>
  )
}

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

// The open hand of the Ghaith logo, traced from it
const hand =
  'M35.1 127.2C35.2 126.9 35.2 125.4 35.0 123.9C33.6 108.8 37.4 100.0 49.6 90.2C51.0 89.1 52.9 87.5 53.9 86.8C55.6 85.3 59.2 82.8 62.8 80.4C63.8 79.7 66.1 78.1 67.9 76.8C69.7 75.6 72.2 73.9 73.5 73.0C83.1 66.4 83.8 65.9 88.9 61.3C97.7 53.2 105.1 43.4 108.1 35.7C108.7 34.3 111.4 25.6 113.3 19.0C114.8 13.8 115.6 11.3 116.8 8.0C118.3 4.1 117.9 2.7 115.3 2.7C110.2 2.8 105.6 7.6 102.5 16.2C99.6 24.2 94.3 36.2 93.4 36.6C92.0 37.1 92.3 34.9 94.2 30.0C95.1 27.9 96.2 25.0 96.7 23.6C97.3 22.2 97.8 20.8 98.1 20.4C98.3 20.0 99.3 17.7 100.3 15.2C101.4 12.8 103.0 9.2 104.0 7.2C105.9 3.3 106.0 2.8 105.2 2.0C103.6 0.4 100.5 0.8 98.4 2.9C95.4 6.0 89.5 16.6 86.4 24.4C86.0 25.4 84.9 27.8 84.0 29.9C83.0 32.0 82.2 33.8 82.2 33.9C82.2 35.1 76.3 44.7 75.2 45.3C74.2 45.8 74.5 44.6 76.9 39.3C82.1 27.6 85.0 19.9 86.9 12.9C89.0 4.8 88.9 4.1 85.3 5.2C80.5 6.7 77.1 11.6 72.7 23.6C69.6 32.2 67.7 36.3 65.2 40.7C62.8 44.6 60.0 47.9 60.0 46.8C60.0 46.4 61.5 42.2 62.6 39.6C68.8 25.0 72.2 16.0 72.2 14.2C72.3 12.1 67.8 11.7 65.2 13.7C62.7 15.6 59.4 20.9 58.4 24.6C58.2 25.3 57.6 27.4 57.0 29.1C56.5 30.7 55.6 33.3 55.2 34.8C51.1 47.5 48.1 53.4 43.6 57.9C40.4 61.1 40.5 61.8 43.8 61.8C50.1 61.7 58.9 60.3 65.6 58.2C70.5 56.7 71.7 57.4 68.2 59.8C61.6 64.2 47.6 66.6 39.9 64.5C33.1 62.7 30.9 61.3 29.9 58.3C28.6 54.5 31.3 44.4 35.1 38.7C39.2 32.4 39.1 27.7 34.9 23.3C30.9 19.1 28.5 19.1 28.5 23.1C28.5 27.0 23.0 36.0 11.2 51.0C5.1 59.0 2.4 66.3 1.2 78.8C-0.4 95.8 8.4 110.8 27.5 123.7C33.0 127.4 34.9 128.3 35.1 127.2Z'

const raindrop = 'M0 0C4 7 10 12 10 18A10 10 0 0 1 -10 18C-10 12 -4 7 0 0Z'

// Rain from a cloud onto the Ghaith hand, a sapling growing in its palm; one heart in gold.
// The wrist ends at the bottom edge: set it on the bottom of a section.
export function RainHand({ className }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="40 -110 230 370"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={hand} transform="translate(70 75) scale(1.55)" strokeWidth={1.3} />
      <path d="M150 162C147 140 146 112 150 78" />
      <path d="M149 104c-16-1-26-13-25-28c15 1 25 13 25 28Z" />
      <path d="M150 88c13-5 20-17 17-30c-12 3-19 16-17 30Z" />
      <path d="M148 128c-9-1-14-7-13-15c8 0 13 7 13 15Z" />
      <path d="M98-36H192a18 18 0 0 0 0-36a25 25 0 0 0-46-9a21 21 0 0 0-37 12a16 16 0 0 0-11 33Z" />
      <g fill="currentColor" stroke="none">
        <path transform="translate(124 -22) scale(.5)" d={raindrop} />
        <path transform="translate(150 -10) scale(.55)" d={raindrop} />
        <path transform="translate(176 -24) scale(.45)" d={raindrop} />
        <path transform="translate(134 18) scale(.4)" d={raindrop} />
        <path transform="translate(172 14) scale(.45)" d={raindrop} />
        <path transform="translate(98 50) scale(.9)" d={heart} />
        <path transform="translate(236 36) scale(1.15)" d={heart} className="fill-gold" />
      </g>
    </svg>
  )
}

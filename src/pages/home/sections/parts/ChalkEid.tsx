import { cn } from '@/lib/utils'

type Drawing = {
  place: string // transform on the 1366 x 1080 grid of the photo
  at: number // seconds before its first line
  lines: string[]
  fill: { d: string; color: string }[] // the same shape when it comes true
}

const green = 'fill-green'
const yellow = 'fill-yellow'
const cake = 'fill-[#e9b266]'

// One line, as a child draws it, from the lower left point and back to it
const star = 'M-27 37L0 -46L27 37L-44 -14L44 -14L-27 37'
const moon = 'M-105 8A105 105 0 0 1 66 -82A92 92 0 1 0 58 88A105 105 0 0 1 -105 8Z'
const dress = 'M-36 -140Q0 -112 36 -140L104 -74L68 -32L46 -58L42 12L112 140Q0 166 -112 140L-42 12L-46 -58L-68 -32L-104 -74Z'
const paper = 'M-124 -84L120 -90L126 82L-120 88Z'
const seal = 'M0 54C-20 40 -28 28 -28 16A15 15 0 0 1 0 8A15 15 0 0 1 28 16C28 28 20 40 0 54Z'
const ring = 'M0 -74A74 74 0 1 1 -1 -74M0 -26A26 26 0 1 1 -1 -26'
const dots = 'M0 -58v16M0 42v16M-58 0h16M42 0h16M-41 -41l11 11M30 30l11 11M41 -41l-11 11M-30 30l-11 11'

// What the girl wishes for on Eid, the same as the campaigns. The last star ends at the chalk in her hand.
const drawings: Drawing[] = [
  {
    // she and her little brother
    place: 'translate(752 872)',
    at: 0,
    lines: [
      'M-62 -78A34 34 0 1 1 -63 -78M-76 -38Q-62 -24 -48 -38M-73 -53v1M-51 -53v1',
      'M-62 -10L-104 66H-20ZM-78 66v34M-46 66v34M-70 6L-112 34M-54 6L0 26',
      'M62 -52A30 30 0 1 1 61 -52M50 -16Q62 -4 74 -16M52 -29v1M72 -29v1',
      'M62 8V56L42 100M62 56L82 100M62 24L0 26M62 24L104 4',
    ],
    fill: [{ d: 'M-62 -10L-104 66H-20Z', color: green }],
  },
  { place: 'translate(988 782)', at: 0.9, lines: [ring, dots], fill: [{ d: ring, color: cake }] },
  { place: 'translate(1132 852) scale(0.76)', at: 1.3, lines: [ring, dots], fill: [{ d: ring, color: cake }] },
  {
    place: 'translate(1022 528) rotate(4)',
    at: 1.7,
    lines: [paper, 'M-124 -84L-26 0M120 -90L26 -2', seal],
    fill: [
      { d: paper, color: green },
      { d: seal, color: yellow },
    ],
  },
  {
    place: 'translate(742 566) rotate(-3)',
    at: 2.3,
    lines: [dress, 'M-42 12Q0 26 42 12M-92 100l26 18 26 -18 26 18 26 -18 26 18 26 -18 26 18'],
    fill: [{ d: dress, color: green }],
  },
  { place: 'translate(838 286) rotate(-12)', at: 3, lines: [moon], fill: [{ d: moon, color: yellow }] },
  { place: 'translate(1010 214) scale(0.8) rotate(10)', at: 3.4, lines: [star], fill: [{ d: star, color: yellow }] },
  { place: 'translate(1096 336) scale(0.6) rotate(-8)', at: 3.6, lines: [star], fill: [{ d: star, color: yellow }] },
  { place: 'translate(624 196)', at: 3.8, lines: [star], fill: [{ d: star, color: yellow }] },
]
const pen = 0.9 // seconds for each line
const end = 4.8 // all is drawn

const box = { viewBox: '0 0 1366 1080', 'aria-hidden': true } as const

type Props = { on: boolean } // on: starts drawing

// Eid in chalk on the broken wall. It is drawn once. Pointing at the button of the section (`group/call`) brings the
// colours, and screens without a pointer get them when the drawing ends.
export default function ChalkEid({ on }: Props) {
  return (
    <>
      <svg
        {...box}
        className={cn(
          'absolute inset-0 size-full opacity-0 transition-opacity duration-700 group-has-[a:focus-visible]/call:opacity-100 group-has-[a:hover]/call:opacity-100',
          on && '[@media(hover:none)]:opacity-100 [@media(hover:none)]:motion-safe:animate-light',
        )}
        style={{ animationDelay: `${end}s` }}
      >
        {drawings.map(({ place, fill }) => (
          <g key={place} transform={place} fillRule="evenodd">
            {fill.map(({ d, color }) => (
              <path key={d} d={d} className={color} />
            ))}
          </g>
        ))}
      </svg>

      <svg {...box} className="absolute inset-0 size-full [mask-image:url(/images/last-call/chalk.webp)] [mask-size:max(17%,110px)]">
        <g fill="none" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="stroke-yellow">
          {drawings.map(({ place, at, lines }) => (
            <g key={place} transform={place}>
              {lines.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  strokeDasharray="1 2"
                  className={on ? 'motion-safe:animate-draw' : 'motion-safe:opacity-0'}
                  style={{ animationDelay: `${at + i * 0.25}s`, animationDuration: `${pen}s` }}
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
    </>
  )
}

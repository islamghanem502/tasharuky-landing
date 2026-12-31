import { cn } from '@/lib/utils'

type Drawing = {
  place: string // transform on the grid of the photo, from its wall
  at: number // seconds before its first line
  lines: string[]
  fill: string // coloured when it comes true
}

const moon = 'M-105 8A105 105 0 0 1 66 -82A92 92 0 1 0 58 88A105 105 0 0 1 -105 8Z'
const dress = 'M-36 -140Q0 -112 36 -140L104 -74L68 -32L46 -58L42 12L112 140Q0 166 -112 140L-42 12L-46 -58L-68 -32L-104 -74Z'
const paper = 'M-124 -84L120 -90L126 82L-120 88Z'
const seal = 'M0 54C-20 40 -28 28 -28 16A15 15 0 0 1 0 8A15 15 0 0 1 28 16C28 28 20 40 0 54Z'
const ring = 'M0 -74A74 74 0 1 1 -1 -74M0 -26A26 26 0 1 1 -1 -26'
const dots = 'M0 -58v16M0 42v16M-58 0h16M42 0h16M-41 -41l11 11M30 30l11 11M41 -41l-11 11M-30 30l-11 11'
const skirt = 'M-62 -10L-104 66H-20Z'
const balloon = 'M-36 52C-70 32 -82 8 -82 -14A46 48 0 0 1 10 -14C10 8 -2 32 -36 52Z'
const smallBalloon = 'M58 78C30 62 20 42 20 24A38 40 0 0 1 96 24C96 42 86 62 58 78Z'
const heart = 'M0 0C-36 -24 -48 -42 -48 -60A25 25 0 0 1 0 -70A25 25 0 0 1 48 -60C48 -42 36 -24 0 0Z'

// What the girl wishes for on Eid, the same as the campaigns. The heart ends at the chalk in her hand.
const drawings: Drawing[] = [
  {
    // she and her little brother
    place: 'translate(752 872)',
    at: 0,
    lines: [
      'M-62 -78A34 34 0 1 1 -63 -78M-76 -38Q-62 -24 -48 -38M-73 -53v1M-51 -53v1',
      `${skirt}M-78 66v34M-46 66v34M-70 6L-112 34M-54 6L0 26`,
      'M62 -52A30 30 0 1 1 61 -52M50 -16Q62 -4 74 -16M52 -29v1M72 -29v1',
      'M62 8V56L42 100M62 56L82 100M62 24L0 26M62 24L104 4',
    ],
    fill: skirt,
  },
  { place: 'translate(988 782)', at: 0.9, lines: [ring, dots], fill: ring },
  { place: 'translate(1132 852) scale(0.76)', at: 1.3, lines: [ring, dots], fill: ring },
  {
    place: 'translate(1022 528) rotate(4)',
    at: 1.7,
    lines: [paper, 'M-124 -84L-26 0M120 -90L26 -2', seal],
    fill: paper,
  },
  {
    place: 'translate(742 566) rotate(-3)',
    at: 2.3,
    lines: [dress, 'M-42 12Q0 26 42 12M-92 100l26 18 26 -18 26 18 26 -18 26 18 26 -18 26 18'],
    fill: dress,
  },
  { place: 'translate(838 286) rotate(-12)', at: 3, lines: [moon], fill: moon },
  {
    place: 'translate(1048 226)',
    at: 3.3,
    lines: [balloon, smallBalloon, 'M-36 52C-34 92 -6 110 2 152M58 78C56 110 14 122 2 152'],
    fill: balloon + smallBalloon,
  },
  { place: 'translate(600 230) rotate(10) scale(0.92)', at: 3.9, lines: [heart], fill: heart },
]
const pen = 0.9 // seconds for each line
const end = 4.8 // all is drawn

const grain = '[mask-image:url(/images/last-call/chalk.webp)] [mask-size:max(17%,110px)]'
const box = { viewBox: '-70 0 1500 1150', 'aria-hidden': true } as const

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
          grain,
          on && '[@media(hover:none)]:opacity-100 [@media(hover:none)]:motion-safe:animate-light',
        )}
        style={{ animationDelay: `${end}s` }}
      >
        {drawings.map(({ place, fill }) => (
          <path key={place} transform={place} d={fill} fillRule="evenodd" className="fill-yellow" />
        ))}
      </svg>

      <svg {...box} className={cn('absolute inset-0 size-full', grain)}>
        <g fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" className="stroke-green">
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

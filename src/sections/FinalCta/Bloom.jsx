import { useRef } from 'react'
import { gsap, reduced, useGSAP } from '../../lib/gsap'

/*
 * The last card's drawing: a plant grows up from the card's foot, its bud opens into a flower,
 * and a butterfly flies in and settles on a petal, facing the words beside it.
 *
 * One SVG (drawn on 200 × 280, the root at the bottom middle) and one GSAP timeline, started by `play`:
 *   the stem draws upwards → each leaf opens from its stalk as the stem passes it → the bud swells
 *   → the petals turn out from the centre one by one → the butterfly comes in on a curved path,
 *   flapping fast, slows, and lands with its wings closed upright, as butterflies rest.
 * Then the plant sways from its root, the leaves a beat behind, and the butterfly now and then
 * opens and closes its wings. A hover or a tap startles it into a few quick beats.
 *
 * Every moving part is an inner <g> with no transform of its own; its outer <g> only places it,
 * so GSAP's transforms never fight the drawing's.
 */

// the leaf, drawn from its stalk (0, 0) out to its tip (58, −12), with its midrib
const LEAF = 'M0 0C10 -16 34 -22 58 -12C40 4 18 8 0 0Z'
const RIB = 'M4 -2C20 -8 38 -11 52 -12'

// a round-tipped petal, drawn upwards from the centre of the flower
const PETAL = 'M0 0C-9 -6 -12 -18 -6 -25C-3 -28 3 -28 6 -25C12 -18 9 -6 0 0Z'
const PETAL_LINE = 'M0 -4C-0.5 -10 -0.5 -16 0 -21'

// where each leaf grows: on the stem at (x, y), turned r degrees, scaled s; flip = the left side
const LEAVES = [
  { x: 100, y: 236, r: -18, s: 1, tone: '#2e8c8a' },
  { x: 99, y: 212, r: 16, s: 0.94, tone: '#3e9e9b', flip: true },
  { x: 97, y: 182, r: -28, s: 0.8, tone: '#3e9e9b' },
  { x: 98, y: 154, r: 26, s: 0.7, tone: '#2e8c8a', flip: true },
  { x: 99, y: 124, r: -36, s: 0.54, tone: '#5aafac' },
]

// the flower: a back row of six lighter petals between a front row of six
const FRONT = [0, 60, 120, 180, 240, 300]
const BACK = [30, 90, 150, 210, 270, 330]
const FLOWER = { x: 98, y: 86 } // its centre

function Leaf({ x, y, r, s, tone, flip }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <g className="bloom-leaf">
        <path d={LEAF} fill={tone} />
        <path d={RIB} fill="none" stroke="#f3ede4" strokeOpacity=".45" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </g>
  )
}

function Petal({ angle, tone, back }) {
  return (
    <g transform={`rotate(${angle})`}>
      <g className={back ? 'bloom-petal-back' : 'bloom-petal'} data-angle={angle}>
        <path d={PETAL} fill={tone} transform={back ? 'scale(0.86)' : undefined} />
        {!back && <path d={PETAL_LINE} fill="none" stroke="#fbf3ee" strokeOpacity=".5" strokeWidth="1.1" strokeLinecap="round" />}
      </g>
    </g>
  )
}

/*
 * The butterfly, seen from the side, resting with its wings closed upright, facing right
 * (towards the words). Feet at (0, 0); the wings join the thorax at (3, −11).
 * Its far wings peek out behind the near ones, a shade darker.
 */
function Butterfly() {
  return (
    <g className="bloom-bf-body">
      {/* the far side's wings, just behind */}
      <g className="bloom-wings-far" opacity=".9">
        <path d="M2 -10C-4 -18 -12 -22 -18 -20C-23 -18 -23 -9 -17 -6C-11 -3 -3 -6 2 -10Z" transform="translate(2 -1)" fill="#0b5f5e" />
        <path d="M5 -11C6 -24 7 -36 10 -45C4 -46 -6 -42 -12 -33C-15 -27 -14 -21 -9 -17C-4 -14 1 -12 5 -11Z" transform="translate(3 -1)" fill="#0b5f5e" />
      </g>

      {/* legs, holding on to the petal */}
      <g stroke="#2b3346" strokeWidth="0.9" strokeLinecap="round" fill="none">
        <path d="M2.5 -7L0.5 0" />
        <path d="M5 -7L5.5 0" />
        <path d="M7 -7.5L9.5 -1" />
      </g>

      {/* abdomen, thorax, head and eye */}
      <path d="M-17 -3.5C-12 -7.5 -2 -9.5 3 -8C4 -6 2 -4.5 -1 -4C-7 -3 -13 -1.5 -17 -3.5Z" fill="#2b3346" />
      <g stroke="#f3ede4" strokeOpacity=".35" strokeWidth=".6" fill="none">
        <path d="M-12 -6.6Q-11.3 -4.9 -12 -3" />
        <path d="M-8 -7.5Q-7.2 -5.6 -7.8 -3.5" />
        <path d="M-4 -8Q-3.3 -6.1 -3.8 -4" />
      </g>
      <ellipse cx="4.5" cy="-9" rx="4.2" ry="3.3" fill="#2b3346" />
      <circle cx="9.8" cy="-11" r="2.7" fill="#2b3346" />
      <circle cx="10.7" cy="-11.4" r="0.9" fill="#f3ede4" />

      {/* antennae, clubbed at the tips */}
      <g className="bloom-antennae" stroke="#2b3346" strokeWidth="0.9" strokeLinecap="round" fill="none">
        <path d="M10.6 -13C12.2 -20 15.2 -25 19.5 -28" />
        <path d="M9.8 -13.3C10.6 -21 12.6 -26 15.2 -30.5" />
        <circle cx="19.8" cy="-28.2" r="1.15" fill="#2b3346" stroke="none" />
        <circle cx="15.4" cy="-30.8" r="1.15" fill="#2b3346" stroke="none" />
      </g>

      {/* the near wings: forewing up and forward, hindwing low and behind */}
      <g className="bloom-wings">
        <path d="M2 -10C-4 -18 -12 -22 -18 -20C-23 -18 -23 -9 -17 -6C-11 -3 -3 -6 2 -10Z" fill="#0c7776" />
        <path d="M-1 -10C-6 -15 -12 -17 -16 -15.5C-19 -14 -19 -9.5 -15.5 -8C-11 -6 -5 -7.5 -1 -10Z" fill="#2f9597" />
        {/* the hindwing's eyespot */}
        <circle cx="-14.2" cy="-12.6" r="3.1" fill="#f3c75a" />
        <circle cx="-14.2" cy="-12.6" r="1.5" fill="#832e24" />
        <path d="M5 -11C6 -24 7 -36 10 -45C4 -46 -6 -42 -12 -33C-15 -27 -14 -21 -9 -17C-4 -14 1 -12 5 -11Z" fill="#2f9597" />
        {/* lighter inside, a brick band along the outer edge, and pale spots near the tip */}
        <path d="M4 -13C4.6 -23 5.4 -31 7 -37C2 -37 -4 -33 -7.5 -27C-9.5 -23 -8 -19 -5 -16.5C-1.6 -14.6 1.4 -13.6 4 -13Z" fill="#5aafac" />
        <path d="M10 -45C4 -46 -6 -42 -12 -33C-15 -27 -14 -21 -9 -17" fill="none" stroke="#832e24" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="2.4" cy="-40.6" r="1.4" fill="#fbf9f4" />
        <circle cx="-3.6" cy="-38.2" r="1.1" fill="#fbf9f4" />
        <circle cx="-8" cy="-34.4" r="0.9" fill="#fbf9f4" />
        {/* veins */}
        <g stroke="#0c7776" strokeOpacity=".55" strokeWidth=".6" fill="none" strokeLinecap="round">
          <path d="M4.6 -12.5C4 -22 3 -30 1 -38" />
          <path d="M3.6 -12.6C0 -20 -4 -26 -8 -31" />
          <path d="M2.8 -12.2C-1 -16 -5 -19 -9.5 -22" />
        </g>
      </g>
    </g>
  )
}

export default function Bloom({ play }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const leaves = q('.bloom-leaf')
      const petals = q('.bloom-petal')
      const backs = q('.bloom-petal-back')
      const wings = q('.bloom-wings, .bloom-wings-far')

      // ── the starting state: nothing grown yet, the butterfly far off to the upper left ──
      gsap.set(q('.bloom-stem'), { drawSVG: 0 })
      gsap.set(leaves, { scale: 0, svgOrigin: '0 0' })
      gsap.set(q('.bloom-head'), { scale: 0, svgOrigin: '0 0' })
      // closed, every petal points up and is small, so together they make one bud
      gsap.set([...petals, ...backs], { rotation: (i, el) => -Number(el.dataset.angle), scale: 0.46, svgOrigin: '0 0' })
      gsap.set(q('.bloom-centre'), { scale: 0, svgOrigin: '0 0' })
      gsap.set(q('.bloom-fly'), { x: -230, y: -170, opacity: 0 })
      gsap.set(wings, { svgOrigin: '3 -11' })

      // a few wing beats: s = how far they open (1 = closed upright), n = how many, t = one beat
      const beat = (n = 2, t = 0.16) =>
        gsap.timeline().to(wings, { scaleY: 0.18, scaleX: 1.08, duration: t / 2, ease: 'sine.in', yoyo: true, repeat: n * 2 - 1 })

      if (reduced() || !play) {
        if (reduced() && play) {
          gsap.set(q('.bloom-stem'), { drawSVG: '100%' })
          gsap.set([...leaves, q('.bloom-head')], { scale: 1 })
          gsap.set([...petals, ...backs], { rotation: 0, scale: 1 })
          gsap.set(q('.bloom-centre'), { scale: 1 })
          gsap.set(q('.bloom-fly'), { x: 0, y: 0, opacity: 1 })
        }
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // the stem, from the root up; each leaf opens as the stem passes it
      tl.to(q('.bloom-stem'), { drawSVG: '100%', duration: 2.2, ease: 'power1.inOut' }, 0.2)
      tl.to(leaves, { scale: 1, duration: 1, ease: 'back.out(1.4)', stagger: 0.34 }, 0.55)
      tl.to(q('.bloom-small-stem'), { drawSVG: '100%', duration: 0.9, ease: 'power1.inOut' }, 1.4)

      // the bud swells at the top, then opens: front petals first, the back row a breath after
      tl.to(q('.bloom-head'), { scale: 1, duration: 0.9, ease: 'back.out(1.6)' }, 2.1)
      tl.to(petals, { rotation: 0, scale: 1, duration: 1.6, ease: 'power2.out', stagger: { each: 0.08, from: 'center' } }, 2.9)
      tl.to(backs, { rotation: 0, scale: 1, duration: 1.7, ease: 'power2.out', stagger: { each: 0.08, from: 'center' } }, 3.05)
      tl.to(q('.bloom-centre'), { scale: 1, duration: 0.9, ease: 'back.out(2)' }, 3.5)

      // the butterfly comes in from the upper left on a soft, wavering path, flapping fast,
      // and lands on the petal tip facing right; the beats slow down as it settles
      tl.to(q('.bloom-fly'), { opacity: 1, duration: 0.6, ease: 'none' }, 4.2)
      tl.to(
        q('.bloom-fly'),
        {
          motionPath: {
            path: [
              { x: -230, y: -170 },
              { x: -150, y: -96 },
              { x: -104, y: -128 },
              { x: -54, y: -54 },
              { x: -22, y: -70 },
              { x: 0, y: 0 },
            ],
            curviness: 1.3,
          },
          duration: 3.2,
          ease: 'power2.inOut',
        },
        4.2,
      )
      tl.to(q('.bloom-fly'), { rotation: 8, duration: 0.8, yoyo: true, repeat: 3, ease: 'sine.inOut', svgOrigin: '0 -20' }, 4.2)
      tl.add(beat(16, 0.12), 4.2)
      tl.add(beat(3, 0.3), 6.2)

      // ── then, for as long as it is on screen ──

      // the plant sways from its root, right and left; each swing starts and ends at rest
      tl.add(() => {
        gsap.to(q('.bloom-sway'), {
          keyframes: { rotation: [0, 2.4, 0, -2.2, 0], ease: 'sine.inOut' },
          duration: 4.6,
          repeat: -1,
          svgOrigin: '100 280',
        })
        gsap.to(q('.bloom-small'), {
          keyframes: { rotation: [0, -3.2, 0, 2.8, 0], ease: 'sine.inOut' },
          duration: 3.8,
          repeat: -1,
          svgOrigin: '138 280',
        })
        // each leaf follows a beat behind its stem
        leaves.forEach((leaf, i) =>
          gsap.to(leaf, { keyframes: { rotation: [0, 4, 0, -3.5, 0], ease: 'sine.inOut' }, duration: 4.6, repeat: -1, delay: 0.3 + i * 0.12 }),
        )
      }, 3.2)

      // the butterfly, now and then: a couple of slow openings, an antenna twitch, long rests
      const rest = () => {
        gsap
          .timeline({ onComplete: () => (timer = gsap.delayedCall(gsap.utils.random(3, 6.5), rest)) })
          .add(beat(gsap.utils.random([1, 2, 2, 3]), gsap.utils.random(0.5, 0.8)))
          .to(q('.bloom-antennae'), { rotation: -6, svgOrigin: '10 -13', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '>-0.2')
      }
      let timer = gsap.delayedCall(8.4, rest)

      // a hover or a tap startles it: a few quick beats and a little hop
      const startle = () => {
        if (tl.progress() < 1) return
        gsap.timeline().add(beat(5, 0.1)).to(q('.bloom-fly'), { y: -6, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.out' }, 0)
      }
      const bf = q('.bloom-fly')[0]
      const onEnter = (e) => e.pointerType === 'mouse' && startle()
      bf.addEventListener('pointerenter', onEnter)
      bf.addEventListener('pointerdown', startle)
      return () => {
        timer.kill()
        bf.removeEventListener('pointerenter', onEnter)
        bf.removeEventListener('pointerdown', startle)
      }
    },
    { scope: root, dependencies: [play] },
  )

  return (
    // the view is cropped close around the grown drawing (it is drawn on 200 × 280), so it fills its column
    <svg ref={root} viewBox="36 10 136 270" className="block h-auto w-full overflow-visible" aria-hidden="true">
      {/* a few blades of grass where it comes out of the ground */}
      <g fill="#3e9e9b" opacity=".55">
        <path d="M86 280C86 272 84 266 80 262C85 265 89 271 90 280Z" />
        <path d="M110 280C111 271 114 266 119 263C115 268 113 273 114 280Z" />
        <path d="M95 280C95 274 96 270 98 267C98 271 98 275 99 280Z" />
      </g>

      {/* a smaller sprout beside it */}
      <g className="bloom-small">
        <path className="bloom-small-stem" d="M138 280C138 266 136 256 139 244" fill="none" stroke="#1c5d5c" strokeWidth="2.6" strokeLinecap="round" />
        <g transform="translate(139 250) rotate(-34) scale(0.5)">
          <g className="bloom-leaf">
            <path d={LEAF} fill="#5aafac" />
          </g>
        </g>
        <g transform="translate(139 246) rotate(30) scale(-0.44 0.44)">
          <g className="bloom-leaf">
            <path d={LEAF} fill="#3e9e9b" />
          </g>
        </g>
      </g>

      <g className="bloom-sway">
        <path className="bloom-stem" d="M100 280C100 240 92 210 98 178C104 146 96 122 98 92" fill="none" stroke="#1c5d5c" strokeWidth="3.4" strokeLinecap="round" />
        {LEAVES.map((leaf) => (
          <Leaf key={leaf.y} {...leaf} />
        ))}

        {/* the flower, turned a little towards us and to the right */}
        <g transform={`translate(${FLOWER.x} ${FLOWER.y}) rotate(-8) scale(1.18 1.04)`}>
          <g className="bloom-head">
            {/* two small sepals under the head */}
            <path d="M0 4C-6 8 -14 8 -19 4C-13 1 -6 1 0 4Z" fill="#2e8c8a" />
            <path d="M0 4C6 8 14 8 19 4C13 1 6 1 0 4Z" fill="#3e9e9b" />
            {BACK.map((a) => (
              <Petal key={a} angle={a} tone="#e3907e" back />
            ))}
            {FRONT.map((a, i) => (
              <Petal key={a} angle={a} tone={i % 2 ? '#c9584a' : '#b04236'} />
            ))}
            {/* the gold centre */}
            <g className="bloom-centre">
              <circle r="7.4" fill="#f3c75a" />
              <circle r="7.4" fill="none" stroke="#e2a530" strokeWidth="1.4" />
              {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx={3.4 * Math.cos((a * Math.PI) / 180)} cy={3.4 * Math.sin((a * Math.PI) / 180)} r="0.9" fill="#b9832b" />
              ))}
            </g>
          </g>
        </g>

        {/* the butterfly, standing on the tip of the upper right petal */}
        <g transform="translate(117.5 66.5) rotate(-10) scale(1.02)">
          <g className="bloom-fly cursor-pointer" style={{ pointerEvents: 'auto' }}>
            <Butterfly />
          </g>
        </g>
      </g>
    </svg>
  )
}

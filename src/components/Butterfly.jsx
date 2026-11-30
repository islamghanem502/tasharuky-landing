import { useId, useImperativeHandle, useRef } from 'react'
import { gsap, reduced, useGSAP } from '../lib/gsap'

/*
 * A butterfly seen from above, drawn in a few clean lines in the brand colours.
 * Adapted from EasyUI's Butterfly (Surajmaurya1/easyui): its wing outlines and its way of
 * beating — the downstroke quicker than the upstroke, the hindwings a touch behind the
 * forewings, each wing foreshortened as it folds. Everything else is left out on purpose:
 * no veins, scallops, pearls or ASCII half. One outline, one inner line and one spot per
 * wing, and a slim body.
 *
 * It is an SVG <g>, to be placed inside another drawing, on a 200 × 200 grid with the body
 * on x = 100 (head at y 78, tail at y 168). The drawing that holds it tells it what to do:
 *   ref.current.mode('flap')   flying: fast, deep beats
 *   ref.current.mode('perch')  resting: wings open, slowly breathing open and closed,
 *                              now and then a short flutter
 *   ref.current.startle()      a few quick beats (a hover or a tap)
 * The beats run on GSAP's ticker, only while `run` is true.
 */

// the wing outlines, right-hand side: x = distance from the body, y down (as in EasyUI)
const X = 0.88
const FORE = [[2, 90], [14, 70], [32, 48], [56, 28], [80, 14], [96, 16], [100, 30], [96, 50], [86, 68], [70, 82], [50, 92], [28, 98], [10, 98]].map(([x, y]) => [x * X, y + 4])
const HIND = [[2, 100], [22, 100], [46, 104], [68, 116], [84, 134], [88, 154], [80, 172], [64, 182], [48, 176], [42, 160], [30, 146], [14, 132], [4, 118]].map(([x, y]) => [x * X, y + 2])

// a closed smooth curve through the points (Catmull-Rom as Bézier)
function smooth(p) {
  const n = p.length
  const f = (v) => v.toFixed(2)
  let d = `M${f(p[0][0])} ${f(p[0][1])}`
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return `${d}Z`
}
const WINGS = {
  fore: { outline: smooth(FORE), line: 'M68 23Q76 32 76 44Q74 58 66 71Q54 83 36 91', spot: { cx: 58, cy: 50, r: 4.2 } },
  hind: { outline: smooth(HIND), line: 'M46 113Q61 124 67 141Q69 157 59 170Q47 175 39 160', spot: { cx: 50, cy: 146, r: 6.4, eye: 2.4 } },
}

// how it beats in each mood: lo / hi = how far the wings fold (degrees), freq = beats per second
const MOODS = {
  flap: { lo: 4, hi: 70, freq: 2.6 },
  perch: { lo: 16, hi: 52, freq: 0.32 },
  flutter: { lo: 8, hi: 64, freq: 1.7 },
  startled: { lo: 2, hi: 76, freq: 3.6 },
}
// one beat: 0 = wings flat open, 1 = folded up; down is quicker than up
const beat = (phase) => {
  const u = phase - Math.floor(phase)
  return 0.5 - 0.5 * Math.cos(2 * Math.PI * (u - 0.13 * Math.sin(2 * Math.PI * u)))
}
// how wide a wing looks from above at that point of the beat
const width = (w, lo, hi) => Math.max(0.08, Math.cos(((lo + (hi - lo) * w) * Math.PI) / 180))

export default function Butterfly({ ref, run = true }) {
  const id = useId().replace(/:/g, '')
  const root = useRef(null)
  const state = useRef({ mood: 'flap', until: 0, phase: 0, time: 0, now: { ...MOODS.flap } })

  useImperativeHandle(ref, () => ({
    mode: (mood) => {
      state.current.mood = mood
      state.current.until = 0
    },
    startle: () => (state.current.until = performance.now() + 1600),
  }))

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const [foreL, hindL, foreR, hindR] = ['.bf-fore-l', '.bf-hind-l', '.bf-fore-r', '.bf-hind-r'].map((s) => q(s)[0])
      const [body, antL, antR] = ['.bf-bob', '.bf-ant-l', '.bf-ant-r'].map((s) => q(s)[0])

      // each wing pivots about the body: its width is a horizontal scale from x = 100
      const set = (el, s, side) => el.setAttribute('transform', `translate(100 0) scale(${(side * s).toFixed(3)} ${(0.94 + 0.06 * s).toFixed(3)})`)
      const draw = (fore, hind, bob, ant) => {
        set(foreR, fore, 1)
        set(hindR, hind, 1)
        set(foreL, fore, -1)
        set(hindL, hind, -1)
        body.setAttribute('transform', `translate(0 ${bob.toFixed(2)})`)
        antL.setAttribute('transform', `rotate(${(-ant).toFixed(2)} 98 78)`)
        antR.setAttribute('transform', `rotate(${ant.toFixed(2)} 102 78)`)
      }

      if (reduced()) {
        draw(width(0, 22, 22), width(0, 26, 26), 0, 0)
        return
      }
      if (!run) return

      const s = state.current
      let flutterIn = gsap.utils.random(4, 8) // s until the next short flutter while perched
      const tick = (_t, deltaMs) => {
        const dt = Math.min(0.05, deltaMs / 1000)
        s.time += dt
        if (s.mood === 'perch' && (flutterIn -= dt) <= 0) {
          s.mood = 'flutter'
          gsap.delayedCall(gsap.utils.random(0.7, 1.2), () => s.mood === 'flutter' && (s.mood = 'perch'))
          flutterIn = gsap.utils.random(6, 11)
        }
        const target = performance.now() < s.until ? MOODS.startled : MOODS[s.mood]
        const k = 1 - Math.exp(-dt * 3) // eases from one mood into the next
        for (const key of ['lo', 'hi', 'freq']) s.now[key] += (target[key] - s.now[key]) * k
        s.phase += dt * s.now.freq
        const wF = beat(s.phase)
        const wH = beat(s.phase - 0.075) // the hindwings follow a moment later
        const amount = Math.min(1, (s.now.hi - s.now.lo) / 60)
        draw(width(wF, s.now.lo, s.now.hi), width(wH, s.now.lo, s.now.hi), (0.5 - wF) * 6 * amount, 5 * Math.sin(s.time * 1.6) + 2 * Math.sin(s.time * 3.1))
      }
      // beat only while it is on screen and the tab is open
      let on = false
      let seen = false
      const update = () => {
        const want = seen && !document.hidden
        if (want && !on) gsap.ticker.add(tick)
        if (!want && on) gsap.ticker.remove(tick)
        on = want
      }
      const io = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting
        update()
      })
      io.observe(root.current)
      document.addEventListener('visibilitychange', update)
      return () => {
        io.disconnect()
        document.removeEventListener('visibilitychange', update)
        gsap.ticker.remove(tick)
      }
    },
    { scope: root, dependencies: [run] },
  )

  const line = `url(#bf-line-${id})`
  const wing = (shape, cls) => (
    <g className={cls} transform="translate(100 0) scale(0.8 1)">
      <path d={shape.outline} fill={`url(#bf-fill-${id})`} stroke={line} strokeWidth="1.1" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={shape.line} fill="none" stroke={line} strokeWidth=".8" strokeOpacity=".5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={shape.spot.cx} cy={shape.spot.cy} r={shape.spot.r} fill={shape.spot.eye ? '#f3c75a' : '#0c7776'} fillOpacity={shape.spot.eye ? 1 : 0.8} />
      {shape.spot.eye && <circle cx={shape.spot.cx} cy={shape.spot.cy} r={shape.spot.eye} fill="#832e24" />}
    </g>
  )

  return (
    <g ref={root}>
      <defs>
        <linearGradient id={`bf-line-${id}`} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0c7776" />
          <stop offset=".6" stopColor="#2f9597" />
          <stop offset="1" stopColor="#832e24" />
        </linearGradient>
        {/* solid wings (so they stay clean over the flower): teal by the body, paler out to the
            edge, and a warm blush at the tips */}
        <radialGradient id={`bf-fill-${id}`} cx="100" cy="100" r="95" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7cc0be" />
          <stop offset=".55" stopColor="#cfe7e6" />
          <stop offset=".88" stopColor="#f4f1ea" />
          <stop offset="1" stopColor="#f2d3c9" />
        </radialGradient>
      </defs>
      <g className="bf-bob">
        {wing(WINGS.hind, 'bf-hind-l')}
        {wing(WINGS.fore, 'bf-fore-l')}
        {wing(WINGS.hind, 'bf-hind-r')}
        {wing(WINGS.fore, 'bf-fore-r')}

        {/* a slim body, a small head, and two fine antennae */}
        <path d="M100 82C103.4 82 104.4 96 103.4 116C102.6 136 101.4 156 100 168C98.6 156 97.4 136 96.6 116C95.6 96 96.6 82 100 82Z" fill="#2b3346" />
        <circle cx="100" cy="77.5" r="4" fill="#2b3346" />
        <g stroke="#2b3346" strokeWidth="1" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke">
          <g className="bf-ant-l">
            <path d="M98.6 74.5C95.8 63.5 89.5 55.5 81.8 50.8" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <circle cx="81" cy="50.3" r="1.9" fill="#2b3346" stroke="none" />
          </g>
          <g className="bf-ant-r">
            <path d="M101.4 74.5C104.2 63.5 110.5 55.5 118.2 50.8" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <circle cx="119" cy="50.3" r="1.9" fill="#2b3346" stroke="none" />
          </g>
        </g>
      </g>
    </g>
  )
}

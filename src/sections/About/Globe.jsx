import { useRef, useState } from 'react'
import Count from '../../components/Count'
import { gsap, reduced, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { LAND } from './landDots'

/*
 * The planet, from its top down to just past its middle: land as dots, a fine mesh of latitude
 * and longitude over it, and a network between the countries we work in, with small pulses
 * travelling along it. "نعمل في 18 دولة" sits above it.
 *
 * The points are the ten countries named in Tasharuky's own campaigns (tasharuky.com/ar/projects),
 * at their real places. The site says 18 countries but does not list them; add the other eight
 * to PLACES when the list is known, and link them in LINKS.
 *
 * Two stacked canvases: the planet, its land (3,000 dots), the mesh and the links are drawn on the
 * lower one only while they change (during the entrance, or on a resize); the upper one carries
 * what moves all the time — the pulses along the links and the rings opening from the points —
 * redrawn on GSAP's ticker, and only while it is on screen. GSAP also runs the entrance: the globe
 * rises, the land fades in, the links draw themselves one after another and the points light up.
 */

const PLACES = [
  { name: 'فلسطين', lon: 34.45, lat: 31.5 },
  { name: 'لبنان', lon: 35.5, lat: 33.9 },
  { name: 'اليمن', lon: 44.2, lat: 15.4 },
  { name: 'السودان', lon: 30.2, lat: 14.5 },
  { name: 'ليبيا', lon: 22.6, lat: 32.7 },
  { name: 'المغرب', lon: -7.9, lat: 31.3 },
  { name: 'موريتانيا', lon: -15.9, lat: 18.1 },
  { name: 'النيجر', lon: 2.1, lat: 13.5 },
  { name: 'نيجيريا', lon: 7.5, lat: 9.1 },
  { name: 'إندونيسيا', lon: 107, lat: -6.2 },
]
// which places the network joins (indexes into PLACES)
const LINKS = [
  [0, 1], [0, 3], [0, 2], [0, 4], [4, 5], [5, 6], [6, 7], [7, 8], [3, 8], [3, 2], [2, 9],
]

const RAD = Math.PI / 180
const LON0 = 46 // the longitude facing us, midway between Mauritania and Indonesia
const LAT0 = -2 // tipped a little, so the band where we work faces us
const ASPECT = 480 / 720 // height of the frame / its width

// unit vector of a place on the sphere
const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)]

export default function Globe({ countries = 18 }) {
  const root = useRef(null)
  const canvas = useRef(null)
  const fxCanvas = useRef(null)
  const [count, setCount] = useState(false)

  useGSAP(
    () => {
      const cv = canvas.current
      const ctx = cv.getContext('2d')
      const fx = fxCanvas.current
      const fctx = fx.getContext('2d')
      const still = reduced()
      // what the entrance has shown so far (0 → 1 each), and the clock for the sway and the pulses
      const show = { land: still ? 1 : 0, links: still ? 1 : 0, points: still ? 1 : 0 }
      let time = 0
      let W = 0
      let H = 0
      let dpr = 1

      // Everything that does not move is worked out once: the land and the mesh as flat lists of
      // points on the sphere, the links sampled along their arcs. Each frame only projects them.
      const land = new Float32Array((LAND.length / 2) * 3)
      for (let i = 0, j = 0; i < LAND.length; i += 2, j += 3) land.set(vec(LAND[i], LAND[i + 1]), j)
      const places = PLACES.map((p) => vec(p.lon, p.lat))

      // a point part-way along the great circle between a and b, lifted off the surface in the middle
      const along = (a, b, t) => {
        const d = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
        const s = Math.sin(d) || 1
        const ka = Math.sin((1 - t) * d) / s
        const kb = Math.sin(t * d) / s
        const lift = 1 + 0.18 * d * Math.sin(Math.PI * t)
        return [(ka * a[0] + kb * b[0]) * lift, (ka * a[1] + kb * b[1]) * lift, (ka * a[2] + kb * b[2]) * lift]
      }
      const STEPS = 40
      const arcs = LINKS.map(([a, b]) => Array.from({ length: STEPS + 1 }, (_, s) => along(places[a], places[b], s / STEPS)))
      // the mesh: parallels and meridians every 15°, sampled every 5°
      const mesh = []
      for (let lat = -75; lat <= 75; lat += 15) mesh.push(Array.from({ length: 73 }, (_, i) => vec(-180 + i * 5, lat)))
      for (let lon = -180; lon < 180; lon += 15) mesh.push(Array.from({ length: 37 }, (_, i) => vec(lon, -90 + i * 5)))

      // the land is drawn in five depths, one fill each (not one per dot)
      const DEPTHS = 5
      const buckets = Array.from({ length: DEPTHS }, () => ({ xy: new Float32Array(land.length), n: 0 }))

      const base = document.createElement('canvas') // the halo and the sphere, drawn once per size
      let drawnAt = null // what the lower canvas shows (the entrance's progress), to skip redrawing it
      const fit = () => {
        W = cv.clientWidth
        H = W * ASPECT
        dpr = Math.min(2, window.devicePixelRatio || 1)
        cv.width = fx.width = base.width = Math.round(W * dpr)
        cv.height = fx.height = base.height = Math.round(H * dpr)
        drawnAt = null
        cv.style.height = `${H}px`
        R = W * 0.42
        cx = W / 2
        cy = H * 0.33 + R * 0.86 // the top under the words; the frame cuts it just below its middle
        const b = base.getContext('2d')
        b.setTransform(dpr, 0, 0, dpr, 0, 0)
        // a soft halo, then the sphere: light from the upper right, deepening to the rim
        const halo = b.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18)
        halo.addColorStop(0, 'rgba(47,149,151,0.14)')
        halo.addColorStop(1, 'rgba(47,149,151,0)')
        b.fillStyle = halo
        b.beginPath()
        b.arc(cx, cy, R * 1.18, 0, Math.PI * 2)
        b.fill()
        const body = b.createRadialGradient(cx + R * 0.3, cy - R * 0.55, R * 0.1, cx, cy, R)
        body.addColorStop(0, '#ffffff')
        body.addColorStop(0.6, '#eef7f7')
        body.addColorStop(1, '#d5ebeb')
        b.fillStyle = body
        b.beginPath()
        b.arc(cx, cy, R, 0, Math.PI * 2)
        b.fill()
        b.strokeStyle = 'rgba(12,119,118,0.18)'
        b.lineWidth = 1
        b.stroke()
      }
      let R = 0
      let cx = 0
      let cy = 0

      // The view: spin so (lon0, LAT0) faces us, tip by the latitude, project straight on.
      // Written into qx / qy / qz rather than returned, so a frame makes no garbage.
      const cl = Math.cos(LON0 * RAD)
      const sl = Math.sin(LON0 * RAD)
      const cp = Math.cos(LAT0 * RAD)
      const sp = Math.sin(LAT0 * RAD)
      let qx = 0, qy = 0, qz = 0
      const project = (x, y, z) => {
        const x1 = x * cl + y * sl
        const y1 = -x * sl + y * cl
        qz = x1 * cp + z * sp // > 0: on the side facing us
        qx = cx + y1 * R
        qy = cy - (-x1 * sp + z * cp) * R
      }
      // a line through points on the sphere, lifted where it goes round the back
      const trace = (c, pts, upTo = pts.length - 1) => {
        let pen = false
        for (let i = 0; i <= upTo; i++) {
          const v = pts[i]
          project(v[0], v[1], v[2])
          if (qz < 0) {
            pen = false
            continue
          }
          if (pen) c.lineTo(qx, qy)
          else c.moveTo(qx, qy)
          pen = true
        }
      }

      // the lower canvas: the sphere, the mesh, the land and the links
      const drawPlanet = () => {
        const l = ctx
        const k = W / 720 // sizes are set for a 720px frame
        l.setTransform(1, 0, 0, 1, 0, 0)
        l.globalAlpha = 1
        l.clearRect(0, 0, cv.width, cv.height)
        l.drawImage(base, 0, 0)
        l.setTransform(dpr, 0, 0, dpr, 0, 0)

        // the mesh, in one stroke
        l.strokeStyle = 'rgba(47,149,151,0.14)'
        l.lineWidth = 1
        l.beginPath()
        for (const ring of mesh) trace(l, ring)
        l.stroke()

        // the land, as dots: fuller and darker toward the middle of the face
        if (show.land > 0) {
          for (const b of buckets) b.n = 0
          for (let i = 0; i < land.length; i += 3) {
            project(land[i], land[i + 1], land[i + 2])
            if (qz <= 0.02) continue
            const b = buckets[Math.min(DEPTHS - 1, (qz * DEPTHS) | 0)]
            b.xy[b.n++] = qx
            b.xy[b.n++] = qy
          }
          l.fillStyle = '#0c7776'
          buckets.forEach((b, d) => {
            const z = (d + 0.5) / DEPTHS
            const r = (0.7 + 0.6 * z) * 1.35 * k
            l.globalAlpha = (0.16 + 0.6 * z) * show.land
            l.beginPath()
            for (let i = 0; i < b.n; i += 2) {
              l.moveTo(b.xy[i] + r, b.xy[i + 1])
              l.arc(b.xy[i], b.xy[i + 1], r, 0, Math.PI * 2)
            }
            l.fill()
          })
          l.globalAlpha = 1
        }

        // the network: each link draws itself in turn
        l.strokeStyle = 'rgba(131,46,36,0.5)'
        l.lineWidth = 1.3 * k
        l.beginPath()
        arcs.forEach((pts, i) => {
          const p = Math.min(1, Math.max(0, (show.links - (i / arcs.length) * 0.7) / 0.3))
          if (p > 0) trace(l, pts, Math.floor(STEPS * p))
        })
        l.stroke()
      }

      // the upper canvas, every frame: a gold pulse along each link, and the points with their rings
      const drawMoving = () => {
        const c = fctx
        const k = W / 720
        c.setTransform(1, 0, 0, 1, 0, 0)
        c.globalAlpha = 1
        c.clearRect(0, 0, fx.width, fx.height)
        c.setTransform(dpr, 0, 0, dpr, 0, 0)
        if (!still && show.links >= 1) {
          c.fillStyle = '#e2a530'
          arcs.forEach((pts, i) => {
            const t = (time * 0.22 + i * 0.37) % 1
            const f = t * STEPS
            const a = pts[Math.floor(f)]
            const b = pts[Math.min(STEPS, Math.floor(f) + 1)]
            const u = f - Math.floor(f)
            project(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u)
            if (qz <= 0) return
            c.globalAlpha = Math.sin(Math.PI * t)
            c.beginPath()
            c.arc(qx, qy, 2.4 * k, 0, Math.PI * 2)
            c.fill()
          })
          c.globalAlpha = 1
        }

        // the places: a brick point with a white rim, and a ring that keeps opening out from it
        places.forEach((v, i) => {
          project(v[0], v[1], v[2])
          const p = Math.min(1, Math.max(0, show.points * PLACES.length - i * 0.6))
          if (qz <= 0 || p <= 0) return
          const r = 3.6 * k * p
          if (!still) {
            const u = (time * 0.5 + i * 0.13) % 1
            c.strokeStyle = `rgba(131,46,36,${(0.45 * (1 - u) * p).toFixed(3)})`
            c.lineWidth = 1.2 * k
            c.beginPath()
            c.arc(qx, qy, r + 12 * k * u, 0, Math.PI * 2)
            c.stroke()
          }
          c.fillStyle = '#832e24'
          c.strokeStyle = '#ffffff'
          c.lineWidth = 1.6 * k
          c.beginPath()
          c.arc(qx, qy, r, 0, Math.PI * 2)
          c.fill()
          c.stroke()
        })
      }

      // the lower canvas is redrawn only when the entrance has moved on (or after a resize)
      const draw = () => {
        if (!W) return
        if (!drawnAt || drawnAt.land !== show.land || drawnAt.links !== show.links) {
          drawPlanet()
          drawnAt = { land: show.land, links: show.links }
        }
        drawMoving()
      }

      fit()
      draw()
      const resize = new ResizeObserver(() => {
        fit()
        draw()
      })
      resize.observe(cv)

      // the entrance, the first time it comes into view
      const enter = () => {
        setCount(true)
        if (still) return
        gsap
          .timeline()
          .fromTo([cv, fx], { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, 0)
          .from('.globe-text > *', { y: 14, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.1)
          .to(show, { land: 1, duration: 1.6, ease: 'power2.out', onUpdate: draw }, 0.2)
          .to(show, { links: 1, duration: 2.4, ease: 'none' }, 1)
          .to(show, { points: 1, duration: 1.2, ease: 'power2.out' }, 1.1)
      }
      if (!still) gsap.set([cv, fx], { opacity: 0 })
      ScrollTrigger.create({ trigger: root.current, start: 'top 70%', once: true, onEnter: enter })

      // the pulses and the rings: only while it is on screen and the tab is open
      const tick = (_t, deltaMs) => {
        time += Math.min(deltaMs, 64) / 1000
        draw()
      }
      let on = false
      const toggle = (want) => {
        if (still) return
        if (want && !on) gsap.ticker.add(tick)
        if (!want && on) gsap.ticker.remove(tick)
        on = want
      }
      const st = ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onToggle: (self) => toggle(self.isActive && !document.hidden) })
      const onTab = () => toggle(st.isActive && !document.hidden)
      document.addEventListener('visibilitychange', onTab)

      return () => {
        resize.disconnect()
        toggle(false)
        document.removeEventListener('visibilitychange', onTab)
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative" role="img" aria-label={`كرة أرضية عليها شبكة تصل بين الدول التي نعمل بها: ${countries} دولة`}>
      <div className="globe-text pointer-events-none absolute inset-x-0 top-[5%] z-[1] text-center">
        <p className="text-[13px] font-bold text-teal md:text-[15px]">حضورنا حول العالم</p>
        <p className="mt-0.5 text-[22px] leading-[1.3] font-extrabold md:text-[30px]">
          نعمل في{' '}
          <span className="text-brick tabular-nums">
            <Count to={countries} run={count} duration={1400} />
          </span>{' '}
          دولة
        </p>
      </div>
      <canvas ref={canvas} className="block w-full" />
      <canvas ref={fxCanvas} className="pointer-events-none absolute inset-x-0 top-0 block w-full" />
    </div>
  )
}

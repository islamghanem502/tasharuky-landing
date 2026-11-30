import { useEffect, useId, useRef } from 'react'
import { wings } from './butterflyShape'
import styles from './Butterfly.module.css'

// A line-drawn butterfly, seen from above, in the brand colours.
// Once `arrive` is true it flies in (after `delay` ms), lands, and then rests with its wings
// slowly opening and closing, now and then fluttering. Hover or tap startles it into a flutter.
// It only animates while on screen, and stays still for people who prefer less motion.

// What the wings do in each mood: lo/hi = how far they fold (degrees), freq = beats per second,
// float = how much the body drifts.
const MOODS = {
  rest: { lo: 50, hi: 80, freq: 0.22, float: 0 }, // wings slowly open and close
  flutter: { lo: 12, hi: 60, freq: 1.6, float: 0.25 }, // a few soft beats now and then
  flying: { lo: 8, hi: 58, freq: 1.9, float: 0.3 }, // on the way in
  startled: { lo: 6, hi: 70, freq: 2.6, float: 0.6 },
}
const FLIGHT = 2800 // ms to fly in and land (same as in the CSS)

const RAD = Math.PI / 180

// One wing beat: 0 = wings flat open, 1 = folded up. Down is quicker than up.
const beat = (phase) => {
  const u = phase - Math.floor(phase)
  return 0.5 - 0.5 * Math.cos(2 * Math.PI * (u - 0.13 * Math.sin(2 * Math.PI * u)))
}

// How wide a wing looks from above at that point of the beat (1 = flat open)
const wingWidth = (w, lo, hi) => Math.max(0.07, Math.cos((lo + (hi - lo) * w) * RAD))

const random = (min, max) => min + Math.random() * (max - min)

export default function Butterfly({ arrive = true, delay = 0, className = '' }) {
  const id = useId().replace(/:/g, '')
  const stroke = `url(#bf-line-${id})`
  const boxRef = useRef(null)
  const moverRef = useRef(null)
  const bodyRef = useRef(null)
  const foreLRef = useRef(null)
  const hindLRef = useRef(null)
  const foreRRef = useRef(null)
  const hindRRef = useRef(null)
  const antLRef = useRef(null)
  const antRRef = useRef(null)
  const startled = useRef(0)
  const landed = useRef(0) // when it will have landed (ms, performance.now)

  // when it arrives, it flutters until it has landed
  useEffect(() => {
    if (arrive) landed.current = performance.now() + delay + FLIGHT
  }, [arrive, delay])

  useEffect(() => {
    const r = {
      box: boxRef.current,
      mover: moverRef.current,
      body: bodyRef.current,
      foreL: foreLRef.current,
      hindL: hindLRef.current,
      foreR: foreRRef.current,
      hindR: hindRRef.current,
      antL: antLRef.current,
      antR: antRRef.current,
    }

    // move every part for one frame
    const draw = (fore, hind, bob, ant, dx, dy, tilt) => {
      const wing = (s, side) => `translate(100 0) scale(${(side * s).toFixed(3)} ${(0.92 + 0.08 * s).toFixed(3)})`
      r.foreR.setAttribute('transform', wing(fore, 1))
      r.hindR.setAttribute('transform', wing(hind, 1))
      r.foreL.setAttribute('transform', wing(fore, -1))
      r.hindL.setAttribute('transform', wing(hind, -1))
      r.body.setAttribute('transform', `translate(0 ${bob.toFixed(2)})`)
      r.antL.setAttribute('transform', `rotate(${(-ant).toFixed(2)} 98 78)`)
      r.antR.setAttribute('transform', `rotate(${ant.toFixed(2)} 102 78)`)
      r.mover.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${tilt.toFixed(2)}deg)`
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(wingWidth(0, 50, 50), wingWidth(0, 54, 54), 0, 0, 0, 0, 0)
      return
    }

    let frame = 0
    let last = 0
    let time = 0
    let phase = 0
    let mood = 'rest'
    let moodLeft = random(8, 12) // seconds
    const now = { ...MOODS.rest } // eases toward the current mood

    const tick = (t) => {
      frame = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (t - (last || t)) / 1000)
      last = t
      time += dt

      // rest a long while, flutter softly for a moment, rest again
      if ((moodLeft -= dt) <= 0) {
        mood = mood === 'rest' ? 'flutter' : 'rest'
        moodLeft = mood === 'rest' ? random(8, 12) : random(0.8, 1.3)
      }
      const flying = t < landed.current
      const target = t < startled.current ? MOODS.startled : flying ? MOODS.flying : MOODS[mood]
      const k = 1 - Math.exp(-dt * 2.2) // eases slowly from one mood to the next
      for (const key of ['lo', 'hi', 'freq', 'float']) now[key] += (target[key] - now[key]) * k
      phase += dt * now.freq

      const wFore = beat(phase)
      const wHind = beat(phase - 0.075) // the back wings follow a moment later
      const amount = Math.min(1, (now.hi - now.lo) / 60)
      const unit = r.box.clientWidth / 200
      draw(
        wingWidth(wFore, now.lo, now.hi),
        wingWidth(wHind, now.lo, now.hi),
        (0.5 - wFore) * 7 * amount,
        5 * Math.sin(time * 1.6) + 2 * Math.sin(time * 3.1),
        (7 * Math.sin(time * 0.55) + 3 * Math.sin(time * 1.3 + 1)) * now.float * unit,
        (5 * Math.sin(time * 0.7 + 1.2) - (0.5 - wFore) * 3 * amount) * now.float * unit,
        3.5 * Math.sin(time * 0.6) * now.float,
      )
    }

    // run only while on screen and the tab is open
    let onScreen = false
    const start = () => {
      if (!frame && onScreen && !document.hidden) {
        last = 0
        frame = requestAnimationFrame(tick)
      }
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) start()
      else stop()
    })
    seen.observe(r.box)
    const onTab = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onTab)

    return () => {
      stop()
      seen.disconnect()
      document.removeEventListener('visibilitychange', onTab)
    }
  }, [])

  const startle = () => {
    startled.current = performance.now() + 2800
  }

  // side: 1 = right, -1 = left (the same shape, mirrored). Starts half open until the first frame.
  const wing = (shape, ref, side) => (
    <g ref={ref} transform={`translate(100 0) scale(${side * 0.5} 0.96)`}>
      <path className={styles.outline} d={shape.outline} fill={`url(#bf-fill-${id})`} stroke={stroke} />
      <path className={styles.line} d={shape.cell} stroke={stroke} strokeOpacity={0.78} />
      {shape.cellVeins.map((d) => (
        <path key={d} className={styles.hair} d={d} stroke={stroke} strokeOpacity={0.34} />
      ))}
      {shape.veins.map((d) => (
        <path key={d} className={styles.line} d={d} stroke={stroke} strokeOpacity={0.62} />
      ))}
      <path className={styles.line} d={shape.band} stroke={stroke} strokeOpacity={0.44} />
      {shape.scallops.map((d) => (
        <path key={d} className={styles.line} d={d} stroke={stroke} strokeOpacity={0.5} />
      ))}
      {shape.pearls.map(([cx, cy, rr]) => (
        <circle key={`${cx}-${cy}`} className={styles.line} cx={cx} cy={cy} r={rr} stroke={stroke} strokeOpacity={0.62} />
      ))}
      {shape.tipSpots.map((s) => (
        <ellipse key={s.cx} className={styles.line} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot} ${s.cx} ${s.cy})`} stroke={stroke} strokeOpacity={0.72} />
      ))}
      {shape.eyes.map((e) => (
        <g key={e.cx}>
          <circle className={styles.line} cx={e.cx} cy={e.cy} r={e.r} stroke={stroke} strokeOpacity={0.82} />
          {e.inner && <circle className={styles.line} cx={e.cx} cy={e.cy} r={e.inner} stroke={stroke} strokeOpacity={0.58} />}
          {e.pupil && <circle cx={e.cx} cy={e.cy} r={e.pupil} fill={stroke} fillOpacity={0.78} />}
        </g>
      ))}
    </g>
  )

  return (
    <div
      ref={boxRef}
      className={`${styles.butterfly} ${className}`}
      data-arrive={arrive || undefined}
      style={{ '--delay': `${delay}ms` }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && startle()}
      onPointerDown={startle}
      aria-hidden="true"
    >
      {/* two wrappers move across and down with different easing, so the way in is a soft curve */}
      <div className={styles.flyX}>
        <div className={styles.flyY}>
          <div ref={moverRef} className={styles.mover}>
            <svg viewBox="0 0 200 200">
              <defs>
                <linearGradient id={`bf-line-${id}`} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="var(--teal-dark)" />
                  <stop offset="0.55" stopColor="var(--teal)" />
                  <stop offset="1" stopColor="var(--brick)" />
                </linearGradient>
                <linearGradient id={`bf-fill-${id}`} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="var(--teal)" stopOpacity="0.1" />
                  <stop offset="1" stopColor="var(--brick)" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              <g ref={bodyRef}>
                {wing(wings.hind, hindLRef, -1)}
                {wing(wings.fore, foreLRef, -1)}
                {wing(wings.hind, hindRRef, 1)}
                {wing(wings.fore, foreRRef, 1)}

                {/* head, body and antennae */}
                <g className={styles.body} stroke={stroke}>
                  <circle cx="100" cy="78" r="3.8" />
                  <ellipse cx="96.2" cy="77.8" rx="1.2" ry="1.9" fill={stroke} fillOpacity={0.3} />
                  <ellipse cx="103.8" cy="77.8" rx="1.2" ry="1.9" fill={stroke} fillOpacity={0.3} />
                  <path d="M96.4 83.2C94.6 90.5 94.8 103 97.2 112C98.8 113.4 101.2 113.4 102.8 112C105.2 103 105.4 90.5 103.6 83.2C102 81.2 98 81.2 96.4 83.2Z" fill="var(--paper)" />
                  <path d="M97.3 112.2C96.3 128 96.9 149 100 169C103.1 149 103.7 128 102.7 112.2" fill="var(--paper)" />
                  {[120, 129, 138, 147, 155, 162].map((y, i) => {
                    const w = 2.5 - i * 0.34
                    return <path key={y} d={`M${100 - w} ${y}Q100 ${y + 1.5} ${100 + w} ${y}`} strokeOpacity={0.55} />
                  })}
                  <g ref={antLRef}>
                    <path d="M98.6 74.5C95.8 63.5 89.5 55.5 81.8 50.8" />
                    <ellipse cx="80.6" cy="49.9" rx="2.3" ry="1.15" transform="rotate(28 80.6 49.9)" fill={stroke} />
                  </g>
                  <g ref={antRRef}>
                    <path d="M101.4 74.5C104.2 63.5 110.5 55.5 118.2 50.8" />
                    <ellipse cx="119.4" cy="49.9" rx="2.3" ry="1.15" transform="rotate(-28 119.4 49.9)" fill={stroke} />
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

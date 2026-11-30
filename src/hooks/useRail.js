import { useCallback, useEffect, useRef, useState } from 'react'

// A horizontal row of cards.
//   Touch:  the browser's own swipe, with CSS snap.
//   Mouse:  drag; on release it glides on with the drag's speed and settles on the nearest card.
//   Arrows: slide one screen of cards forward or back.
//   barRef: a bar that shows how far along the row is (moved directly, no re-render on scroll).
// The page is RTL: scrollLeft is 0 at the start and goes negative toward the end.

const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const nearest = (list, value) => list.reduce((best, i) => (Math.abs(i - value) < Math.abs(best - value) ? i : best))

export function useRail() {
  const ref = useRef(null)
  const barRef = useRef(null)
  const frame = useRef(0)
  const [ends, setEnds] = useState({ atStart: true, atEnd: false })

  // The scrollLeft at which each card lines up with the start (right edge) of the row.
  const stops = useCallback(() => {
    const el = ref.current
    const line = el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).paddingRight)
    const max = el.scrollWidth - el.clientWidth
    return [...el.children].map((card) => Math.max(-max, Math.min(0, el.scrollLeft + card.getBoundingClientRect().right - line)))
  }, [])

  // Slide to a scrollLeft with an ease-out (CSS snap is off while it moves).
  const slideTo = useCallback((target, duration = 500) => {
    const el = ref.current
    cancelAnimationFrame(frame.current)
    const from = el.scrollLeft
    const start = performance.now()
    el.dataset.moving = ''
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration)
      el.scrollLeft = from + (target - from) * easeOut(t)
      if (t < 1) frame.current = requestAnimationFrame(step)
      else delete el.dataset.moving
    }
    frame.current = requestAnimationFrame(step)
  }, [])

  // Position bar and the ends of the row
  useEffect(() => {
    const el = ref.current
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      const done = max > 0 ? Math.abs(el.scrollLeft) / max : 0
      const size = el.clientWidth / el.scrollWidth
      if (barRef.current) {
        barRef.current.style.width = `${size * 100}%`
        barRef.current.style.right = `${done * (1 - size) * 100}%`
      }
      const atStart = done < 0.01
      const atEnd = done > 0.99 || max <= 0
      setEnds((now) => (now.atStart === atStart && now.atEnd === atEnd ? now : { atStart, atEnd }))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  // Mouse drag with a glide
  useEffect(() => {
    const el = ref.current
    let drag = null

    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      cancelAnimationFrame(frame.current) // grabbing stops a slide in progress
      drag = { x: e.clientX, scroll: el.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, speed: 0, moved: false }
    }

    const move = (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return
        drag.moved = true
        el.dataset.dragging = ''
        el.setPointerCapture(e.pointerId)
      }
      el.scrollLeft = drag.scroll - dx
      // speed in scrollLeft px per ms, smoothed so one jumpy event does not decide the glide
      const dt = Math.max(1, e.timeStamp - drag.lastT)
      drag.speed = 0.7 * ((drag.lastX - e.clientX) / dt) + 0.3 * drag.speed
      drag.lastX = e.clientX
      drag.lastT = e.timeStamp
    }

    const up = (e) => {
      if (!drag) return
      if (drag.moved) {
        delete el.dataset.dragging
        // a mouse that stopped before release has no speed left
        const speed = e.timeStamp - drag.lastT > 80 ? 0 : drag.speed
        // glide as far as that speed carries (about 300ms worth), then settle on the nearest card
        slideTo(nearest(stops(), el.scrollLeft + speed * 300), 550)
        // a drag is not a click on the card under the mouse
        const stop = (ev) => ev.stopPropagation()
        el.addEventListener('click', stop, { capture: true, once: true })
        setTimeout(() => el.removeEventListener('click', stop, { capture: true }), 0)
      }
      drag = null
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [slideTo, stops])

  // dir: 1 = forward (to the left in Arabic), -1 = back. Moves by the number of cards on screen.
  const go = useCallback(
    (dir) => {
      const el = ref.current
      const list = stops()
      const style = getComputedStyle(el)
      const gap = parseFloat(style.columnGap) || 0
      const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) // the content width
      const perScreen = Math.max(1, Math.round((inner + gap) / (el.firstElementChild.offsetWidth + gap)))
      const index = list.indexOf(nearest(list, el.scrollLeft))
      const next = Math.max(0, Math.min(list.length - 1, index + dir * perScreen))
      slideTo(list[next], 600)
    },
    [slideTo, stops],
  )

  return { ref, barRef, ...ends, go }
}

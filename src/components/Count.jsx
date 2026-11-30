import { useEffect, useState } from 'react'
import { number } from '../lib/format'

// Counts up from 0 to `to` once `run` is true.
export default function Count({ to, run, duration = 1400, decimals = 0 }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!run) return
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(to * (1 - Math.pow(1 - t, 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to, run, duration])

  return decimals ? value.toFixed(decimals) : number(Math.round(value))
}

import { useEffect, useState } from 'react'
import { stats } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import { number } from '../../lib/format'
import styles from './Stats.module.css'

// Counts up from 0 once the strip is in view.
function Count({ to, run }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!run) return
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400)
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to, run])

  return number(value)
}

export default function Stats() {
  const [ref, inView] = useInView(0.5)

  return (
    <section className={styles.stats} aria-label="أثر تشاركي">
      <div ref={ref} className={`container ${styles.grid}`}>
        {stats.map((item) => (
          <div key={item.label} className={styles.item}>
            <b>
              <Count to={item.value} run={inView} />
            </b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

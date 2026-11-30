import Count from '../../components/Count'
import { stats } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import styles from './Stats.module.css'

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

import Count from '../../components/Count'
import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { stats } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import styles from './Stats.module.css'

// Our impact in numbers, just before the final call: the numbers count up when seen.
export default function Stats() {
  const [ref, inView] = useInView(0.4)

  return (
    <section id="impact" className={`section sheet ${styles.stats}`}>
      <div className="container">
        <SectionHeader
          center
          eyebrow="أثرنا بالأرقام"
          title={
            <>
              أرقام تعبّر عن <Underline>أثر مستمر</Underline>
            </>
          }
        />

        {/* a short band of tatreez between the title and the numbers */}
        <span className={styles.tatreez} aria-hidden="true" />

        <ul ref={ref} className={styles.grid}>
          {stats.map((item) => (
            <li key={item.label} className={styles.item}>
              <b>
                <Count to={item.value} run={inView} duration={1800} />
              </b>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

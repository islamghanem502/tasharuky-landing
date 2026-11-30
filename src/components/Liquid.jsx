import Count from './Count'
import styles from './Liquid.module.css'

// A circle that fills with liquid up to `percent` once `run` is true, with the % in the middle.
export default function Liquid({ percent, run }) {
  return (
    <span className={styles.circle} data-run={run || undefined} style={{ '--to': `${percent}%` }} role="img" aria-label={`تم جمع ${percent}%`}>
      <span className={styles.liquid}>
        {/* the wave on top of the liquid: two waves wide, it slides by one to loop */}
        <svg viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 4Q15 0 30 4T60 4T90 4T120 4V8H0Z" />
        </svg>
      </span>
      <b aria-hidden="true">
        <Count to={percent} run={run} duration={1600} />%
      </b>
    </span>
  )
}

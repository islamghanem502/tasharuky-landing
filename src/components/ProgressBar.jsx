import styles from './ProgressBar.module.css'

// value: 0 to 100. Fills from the right (RTL).
export default function ProgressBar({ value }) {
  return (
    <div className={styles.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
      <span className={styles.fill} style={{ width: `${value}%` }} />
    </div>
  )
}

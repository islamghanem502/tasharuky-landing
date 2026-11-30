import styles from './TatreezBand.module.css'

// A thin band of tatreez (Palestinian cross-stitch) across the top of the page. Decoration only.
export default function TatreezBand() {
  return <div className={styles.band} aria-hidden="true" />
}

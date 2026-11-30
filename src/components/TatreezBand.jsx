import styles from './TatreezBand.module.css'

// A thin band of tatreez (Palestinian cross-stitch) across the top of the page. Decoration only.
// While it is on the page, tokens.css gives it room (--band-h).
export default function TatreezBand() {
  return <div className={styles.band} data-band aria-hidden="true" />
}

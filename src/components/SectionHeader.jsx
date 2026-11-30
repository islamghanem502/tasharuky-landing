import styles from './SectionHeader.module.css'

// Title + short text at the top of a section.
// eyebrowBelow: show the small label under the title instead of above it.
export default function SectionHeader({ eyebrow, eyebrowBelow, title, text, center, children }) {
  return (
    <header className={`${styles.header} ${center ? styles.center : ''}`}>
      <div>
        {eyebrow && !eyebrowBelow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 className={styles.title}>{title}</h2>
        {eyebrow && eyebrowBelow && <p className={`${styles.eyebrow} ${styles.below}`}>{eyebrow}</p>}
        {text && <p className={styles.text}>{text}</p>}
      </div>
      {children}
    </header>
  )
}

import { Link } from 'react-router'
import styles from './Button.module.css'

// Points forward in Arabic (up and to the left)
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 17 7 7M7 16V7h9" />
  </svg>
)

// A page link with `to`, a normal link with `href`, otherwise a button.
// variant: 'primary' (brick) | 'teal' | 'light' (for dark backgrounds) | 'outline'
// arrow: the white arrow box at the end (on by default, off for small buttons)
export default function Button({ to, href, variant = 'primary', small, full, arrow = !small, className = '', children, ...rest }) {
  const classes = [styles.button, styles[variant], small && styles.small, full && styles.full, arrow && styles.withArrow, className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {children}
      {arrow && (
        // A white panel with the same text in the button colour. At rest only its arrow box shows;
        // on hover it is uncovered across the whole button, so the colours swap exactly with the motion.
        <span className={styles.fill} aria-hidden="true">
          {children}
          <span className={styles.arrow}>
            <Arrow />
            <Arrow />
          </span>
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}

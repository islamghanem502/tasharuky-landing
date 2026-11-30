import styles from './Button.module.css'

// A link when it has href, otherwise a button.
// variant: 'primary' | 'secondary' | 'light'
export default function Button({ href, variant = 'primary', small, full, className = '', children, ...rest }) {
  const classes = [styles.button, styles[variant], small && styles.small, full && styles.full, className].filter(Boolean).join(' ')

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}

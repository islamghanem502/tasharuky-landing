import { useId, useState } from 'react'
import styles from './Field.module.css'

const Eye = ({ off }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M4 4l16 16" />}
  </svg>
)

// A labelled input with a hint or error under it.
// Password inputs get a show/hide button.
export default function Field({ label, hint, error, type = 'text', ...input }) {
  const id = useId()
  const [shown, setShown] = useState(false)
  const isPassword = type === 'password'
  const note = error || hint

  return (
    <div className={styles.field} data-error={error ? '' : undefined}>
      <label htmlFor={id}>{label}</label>

      <div className={styles.box}>
        <input
          id={id}
          type={isPassword && shown ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          {...input}
        />
        {isPassword && (
          <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}>
            <Eye off={shown} />
          </button>
        )}
      </div>

      {note && (
        <p id={`${id}-note`} className={styles.note}>
          {note}
        </p>
      )}
    </div>
  )
}

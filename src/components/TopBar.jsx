import { useState } from 'react'
import { campaigns } from '../data/campaigns'
import { featured } from '../data/site'
import { money } from '../lib/format'
import styles from './TopBar.module.css'

const KEY = `topbar-closed-${featured.id}`
const campaign = campaigns.find((c) => c.id === featured.id)

// Remember a closed strip in this browser (storage can be blocked, then it just shows again).
const wasClosed = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

// A strip at the very top of the page, above the navbar: tatreez on both ends, the campaign of the season in the middle.
// While it is on the page, tokens.css gives it room (--bar-h).
export default function TopBar() {
  const [open, setOpen] = useState(() => !wasClosed())
  if (!open || !campaign) return null

  const close = () => {
    setOpen(false)
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      // storage blocked: it will show again next visit
    }
  }

  return (
    <div className={styles.bar} data-topbar>
      <p>
        <span className={styles.wide}>{featured.lead} </span>
        باقي <b>{money(campaign.goal - campaign.raised)}</b> على <span className={styles.wide}>حملة «{campaign.name}»</span>
        <span className={styles.narrow}>{featured.short}</span>
        <a href="#campaigns">ساهم الآن</a>
      </p>
      <button type="button" className={styles.close} onClick={close} aria-label="إغلاق">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  )
}

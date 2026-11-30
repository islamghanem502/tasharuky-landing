import { useState } from 'react'
import { amounts } from '../data/site'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Button from './Button'
import ProgressBar from './ProgressBar'
import styles from './CampaignCard.module.css'

// One campaign: photo, progress, and a donation in two taps (pick an amount, donate).
export default function CampaignCard({ campaign }) {
  const [amount, setAmount] = useState(amounts[1])
  const { name, text, sector, image, goal, raised, backers } = campaign
  const progress = percent(raised, goal)
  const left = Math.max(0, goal - raised)
  const done = left === 0

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img src={image} alt="" loading="lazy" />
        <span className={styles.sector}>{sector}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.text}>{text}</p>

        <ProgressBar value={progress} />
        <div className={styles.figures}>
          <span>
            <b>{money(raised)}</b> من {money(goal)}
          </span>
          <span className={styles.percent}>{progress}%</span>
        </div>

        {done ? (
          <>
            <p className={styles.done}>اكتملت الحملة بفضل {number(backers)} داعم</p>
            <Button href="#" variant="secondary" full>
              شاهد الأثر
            </Button>
          </>
        ) : (
          <>
            <p className={styles.left}>
              باقي <b>{money(left)}</b> · {number(backers)} داعم
            </p>
            <div className={styles.amounts} role="radiogroup" aria-label="مبلغ التبرع">
              {amounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={amount === value}
                  className={styles.amount}
                  onClick={() => setAmount(value)}
                >
                  {money(value)}
                </button>
              ))}
            </div>
            <Button full onClick={() => donate({ campaign, amount })}>
              تبرع بـ {money(amount)}
            </Button>
          </>
        )}
      </div>
    </article>
  )
}

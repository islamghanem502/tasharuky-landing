import { useState } from 'react'
import { amounts } from '../data/site'
import { useInView } from '../hooks/useInView'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Count from './Count'
import styles from './CampaignCard.module.css'

// The photo is the progress bar: the share that is funded shows in colour, the rest in grey.
// When the card comes into view, the colour spreads to that share.
export default function CampaignCard({ campaign }) {
  const [ref, inView] = useInView(0.5)
  const [amount, setAmount] = useState(amounts[1])
  const { name, sector, image, goal, raised, backers } = campaign
  const progress = percent(raised, goal)
  const left = Math.max(0, goal - raised)
  const done = left === 0

  return (
    <article ref={ref} className={styles.card} data-in={inView || undefined} style={{ '--progress': progress }}>
      <div className={styles.photo}>
        <img src={image} alt="" className={styles.gray} loading="lazy" draggable="false" />
        <img src={image} alt="" className={styles.color} loading="lazy" draggable="false" />

        {!done && (
          // the % label sits inside the colour, or outside it when the colour is still narrow
          <span className={`${styles.edge} ${progress < 22 ? styles.edgeOut : ''}`} aria-hidden="true">
            <b>
              <Count to={progress} run={inView} duration={1600} decimals={progress % 1 ? 1 : 0} />%
            </b>
          </span>
        )}

        <span className={styles.sector}>{sector}</span>

        <div className={styles.caption}>
          {done && <span className={styles.done}>اكتملت</span>}
          <h3>{name}</h3>
          <p>
            {money(raised)} من {money(goal)}
          </p>
        </div>
      </div>

      <div className={styles.foot}>
        {done ? (
          <p className={styles.thanks}>وصلت للهدف بفضل {number(backers)} داعم</p>
        ) : (
          <>
            <p className={styles.left}>
              <span>
                باقي <b>{money(left)}</b>
              </span>
              <span>{number(backers)} داعم</span>
            </p>
            <div className={styles.give}>
              <div className={styles.amounts} role="radiogroup" aria-label="مبلغ التبرع">
                {amounts.map((value) => (
                  <button key={value} type="button" role="radio" aria-checked={amount === value} onClick={() => setAmount(value)}>
                    {money(value)}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.donate} onClick={() => donate({ campaign, amount })}>
                تبرع
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  )
}

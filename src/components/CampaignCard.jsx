import { useState } from 'react'
import { amounts } from '../data/site'
import { useInView } from '../hooks/useInView'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Count from './Count'
import styles from './CampaignCard.module.css'

// When the card comes into view: the photo rises in, then the line under it fills to the funded %.
// `delay` staggers cards that appear together.
export default function CampaignCard({ campaign, delay = 0 }) {
  const [ref, inView] = useInView(0.1)
  const [loaded, setLoaded] = useState(false)
  const [amount, setAmount] = useState(amounts[1])
  const { name, sector, image, goal, raised, backers } = campaign
  const progress = percent(raised, goal)
  const left = Math.max(0, goal - raised)
  const done = left === 0
  const show = inView && loaded

  return (
    <article
      ref={ref}
      className={styles.card}
      data-in={show || undefined}
      style={{ '--progress': progress / 100, '--delay': `${delay}ms` }}
    >
      <div className={styles.photo}>
        <div className={styles.media}>
          <img src={image} alt="" loading="lazy" draggable="false" onLoad={() => setLoaded(true)} />
        </div>

        <span className={styles.sector}>{sector}</span>

        <div className={styles.caption}>
          {done && <span className={styles.done}>اكتملت</span>}
          <h3>{name}</h3>
          <p>
            <span>
              {money(raised)} من {money(goal)}
            </span>
            <b>
              <Count to={progress} run={show} delay={delay + 800} duration={1400} decimals={progress % 1 ? 1 : 0} />%
            </b>
          </p>
        </div>

        <span className={styles.bar} aria-hidden="true" />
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

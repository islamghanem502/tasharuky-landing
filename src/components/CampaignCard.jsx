import { useState } from 'react'
import { amounts } from '../data/site'
import { useInView } from '../hooks/useInView'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Count from './Count'
import styles from './CampaignCard.module.css'

const TICKS = 40 // the meter is 40 lines; each one is 2.5% of the goal
const STEP = 18 // ms between lines lighting up (same as in the CSS)
const linear = (t) => t

// A campaign as a story: photo on one side, the meter and the donation on the other.
// The meter lights up when the card is seen. The highlighted line after it is the donor's place.
export default function CampaignCard({ campaign }) {
  const [ref, inView] = useInView(0.4)
  const [amount, setAmount] = useState(amounts[1])
  const { name, text, sector, image, goal, raised, backers } = campaign
  const progress = percent(raised, goal)
  const left = Math.max(0, goal - raised)
  const done = left === 0

  const lit = done ? TICKS : Math.floor((progress / 100) * TICKS)
  const mine = done ? 0 : Math.min(TICKS - lit, Math.max(1, Math.ceil((amount / goal) * TICKS)))

  return (
    <article ref={ref} className={styles.card} data-in={inView || undefined}>
      <div className={styles.photo}>
        <img src={image} alt="" loading="lazy" draggable="false" />
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{sector}</span>
          {number(backers)} داعم
        </p>
        <h3>{name}</h3>
        <p className={styles.text}>{text}</p>

        <div className={styles.meter} role="img" aria-label={`تم جمع ${progress}% من الهدف`}>
          {Array.from({ length: TICKS }, (_, i) => (
            <span key={i} data-lit={i < lit || undefined} data-mine={(i >= lit && i < lit + mine) || undefined} style={{ '--i': i }} />
          ))}
        </div>

        <p className={styles.numbers}>
          <span>
            <b>
              <Count to={progress} run={inView} duration={lit * STEP + 300} ease={linear} decimals={progress % 1 ? 1 : 0} />%
            </b>{' '}
            من {money(goal)}
          </span>
          <span>{done ? 'اكتمل الهدف' : <>باقي <b>{money(left)}</b></>}</span>
        </p>

        {done ? (
          <p className={styles.thanks}>وصلت للهدف بفضل {number(backers)} داعم</p>
        ) : (
          <>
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
            <p className={styles.you}>
              <i aria-hidden="true" />
              مكانك هنا: الداعم رقم {number(backers + 1)}
            </p>
          </>
        )}
      </div>
    </article>
  )
}

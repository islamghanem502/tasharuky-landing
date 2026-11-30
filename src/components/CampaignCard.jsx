import { useState } from 'react'
import { amounts } from '../data/site'
import { useInView } from '../hooks/useInView'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Count from './Count'
import styles from './CampaignCard.module.css'

// The photo is always shown. When the card comes into view it settles from a slight zoom
// and the progress bar fills. In the row, the photo drifts a little as the row moves (see CSS).
export default function CampaignCard({ campaign }) {
  const [ref, inView] = useInView(0.3)
  const [amount, setAmount] = useState(amounts[1])
  const { name, text, sector, image, goal, raised, backers } = campaign
  const progress = percent(raised, goal)
  const left = Math.max(0, goal - raised)
  const done = left === 0

  return (
    <article ref={ref} className={styles.card} data-in={inView || undefined} style={{ '--progress': progress / 100 }}>
      <div className={styles.photo}>
        <img src={image} alt="" loading="lazy" draggable="false" />
        <span className={styles.sector}>{sector}</span>
      </div>

      <div className={styles.body}>
        <h3>{name}</h3>
        <p className={styles.text} title={text}>
          {text}
        </p>

        <div className={styles.numbers}>
          <span>
            <b>{money(raised)}</b> من {money(goal)}
          </span>
          <b className={styles.percent}>
            <Count to={progress} run={inView} delay={200} duration={1400} decimals={progress % 1 ? 1 : 0} />%
          </b>
        </div>
        <div className={styles.bar} aria-hidden="true" />
        <p className={styles.meta}>
          <span>{number(backers)} داعم</span>
          <span>{done ? 'اكتمل الهدف' : <>باقي {money(left)}</>}</span>
        </p>

        {done ? (
          <p className={styles.thanks}>شكرًا لكل من ساهم</p>
        ) : (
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
        )}
      </div>
    </article>
  )
}

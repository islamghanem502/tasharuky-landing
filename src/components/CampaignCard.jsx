import { useInView } from '../hooks/useInView'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Liquid from './Liquid'
import styles from './CampaignCard.module.css'

// Points forward in Arabic
const Chevron = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 6l-6 6 6 6" />
  </svg>
)

// Photo, name, how much is raised (the circle fills when the card is seen), and one donate button.
// A link to #campaign-<id> scrolls the page and the row to this card.
export default function CampaignCard({ campaign }) {
  const [ref, inView] = useInView(0.4)
  const { id, name, sector, image, goal, raised, backers } = campaign
  const done = raised >= goal

  return (
    <article ref={ref} id={`campaign-${id}`} className={styles.card}>
      <div className={styles.media}>
        <img src={image} alt="" loading="lazy" draggable="false" />
        <span className={styles.tag} data-done={done || undefined}>
          {done ? 'مكتملة' : sector}
        </span>
      </div>

      <div className={styles.body}>
        <h3>{name}</h3>

        <div className={styles.progress}>
          {/* whole numbers only, so 99.6% never shows as 100% */}
          <Liquid percent={Math.floor(percent(raised, goal))} run={inView} />
          <p>
            <b>{money(raised)}</b> من {number(backers)} داعم
            <br />
            الهدف {money(goal)}
          </p>
        </div>

        {done ? (
          <p className={styles.thanks}>اكتمل الهدف، شكرًا لكل من ساهم</p>
        ) : (
          <button type="button" className={styles.donate} onClick={() => donate({ campaign })}>
            تبرع الآن
            <Chevron />
          </button>
        )}
      </div>
    </article>
  )
}

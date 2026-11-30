import { useInView } from '../hooks/useInView'
import { donate } from '../lib/donate'
import { money, number, percent } from '../lib/format'
import Button from './Button'
import Liquid from './Liquid'
import styles from './CampaignCard.module.css'

// How far a campaign is, as a colour name (the colours are in the CSS):
// low = needs help most, mid = on its way, high = almost there, done = reached its goal.
const toneOf = (p) => (p >= 100 ? 'done' : p >= 70 ? 'high' : p >= 35 ? 'mid' : 'low')

// Photo (framed inside the card), name and short text, how much is raised (the circle fills when the
// card is seen), then the donate button with what is still needed.
// A link to #campaign-<id> scrolls the page and the row to this card.
export default function CampaignCard({ campaign }) {
  const [ref, inView] = useInView(0.4)
  const { id, name, text, sector, image, goal, raised, backers } = campaign
  const progress = Math.floor(percent(raised, goal)) // whole numbers, so 99.6% never shows as 100%
  const done = progress >= 100
  const left = Math.max(0, goal - raised)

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
        <p className={styles.text}>{text}</p>

        <div className={styles.progress} data-tone={toneOf(progress)}>
          <Liquid percent={progress} run={inView} />
          <div>
            <p className={styles.label}>{done ? 'اكتمل الهدف' : 'تم جمع'}</p>
            <p className={styles.raised}>{money(raised)}</p>
            <p className={styles.meta}>
              من {money(goal)} · {number(backers)} داعم
            </p>
          </div>
        </div>

        {done ? (
          <p className={styles.thanks}>شكرًا لكل من ساهم في إكمالها</p>
        ) : (
          <div className={styles.foot}>
            <Button small arrow onClick={() => donate({ campaign })}>
              ادعم الآن
            </Button>
            <p className={styles.left}>
              باقي <b>{money(left)}</b>
            </p>
          </div>
        )}
      </div>
    </article>
  )
}

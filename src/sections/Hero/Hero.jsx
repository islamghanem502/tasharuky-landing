import Button from '../../components/Button'
import Highlight from '../../components/Highlight'
import Underline from '../../components/Underline'
import { donateHref, sponsorHref, stats } from '../../data/site'
import { number } from '../../lib/format'
import Orbit from './Orbit'
import styles from './Hero.module.css'

// Each photo has a black-and-white and a colour version (in /public/hero).
const photos = [
  { before: '/hero/boy-before.webp', after: '/hero/boy-after.webp', label: 'طفل يبتسم من جديد' },
  { before: '/hero/street-before.webp', after: '/hero/street-after.webp', label: 'شارع عادت إليه الحياة' },
  { before: '/hero/water-before.webp', after: '/hero/water-after.webp', label: 'طفل يحمل كوبًا من الماء النظيف' },
]

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>كل مساهمة منك تصنع أثرًا يمكن تتبعه بوضوح</p>
          <h1 className={styles.title}>
            نعزز أثر العطاء الإنساني ونبني <Highlight delay={400}>جسور الثقة</Highlight>
          </h1>
          <p className={styles.lead}>نعمل على دعم المجتمعات من خلال مبادرات إنسانية وتنموية تسهم في تحسين جودة الحياة وتعزيز الاستقرار المجتمعي.</p>
          <div className={styles.actions}>
            <Button href={donateHref}>تبرع الآن</Button>
            <Button href={sponsorHref} variant="teal">
              اكفل يتيمًا في غزة
            </Button>
          </div>
        </div>

        <div className={styles.visual}>
          <Orbit photos={photos} />

          {/* a hand-written note: the number, a brush stroke under it, an arrow to the photos */}
          <p className={styles.note}>
            <svg className={styles.pointer} viewBox="0 0 56 56" aria-hidden="true">
              <path pathLength="1" d="M48 54C48 33 35 18 12 12" />
              <path pathLength="1" d="M12 12l10-1M12 12l6 8" />
            </svg>
            <Underline delay={900}>
              <b dir="ltr">+{number(stats[0].value)}</b>
            </Underline>
            <span>{stats[0].label}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

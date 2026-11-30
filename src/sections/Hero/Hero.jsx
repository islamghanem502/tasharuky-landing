import Button from '../../components/Button'
import Highlight from '../../components/Highlight'
import { donateHref } from '../../data/site'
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
            <Button href="#how" variant="secondary">
              كيف يصل تبرعك؟
            </Button>
          </div>
        </div>

        <Orbit photos={photos} />
      </div>
    </section>
  )
}

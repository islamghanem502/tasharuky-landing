import Butterfly from '../../components/Butterfly'
import Button from '../../components/Button'
import { donateHref } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import Sprout from './Sprout'
import styles from './FinalCta.module.css'

// The last call: a warm card where a sprout grows in the corner, like a donation that grows,
// whose bud opens into a flower, and a butterfly comes to rest on it.
export default function FinalCta() {
  const [ref, inView] = useInView(0.5)

  return (
    <section className={`sheet ${styles.cta}`}>
      <div ref={ref} className={`container ${styles.card}`}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>ابدأ أثرك اليوم</p>
          <h2>كل مساهمة منك بذرة، تكبر أثرًا يمكن تتبعه بوضوح</h2>
          <p>اختر الحملة الأقرب لقلبك، وتابع أثر تبرعك خطوة بخطوة حتى يصل لمستحقيه.</p>
          <Button href={donateHref} className={styles.button}>
            تبرع الآن
          </Button>
        </div>

        <div className={styles.plant}>
          <Sprout grow={inView}>
            <Butterfly arrive={inView} delay={4000} />
          </Sprout>
        </div>
      </div>
    </section>
  )
}

import Button from '../../components/Button'
import { donateHref } from '../../data/site'
import styles from './FinalCta.module.css'

export default function FinalCta() {
  return (
    <section className={`sheet ${styles.cta}`}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2>كل مساهمة منك تصنع أثرًا يمكن تتبعه بوضوح</h2>
          <p>اختر الحملة الأقرب لقلبك، وتابع أثر تبرعك خطوة بخطوة حتى يصل لمستحقيه.</p>
        </div>
        <Button href={donateHref} variant="light">
          تبرع الآن
        </Button>
      </div>
    </section>
  )
}

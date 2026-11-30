import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { steps } from '../../data/site'
import styles from './HowItWorks.module.css'

export default function HowItWorks() {
  return (
    <section id="how" className={`section sheet ${styles.how}`}>
      <div className="container">
        <SectionHeader
          center
          eyebrow="آلية العمل"
          title={
            <>
              كيف <Underline>يصل تبرعك؟</Underline>
            </>
          }
          text="نطلق المشاريع ونديرها مباشرة أو مع شركاء تنفيذ معتمدين، ونوثّق كل مرحلة حتى يصل الدعم لمستحقيه."
        />

        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.number}>{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

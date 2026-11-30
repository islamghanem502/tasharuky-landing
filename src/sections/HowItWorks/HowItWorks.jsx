import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { steps } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import styles from './HowItWorks.module.css'

// The donation's journey: when the steps are seen, the line between them fills with gold
// one step after another, and each number lights up as the line reaches it.
export default function HowItWorks() {
  const [ref, inView] = useInView(0.4)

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

        <ol ref={ref} className={styles.steps} data-in={inView || undefined}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.step} style={{ '--i': i }}>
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

import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { aboutPoints, countries, entities } from '../../data/site'
import StitchMap from './StitchMap'
import styles from './About.module.css'

// Who we are: a short text, a world map stitched like tatreez with the countries our campaigns
// reached, two reasons to trust us, and the two registered non-profits behind the platform.
export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <SectionHeader
          center
          title={
            <>
              منصة رقمية <Underline>للعمل الإنساني</Underline>
            </>
          }
          eyebrow="عن تشاركي"
          eyebrowBelow
          text="تشاركي توظّف التقنية والشراكات لتحويل العطاء والتكافل إلى مشاريع إنسانية فاعلة وموثوقة، بهدف الوصول إلى المجتمعات المستهدفة وإحداث أثر حقيقي ومستدام."
        />

        <figure className={styles.card}>
          <StitchMap />
          <figcaption className={styles.legend}>
            <span>
              حملاتنا وصلت إلى <b>{countries.length}</b> دولة
            </span>
            <span className={styles.keys}>
              <i data-shade="light" /> حملة واحدة
              <i data-shade="mid" /> 2 إلى 5
              <i data-shade="deep" /> أكثر من 5
            </span>
          </figcaption>
        </figure>

        <div className={styles.below}>
          <ul className={styles.points}>
            {aboutPoints.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>

          {/* the two registered non-profits behind the platform */}
          <ul className={styles.entities}>
            {entities.map((e) => (
              <li key={e.name}>
                <b dir="ltr">{e.name}</b>
                <span>{e.place}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

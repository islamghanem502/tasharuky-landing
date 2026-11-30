import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { entities } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import { ART_W, LEFT_D, RIGHT_D, WINDOW_BOX, WINDOW_D } from './handsArt'
import styles from './About.module.css'

// Part of the drawing on show (the arms run on past it).
const VIEW = `0 380 ${ART_W} 400`

// Two hands slide in from the edges and meet in a heart; then the photo inside fades in.
export default function About() {
  const [ref, inView] = useInView(0.2)

  return (
    <section id="about" className={`section sheet ${styles.about}`}>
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
          text="تشاركي توظّف التقنية والشراكات لتحويل العطاء والتكافل إلى مشاريع إنسانية فاعلة وموثوقة، بهدف الوصول إلى المجتمعات المستهدفة وإحداث أثر حقيقي ومستدام، وفق نهج يقوم على المسؤولية والشفافية."
        />
      </div>

      <div ref={ref} className={styles.art} data-in={inView || undefined}>
        <svg viewBox={VIEW} role="img" aria-label="يدان تلتقيان فتصنعان قلبًا">
          <defs>
            <clipPath id="heart-window">
              <path d={WINDOW_D} />
            </clipPath>
          </defs>
          <image
            className={styles.photo}
            href="/about/inside.webp"
            x={WINDOW_BOX.x}
            y={WINDOW_BOX.y}
            width={WINDOW_BOX.w}
            height={WINDOW_BOX.h}
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#heart-window)"
          />
          <path className={styles.left} d={LEFT_D} fillRule="evenodd" />
          <path className={styles.right} d={RIGHT_D} fillRule="evenodd" />
        </svg>
      </div>

      <div className="container">
        <ul className={styles.entities}>
          {entities.map((e) => (
            <li key={e.name}>
              <b dir="ltr">{e.name}</b>
              <span>{e.place}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

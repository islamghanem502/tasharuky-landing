import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { aboutPoints, entities } from '../../data/site'
import { useInView } from '../../hooks/useInView'
import { LEFT_D, RIGHT_D, WINDOW_BOX, WINDOW_D } from './handsArt'
import styles from './About.module.css'

// The part of the drawing around the heart (the arms run on past it, cut by the frame).
const VIEW = '476 372 720 400'

// Text and trust points on one side; on the other, two hands slide in, meet in a heart,
// and the photo inside fades in.
export default function About() {
  const [ref, inView] = useInView(0.35)

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionHeader
            title={
              <>
                منصة رقمية <Underline>للعمل الإنساني</Underline>
              </>
            }
            eyebrow="عن تشاركي"
            eyebrowBelow
            text="تشاركي توظّف التقنية والشراكات لتحويل العطاء والتكافل إلى مشاريع إنسانية فاعلة وموثوقة، بهدف الوصول إلى المجتمعات المستهدفة وإحداث أثر حقيقي ومستدام."
          />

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
      </div>
    </section>
  )
}

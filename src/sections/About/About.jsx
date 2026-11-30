import { useRef } from 'react'
import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { aboutPoints, entities, stats } from '../../data/site'
import Globe from './Globe'

// how many countries we work in, as the numbers section says
const countries = stats.find((s) => s.label.includes('دولة')).value

// Text and trust points on one side; on the other, the planet with the network of the
// countries we work in, and their number above it.
export default function About() {
  const root = useRef(null)

  return (
    <section ref={root} id="about" className="section-y bg-page pt-[calc(var(--section-y)+var(--curve))]">
      <div className="wrap grid grid-cols-1 items-center gap-8 desk:grid-cols-[1fr_1.1fr] desk:gap-14">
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

          {/* trust points: a tatreez diamond as the bullet */}
          <ul className="-mt-2 grid list-none gap-[18px] p-0">
            {aboutPoints.map((point) => (
              <li
                key={point.title}
                className="relative ps-9 before:absolute before:top-1 before:right-0 before:size-[21px] before:bg-[url('/brand/tatreez.svg')] before:bg-contain before:bg-center before:bg-no-repeat before:content-['']"
              >
                <h3 className="text-[17px] font-extrabold">{point.title}</h3>
                <p className="mt-0.5 text-[15px] text-muted">{point.text}</p>
              </li>
            ))}
          </ul>

          {/* the two registered non-profits behind the platform */}
          <ul className="mt-7 flex list-none flex-wrap gap-2.5 p-0">
            {entities.map((e) => (
              <li key={e.name} className="grid basis-full gap-0.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 min-[561px]:basis-auto">
                <b dir="ltr" className="text-start text-xs tracking-[0.02em]">
                  {e.name}
                </b>
                <span className="text-xs text-muted">{e.place}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* the globe, in a white frame; on tablets and phones it comes first */}
        <div className="-order-1 overflow-hidden rounded-[20px] border border-line bg-surface shadow-soft desk:order-none desk:rounded-3xl">
          <Globe countries={countries} />
        </div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import Count from '../../components/Count'
import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { stats } from '../../data/site'
import { gsap, reduced, ScrollTrigger, useGSAP } from '../../lib/gsap'

// Our impact in numbers on dark ink, just before the final call: the numbers rise in and count up when seen.
export default function Stats() {
  const root = useRef(null)
  const [run, setRun] = useState(false)

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: '.stats-grid', start: 'top 60%', once: true, onEnter: () => setRun(true) })
      if (reduced()) return
      gsap.from('.stats-item', { y: 20, opacity: 0, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: '.stats-grid', start: 'top 85%', once: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="impact" className="section-y sheet bg-ink text-white">
      <div className="wrap">
        <SectionHeader
          center
          dark
          eyebrow="أثرنا بالأرقام"
          title={
            <>
              أرقام تعبّر عن <Underline tone="fill-mark">أثر مستمر</Underline>
            </>
          }
        />

        {/* a short band of tatreez (8 diamonds) between the title and the numbers */}
        <span className="tatreez mx-auto -mt-3 mb-9 block h-[21px] w-[168px] md:mb-12" aria-hidden="true" />

        {/* four in a row; two by two on tablets and phones */}
        <ul className="stats-grid m-0 grid list-none grid-cols-2 gap-y-8 p-0 desk:grid-cols-4 desk:gap-y-0">
          {stats.map((item, i) => (
            <li
              key={item.label}
              className={`stats-item px-3 py-1 text-center md:px-7 md:py-2 ${i > 0 ? 'border-s border-white/12' : ''} ${i === 2 ? 'max-desk:border-s-0' : ''}`}
            >
              <b className="block text-[32px] leading-[1.15] font-extrabold text-mark tabular-nums md:text-5xl">
                <Count to={item.value} run={run} duration={1800} />
              </b>
              <h3 className="mt-1.5 text-[15px] font-extrabold md:text-[17px]">{item.label}</h3>
              <p className="mx-auto mt-1.5 max-w-[16em] text-[13px] text-white/65 md:text-sm">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

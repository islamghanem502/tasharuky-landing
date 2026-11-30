import { useRef, useState } from 'react'
import Button from '../../components/Button'
import { donateHref } from '../../data/site'
import { gsap, reduced, ScrollTrigger, useGSAP } from '../../lib/gsap'
import Bloom from './Bloom'

// The last call: a warm card where a plant grows in the corner, like a donation that grows;
// its bud opens into a flower, and a butterfly comes to rest on it. The footer rises over the bottom.
export default function FinalCta() {
  const root = useRef(null)
  const [play, setPlay] = useState(false)

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: '.cta-card', start: 'top 55%', once: true, onEnter: () => setPlay(true) })
      if (reduced()) return
      gsap.from('.cta-in', { y: 16, opacity: 0, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: '.cta-card', start: 'top 80%', once: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="sheet bg-page pt-12 pb-[calc(48px+var(--sheet-r))] md:pt-[72px] md:pb-[calc(72px+var(--sheet-r))]">
      {/* a warm white card; the plant stands on its bottom edge */}
      <div className="cta-card wrap flex items-end gap-2 overflow-hidden rounded-[22px] border border-line bg-paper px-[22px] pt-7 shadow-lift md:gap-10 md:rounded-[28px] md:px-[52px] md:pt-11">
        <div className="min-w-0 flex-1 pb-7 md:pb-11">
          <p className="cta-in text-[15px] font-bold text-teal-dark">ابدأ أثرك اليوم</p>
          <h2 className="cta-in mt-2 text-2xl leading-[1.4] font-extrabold text-balance md:text-4xl">كل مساهمة منك بذرة، تكبر أثرًا يمكن تتبعه بوضوح</h2>
          <p className="cta-in mt-2.5 max-w-[34em] text-[15px] text-muted md:text-[17px]">اختر المشروع الأقرب لقلبك، وتابع أثر تبرعك خطوة بخطوة حتى يصل لمستحقيه.</p>
          <Button href={donateHref} className="cta-in mt-5 md:mt-[26px]">
            تبرع الآن
          </Button>
        </div>

        <div className="w-24 flex-none -ms-2 md:ms-0 md:w-[150px]">
          <Bloom play={play} />
        </div>
      </div>
    </section>
  )
}

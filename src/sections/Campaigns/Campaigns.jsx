import { useState } from 'react'
import CampaignCard from '../../components/CampaignCard'
import Highlight from '../../components/Highlight'
import SectionHeader from '../../components/SectionHeader'
import { campaigns } from '../../data/campaigns'
import { useRail } from '../../hooks/useRail'
import styles from './Campaigns.module.css'

const ALL = 'الكل'
const sectors = [ALL, ...new Set(campaigns.map((c) => c.sector))]

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 6l-6 6 6 6" />
  </svg>
)

export default function Campaigns() {
  const [sector, setSector] = useState(ALL)
  const { ref, barRef, atStart, atEnd, go, reset } = useRail()

  const list = sector === ALL ? campaigns : campaigns.filter((c) => c.sector === sector)

  const pick = (name) => {
    setSector(name)
    reset()
  }

  return (
    <section id="campaigns" className={`section ${styles.campaigns}`}>
      <div className="container">
        <SectionHeader
          title={
            <>
              مشاريع <Highlight>موثوقة</Highlight> تنتظر دعمك
            </>
          }
          text="اختر الحملة والمبلغ، وتبرع مباشرة من البطاقة."
        >
          <div className={styles.arrows}>
            <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="السابق" className={styles.prev}>
              <Arrow />
            </button>
            <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="التالي">
              <Arrow />
            </button>
          </div>
        </SectionHeader>

        <div className={styles.filters} role="tablist" aria-label="القطاعات">
          {sectors.map((name) => (
            <button key={name} type="button" role="tab" aria-selected={sector === name} onClick={() => pick(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className={styles.rail}>
        {list.map((c, i) => (
          // the first cards on screen come in one after another
          <CampaignCard key={c.id} campaign={c} delay={i < 5 ? i * 120 : 0} />
        ))}
      </div>

      <div className="container">
        <div className={styles.track} aria-hidden="true">
          <span ref={barRef} />
        </div>
      </div>
    </section>
  )
}

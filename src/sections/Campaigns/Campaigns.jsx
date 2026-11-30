import CampaignCard from '../../components/CampaignCard'
import Highlight from '../../components/Highlight'
import SectionHeader from '../../components/SectionHeader'
import { campaigns } from '../../data/campaigns'
import { useRail } from '../../hooks/useRail'
import styles from './Campaigns.module.css'

// A line arrow; it points left (forward in Arabic) unless flipped
const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

// The whole section uses the wide container, so the title, the cards and the controls line up.
export default function Campaigns() {
  const { ref, barRef, atStart, atEnd, go } = useRail()

  return (
    <section id="campaigns" className={`section sheet ${styles.campaigns}`}>
      <div className="container wide">
        <SectionHeader
          title={
            <>
              مشاريع <Highlight>موثوقة</Highlight> تنتظر دعمك
            </>
          }
          text="كل حملة هنا موثّقة، والدائرة تمتلئ بقدر ما جُمع لها."
        />

        <div ref={ref} className={styles.rail}>
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>

        {/* under the row: where you are, and the arrows */}
        <div className={styles.controls}>
          <div className={styles.track} aria-hidden="true">
            <span ref={barRef} />
          </div>
          <div className={styles.arrows}>
            <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="الحملات السابقة" className={styles.back}>
              <Arrow />
            </button>
            <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="الحملات التالية">
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

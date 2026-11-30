import { useState } from 'react'
import Button from '../../components/Button'
import CampaignCard from '../../components/CampaignCard'
import Highlight from '../../components/Highlight'
import SectionHeader from '../../components/SectionHeader'
import { campaigns } from '../../data/campaigns'
import styles from './Campaigns.module.css'

const ALL = 'الكل'
const sectors = [ALL, ...new Set(campaigns.map((c) => c.sector))]
const FIRST = 6 // cards shown before "show all"

export default function Campaigns() {
  const [sector, setSector] = useState(ALL)
  const [showAll, setShowAll] = useState(false)

  const list = sector === ALL ? campaigns : campaigns.filter((c) => c.sector === sector)
  const shown = showAll ? list : list.slice(0, FIRST)

  return (
    <section id="campaigns" className="section">
      <div className="container">
        <SectionHeader
          title={
            <>
              مشاريع <Highlight>موثوقة</Highlight> تنتظر دعمك
            </>
          }
          text="اختر حملة، وتابع ما تم جمعه وما تبقّى قبل أن تتبرع."
        />

        <div className={styles.filters} role="tablist" aria-label="القطاعات">
          {sectors.map((name) => (
            <button key={name} type="button" role="tab" aria-selected={sector === name} className={styles.filter} onClick={() => setSector(name)}>
              {name}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {shown.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>

        {list.length > FIRST && (
          <div className={styles.more}>
            <Button variant="secondary" onClick={() => setShowAll(!showAll)}>
              {showAll ? 'عرض أقل' : `عرض كل الحملات (${list.length})`}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

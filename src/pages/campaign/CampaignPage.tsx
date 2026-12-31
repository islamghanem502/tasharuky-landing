import type { ReactNode } from 'react'
import { useParams } from 'react-router'
import CampaignCard from '@/components/campaign/CampaignCard'
import CampaignPhoto from '@/components/campaign/CampaignPhoto'
import GivingBox from '@/components/campaign/GivingBox'
import StickyGive from '@/components/campaign/StickyGive'
import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import PageTop from '@/components/layout/PageTop'
import Rail from '@/components/shared/Rail'
import ShareButton from '@/components/shared/ShareButton'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/utils'
import type { SendGift } from '@/services/gifts'
import type { Campaign, CampaignsContent, SiteContent } from '@/types/content'

type Props = {
  site: SiteContent
  campaigns: CampaignsContent
  eid: string // first day of Eid, YYYY-MM-DD
  onGive: SendGift
  missing: ReactNode // shown for an unknown campaign
}

export default function CampaignPage({ missing, ...props }: Props) {
  const { id } = useParams()
  const campaign = props.campaigns.list.find((c) => c.id === id)
  // key: a new form for another campaign
  return campaign ? <CampaignView key={campaign.id} campaign={campaign} {...props} /> : missing
}

type ViewProps = Omit<Props, 'missing'> & { campaign: Campaign }

// One campaign: its photo and story, with the giving box beside them
function CampaignView({ site, campaign, campaigns, eid, onGive }: ViewProps) {
  const { t } = useLocale()
  const { list, currency } = campaigns
  const { id, title, text, photo, give, story, raised, target } = campaign
  const others = list.filter((c) => c.id !== id)

  return (
    <Layout site={site} give={{ label: give, href: '#support' }}>
      <PageMeta title={`${title} | ${site.name}`} text={text} image={`/images/og/${id}.jpg`} />
      <PageTop parent={{ label: t.campaigns, href: '/#campaigns' }} title={title} text={text} />

      {/* phones: photo, box, story. Wide screens: the box stays beside the other two. */}
      <div className="wrap grid items-start gap-x-10 gap-y-7 pt-6 pb-(--section-y) lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[auto_1fr] xl:gap-x-14">
        <div className="group/card overflow-clip rounded-[30px] shadow-cast">
          <CampaignPhoto photo={photo} first sizes="(min-width: 80rem) 744px, (min-width: 64rem) 58vw, 92vw" />
        </div>
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.25rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <GivingBox campaign={campaign} currency={currency} eid={eid} onGive={onGive} />
          <div className="mt-3 text-center">
            <ShareButton label={t.share} title={title} />
          </div>
        </div>
        <article className="max-w-[42rem]">
          <h2 className="text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.4] font-bold text-green">{t.story}</h2>
          <div className="mt-2 grid gap-3 text-[17px]/[1.95] text-pretty text-ink/85 en:leading-[1.75]">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>

      <section aria-labelledby="others-title" className="overflow-hidden bg-shade pt-(--section-y) pb-[calc(var(--section-y)-24px)]">
        <Rail
          title={
            <h2 id="others-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-green en:leading-[1.15]">
              {t.otherCampaigns}
            </h2>
          }
        >
          {others.map((c) => (
            <CampaignCard key={c.id} campaign={c} currency={currency} />
          ))}
        </Rail>
      </section>

      <StickyGive label={give} title={title} text={raised < target ? t.remaining(money(target - raised, currency)) : t.completed} box="support" />
    </Layout>
  )
}

import { Navigate, useParams } from 'react-router'
import type { Campaign, CampaignDetails, SiteContent } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import DonateBox from '@/components/campaign/DonateBox'
import StickyCta from '@/components/campaign/StickyCta'
import StoryBox from '@/components/campaign/StoryBox'
import StoryCard from '@/components/campaign/StoryCard'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import SubHeading from '@/components/shared/SubHeading'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { isOpen, pct } from '@/lib/campaign'
import { cn } from '@/lib/utils'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import About from './About'

// kind: open and ended campaigns, or completed ones (stories)
type Props = {
  site: SiteContent
  list: Campaign[]
  details: Record<number, CampaignDetails>
  kind?: 'campaign' | 'story'
  completed?: Campaign[] // their old campaign links lead to the story
}

// One campaign: photo, text and the giving box. A completed one (story) shows a thank-you card in place of the box.
export default function CampaignPage({ site, list, details, kind = 'campaign', completed = [] }: Props) {
  const { id } = useParams()
  const campaign = list.find((c) => String(c.id) === id)
  const story = kind === 'story'
  // key: resets the amount for another campaign
  if (campaign) return <CampaignView key={campaign.id} site={site} campaign={campaign} list={list} details={details[campaign.id]} story={story} />
  return completed.some((c) => String(c.id) === id) ? <Navigate to={`/stories/${id}`} replace /> : <NotFoundPage site={site} />
}

type ViewProps = { site: SiteContent; campaign: Campaign; list: Campaign[]; details: CampaignDetails; story: boolean }

function CampaignView({ site, campaign, list, details, story }: ViewProps) {
  const { t } = useLocale()
  const paths = usePaths()
  const open = isOpen(campaign)
  const others = list.filter((c) => c.id !== campaign.id && (story || isOpen(c))).slice(0, 3)
  const parent = story ? { nav: '/stories', label: t.stories, href: paths.stories } : { nav: '/campaigns', label: t.campaigns, href: paths.campaigns }
  usePageMeta(`${campaign.title} | ${site.name}`, details.summary)

  return (
    <>
      <SiteHeader site={site} current={parent.nav} dark={!story} give={false} />
      <main id="main">
        <PageHero
          dark={story ? undefined : open ? 'crimson' : 'coal'}
          crumbs={[{ label: parent.label, href: parent.href }, { label: campaign.title }]}
          lead={story ? `${t.story} · ${t.category[campaign.category]}` : t.category[campaign.category]}
          title={campaign.title}
          text={details.summary}
        />

        <section aria-label={t.campaign} className="pb-(--section-y)">
          {/* phones: photo, box, text. Desktop: the box stays beside the other two. */}
          <div className={cn('relative wrap grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10', story ? '-mt-8' : '-mt-16')}>
            <figure className="overflow-hidden o-corners-36 bg-ivory lg:col-start-1">
              <img src={campaign.photo.src} alt={campaign.photo.alt} width={840} height={560} fetchPriority="high" className="aspect-3/2 w-full object-cover" />
            </figure>
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+20px)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
              {story ? <StoryBox campaign={campaign} /> : <DonateBox campaign={campaign} gifts={details.gifts} />}
            </div>
            <About campaign={campaign} details={details} open={open && !story} />
          </div>
        </section>

        <section aria-labelledby="more-title" className="bg-ivory section-y">
          <div className="wrap">
            <SubHeading id="more-title">{story ? t.moreStories : t.moreCampaigns}</SubHeading>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {others.map((c) => (
                <li key={c.id}>{story ? <StoryCard campaign={c} /> : <CampaignCard campaign={c} />}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      {(story || open) && (
        <StickyCta
          href={story ? paths.campaigns : paths.contribute(campaign.id)}
          label={story ? t.joinNext : t.giveNow}
          hint={story ? t.completed : t.raisedPct(pct(campaign))}
          watch="support"
        />
      )}
      <SiteFooter site={site} current={parent.nav} />
    </>
  )
}

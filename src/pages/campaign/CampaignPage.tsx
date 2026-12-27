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
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { isOpen, pct } from '@/lib/campaign'
import { cn } from '@/lib/utils'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import About from './About'

// 'campaign' lists the campaigns (open or ended), 'story' the completed ones
type Props = {
  site: SiteContent
  list: Campaign[]
  details: Record<number, CampaignDetails>
  kind?: 'campaign' | 'story'
  completed?: Campaign[] // campaigns that became stories: links shared while they were open lead there
}

// One campaign: its photo and story, what a gift does, and the box where the amount is picked.
// A completed one (a success story) is a light, quiet page: a card of thanks takes the place of the box.
export default function CampaignPage({ site, list, details, kind = 'campaign', completed = [] }: Props) {
  const { id } = useParams()
  const c = list.find((x) => String(x.id) === id)
  const story = kind === 'story'
  // the key starts the page anew for another campaign: its amount is not the last one's
  if (c) return <CampaignView key={c.id} site={site} c={c} list={list} d={details[c.id]} story={story} />
  return completed.some((x) => String(x.id) === id) ? <Navigate to={`/stories/${id}`} replace /> : <NotFoundPage site={site} />
}

type ViewProps = { site: SiteContent; c: Campaign; list: Campaign[]; d: CampaignDetails; story: boolean }

function CampaignView({ site, c, list, d, story }: ViewProps) {
  const { t } = useLocale()
  const paths = usePaths()
  const open = isOpen(c)
  const others = list.filter((x) => x.id !== c.id && (story || isOpen(x))).slice(0, 3)
  const parent = story ? { nav: '/stories', label: t.stories, href: paths.stories } : { nav: '/campaigns', label: t.campaigns, href: paths.campaigns }
  usePageMeta(`${c.title} | ${site.name}`, d.summary)

  return (
    <>
      <SiteHeader site={site} current={parent.nav} dark={!story} give={false} />
      <main id="main">
        <PageHero
          dark={story ? undefined : open ? 'crimson' : 'coal'}
          crumbs={[{ label: parent.label, href: parent.href }, { label: c.title }]}
          lead={story ? `${t.story} · ${t.category[c.category]}` : t.category[c.category]}
          title={c.title}
          text={d.summary}
        />

        <section aria-label={t.campaign} className="pb-(--section-y)">
          {/* photo, the box and the story: on phones in this order; on computers the box stays beside both */}
          <div className={cn('relative wrap grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10', story ? '-mt-8' : '-mt-16')}>
            <figure className="overflow-hidden o-corners-36 bg-ivory lg:col-start-1">
              <img src={c.photo.src} alt={c.photo.alt} width={840} height={560} fetchPriority="high" className="aspect-3/2 w-full object-cover" />
            </figure>
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+20px)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
              {story ? <StoryBox c={c} /> : <DonateBox c={c} gifts={d.gifts} />}
            </div>
            <About c={c} d={d} open={open && !story} />
          </div>
        </section>

        <section aria-labelledby="more-title" className="bg-ivory section-y">
          <div className="wrap">
            <h2 id="more-title" className="text-2xl/[1.4] font-bold text-ink md:text-[28px]/[1.4]">
              {story ? t.moreStories : t.moreCampaigns}
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {others.map((o) => (
                <li key={o.id}>{story ? <StoryCard c={o} /> : <CampaignCard campaign={o} />}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      {(story || open) && (
        <StickyCta
          href={story ? paths.campaigns : paths.contribute(c.id)}
          label={story ? t.joinNext : t.giveNow}
          hint={story ? t.completed : t.raisedPct(pct(c))}
          watch="support"
        />
      )}
      <SiteFooter site={site} current={parent.nav} />
    </>
  )
}

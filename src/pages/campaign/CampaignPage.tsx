import { Navigate, useParams } from 'react-router'
import type { Campaign, CampaignDetails, SiteContent } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import EndedBand from '@/components/campaign/EndedBand'
import DonateBox from '@/components/campaign/DonateBox'
import StickyCta from '@/components/campaign/StickyCta'
import StoryBox from '@/components/campaign/StoryBox'
import StoryCard from '@/components/campaign/StoryCard'
import VideoPlayer from '@/components/campaign/VideoPlayer'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cardShadow, isOpen, pct, usd } from '@/lib/campaign'
import { cn } from '@/lib/utils'

// 'campaign' lists the campaigns (open or ended), 'story' the completed ones
type Props = { site: SiteContent; list: Campaign[]; details: Record<number, CampaignDetails>; kind?: 'campaign' | 'story' }

// One campaign: its photo and story, what a gift does, and the box where the amount is picked.
// A completed one (a success story) shows its result and the video instead of the box.
// An unknown id leads back to the list.
export default function CampaignPage({ site, list, details, kind = 'campaign' }: Props) {
  const { id } = useParams()
  const c = list.find((x) => String(x.id) === id)
  return c ? (
    <CampaignView site={site} c={c} list={list} d={details[c.id]} story={kind === 'story'} />
  ) : (
    <Navigate to={kind === 'story' ? '/stories' : '/campaigns'} replace />
  )
}

type ViewProps = { site: SiteContent; c: Campaign; list: Campaign[]; d?: CampaignDetails; story: boolean }

function CampaignView({ site, c, list, d, story }: ViewProps) {
  const { t } = useLocale()
  const paths = usePaths()
  const others = list.filter((x) => x.id !== c.id && (story || isOpen(x))).slice(0, 3)
  const parent = story ? '/stories' : '/campaigns'
  usePageMeta(`${c.title} — ${site.name}`, d?.summary)

  return (
    <>
      <SiteHeader site={site} current={parent} />
      <main id="main">
        <PageHero
          dark
          tone={story ? 'gold' : isOpen(c) ? 'green' : 'rose'}
          crumbs={[story ? { label: t.stories, href: paths.stories } : { label: t.campaigns, href: paths.campaigns }, { label: c.title }]}
          lead={t.category[c.category]}
          title={c.title}
          text={d?.summary}
        />

        <section aria-label={t.campaign} className="pb-[calc(var(--section-y)+var(--sheet-r)+4.5rem)] lg:pb-[calc(var(--section-y)+var(--sheet-r))]">
          {/* photo, the box and the story: on phones in this order; from desktop up the box sits beside both */}
          <div className="wrap relative -mt-16 grid items-start gap-6 sm:-mt-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10">
            <figure className={cn('group/card photo-sweep relative aspect-[3/2] overflow-hidden rounded-[24px] bg-smoke lg:col-start-1', cardShadow)}>
              <img
                src={c.image}
                alt=""
                className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.03] motion-reduce:transition-none"
                fetchPriority="high"
              />
              <span className="absolute start-4 top-4 flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-[13px] font-bold text-charcoal">
                <BrandIcon name={c.icon} size={18} className="text-green" />
                {t.category[c.category]}
              </span>
              {!story && !isOpen(c) && <EndedBand />}
            </figure>

            <div className="lg:sticky lg:top-[calc(var(--nav-top)+var(--nav-h)+20px)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
              {story ? <StoryBox c={c} /> : <DonateBox c={c} gifts={d?.gifts} />}
            </div>

            <article className="lg:col-start-1">
              {d && (
                <>
                  <h2 className="text-2xl font-extrabold text-ink">{t.about}</h2>
                  <div className="mt-4 grid gap-4 text-[16.5px] leading-[1.95] text-charcoal">
                    {d.story.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {d.gifts && (
                    <>
                      <h2 className="mt-10 text-2xl font-extrabold text-ink">{t.giftsTitle}</h2>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                        {d.gifts.map((g) => (
                          <li key={g.amount} className="rounded-[18px] bg-white p-4 shadow-card ring-1 ring-forest/[.04]">
                            <b className="text-2xl font-extrabold text-gold-ink tabular-nums">{usd(g.amount)}</b>
                            <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{g.text}</p>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              )}
              {d?.video && (
                <>
                  <h2 className="mt-10 mb-4 text-2xl font-extrabold text-ink">{t.videoOf}</h2>
                  <VideoPlayer id={d.video} title={c.title} poster={c.image} />
                </>
              )}
              {isOpen(c) && (
                <div className="mt-8">
                  <Button href={paths.contribute(c.id)}>{t.contributeNow}</Button>
                </div>
              )}
            </article>
          </div>
        </section>

        {others.length > 0 && (
          <section aria-labelledby="more-title" className={cn('sheet section-y', story ? 'bg-cream' : 'bg-stone')}>
            <div className="wrap">
              <h2 id="more-title" className="section-title">
                {story ? t.moreStories : t.moreCampaigns}
              </h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {others.map((o) => (
                  <li key={o.id}>{story ? <StoryCard c={o} /> : <CampaignCard c={o} />}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      {story || isOpen(c) ? (
        <StickyCta
          href={story ? paths.campaigns : paths.contribute(c.id)}
          label={story ? t.joinNext : t.contributeNow}
          hint={story ? t.storyThanksTitle : t.raisedPct(pct(c))}
          watch="support"
        />
      ) : null}
      <SiteFooter site={site} current={parent} />
    </>
  )
}

import { Navigate, useParams } from 'react-router'
import type { Campaign, CampaignDetails, SiteContent } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import DonateBox from '@/components/campaign/DonateBox'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cardShadow, daysLeft, usd } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; list: Campaign[]; details: Record<number, CampaignDetails> }

// One campaign: its photo and story, what a gift does, and the box where the amount is picked.
// An unknown id leads back to the campaigns.
export default function CampaignPage({ site, list, details }: Props) {
  const { id } = useParams()
  const c = list.find((x) => String(x.id) === id)
  return c ? <CampaignView site={site} c={c} list={list} d={details[c.id]} /> : <Navigate to="/campaigns" replace />
}

type ViewProps = { site: SiteContent; c: Campaign; list: Campaign[]; d?: CampaignDetails }

function CampaignView({ site, c, list, d }: ViewProps) {
  const { t } = useLocale()
  const paths = usePaths()
  const others = list.filter((x) => x.id !== c.id).slice(0, 3)
  const open = !c.ends || daysLeft(c.ends) > 0
  usePageMeta(`${c.title} — ${site.name}`, d?.summary)

  return (
    <>
      <SiteHeader site={site} current="/campaigns" />
      <main>
        <PageHero
          crumbs={[{ label: t.campaigns, href: paths.campaigns }, { label: c.title }]}
          lead={t.category[c.category]}
          title={c.title}
          text={d?.summary}
        />

        <section aria-label={t.campaign} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          {/* photo, the box and the story: on phones in this order; from desktop up the box sits beside both */}
          <div className="wrap relative -mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-x-10">
            <figure className={cn('relative aspect-[3/2] overflow-hidden rounded-[24px] bg-smoke lg:col-start-1', cardShadow)}>
              <img src={c.image} alt="" className="size-full object-cover" fetchPriority="high" />
              <span className="absolute start-4 top-4 flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-[13px] font-bold text-charcoal">
                <BrandIcon name={c.icon} size={18} className="text-green" />
                {t.category[c.category]}
              </span>
            </figure>

            <div className="lg:sticky lg:top-[calc(var(--nav-top)+var(--nav-h)+20px)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <DonateBox c={c} />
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
              {open && (
                <div className="mt-8">
                  <Button href={paths.contribute(c.id)}>{t.contributeNow}</Button>
                </div>
              )}
            </article>
          </div>
        </section>

        {others.length > 0 && (
          <section aria-labelledby="more-title" className="sheet section-y bg-stone">
            <div className="wrap">
              <h2 id="more-title" className="section-title">
                {t.moreCampaigns}
              </h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {others.map((o) => (
                  <li key={o.id}>
                    <CampaignCard c={o} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <SiteFooter site={site} current="/campaigns" />
    </>
  )
}

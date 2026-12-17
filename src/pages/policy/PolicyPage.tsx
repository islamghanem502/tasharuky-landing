import { Navigate, useParams } from 'react-router'
import { Info } from '@phosphor-icons/react'
import type { Policy, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { longDate } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; list: Policy[] }

// One policy at /policies/<slug>, with the others listed beside it. An unknown slug leads home.
export default function PolicyPage({ site, list }: Props) {
  const { slug } = useParams()
  const policy = list.find((p) => p.slug === slug)
  return policy ? <PolicyView site={site} policy={policy} list={list} /> : <Navigate to="/" replace />
}

function PolicyView({ site, policy, list }: { site: SiteContent; policy: Policy; list: Policy[] }) {
  const { t, locale } = useLocale()
  const paths = usePaths()
  usePageMeta(`${policy.title} — ${site.name}`, policy.summary)

  return (
    <>
      <SiteHeader site={site} current={`/policies/${policy.slug}`} />
      <main id="main">
        <PageHero crumbs={[{ label: t.policies }, { label: policy.title }]} title={policy.title} text={policy.summary} />

        <section aria-label={policy.title} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10 grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
            <nav
              aria-label={t.policies}
              className="rounded-[22px] bg-white p-2 shadow-card ring-1 ring-forest/5 lg:sticky lg:top-[calc(var(--nav-top)+var(--nav-h)+20px)]"
            >
              <ul className="grid gap-0.5">
                {list.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={paths.policy(p.slug)}
                      aria-current={p.slug === policy.slug ? 'page' : undefined}
                      className="block rounded-xl px-3.5 py-2.5 text-[14.5px] font-semibold text-muted transition-colors hover:bg-green-pale hover:text-ink aria-[current]:bg-green-pale aria-[current]:text-ink"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="rounded-[24px] bg-white p-6 shadow-lift ring-1 ring-forest/5 sm:p-9">
              {policy.draft && (
                <p className="mb-6 flex items-start gap-2.5 rounded-xl bg-gold/15 px-4 py-3 text-[14px] font-semibold text-charcoal">
                  <Info aria-hidden="true" weight="bold" className="mt-0.5 size-5 shrink-0 text-gold-ink" />
                  {t.draftNotice}
                </p>
              )}
              <p className="text-[13px] text-muted">
                {t.lastUpdated}: <time dateTime={policy.updated}>{longDate(policy.updated, locale)}</time>
              </p>

              {policy.sections.map((s, i) => (
                <section key={s.heading} aria-labelledby={`s${i + 1}`} className={cn(i === 0 ? 'mt-5' : 'mt-9')}>
                  <h2 id={`s${i + 1}`} className="text-xl font-extrabold text-ink">
                    <span className="me-2 text-green-ink tabular-nums">{i + 1}.</span>
                    {s.heading}
                  </h2>
                  <div className="mt-3 grid gap-3 leading-[1.95] text-charcoal">
                    {s.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}

              <p className="mt-10 border-t border-line pt-5 text-[14.5px] text-muted">
                {t.contactUs}:{' '}
                <a href={`mailto:${site.contact.email}`} className="font-semibold text-green-ink underline underline-offset-4">
                  {site.contact.email}
                </a>
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current={`/policies/${policy.slug}`} />
    </>
  )
}

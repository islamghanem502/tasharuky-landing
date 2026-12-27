import { useParams } from 'react-router'
import type { Policy, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Link from '@/components/shared/Link'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { longDate } from '@/lib/format'
import NotFoundPage from '@/pages/not-found/NotFoundPage'

type Props = { site: SiteContent; list: Policy[] }

// One policy at /policies/<slug>, with the others listed beside it.
export default function PolicyPage({ site, list }: Props) {
  const { slug } = useParams()
  const policy = list.find((p) => p.slug === slug)
  return policy ? <PolicyView site={site} policy={policy} list={list} /> : <NotFoundPage site={site} />
}

function PolicyView({ site, policy, list }: { site: SiteContent; policy: Policy; list: Policy[] }) {
  const { t, locale } = useLocale()
  const paths = usePaths()
  const { email } = site.contact
  usePageMeta(`${policy.title} | ${site.name}`, policy.summary)

  return (
    <>
      <SiteHeader site={site} current={`/policies/${policy.slug}`} />
      <main id="main">
        <PageHero crumbs={[{ label: t.policies }, { label: policy.title }]} title={policy.title} text={policy.summary} />

        <div className="pb-(--section-y)">
          <div className="relative wrap -mt-8 grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
            <nav aria-label={t.policyPages} className="panel p-2 lg:sticky lg:top-[calc(var(--nav-h)+20px)]">
              <ul className="grid gap-0.5 sm:max-lg:grid-cols-2">
                {list.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={paths.policy(p.slug)}
                      aria-current={p.slug === policy.slug ? 'page' : undefined}
                      className="block rounded-full px-4 py-2.5 text-[15px]/[1.5] font-medium text-ink transition-colors hover:bg-ivory aria-[current]:bg-crimson aria-[current]:font-semibold aria-[current]:text-ivory"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="panel p-5 sm:p-8">
              <p className="text-sm">
                {t.lastUpdated}: <time dateTime={policy.updated}>{longDate(policy.updated, locale)}</time>
              </p>
              {policy.sections.map((s, i) => (
                <section key={s.heading} aria-labelledby={`s${i + 1}`} className="mt-6">
                  <h2 id={`s${i + 1}`} className="text-lg/[1.6] font-bold text-ink md:text-xl/[1.6]">
                    <span className="text-crimson tabular-nums">{i + 1}.</span> {s.heading}
                  </h2>
                  <div className="mt-2 grid max-w-[46em] gap-2">
                    {s.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
              <p className="mt-8 border-t border-line pt-4">
                {t.contactUs}:{' '}
                <Link href={email.href} className="font-semibold text-ink underline underline-offset-4 hover:text-crimson">
                  <span dir="ltr">{email.label}</span>
                </Link>
              </p>
            </article>
          </div>
        </div>
      </main>
      <SiteFooter site={site} current={`/policies/${policy.slug}`} />
    </>
  )
}

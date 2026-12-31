import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import PageTop from '@/components/layout/PageTop'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import { longDate } from '@/lib/utils'
import type { Policy, PolicyPart, SiteContent } from '@/types/content'

type Props = { site: SiteContent; policy: Policy; list: Policy[] }

// One policy, with links to the others
export default function PolicyPage({ site, policy, list }: Props) {
  const { t, locale } = useLocale()
  const { slug, title, updated, sections } = policy
  const first = sections[0]?.parts[0]

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={typeof first === 'string' ? first : title} />
      <PageTop title={title}>
        <p className="mt-1 text-[15px] text-ink/75">
          {t.updated}: <time dateTime={updated}>{longDate(updated, locale)}</time>
        </p>
        <nav aria-label={t.policies} className="mt-5 flex flex-wrap gap-2">
          {list.map((p) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              aria-current={p.slug === slug ? 'page' : undefined}
              className="rounded-full px-4 py-2 text-[15px]/snug font-semibold text-ink ring-[1.5px] ring-ink/20 transition-colors duration-300 ring-inset hover:bg-green hover:text-white hover:ring-green aria-[current]:bg-green aria-[current]:text-white aria-[current]:ring-green"
            >
              {p.title}
            </Link>
          ))}
        </nav>
      </PageTop>

      <article className="wrap pt-6 pb-(--section-y)">
        <div className="max-w-[46rem]">
          {sections.map(({ heading, parts }) => (
            <section key={heading} className="mt-6 first:mt-0">
              <h2 className="text-xl/relaxed font-bold text-ink">{heading}</h2>
              <div className="mt-1 grid gap-2 text-base/[1.9] text-pretty text-ink/85 en:leading-[1.7]">
                {parts.map((part, i) => (
                  <Part key={i} part={part} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Layout>
  )
}

function Part({ part }: { part: PolicyPart }) {
  if (typeof part === 'string') return <p>{part}</p>
  if ('title' in part) return <h3 className="mt-2 text-lg/relaxed font-bold text-green">{part.title}</h3>
  return (
    <ul className="grid list-disc gap-1.5 ps-5 marker:text-yellow">
      {part.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

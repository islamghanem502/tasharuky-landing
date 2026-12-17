import { CaretDown } from '@phosphor-icons/react'
import type { HowItWorksPage as PageContent, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useJsonLd } from '@/hooks/useJsonLd'
import { usePaths } from '@/hooks/usePaths'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'
import Link from '@/components/shared/Link'

type Props = { site: SiteContent; page: PageContent }

// How a gift reaches families: the steps for a supporter, what we commit to, common questions
export default function HowItWorksPage({ site, page }: Props) {
  useStaticMeta('how-it-works')
  const { t } = useLocale()
  const paths = usePaths()

  // lets search engines show the questions with their answers
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  })

  return (
    <>
      <SiteHeader site={site} current="/how-it-works" />
      <main id="main">
        <PageHero crumbs={[{ label: t.howItWorks }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-labelledby="steps-title" className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10 rounded-[28px] bg-white p-6 shadow-lift ring-1 ring-forest/5 sm:p-9">
            <h2 id="steps-title" className="text-2xl font-extrabold text-ink">
              {page.stepsTitle}
            </h2>
            <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-forest text-lg font-extrabold text-white tabular-nums">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Button href={paths.campaigns}>{t.allCampaigns}</Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="promise-title" className="sheet section-y bg-stone">
          <div className="wrap">
            <h2 id="promise-title" className="section-title">
              {page.promiseTitle}
            </h2>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.promises.map((p) => (
                <li key={p.title} className="rounded-[22px] bg-white p-6 shadow-card ring-1 ring-forest/[.04]">
                  <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="sheet section-y bg-page">
          <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14">
            <div>
              <h2 id="faq-title" className="section-title">
                {page.faqTitle}
              </h2>
              <h3 className="mt-6 text-[15px] font-bold text-ink">{t.policies}</h3>
              <ul className="mt-3 grid gap-2">
                {site.legal.map((l) => (
                  <li key={l.href}>
                    <Link href={paths.link(l.href)} className="text-[15px] font-semibold text-green-ink underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid content-start gap-3">
              {page.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white shadow-card ring-1 ring-forest/[.04] open:ring-forest/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <CaretDown aria-hidden="true" weight="bold" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/how-it-works" />
    </>
  )
}

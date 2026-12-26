import { CaretDown, CheckCircle } from '@phosphor-icons/react'
import type { HowItWorksPage as PageContent, SiteContent } from '@/types/content'
import StepList from '@/components/shared/StepList'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useJsonLd } from '@/hooks/useJsonLd'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent; page: PageContent }

const title = 'text-2xl/[1.4] font-bold text-ink md:text-[28px]/[1.4]'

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

        <section aria-labelledby="steps-title" className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            <div className="panel p-5 sm:p-7 lg:p-8">
              <h2 id="steps-title" className={title}>
                {page.stepsTitle}
              </h2>
              <StepList steps={page.steps} className="mt-5 sm:grid-cols-2 lg:grid-cols-4" />
              <Button href={paths.campaigns} small className="mt-6">
                {t.allCampaigns}
              </Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="promise-title" className="bg-ivory section-y">
          <div className="wrap">
            <h2 id="promise-title" className={title}>
              {page.promiseTitle}
            </h2>
            <ul className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {page.promises.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <CheckCircle aria-hidden="true" weight="fill" className="mt-1 size-6 shrink-0 text-crimson" />
                  <div>
                    <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="section-y">
          <div className="wrap grid gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.4fr)]">
            <h2 id="faq-title" className={title}>
              {page.faqTitle}
            </h2>
            <div className="border-b border-line lg:row-span-2">
              {page.faqs.map((f) => (
                <details key={f.q} className="group border-t border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px]/[1.6] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <CaretDown aria-hidden="true" weight="bold" className="size-4 shrink-0 text-crimson transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-4">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="max-lg:mt-3">
              <h3 className="font-semibold text-ink">{t.policies}</h3>
              <ul className="mt-1">
                {site.policies.map((l) => (
                  <li key={l.href}>
                    <Link href={paths.link(l.href)} className="inline-block py-1 underline-offset-4 hover:text-crimson hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/how-it-works" />
    </>
  )
}

import { Handshake, HandHeart, ShareNetwork } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import type { JoinPage as PageContent, JoinWay, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

const icons: Record<JoinWay['id'], ReactNode> = {
  volunteer: <HandHeart weight="duotone" />,
  share: <ShareNetwork weight="duotone" />,
  partner: <Handshake weight="duotone" />,
}

type Props = { site: SiteContent; page: PageContent }

// Join: three ways to take part, each leading to the contact form (or the campaigns), and what happens next
export default function JoinPage({ site, page }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  usePageMeta(`${page.lead} — ${site.name}`, page.text)

  return (
    <>
      <SiteHeader site={site} current="/join" />
      <main id="main">
        <PageHero crumbs={[{ label: t.joinUs }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.joinUs} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10">
            <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
              {page.ways.map((w) => (
                <li key={w.id} className="flex flex-col rounded-[24px] bg-white p-6 shadow-card ring-1 ring-forest/[.04] sm:p-7">
                  <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-green-pale text-green-ink [&>svg]:size-8">
                    {icons[w.id]}
                  </span>
                  <h2 className="mt-5 text-xl font-extrabold text-ink">{w.title}</h2>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{w.text}</p>
                  <div className="mt-6">
                    <Button href={w.topic ? `${paths.contact}?topic=${w.topic}` : paths.campaigns} small variant="outline">
                      {w.action}
                      <span className="sr-only">: {w.title}</span>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <h2 className="section-title">{page.stepsTitle}</h2>
              <ol className="mt-6 grid gap-5 md:grid-cols-3">
                {page.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-[20px] bg-stone p-5">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-green-ink font-bold text-white tabular-nums">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-ink">{s.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/join" />
    </>
  )
}

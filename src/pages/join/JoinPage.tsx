import type { Icon } from '@phosphor-icons/react'
import { HandHeart, Handshake, ShareNetwork } from '@phosphor-icons/react'
import type { JoinPage as PageContent, JoinWay, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import StepList from '@/components/shared/StepList'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

const icons: Record<JoinWay['id'], Icon> = { volunteer: HandHeart, share: ShareNetwork, partner: Handshake }

type Props = { site: SiteContent; page: PageContent }

// Join: three ways to take part, each leading to the contact form (or the campaigns), and what happens next
export default function JoinPage({ site, page }: Props) {
  useStaticMeta('join')
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <>
      <SiteHeader site={site} current="/join" />
      <main id="main">
        <PageHero crumbs={[{ label: t.joinUs }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.joinUs} className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            <ul className="grid gap-4 sm:gap-5 md:grid-cols-3">
              {page.ways.map((w) => {
                const WayIcon = icons[w.id]
                return (
                  <li key={w.id} className="flex gap-4 tight:gap-3 panel p-4 sm:p-6 md:flex-col">
                    <span
                      aria-hidden="true"
                      className="grid size-13 tight:size-11 shrink-0 place-items-center o-corners-full sm:size-14 bg-crimson/[.07] text-crimson"
                    >
                      <WayIcon className="size-7" />
                    </span>
                    <div className="flex flex-1 flex-col items-start">
                      <h2 className="text-lg font-bold text-ink">{w.title}</h2>
                      <p className="mt-0.5 mb-3 text-[15px]/[1.75] text-pretty sm:mb-5">{w.text}</p>
                      <Button href={w.topic ? `${paths.contact}?topic=${w.topic}` : paths.campaigns} variant="quiet" small className="mt-auto">
                        {w.action}
                        <span className="sr-only">: {w.title}</span>
                      </Button>
                    </div>
                  </li>
                )
              })}
            </ul>

            <h2 className="mt-10 text-2xl/[1.4] font-bold text-ink md:text-[28px]/[1.4]">{page.stepsTitle}</h2>
            <StepList steps={page.steps} className="mt-5 md:grid-cols-3" />
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/join" />
    </>
  )
}

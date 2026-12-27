import type { SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'

// What stands in for a page that could not be opened: try again, or leave by the menu
export default function BrokenPage({ site }: { site: SiteContent }) {
  const { t } = useLocale()

  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <PageHero crumbs={[{ label: t.brokenTitle }]} title={t.brokenTitle} text={t.brokenText}>
          <Button onClick={() => location.reload()} className="mt-6">
            {t.tryAgain}
          </Button>
        </PageHero>
      </main>
      <SiteFooter site={site} />
    </>
  )
}

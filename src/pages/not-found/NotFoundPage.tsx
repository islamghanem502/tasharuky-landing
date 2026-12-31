import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import PageTop from '@/components/layout/PageTop'
import Button from '@/components/shared/Button'
import type { NotFoundContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: NotFoundContent }

export default function NotFoundPage({ site, content }: Props) {
  const { title, text, more } = content

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={text} />
      <div className="flex min-h-[62svh] items-center pb-(--section-y)">
        <PageTop title={title} text={text}>
          <Button href={more.href} className="mt-6">
            {more.label}
          </Button>
        </PageTop>
      </div>
    </Layout>
  )
}

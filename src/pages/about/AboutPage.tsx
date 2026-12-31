import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import PageTop from '@/components/layout/PageTop'
import Promises from '@/pages/about/Promises'
import About from '@/pages/home/sections/About'
import LastCall from '@/pages/home/sections/LastCall'
import type { AboutContent, AboutPageContent, LastCallContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: AboutPageContent; about: AboutContent; lastCall: LastCallContent }

// Who we are and what we promise
export default function AboutPage({ site, content, about, lastCall }: Props) {
  const { title, text, promises } = content

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={text} />
      <PageTop title={title} text={text} />
      <About content={{ ...about, more: undefined }} />
      <Promises content={promises} />
      <LastCall content={lastCall} />
    </Layout>
  )
}

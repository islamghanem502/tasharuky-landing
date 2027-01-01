import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import Balloon from '@/components/shared/Balloon'
import Button from '@/components/shared/Button'
import type { NotFoundContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: NotFoundContent }

// For unknown addresses. The zero of 404 is an Eid balloon.
export default function NotFoundPage({ site, content }: Props) {
  const { title, text, primary, secondary } = content

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={text} hidden />
      <section className="wrap grid min-h-[78svh] place-content-center justify-items-center pt-[calc(var(--nav-h)+1.5rem)] pb-(--section-y) text-center">
        <p
          aria-hidden="true"
          dir="ltr"
          className="flex items-start gap-[0.06em] text-[clamp(7rem,19vw,12rem)] leading-none font-bold text-green select-none en:leading-none"
        >
          4
          <span className="w-[0.66em] motion-safe:animate-float">
            <Balloon shape="round" color="red" className="w-full" />
          </span>
          4
        </p>
        <h1 className="text-[clamp(1.875rem,3.8vw,3rem)] leading-[1.4] font-bold text-balance text-green en:leading-[1.15]">{title}</h1>
        <p className="mt-1 max-w-[32rem] text-[17px]/[1.85] text-balance text-ink/80 en:mt-2 en:leading-[1.7]">{text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={primary.href}>{primary.label}</Button>
          <Button href={secondary.href} variant="quiet">
            {secondary.label}
          </Button>
        </div>
      </section>
    </Layout>
  )
}

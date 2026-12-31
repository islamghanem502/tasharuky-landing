import { useSearchParams } from 'react-router'
import { Check } from '@phosphor-icons/react'
import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import Button from '@/components/shared/Button'
import ShareButton from '@/components/shared/ShareButton'
import { useLocale } from '@/i18n/locale'
import { parseAmount } from '@/lib/giving'
import { pathIn } from '@/lib/site'
import { money } from '@/lib/utils'
import type { CampaignsContent, SiteContent, ThanksPageContent } from '@/types/content'

type Props = { site: SiteContent; content: ThanksPageContent; campaigns: CampaignsContent }

// After the payment: /thanks?campaign=ID&amount=AMOUNT
export default function ThanksPage({ site, content, campaigns }: Props) {
  const { t, locale } = useLocale()
  const [params] = useSearchParams()
  const { title, text, share, shareText, more } = content
  const campaign = campaigns.list.find((c) => c.id === params.get('campaign'))
  const amount = parseAmount(params.get('amount'))

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={text} />
      <section className="wrap grid min-h-[70svh] place-content-center justify-items-center pt-[calc(var(--nav-h)+1.5rem)] pb-(--section-y) text-center">
        <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-yellow text-ink">
          <Check weight="bold" className="size-8" />
        </span>
        <h1 className="mt-4 text-[clamp(1.875rem,3.8vw,3rem)] leading-[1.4] font-bold text-balance text-green en:leading-[1.15]">{title}</h1>
        {campaign && amount !== null && <p className="mt-2 text-xl/relaxed font-bold text-ink">{t.gave(money(amount, campaigns.currency), campaign.title)}</p>}
        <p className="mt-1 max-w-[32rem] text-[17px]/[1.85] text-balance text-ink/80 en:mt-2 en:leading-[1.7]">{text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ShareButton
            label={share}
            title={shareText}
            path={pathIn(locale, campaign ? `/p/${campaign.id}` : '/')}
            className="h-14 bg-green px-6 text-base text-white hover:bg-ink hover:text-white"
          />
          <Button href={more.href} variant="quiet">
            {more.label}
          </Button>
        </div>
      </section>
    </Layout>
  )
}

import { useSearchParams } from 'react-router'
import { Check } from '@phosphor-icons/react'
import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import Button from '@/components/shared/Button'
import ShareButton from '@/components/shared/ShareButton'
import { useLocale } from '@/i18n/locale'
import { parseAmount, parseReference } from '@/lib/giving'
import { pathIn } from '@/lib/site'
import { money } from '@/lib/utils'
import type { SiteContent, ThanksPageContent } from '@/types/content'

type Props = { site: SiteContent; content: ThanksPageContent; currency: string }

// After the payment: /thanks?amount=AMOUNT&reference=REFERENCE
export default function ThanksPage({ site, content, currency }: Props) {
  const { t, locale } = useLocale()
  const [params] = useSearchParams()
  const { title, text, share, shareText, more } = content
  const amount = parseAmount(params.get('amount'))
  const reference = parseReference(params.get('reference'))

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={text} hidden />
      <section className="wrap grid min-h-[70svh] place-content-center justify-items-center pt-[calc(var(--nav-h)+1.5rem)] pb-(--section-y) text-center">
        <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-yellow text-ink">
          <Check weight="bold" className="size-8" />
        </span>
        <h1 className="mt-4 text-[clamp(1.875rem,3.8vw,3rem)] leading-[1.4] font-bold text-balance text-green en:leading-[1.15]">{title}</h1>
        {amount !== null && <p className="mt-2 text-xl/relaxed font-bold text-ink">{t.gave(money(amount, currency))}</p>}
        <p className="mt-1 max-w-[32rem] text-[17px]/[1.85] text-balance text-ink/80 en:mt-2 en:leading-[1.7]">{text}</p>
        {reference && (
          <p className="mt-1 text-[15px]/relaxed text-ink/75">
            {t.reference}: <bdi className="font-semibold text-ink">{reference}</bdi>
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ShareButton
            label={share}
            title={shareText}
            path={pathIn(locale, '/')}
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

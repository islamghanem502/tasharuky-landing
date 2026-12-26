import { useState, type FormEvent } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router'
import { ShieldCheck } from '@phosphor-icons/react'
import type { Campaign, CampaignDetails, SiteContent } from '@/types/content'
import AmountPicker from '@/components/campaign/AmountPicker'
import FrequencyToggle from '@/components/campaign/FrequencyToggle'
import FieldError from '@/components/form/FieldError'
import StepTitle from '@/components/form/StepTitle'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useNoIndex } from '@/hooks/useNoIndex'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { giftFor, isOpen } from '@/lib/campaign'
import { toRequest, validate, type Errors, type Form } from '@/lib/checkout'
import { DEFAULT_COUNTRY, dialCodes } from '@/lib/countries'
import { parseAmount, parseFrequency } from '@/lib/donation'
import { money } from '@/lib/format'
import type { CreateDonation } from '@/services/donations'
import Agree from './Agree'
import DonorFields from './DonorFields'
import GiftFields from './GiftFields'
import Summary from './Summary'
import Thanks from './Thanks'

type Props = { site: SiteContent; list: Campaign[]; details: Record<number, CampaignDetails>; onDonate: CreateDonation }

// Checkout of one campaign. The payment goes through `onDonate` (src/services/donations.ts).
// An unknown id leads back to the campaigns; a campaign that is not open, to its own page.
export default function ContributePage({ site, list, details, onDonate }: Props) {
  const { id } = useParams()
  const c = list.find((x) => String(x.id) === id)
  if (!c) return <Navigate to="/campaigns" replace />
  return isOpen(c) ? <Checkout site={site} c={c} gifts={details[c.id].gifts} onDonate={onDonate} /> : <Navigate to={`/campaigns/${c.id}`} replace />
}

type CheckoutProps = { site: SiteContent; c: Campaign; gifts: CampaignDetails['gifts']; onDonate: CreateDonation }

// One form in two steps: the amount, then the supporter. The summary stays beside it.
function Checkout({ site, c, gifts, onDonate }: CheckoutProps) {
  const { t, locale } = useLocale()
  const paths = usePaths()
  const [params] = useSearchParams()
  const [form, setForm] = useState<Form>({
    amount: String(parseAmount(params.get('amount')) ?? 50),
    frequency: parseFrequency(params.get('frequency')),
    name: '',
    anonymous: false,
    email: '',
    country: DEFAULT_COUNTRY,
    phone: '',
    note: '',
    gift: false,
    giftName: '',
    giftEmail: '',
    giftPhone: '',
    agree: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'failed'>('idle')
  const [reference, setReference] = useState<string>()
  // A field's error goes away as soon as it is edited
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }
  const amount = parseAmount(form.amount)
  const codes = dialCodes(locale)
  usePageMeta(`${t.checkout}: ${c.title} | ${site.name}`)
  useNoIndex()

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form, t)
    setErrors(found)
    const [first] = Object.keys(found) // fields carry their key as id
    if (first) return document.getElementById(first)?.focus()

    setState('sending')
    try {
      const dial = codes.find((o) => o.code === form.country)?.dial ?? ''
      const result = await onDonate(toRequest(form, c.id, dial, locale))
      if (result.status === 'redirect') return location.assign(result.url)
      if (result.status === 'failed') return setState('failed')
      setReference(result.reference)
      window.scrollTo({ top: 0, behavior: 'instant' }) // the thanks are where the form began
    } catch {
      setState('failed')
    }
  }

  const crumbs = [{ label: t.campaigns, href: paths.campaigns }, { label: c.title, href: paths.campaign(c.id) }, { label: t.checkout }]

  return (
    <>
      <SiteHeader site={site} current="/campaigns" give={false} />
      <main id="main">
        <PageHero crumbs={crumbs} lead={t.checkoutLead} title={reference ? t.thanksTitle : t.checkoutTitle} text={reference ? undefined : t.checkoutText} />

        <section aria-label={t.checkout} className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            {reference && amount !== null ? (
              <Thanks c={c} amount={amount} reference={reference} />
            ) : (
              <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
                <form onSubmit={submit} noValidate className="grid gap-7 panel p-5 sm:p-7">
                  <section aria-labelledby="step-amount" className="grid gap-4">
                    <StepTitle id="step-amount" n={1}>
                      {t.yourContribution}
                    </StepTitle>
                    <FrequencyToggle value={form.frequency} onChange={(v) => set('frequency', v)} />
                    <div>
                      <AmountPicker value={form.amount} onChange={(v) => set('amount', v)} />
                      <FieldError>{errors.amount}</FieldError>
                    </div>
                  </section>

                  <section aria-labelledby="step-details" className="grid gap-4">
                    <StepTitle id="step-details" n={2}>
                      {t.yourDetails}
                    </StepTitle>
                    <DonorFields form={form} errors={errors} codes={codes} set={set} />
                    <GiftFields form={form} errors={errors} set={set} />
                  </section>

                  <div className="grid gap-4 border-t border-line pt-6">
                    <Agree policies={site.policies} checked={form.agree} onChange={(v) => set('agree', v)} error={errors.agree} />
                    {state === 'failed' && (
                      <p role="alert" className="rounded-2xl bg-crimson/[.07] px-4 py-3 text-[15px] font-semibold text-crimson">
                        {t.failed}
                      </p>
                    )}
                    <Button type="submit" disabled={state === 'sending'} className="justify-between sm:justify-self-start">
                      {state === 'sending' ? t.paying : amount !== null ? t.contributeAmount(money(amount)) : t.leaveImpact}
                    </Button>
                    <p className="flex items-center gap-2 text-sm">
                      <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-crimson" />
                      {t.securePayment}
                    </p>
                  </div>
                </form>

                <Summary c={c} amount={amount} frequency={form.frequency} impact={giftFor(gifts, amount)} />
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/campaigns" />
    </>
  )
}

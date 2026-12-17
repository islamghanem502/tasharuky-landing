import { useState, type FormEvent } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router'
import { CheckCircle, Receipt, ShieldCheck } from '@phosphor-icons/react'
import type { DonationFrequency, DonationRequest, PaymentMethod } from '@/types/api'
import type { Campaign, SiteContent } from '@/types/content'
import AmountPicker from '@/components/campaign/AmountPicker'
import FrequencyToggle from '@/components/campaign/FrequencyToggle'
import ProgressBar from '@/components/campaign/ProgressBar'
import Field, { inputClass } from '@/components/form/Field'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { left, levelColor, pct, usd } from '@/lib/campaign'
import { countries } from '@/lib/countries'
import { MIN_DONATION, parseAmount, parseFrequency } from '@/lib/donation'
import type { CreateDonation } from '@/services/donations'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; list: Campaign[]; onDonate: CreateDonation }

// Checkout of one campaign. The payment goes through `onDonate` (src/services/donations.ts).
// An unknown id leads back to the campaigns.
export default function ContributePage({ site, list, onDonate }: Props) {
  const { id } = useParams()
  const c = list.find((x) => String(x.id) === id)
  return c ? <Checkout site={site} c={c} onDonate={onDonate} /> : <Navigate to="/campaigns" replace />
}

type Form = {
  amount: string
  frequency: DonationFrequency
  method: PaymentMethod
  name: string
  email: string
  phone: string
  country: string
  note: string
  anonymous: boolean
  agree: boolean
}
type Errors = Partial<Record<'amount' | 'name' | 'email' | 'country' | 'agree', string>>

const methods: PaymentMethod[] = ['card', 'bank']
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function Checkout({ site, c, onDonate }: { site: SiteContent; c: Campaign; onDonate: CreateDonation }) {
  const { t, locale } = useLocale()
  const paths = usePaths()
  const [params] = useSearchParams()
  const [form, setForm] = useState<Form>({
    amount: String(parseAmount(params.get('amount')) ?? 50),
    frequency: parseFrequency(params.get('frequency')),
    method: 'card',
    name: '',
    email: '',
    phone: '',
    country: '',
    note: '',
    anonymous: false,
    agree: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'failed'>('idle')
  const [reference, setReference] = useState<string>()
  const legalLabel = (slug: string) => site.legal.find((l) => l.href === `/policies/${slug}`)?.label
  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }))
  const amount = parseAmount(form.amount)
  usePageMeta(`${t.checkout}: ${c.title} — ${site.name}`)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found: Errors = {}
    if (amount === null) found.amount = t.minAmount(usd(MIN_DONATION))
    if (!form.name.trim()) found.name = t.required
    if (!form.email.trim()) found.email = t.required
    else if (!emailOk(form.email.trim())) found.email = t.invalidEmail
    if (!form.country) found.country = t.required
    if (!form.agree) found.agree = t.mustAgree
    setErrors(found)
    if (Object.keys(found).length || amount === null) return

    const request: DonationRequest = {
      campaignId: c.id,
      amount,
      currency: 'USD',
      frequency: form.frequency,
      method: form.method,
      donor: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() || undefined, country: form.country, anonymous: form.anonymous },
      note: form.note.trim() || undefined,
      locale,
    }
    setState('sending')
    try {
      const result = await onDonate(request)
      if (result.status === 'redirect') return void location.assign(result.url)
      if (result.status === 'paid') return setReference(result.reference)
      setState('failed')
    } catch {
      setState('failed')
    }
  }

  const crumbs = [{ label: t.campaigns, href: paths.campaigns }, { label: c.title, href: paths.campaign(c.id) }, { label: t.checkout }]

  return (
    <>
      <SiteHeader site={site} current="/campaigns" />
      <main>
        <PageHero crumbs={crumbs} lead={t.checkoutLead} title={reference ? t.thanksTitle : t.checkoutTitle} text={reference ? undefined : t.checkoutText} />

        <section aria-label={t.checkout} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10">
            {reference && amount !== null ? (
              <Thanks c={c} amount={amount} reference={reference} />
            ) : (
              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
                <form onSubmit={submit} noValidate className="grid gap-8 rounded-[24px] bg-white p-5 shadow-lift ring-1 ring-forest/5 sm:p-8">
                  <div className="grid gap-4">
                    <h2 className="text-lg font-extrabold text-ink">{t.yourContribution}</h2>
                    <FrequencyToggle value={form.frequency} onChange={(v) => set('frequency', v)} />
                    <AmountPicker value={form.amount} onChange={(v) => set('amount', v)} />
                    {errors.amount && (
                      <p role="alert" className="text-[13px] font-semibold text-red-700">
                        {errors.amount}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4">
                    <h2 className="text-lg font-extrabold text-ink">{t.yourDetails}</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="name" label={t.fullName} error={errors.name}>
                        <input
                          id="name"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => set('name', e.target.value)}
                          aria-invalid={!!errors.name}
                          aria-describedby="name-error"
                          className={cn(inputClass, 'h-12')}
                        />
                      </Field>
                      <Field id="email" label={t.email} error={errors.email}>
                        <input
                          id="email"
                          type="email"
                          dir="ltr"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => set('email', e.target.value)}
                          aria-invalid={!!errors.email}
                          aria-describedby="email-error"
                          className={cn(inputClass, 'h-12 text-start')}
                        />
                      </Field>
                      <Field id="phone" label={t.phone}>
                        <input
                          id="phone"
                          type="tel"
                          dir="ltr"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => set('phone', e.target.value)}
                          className={cn(inputClass, 'h-12 text-start')}
                        />
                      </Field>
                      <Field id="country" label={t.country} error={errors.country}>
                        <select
                          id="country"
                          autoComplete="country"
                          value={form.country}
                          onChange={(e) => set('country', e.target.value)}
                          aria-invalid={!!errors.country}
                          aria-describedby="country-error"
                          className={cn(inputClass, 'h-12')}
                        >
                          <option value="">{t.chooseCountry}</option>
                          {countries(locale).map((o) => (
                            <option key={o.code} value={o.code}>
                              {o.name}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    <Field id="note" label={t.note}>
                      <textarea
                        id="note"
                        rows={3}
                        maxLength={300}
                        value={form.note}
                        onChange={(e) => set('note', e.target.value)}
                        placeholder={t.notePlaceholder}
                        className={cn(inputClass, 'py-3')}
                      />
                    </Field>
                    <label className="flex items-center gap-3 text-[14.5px] text-ink">
                      <input
                        type="checkbox"
                        checked={form.anonymous}
                        onChange={(e) => set('anonymous', e.target.checked)}
                        className="size-5 accent-green-ink"
                      />
                      {t.anonymous}
                    </label>
                  </div>

                  <fieldset className="grid gap-3">
                    <legend className="mb-3 text-lg font-extrabold text-ink">{t.payWith}</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {methods.map((m) => (
                        <label
                          key={m}
                          className={cn(
                            'grid cursor-pointer grid-cols-[auto_1fr] items-start gap-x-3 rounded-2xl p-4 ring-1 ring-inset transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-green',
                            form.method === m ? 'bg-green-pale ring-2 ring-green-ink' : 'bg-white ring-forest/15 hover:bg-smoke',
                          )}
                        >
                          <input
                            type="radio"
                            name="method"
                            value={m}
                            checked={form.method === m}
                            onChange={() => set('method', m)}
                            className="mt-1 size-4 accent-green-ink"
                          />
                          <b className="text-[15px] text-ink">{t.methods[m]}</b>
                          <span className="col-start-2 text-[13px] text-muted">{t.methodHints[m]}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-4">
                    <div>
                      <label className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink">
                        <input
                          type="checkbox"
                          checked={form.agree}
                          onChange={(e) => set('agree', e.target.checked)}
                          aria-invalid={!!errors.agree}
                          aria-describedby="agree-error"
                          className="mt-1 size-5 shrink-0 accent-green-ink"
                        />
                        <span>
                          {t.agreeTo}{' '}
                          <a href={paths.policy('terms')} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
                            {legalLabel('terms')}
                          </a>{' '}
                          {t.and}{' '}
                          <a href={paths.policy('refund')} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
                            {legalLabel('refund')}
                          </a>
                        </span>
                      </label>
                      {errors.agree && (
                        <p id="agree-error" role="alert" className="mt-1.5 text-[13px] font-semibold text-red-700">
                          {errors.agree}
                        </p>
                      )}
                    </div>

                    {state === 'failed' && (
                      <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
                        {t.failed}
                      </p>
                    )}
                    <Button type="submit" disabled={state === 'sending'} className="w-full justify-between sm:w-auto sm:justify-self-start">
                      {state === 'sending' ? t.paying : amount !== null ? t.contributeAmount(usd(amount)) : t.contributeNow}
                    </Button>
                  </div>
                </form>

                <Summary c={c} amount={amount} frequency={form.frequency} />
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/campaigns" />
    </>
  )
}

// The campaign and the sum, beside the form
function Summary({ c, amount, frequency }: { c: Campaign; amount: number | null; frequency: DonationFrequency }) {
  const { t } = useLocale()
  const paths = usePaths()
  const v = pct(c)

  return (
    <aside
      aria-label={t.yourContribution}
      className="rounded-[24px] bg-white p-5 shadow-card ring-1 ring-forest/5 lg:sticky lg:top-[calc(var(--nav-top)+var(--nav-h)+20px)]"
    >
      <img src={c.image} alt="" className="aspect-[16/10] w-full rounded-2xl object-cover" />
      <h2 className="mt-4 text-[17px] leading-snug font-bold text-charcoal">
        <a href={paths.campaign(c.id)} className="transition-colors hover:text-green-ink">
          {c.title}
        </a>
      </h2>
      <ProgressBar value={v} label={t.raisedPct(v)} className="mt-3 h-2.5 bg-smoke" color={levelColor(v)} />
      <p className="mt-2 flex justify-between text-[13px] text-muted tabular-nums">
        <span>{t.raisedPct(v)}</span>
        <span>
          {t.stillNeeded} {usd(left(c))}
        </span>
      </p>

      <dl className="mt-4 grid gap-2 border-t border-line pt-4 text-[15px]">
        <div className="flex justify-between">
          <dt className="text-muted">{frequency === 'monthly' ? t.monthly : t.oneTime}</dt>
          <dd className="font-semibold tabular-nums">{amount !== null ? usd(amount) : '—'}</dd>
        </div>
        <div className="flex justify-between text-lg font-extrabold">
          <dt>{t.total}</dt>
          <dd className="tabular-nums">{amount !== null ? usd(amount) : '—'}</dd>
        </div>
      </dl>

      <ul className="mt-4 grid gap-2 border-t border-line pt-4 text-[13.5px] text-muted">
        <li className="flex items-center gap-2">
          <ShieldCheck aria-hidden="true" weight="duotone" className="size-5 text-green-ink" />
          {t.securePayment}
        </li>
        <li className="flex items-center gap-2">
          <Receipt aria-hidden="true" weight="duotone" className="size-5 text-green-ink" />
          {t.instantReceipt}
        </li>
      </ul>
      <a href={paths.campaign(c.id)} className="mt-4 inline-block text-[14px] font-semibold text-green-ink underline underline-offset-4">
        {t.backToCampaign}
      </a>
    </aside>
  )
}

// After a payment: thanks, the reference, and where to go next
function Thanks({ c, amount, reference }: { c: Campaign; amount: number; reference: string }) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <output className="mx-auto block max-w-[640px] rounded-[28px] bg-white px-6 py-10 text-center shadow-lift ring-1 ring-forest/5 sm:px-10">
      <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-full bg-green-pale text-green-ink">
        <CheckCircle weight="duotone" className="size-9" />
      </span>
      <h2 className="mt-5 text-2xl font-extrabold text-ink">{t.thanksTitle}</h2>
      <p className="mt-2 text-muted">{t.thanksText(usd(amount))}</p>
      <p className="mt-1 text-sm font-semibold text-charcoal">{c.title}</p>
      <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl bg-smoke px-4 py-2 text-sm">
        <span className="text-muted">{t.reference}</span>
        <b dir="ltr" className="tabular-nums">
          {reference}
        </b>
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button href={paths.campaigns}>{t.browseCampaigns}</Button>
        <Button href={paths.home} variant="outline">
          {t.backHome}
        </Button>
      </div>
    </output>
  )
}

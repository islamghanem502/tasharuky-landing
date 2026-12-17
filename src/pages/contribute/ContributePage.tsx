import { useState, type FormEvent, type ReactNode } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router'
import type { DonationFrequency, DonationRequest } from '@/types/api'
import type { Campaign, CampaignDetails, SiteContent } from '@/types/content'
import AmountPicker from '@/components/campaign/AmountPicker'
import FrequencyToggle from '@/components/campaign/FrequencyToggle'
import { Gift, ShieldCheck } from '@phosphor-icons/react'
import Field, { inputClass } from '@/components/form/Field'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { giftFor, isOpen, usd } from '@/lib/campaign'
import { DEFAULT_COUNTRY, dialCodes } from '@/lib/countries'
import { MIN_DONATION, parseAmount, parseFrequency } from '@/lib/donation'
import type { CreateDonation } from '@/services/donations'
import { cn } from '@/lib/utils'
import Summary from './Summary'
import Thanks from './Thanks'

type Props = { site: SiteContent; list: Campaign[]; details: Record<number, CampaignDetails>; onDonate: CreateDonation }

// Checkout of one campaign. The payment goes through `onDonate` (src/services/donations.ts).
// An unknown id leads back to the campaigns; a campaign that is not open, to its own page.
export default function ContributePage({ site, list, details, onDonate }: Props) {
  const { id } = useParams()
  const c = list.find((x) => String(x.id) === id)
  if (!c) return <Navigate to="/campaigns" replace />
  return isOpen(c) ? <Checkout site={site} c={c} gifts={details[c.id]?.gifts} onDonate={onDonate} /> : <Navigate to={`/campaigns/${c.id}`} replace />
}

type Form = {
  amount: string
  frequency: DonationFrequency
  name: string
  anonymous: boolean
  email: string
  country: string // picks the calling code
  phone: string
  note: string
  gift: boolean
  giftName: string
  giftEmail: string
  giftPhone: string
  agree: boolean
}
type Errors = Partial<Record<'amount' | 'name' | 'email' | 'giftName' | 'giftEmail' | 'agree', string>>

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

// Calling code and number as one value, or nothing when no number was typed
const fullPhone = (number: string, dial: string) => {
  const digits = number.replace(/\D/g, '').replace(/^0+/, '')
  return digits ? `${dial}${digits}` : undefined
}

type CheckoutProps = { site: SiteContent; c: Campaign; gifts: CampaignDetails['gifts']; onDonate: CreateDonation }

// The association's own form, in two steps: the amount, then the donor. Same fields as its platform page.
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
  const legalLabel = (slug: string) => site.legal.find((l) => l.href === `/policies/${slug}`)?.label
  // A field's error goes away as soon as the donor edits it
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }
  const amount = parseAmount(form.amount)
  const codes = dialCodes(locale)
  const dial = codes.find((o) => o.code === form.country)?.dial ?? ''
  usePageMeta(`${t.checkout}: ${c.title} — ${site.name}`)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found: Errors = {}
    if (amount === null) found.amount = t.minAmount(usd(MIN_DONATION))
    if (!form.name.trim()) found.name = t.required
    if (!form.email.trim()) found.email = t.required
    else if (!emailOk(form.email.trim())) found.email = t.invalidEmail
    if (form.gift) {
      if (!form.giftName.trim()) found.giftName = t.required
      if (!form.giftEmail.trim()) found.giftEmail = t.required
      else if (!emailOk(form.giftEmail.trim())) found.giftEmail = t.invalidEmail
    }
    if (!form.agree) found.agree = t.mustAgree
    setErrors(found)
    if (Object.keys(found).length || amount === null) return

    const request: DonationRequest = {
      campaignId: c.id,
      amount,
      currency: 'USD',
      frequency: form.frequency,
      donor: { name: form.name.trim(), email: form.email.trim(), phone: fullPhone(form.phone, dial), anonymous: form.anonymous },
      gift: form.gift ? { name: form.giftName.trim(), email: form.giftEmail.trim(), phone: form.giftPhone.trim() || undefined } : undefined,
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
                <form onSubmit={submit} noValidate className="grid gap-9 rounded-[24px] bg-white p-5 shadow-lift ring-1 ring-forest/5 sm:p-8">
                  <section aria-labelledby="step-amount" className="grid gap-4">
                    <StepTitle id="step-amount" n={1}>
                      {t.yourContribution}
                    </StepTitle>
                    <FrequencyToggle value={form.frequency} onChange={(v) => set('frequency', v)} />
                    <AmountPicker value={form.amount} onChange={(v) => set('amount', v)} />
                    {errors.amount && (
                      <p role="alert" className="text-[13px] font-semibold text-red-700">
                        {errors.amount}
                      </p>
                    )}
                  </section>

                  <section aria-labelledby="step-details" className="grid gap-4">
                    <StepTitle id="step-details" n={2}>
                      {t.yourDetails}
                    </StepTitle>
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
                    </div>
                    <Check checked={form.anonymous} onChange={(v) => set('anonymous', v)}>
                      {t.anonymous}
                    </Check>
                    <Field id="phone" label={t.phone}>
                      <div dir="ltr" className="flex gap-2">
                        <select
                          aria-label={t.dialCode}
                          value={form.country}
                          onChange={(e) => set('country', e.target.value)}
                          className={cn(inputClass, 'h-12 w-[7.5rem] shrink-0 px-2')}
                        >
                          {codes.map((o) => (
                            <option key={o.code} value={o.code}>
                              {o.flag} {o.dial} {o.code}
                            </option>
                          ))}
                        </select>
                        <input
                          id="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          value={form.phone}
                          onChange={(e) => set('phone', e.target.value)}
                          className={cn(inputClass, 'h-12 min-w-0 flex-1 text-start')}
                        />
                      </div>
                    </Field>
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

                    {/* given in someone's name: the recipient is told by email */}
                    <div
                      className={cn(
                        'rounded-2xl p-4 ring-1 ring-inset transition-colors',
                        form.gift ? 'bg-green-pale ring-green-ink/30' : 'bg-smoke ring-transparent',
                      )}
                    >
                      <Check checked={form.gift} onChange={(v) => set('gift', v)}>
                        <span className="flex items-center gap-2 font-bold">
                          <Gift aria-hidden="true" weight="duotone" className="size-5 text-green-ink" />
                          {t.giftTitle}
                        </span>
                        <span className="mt-0.5 block text-[13px] font-normal text-muted">{t.giftHint}</span>
                      </Check>
                      {form.gift && (
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <Field id="gift-name" label={t.giftName} error={errors.giftName}>
                            <input
                              id="gift-name"
                              value={form.giftName}
                              onChange={(e) => set('giftName', e.target.value)}
                              aria-invalid={!!errors.giftName}
                              aria-describedby="gift-name-error"
                              className={cn(inputClass, 'h-12 bg-white')}
                            />
                          </Field>
                          <Field id="gift-email" label={t.giftEmail} error={errors.giftEmail}>
                            <input
                              id="gift-email"
                              type="email"
                              dir="ltr"
                              value={form.giftEmail}
                              onChange={(e) => set('giftEmail', e.target.value)}
                              aria-invalid={!!errors.giftEmail}
                              aria-describedby="gift-email-error"
                              className={cn(inputClass, 'h-12 bg-white text-start')}
                            />
                          </Field>
                          <Field id="gift-phone" label={t.giftPhone}>
                            <input
                              id="gift-phone"
                              type="tel"
                              dir="ltr"
                              value={form.giftPhone}
                              onChange={(e) => set('giftPhone', e.target.value)}
                              className={cn(inputClass, 'h-12 bg-white text-start')}
                            />
                          </Field>
                        </div>
                      )}
                    </div>
                  </section>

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
                    <p className="flex items-center gap-2 text-[13px] text-muted">
                      <ShieldCheck aria-hidden="true" weight="duotone" className="size-5 shrink-0 text-green-ink" />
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

// Numbered heading of a form step
function StepTitle({ id, n, children }: { id: string; n: number; children: string }) {
  return (
    <h2 id={id} className="flex items-center gap-3 text-lg font-extrabold text-ink">
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-green-ink text-sm text-white tabular-nums">
        {n}
      </span>
      {children}
    </h2>
  )
}

// Checkbox with a label that may hold more than text
function Check({ checked, onChange, children }: { checked: boolean; onChange: (checked: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[14.5px] text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-green-ink" />
      <span>{children}</span>
    </label>
  )
}

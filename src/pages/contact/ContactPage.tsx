import { useState, type FormEvent } from 'react'
import { CheckCircle, Clock, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react'
import { useSearchParams } from 'react-router'
import type { ContactPage as PageContent, SiteContent } from '@/types/content'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import Field, { inputClass } from '@/components/form/Field'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'
import type { SendContact } from '@/services/contact'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; page: PageContent; onSend: SendContact }

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

// Contact: a message form beside the association's details. The message goes through `onSend`.
export default function ContactPage({ site, page, onSend }: Props) {
  useStaticMeta('contact')
  const { t, locale } = useLocale()
  const { contact } = site
  // ?topic=volunteer opens the form with a first line already in the message
  const topic = useSearchParams()[0].get('topic')
  const start = (topic && page.topics?.[topic]) || ''
  const [form, setForm] = useState({ name: '', email: '', message: start })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found: Errors = {}
    if (!form.name.trim()) found.name = t.required
    if (!form.email.trim()) found.email = t.required
    else if (!emailOk(form.email.trim())) found.email = t.invalidEmail
    if (!form.message.trim()) found.message = t.required
    setErrors(found)
    if (Object.keys(found).length) return

    setState('sending')
    try {
      const result = await onSend({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim(), locale })
      setState(result.status === 'sent' ? 'sent' : 'failed')
    } catch {
      setState('failed')
    }
  }

  const details = [
    { icon: <Phone />, label: t.callUs, value: <span dir="ltr">{contact.phone}</span>, href: `tel:${contact.phone}` },
    { icon: <EnvelopeSimple />, label: t.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: <MapPin />, label: t.contactDetails, value: contact.address },
    { icon: <Clock />, label: t.contactDetails, value: contact.hours },
  ]

  return (
    <>
      <SiteHeader site={site} current="/contact" />
      <main id="main">
        <PageHero crumbs={[{ label: t.contactPage }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.contactPage} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10">
            {state === 'sent' ? (
              <output className="block rounded-[24px] bg-white px-6 py-12 text-center shadow-lift ring-1 ring-forest/5 sm:px-10">
                <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-full bg-green-pale text-green-ink">
                  <CheckCircle weight="duotone" className="size-9" />
                </span>
                <h2 className="mt-5 text-2xl font-extrabold text-ink">{t.sentTitle}</h2>
                <p className="mt-2 text-muted">{t.sentText}</p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: '', email: '', message: start })
                    setState('idle')
                  }}
                  className="mt-6 text-[15px] font-semibold text-green-ink underline underline-offset-4"
                >
                  {t.writeAnother}
                </button>
              </output>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-4 rounded-[24px] bg-white p-5 shadow-lift ring-1 ring-forest/5 sm:p-8">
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
                <Field id="message" label={t.yourMessage} error={errors.message}>
                  <textarea
                    id="message"
                    rows={6}
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby="message-error"
                    className={cn(inputClass, 'py-3')}
                  />
                </Field>
                {state === 'failed' && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
                    {t.sendFailed}
                  </p>
                )}
                <Button type="submit" disabled={state === 'sending'} className="sm:justify-self-start">
                  {state === 'sending' ? t.sending : t.sendMessage}
                </Button>
              </form>
            )}

            <aside aria-label={t.contactDetails} className="grid gap-3 rounded-[24px] bg-white p-5 shadow-card ring-1 ring-forest/5 sm:p-6">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-green-pale px-4 py-3.5 text-[15px] font-bold text-ink transition-colors hover:bg-green-light/40"
              >
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-whatsapp text-white">
                  <WhatsappIcon className="size-5" />
                </span>
                {t.messageWhatsapp}
              </a>
              <ul className="grid gap-4 px-1 pt-2">
                {details.map((d, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-charcoal">
                    <span aria-hidden="true" className="mt-0.5 text-green-ink [&>svg]:size-5">
                      {d.icon}
                    </span>
                    {d.href ? (
                      <a href={d.href} className="min-w-0 break-words underline-offset-4 hover:underline">
                        {d.value}
                      </a>
                    ) : (
                      <span className="min-w-0 break-words">{d.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/contact" />
    </>
  )
}

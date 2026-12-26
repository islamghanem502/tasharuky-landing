import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import type { ContactPage as PageContent, SiteContent, Topic } from '@/types/content'
import Field, { fieldProps, inputClass } from '@/components/form/Field'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'
import { emailOk } from '@/lib/checkout'
import { cn } from '@/lib/utils'
import type { SendContact } from '@/services/contact'
import Details from './Details'
import Sent from './Sent'

type Props = { site: SiteContent; page: PageContent; onSend: SendContact }

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

// Contact: a message form beside the organization's details. The message goes through `onSend`.
export default function ContactPage({ site, page, onSend }: Props) {
  useStaticMeta('contact')
  const { t, locale } = useLocale()
  // ?topic=volunteer opens the form with a first line already in the message
  const start = page.topics[useSearchParams()[0].get('topic') as Topic] ?? ''
  const blank = { name: '', email: '', message: start }
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  // A field's error goes away as soon as it is edited
  const set = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    const found: Errors = {}
    if (!name) found.name = t.required
    if (!email) found.email = t.required
    else if (!emailOk(email)) found.email = t.invalidEmail
    if (!message) found.message = t.required
    setErrors(found)
    const [first] = Object.keys(found)
    if (first) return document.getElementById(first)?.focus()

    setState('sending')
    try {
      const result = await onSend({ name, email, message, locale })
      setState(result.status === 'sent' ? 'sent' : 'failed')
    } catch {
      setState('failed')
    }
  }

  const again = () => {
    setForm(blank)
    setState('idle')
  }

  return (
    <>
      <SiteHeader site={site} current="/contact" />
      <main id="main">
        <PageHero crumbs={[{ label: t.contactPage }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.contactPage} className="pb-(--section-y)">
          <div className="relative wrap -mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
            {state === 'sent' ? (
              <Sent onAgain={again} />
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-4 panel p-5 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label={t.fullName} error={errors.name}>
                    <input
                      {...fieldProps('name', errors.name)}
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      className={cn(inputClass, 'h-12')}
                    />
                  </Field>
                  <Field id="email" label={t.email} error={errors.email}>
                    <input
                      {...fieldProps('email', errors.email)}
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      className={cn(inputClass, 'h-12')}
                    />
                  </Field>
                </div>
                <Field id="message" label={t.yourMessage} error={errors.message}>
                  <textarea
                    {...fieldProps('message', errors.message)}
                    rows={5}
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    className={cn(inputClass, 'py-3')}
                  />
                </Field>
                {state === 'failed' && (
                  <p role="alert" className="rounded-2xl bg-crimson/[.07] px-4 py-3 text-[15px] font-semibold text-crimson">
                    {t.sendFailed}
                  </p>
                )}
                <Button type="submit" disabled={state === 'sending'} className="sm:justify-self-start">
                  {state === 'sending' ? t.sending : t.sendMessage}
                </Button>
              </form>
            )}
            <Details contact={site.contact} />
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/contact" />
    </>
  )
}

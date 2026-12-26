import type { DonationFrequency, DonationRequest } from '@/types/api'
import type { Strings } from '@/i18n/strings'
import { MIN_DONATION, parseAmount } from '@/lib/donation'
import { money } from '@/lib/format'

// What the checkout form holds while it is filled in
export type Form = {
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

// Changes one field of the form
export type SetForm = <K extends keyof Form>(key: K, value: Form[K]) => void

export type Errors = Partial<Record<'amount' | 'name' | 'email' | 'giftName' | 'giftEmail' | 'agree', string>>

export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

// Calling code and number as one value, or nothing when no number was typed
export const fullPhone = (number: string, dial: string) => {
  const digits = number.replace(/\D/g, '').replace(/^0+/, '')
  return digits ? `${dial}${digits}` : undefined
}

// Field errors, in the page's language. Empty when the form can be sent.
export function validate(form: Form, t: Pick<Strings, 'minAmount' | 'required' | 'invalidEmail' | 'mustAgree'>): Errors {
  const found: Errors = {}
  if (parseAmount(form.amount) === null) found.amount = t.minAmount(money(MIN_DONATION))
  if (!form.name.trim()) found.name = t.required
  if (!form.email.trim()) found.email = t.required
  else if (!emailOk(form.email.trim())) found.email = t.invalidEmail
  if (form.gift) {
    if (!form.giftName.trim()) found.giftName = t.required
    if (!form.giftEmail.trim()) found.giftEmail = t.required
    else if (!emailOk(form.giftEmail.trim())) found.giftEmail = t.invalidEmail
  }
  if (!form.agree) found.agree = t.mustAgree
  return found
}

// The request the backend receives. Call it only after `validate` found no errors.
export function toRequest(form: Form, campaignId: number, dial: string, locale: DonationRequest['locale']): DonationRequest {
  const amount = parseAmount(form.amount)
  if (amount === null) throw new Error('toRequest: invalid amount')
  return {
    campaignId,
    amount,
    currency: 'USD',
    frequency: form.frequency,
    donor: { name: form.name.trim(), email: form.email.trim(), phone: fullPhone(form.phone, dial), anonymous: form.anonymous },
    gift: form.gift ? { name: form.giftName.trim(), email: form.giftEmail.trim(), phone: form.giftPhone.trim() || undefined } : undefined,
    note: form.note.trim() || undefined,
    locale,
  }
}

import { describe, expect, it } from 'vitest'
import { strings } from '@/i18n/strings'
import { emailOk, fullPhone, toRequest, validate, type Form } from '@/lib/checkout'

const t = strings.en
const form: Form = {
  amount: '50',
  frequency: 'one_time',
  name: ' Sara ',
  anonymous: false,
  email: 'sara@example.com',
  country: 'PS',
  phone: '',
  note: '',
  gift: false,
  giftName: '',
  giftEmail: '',
  giftPhone: '',
  agree: true,
}

describe('validate', () => {
  it('accepts a complete form', () => {
    expect(validate(form, t)).toEqual({})
  })

  it('asks for the amount, name, email and the terms', () => {
    const errors = validate({ ...form, amount: '0', name: ' ', email: '', agree: false }, t)
    expect(Object.keys(errors).sort()).toEqual(['agree', 'amount', 'email', 'name'])
  })

  it('names a bad email apart from a missing one', () => {
    expect(validate({ ...form, email: '' }, t).email).toBe(t.required)
    expect(validate({ ...form, email: 'sara@' }, t).email).toBe(t.invalidEmail)
  })

  it('checks the gift fields only when it is a gift', () => {
    expect(validate({ ...form, giftEmail: 'bad' }, t)).toEqual({})
    expect(Object.keys(validate({ ...form, gift: true, giftEmail: 'bad' }, t)).sort()).toEqual(['giftEmail', 'giftName'])
  })
})

describe('toRequest', () => {
  it('trims text, joins the calling code and leaves out what is empty', () => {
    const request = toRequest({ ...form, phone: '059 440 1316' }, 8658, '+970', 'ar')
    expect(request).toEqual({
      campaignId: 8658,
      amount: 50,
      currency: 'USD',
      frequency: 'one_time',
      donor: { name: 'Sara', email: 'sara@example.com', phone: '+970594401316', anonymous: false },
      gift: undefined,
      note: undefined,
      locale: 'ar',
    })
  })

  it('carries the gift and the note', () => {
    const request = toRequest({ ...form, gift: true, giftName: 'Omar', giftEmail: 'omar@example.com', note: ' for you ' }, 1, '+970', 'en')
    expect(request.gift).toEqual({ name: 'Omar', email: 'omar@example.com', phone: undefined })
    expect(request.note).toBe('for you')
  })

  it('refuses an invalid amount', () => {
    expect(() => toRequest({ ...form, amount: 'x' }, 1, '+970', 'en')).toThrow()
  })
})

describe('helpers', () => {
  it('checks emails', () => {
    expect(emailOk('a@b.co')).toBe(true)
    expect(emailOk('a b@c.co')).toBe(false)
  })

  it('drops the leading zero of a local number', () => {
    expect(fullPhone('0594401316', '+970')).toBe('+970594401316')
    expect(fullPhone('', '+970')).toBeUndefined()
  })
})

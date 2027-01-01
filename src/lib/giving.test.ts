import { describe, expect, it } from 'vitest'
import { isEmail, parseAmount, parseReference, thanksPath } from '@/lib/giving'

describe('parseAmount', () => {
  it('reads plain and decimal amounts', () => {
    expect(parseAmount('25')).toBe(25)
    expect(parseAmount('12.5')).toBe(12.5)
  })

  it('reads Arabic digits, the Arabic decimal mark and separators of thousands', () => {
    expect(parseAmount('٥٠')).toBe(50)
    expect(parseAmount('١٢٫٥')).toBe(12.5)
    expect(parseAmount('1,500')).toBe(1500)
    expect(parseAmount('١٬٥٠٠')).toBe(1500)
  })

  it('rounds to cents', () => {
    expect(parseAmount('10.999')).toBe(11)
  })

  it('accepts the limits and nothing beyond them', () => {
    expect(parseAmount('1')).toBe(1)
    expect(parseAmount('50000')).toBe(50000)
    expect(parseAmount('0.99')).toBeNull()
    expect(parseAmount('50001')).toBeNull()
  })

  it('rejects empty and non-numeric values', () => {
    for (const value of ['', null, 'abc', '-5', '1,5']) expect(parseAmount(value)).toBeNull()
  })
})

describe('thanks page', () => {
  it('reads back what its address carries', () => {
    const params = new URL(thanksPath(65, 'EID-7K2M9Q'), 'https://example.com').searchParams
    expect(parseAmount(params.get('amount'))).toBe(65)
    expect(parseReference(params.get('reference'))).toBe('EID-7K2M9Q')
  })

  it('ignores a reference that does not look like one', () => {
    for (const value of [null, '', 'call 123', 'x'.repeat(41)]) expect(parseReference(value)).toBeNull()
  })
})

describe('isEmail', () => {
  it('checks emails', () => {
    expect(isEmail('a@b.co')).toBe(true)
    expect(isEmail('a b@c.co')).toBe(false)
    expect(isEmail('a@b')).toBe(false)
  })
})

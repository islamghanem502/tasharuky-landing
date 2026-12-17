import { describe, expect, it } from 'vitest'
import { MAX_DONATION, MIN_DONATION, parseAmount, parseFrequency } from '@/lib/donation'

describe('parseAmount', () => {
  it('reads plain and decimal amounts', () => {
    expect(parseAmount('25')).toBe(25)
    expect(parseAmount('12.5')).toBe(12.5)
  })

  it('reads Arabic-Indic digits and the Arabic decimal mark', () => {
    expect(parseAmount('٥٠')).toBe(50)
    expect(parseAmount('١٢٫٥')).toBe(12.5)
  })

  it('rounds to cents', () => {
    expect(parseAmount('10.999')).toBe(11)
  })

  it('accepts the limits and nothing beyond them', () => {
    expect(parseAmount(String(MIN_DONATION))).toBe(MIN_DONATION)
    expect(parseAmount(String(MAX_DONATION))).toBe(MAX_DONATION)
    expect(parseAmount('0.99')).toBeNull()
    expect(parseAmount(String(MAX_DONATION + 1))).toBeNull()
  })

  it('rejects empty and non-numeric values', () => {
    expect(parseAmount('')).toBeNull()
    expect(parseAmount(null)).toBeNull()
    expect(parseAmount(undefined)).toBeNull()
    expect(parseAmount('abc')).toBeNull()
    expect(parseAmount('-5')).toBeNull()
  })
})

describe('parseFrequency', () => {
  it('keeps a known frequency', () => {
    expect(parseFrequency('weekly')).toBe('weekly')
    expect(parseFrequency('monthly')).toBe('monthly')
  })

  it('falls back to one time', () => {
    expect(parseFrequency(null)).toBe('one_time')
    expect(parseFrequency('daily')).toBe('one_time')
  })
})

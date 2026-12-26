import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sendContact } from '@/services/contact'
import { createDonation } from '@/services/donations'

// Without VITE_API_URL both services answer with a mock, so the UI works before the backend exists
describe('mock services', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('sends a contact message', async () => {
    const result = sendContact({ name: 'A', email: 'a@b.co', message: 'hi', locale: 'ar' })
    await vi.runAllTimersAsync()
    expect(await result).toEqual({ status: 'sent' })
  })

  it('creates a paid donation with a reference', async () => {
    const result = createDonation({
      campaignId: 1,
      amount: 25,
      currency: 'USD',
      frequency: 'one_time',
      donor: { name: 'A', email: 'a@b.co', anonymous: false },
      locale: 'ar',
    })
    await vi.runAllTimersAsync()
    expect(await result).toMatchObject({ status: 'paid', reference: expect.stringMatching(/^ATH-[0-9A-Z]{1,6}$/) })
  })
})

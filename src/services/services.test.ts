import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sendGift } from '@/services/gifts'

// Without VITE_API_URL the service answers with a mock, so the UI works before the backend exists
describe('mock service', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('pays a gift and gives a reference', async () => {
    const result = sendGift({ items: [{ id: 'clothes', count: 1 }], amount: 25, currency: 'USD', email: 'a@b.co', locale: 'ar' })
    await vi.runAllTimersAsync()
    expect(await result).toMatchObject({ status: 'paid', reference: expect.stringMatching(/^EID-[0-9A-Z]{1,6}$/) })
  })
})

import type { GiftRequest, GiftResult } from '@/types/api'
import { API_URL, post } from './http'

// Starts the payment of a gift.
// TODO(backend): confirm the endpoint and the response.
export async function sendGift(req: GiftRequest): Promise<GiftResult> {
  if (API_URL) return post<GiftResult>('/gifts', req)

  await new Promise((done) => setTimeout(done, 700))
  return { status: 'paid', reference: `EID-${Date.now().toString(36).toUpperCase().slice(-6)}` }
}

export type SendGift = typeof sendGift

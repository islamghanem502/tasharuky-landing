import type { GiftRequest, GiftResult } from '@/types/api'

// Set VITE_API_URL to use the backend. Without it nothing is charged, and the form says so.
const API_URL: string | undefined = import.meta.env.VITE_API_URL
export const isTest = !API_URL

// Starts the payment of a gift.
// TODO(backend): confirm the endpoint and the response.
export async function sendGift(gift: GiftRequest): Promise<GiftResult> {
  if (!API_URL) {
    await new Promise((done) => setTimeout(done, 700))
    return { status: 'paid' }
  }
  const res = await fetch(`${API_URL}/gifts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(gift),
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json() as Promise<GiftResult>
}

export type SendGift = typeof sendGift

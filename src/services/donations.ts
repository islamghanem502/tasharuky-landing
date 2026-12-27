import type { DonationRequest, DonationResult } from '@/types/api'
import { API_URL, post } from './http'

// Creates a donation from the checkout.
// TODO(backend): confirm the endpoint and the response.
export async function createDonation(req: DonationRequest): Promise<DonationResult> {
  if (API_URL) return post<DonationResult>('/donations', req)

  await new Promise((done) => setTimeout(done, 900))
  return { status: 'paid', reference: `ATH-${Date.now().toString(36).toUpperCase().slice(-6)}` }
}

export type CreateDonation = typeof createDonation

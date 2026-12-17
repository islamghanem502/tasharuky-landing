import type { DonationRequest, DonationResult } from '@/types/api'
import { API_URL, post } from './http'

// Create a donation. The checkout page receives this function as a prop.
// TODO(backend): confirm the endpoint and response with the API team; today it answers with a mock.
export async function createDonation(req: DonationRequest): Promise<DonationResult> {
  if (API_URL) return post<DonationResult>('/donations', req)

  await new Promise((done) => setTimeout(done, 900)) // pretend to pay
  return { status: 'paid', reference: `TSH-${Date.now().toString(36).toUpperCase().slice(-6)}` }
}

export type CreateDonation = typeof createDonation

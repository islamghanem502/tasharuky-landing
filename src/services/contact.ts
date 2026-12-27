import type { ContactRequest, ContactResult } from '@/types/api'
import { API_URL, post } from './http'

// Sends a message from the contact page.
// TODO(backend): confirm the endpoint and the response.
export async function sendContact(req: ContactRequest): Promise<ContactResult> {
  if (API_URL) return post<ContactResult>('/contact', req)

  await new Promise((done) => setTimeout(done, 700))
  return { status: 'sent' }
}

export type SendContact = typeof sendContact

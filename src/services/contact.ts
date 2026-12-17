import type { ContactRequest, ContactResult } from '@/types/api'
import { API_URL, post } from './http'

// Send a message from the contact page. The page receives this function as a prop.
// TODO(backend): confirm the endpoint and response with the API team; today it answers with a mock.
export async function sendContact(req: ContactRequest): Promise<ContactResult> {
  if (API_URL) return post<ContactResult>('/contact', req)

  await new Promise((done) => setTimeout(done, 700))
  return { status: 'sent' }
}

export type SendContact = typeof sendContact

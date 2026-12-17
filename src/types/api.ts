// Backend contract. The services in src/services/ send and receive these shapes.
// Amounts are USD, in whole or decimal dollars; dates are ISO 8601.

export type DonationFrequency = 'one_time' | 'monthly'

// How the donor pays; the backend decides what each one opens
export type PaymentMethod = 'card' | 'bank'

// POST /donations
export type DonationRequest = {
  campaignId: number
  amount: number
  currency: 'USD'
  frequency: DonationFrequency
  method: PaymentMethod
  donor: {
    name: string
    email: string
    phone?: string
    country: string // ISO 3166-1 alpha-2
    anonymous: boolean // hide the name from the public donors list
  }
  note?: string // dedication or message
  locale: 'ar' | 'en' // language of the receipt and emails
}

export type DonationResult =
  | { status: 'paid'; reference: string } // done on the spot
  | { status: 'redirect'; url: string } // go to the gateway's page
  | { status: 'failed'; message?: string }

// POST /contact
export type ContactRequest = {
  name: string
  email: string
  message: string
  locale: 'ar' | 'en'
}

export type ContactResult = { status: 'sent' } | { status: 'failed'; message?: string }

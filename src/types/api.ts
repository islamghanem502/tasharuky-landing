// Backend contract. The services in src/services/ send and receive these shapes.
// Amounts are USD, in whole or decimal dollars; dates are ISO 8601.

export type DonationFrequency = 'one_time' | 'weekly' | 'monthly'

// POST /donations
export type DonationRequest = {
  campaignId: number
  amount: number
  currency: 'USD'
  frequency: DonationFrequency
  donor: {
    name: string
    email: string
    phone?: string // with the country code, +970594401316
    anonymous: boolean // hide the name from the public donors list
  }
  gift?: { name: string; email: string; phone?: string } // given in someone's name: they are told by email
  note?: string // the donor's comment
  locale: 'ar' | 'en' // language of the receipt and emails
}

export type DonationResult =
  | { status: 'paid'; reference: string } // done on the spot
  | { status: 'redirect'; url: string } // go to the payment gateway's page (the backend picks the gateway)
  | { status: 'failed'; message?: string }

// POST /contact
export type ContactRequest = {
  name: string
  email: string
  message: string
  locale: 'ar' | 'en'
}

export type ContactResult = { status: 'sent' } | { status: 'failed'; message?: string }

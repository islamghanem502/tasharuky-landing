// Backend contract, used by src/services. Amounts are in USD, dates are ISO 8601.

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
    phone?: string // with the country code, +970590000000
    anonymous: boolean // hide the name in public lists
  }
  gift?: { name: string; email: string; phone?: string } // recipient, told by email
  note?: string
  locale: 'ar' | 'en' // language of the receipt and emails
}

export type DonationResult =
  | { status: 'paid'; reference: string } // done
  | { status: 'redirect'; url: string } // go to the payment page
  | { status: 'failed'; message?: string }

// POST /contact
export type ContactRequest = {
  name: string
  email: string
  message: string
  locale: 'ar' | 'en'
}

export type ContactResult = { status: 'sent' } | { status: 'failed'; message?: string }

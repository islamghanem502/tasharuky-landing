// Backend contract, used by src/services

// POST /gifts
export type GiftRequest = {
  campaignId: string
  amount: number
  currency: 'USD'
  name?: string
  email: string // for the receipt
  locale: 'ar' | 'en' // language of the receipt
}

export type GiftResult =
  | { status: 'redirect'; url: string } // the payment page, which comes back to /thanks?campaign=ID&amount=AMOUNT
  | { status: 'paid' } // done
  | { status: 'failed' }
